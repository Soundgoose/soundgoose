"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import {
  createSessionToken,
  getGatewayConfig,
  sanitizeNextPath,
  SESSION_TTL_SECONDS,
  verifyPasscode,
} from "../lib/gateway";

export interface UnlockState {
  error?: string;
}

export async function unlockGateway(
  _prevState: UnlockState,
  formData: FormData,
): Promise<UnlockState> {
  const config = getGatewayConfig();
  const nextPath = sanitizeNextPath(String(formData.get("next") ?? "/"));

  if (!config.enabled) {
    redirect(nextPath);
  }

  const input = String(formData.get("passcode") ?? "").trim();
  if (!input) {
    return { error: "Please enter the team passcode." };
  }

  const ok = await verifyPasscode(input, config.passcode);
  if (!ok) {
    return { error: "Incorrect passcode. Please try again." };
  }

  const token = await createSessionToken(
    config.signingSecret,
    SESSION_TTL_SECONDS,
  );
  const cookieStore = await cookies();
  cookieStore.set(config.cookieName, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: SESSION_TTL_SECONDS,
  });

  redirect(nextPath);
}

export async function lockGateway(): Promise<void> {
  const config = getGatewayConfig();
  const cookieStore = await cookies();
  cookieStore.delete(config.cookieName);
  redirect("/access");
}
