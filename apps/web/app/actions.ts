"use server";

export interface WaitlistMetadata {
  artist_name?: string;
  music_link?: string;
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_term?: string;
  utm_content?: string;
  ref?: string;
}

export async function joinWaitlist(
  email: string,
  metadata?: WaitlistMetadata,
): Promise<{ ok: boolean; alreadyRegistered?: boolean; error?: string }> {
  const trimmedEmail = email.trim();
  if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
    return { ok: false, error: "Please enter a valid email address." };
  }

  const trimmedLink = metadata?.music_link?.trim();
  if (trimmedLink && !/^https?:\/\/\S+$/i.test(trimmedLink)) {
    return {
      ok: false,
      error: "Please include https:// in your music or social link.",
    };
  }

  const backendUrl = process.env.BACKEND_API_URL?.trim().replace(/\/+$/, "");
  if (!backendUrl) {
    return {
      ok: false,
      error: "Waitlist signup is not connected yet. Please try again soon.",
    };
  }

  const sanitizedMetadata: WaitlistMetadata = {
    ...(metadata ?? {}),
    ...(metadata?.artist_name?.trim()
      ? { artist_name: metadata.artist_name.trim() }
      : {}),
    ...(trimmedLink ? { music_link: trimmedLink } : {}),
  };

  try {
    const res = await fetch(`${backendUrl}/waitlist`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email: trimmedEmail,
        metadata: sanitizedMetadata,
      }),
    });

    if (!res.ok) {
      return {
        ok: false,
        error: "Could not join the waitlist right now. Please try again.",
      };
    }

    const data = (await res.json().catch(() => ({}))) as {
      alreadyRegistered?: boolean;
    };

    return { ok: true, alreadyRegistered: Boolean(data.alreadyRegistered) };
  } catch (err) {
    console.error("Waitlist backend request failed:", err);
    return { ok: false, error: "Network error. Please try again." };
  }
}
