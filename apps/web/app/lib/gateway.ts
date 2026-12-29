/**
 * Reusable app-level passcode gateway core (Web Crypto only, zero Node-only deps).
 * Works in Next.js 16 proxy.ts, Server Actions, Route Handlers, and across apps
 * (staging site, soundgoose-studio, etc.).
 *
 * Environment variables:
 * - GATEWAY_PASSCODE (or STAGING_PASSCODE fallback): required to enable the gate.
 *   If unset/empty, the gateway is disabled and all requests pass through.
 * - GATEWAY_SESSION_SECRET (optional): dedicated HMAC signing secret.
 * - GATEWAY_COOKIE_NAME (optional): defaults to "sg_gateway_access".
 * - GATEWAY_TITLE (optional): display label, e.g. "Soundgoose Staging" or "Soundgoose Studio".
 */

export const DEFAULT_COOKIE_NAME = "sg_gateway_access";
export const SESSION_TTL_SECONDS = 60 * 60 * 24 * 7; // 7 days

const encoder = new TextEncoder();

export interface GatewayConfig {
  enabled: boolean;
  passcode: string;
  signingSecret: string;
  cookieName: string;
  title: string;
}

export function getGatewayConfig(): GatewayConfig {
  const passcode = (
    process.env.GATEWAY_PASSCODE ??
    process.env.STAGING_PASSCODE ??
    ""
  ).trim();
  const signingSecret =
    process.env.GATEWAY_SESSION_SECRET?.trim() || `sg-gateway-v1:${passcode}`;
  const cookieName =
    process.env.GATEWAY_COOKIE_NAME?.trim() || DEFAULT_COOKIE_NAME;
  const title = process.env.GATEWAY_TITLE?.trim() || "Soundgoose Access";

  return {
    enabled: passcode.length > 0,
    passcode,
    signingSecret,
    cookieName,
    title,
  };
}

/**
 * Allows only relative in-app paths to prevent open redirects.
 */
export function sanitizeNextPath(raw: string | null | undefined): string {
  if (!raw || typeof raw !== "string") return "/";
  const trimmed = raw.trim();
  if (!trimmed.startsWith("/") || trimmed.startsWith("//")) return "/";
  if (trimmed.startsWith("/access")) return "/";
  return trimmed;
}

function bytesToHex(bytes: ArrayBuffer | Uint8Array): string {
  const arr = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes);
  return Array.from(arr, (b) => b.toString(16).padStart(2, "0")).join("");
}

function hexToBytes(hex: string): Uint8Array | null {
  if (hex.length % 2 !== 0 || !/^[0-9a-fA-F]+$/.test(hex)) return null;
  const out = new Uint8Array(hex.length / 2);
  for (let i = 0; i < hex.length; i += 2) {
    out[i / 2] = parseInt(hex.slice(i, i + 2), 16);
  }
  return out;
}

async function sha256Hex(value: string): Promise<string> {
  const digest = await crypto.subtle.digest("SHA-256", encoder.encode(value));
  return bytesToHex(digest);
}

/**
 * Constant-time string comparison using SHA-256 digests so lengths don't leak.
 */
export async function verifyPasscode(
  input: string,
  expected: string,
): Promise<boolean> {
  if (!expected) return false;
  const [a, b] = await Promise.all([sha256Hex(input), sha256Hex(expected)]);
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) {
    diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return diff === 0;
}

async function getHmacKey(secret: string): Promise<CryptoKey> {
  return crypto.subtle.importKey(
    "raw",
    encoder.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign", "verify"],
  );
}

/**
 * Creates a signed session token: "<expiresAtUnix>.<hmacHex>"
 */
export async function createSessionToken(
  secret: string,
  ttlSeconds: number = SESSION_TTL_SECONDS,
): Promise<string> {
  const expiresAt = Math.floor(Date.now() / 1000) + ttlSeconds;
  const payload = `${expiresAt}`;
  const key = await getHmacKey(secret);
  const sig = await crypto.subtle.sign("HMAC", key, encoder.encode(payload));
  return `${payload}.${bytesToHex(sig)}`;
}

/**
 * Verifies a signed session token's signature and expiration.
 */
export async function verifySessionToken(
  token: string | undefined | null,
  secret: string,
): Promise<boolean> {
  if (!token || !secret) return false;
  const dotIdx = token.indexOf(".");
  if (dotIdx <= 0) return false;

  const payload = token.slice(0, dotIdx);
  const sigHex = token.slice(dotIdx + 1);
  const expiresAt = Number(payload);
  if (
    !Number.isFinite(expiresAt) ||
    expiresAt < Math.floor(Date.now() / 1000)
  ) {
    return false;
  }

  const sigBytes = hexToBytes(sigHex);
  if (!sigBytes) return false;

  try {
    const key = await getHmacKey(secret);
    return await crypto.subtle.verify(
      "HMAC",
      key,
      sigBytes.buffer as ArrayBuffer,
      encoder.encode(payload),
    );
  } catch {
    return false;
  }
}
