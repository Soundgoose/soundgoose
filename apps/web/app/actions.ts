"use server";

import { headers } from "next/headers";
import { validateMusicLink } from "./waitlist/music-link";
import { sendWelcomeArtistEmail } from "./lib/mailer";

export interface WaitlistMetadata {
  artist_name?: string;
  role?: string;
  interest?: string;
  music_link?: string;
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_term?: string;
  utm_content?: string;
  ref?: string;
}

/**
 * Updates the Waitlist list entry's email_status (and optional email_error)
 * attribute in Attio. Silently warns if those custom attributes aren't set up yet.
 */
async function updateWaitlistEmailStatus(
  apiKey: string,
  listIdentifier: string,
  personRecordId: string,
  status: "sent" | "failed" | "skipped",
  errorDetail?: string,
) {
  try {
    const entryValues: Record<string, unknown> = {
      email_status: status,
    };
    if (errorDetail) {
      entryValues.email_error = errorDetail.slice(0, 500);
    }

    const res = await fetch(
      `https://api.attio.com/v2/lists/${encodeURIComponent(listIdentifier)}/entries`,
      {
        method: "PUT",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          data: {
            parent_record_id: personRecordId,
            parent_object: "people",
            entry_values: entryValues,
          },
        }),
      },
    );

    if (!res.ok) {
      const errText = await res.text();
      console.warn(
        `[Attio List] Could not update email_status on list '${listIdentifier}' (${res.status}): ${errText}`,
      );
    }
  } catch (err) {
    console.warn("[Attio List] Failed to update email_status:", err);
  }
}

export async function joinWaitlist(
  email: string,
  metadata?: WaitlistMetadata,
): Promise<{ ok: boolean; alreadyRegistered?: boolean; error?: string }> {
  const trimmedEmail = email.trim();
  if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
    return { ok: false, error: "Please enter a valid email address." };
  }

  const linkValidation = validateMusicLink(metadata?.music_link ?? "");
  if (!linkValidation.ok) {
    return {
      ok: false,
      error: linkValidation.error,
    };
  }
  const trimmedLink = linkValidation.value;

  const apiKey = process.env.ATTIO_API_KEY?.trim();
  if (!apiKey) {
    console.error("Missing ATTIO_API_KEY environment variable");
    return {
      ok: false,
      error: "Waitlist signup is not connected yet. Please try again soon.",
    };
  }

  try {
    // 1. Check if the contact already exists in Attio People
    let isExistingContact = false;
    let existingPersonRecordId: string | null = null;
    try {
      const searchRes = await fetch(
        "https://api.attio.com/v2/objects/people/records/query",
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${apiKey}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            filter: {
              email_addresses: trimmedEmail,
            },
            limit: 1,
          }),
        },
      );

      if (searchRes.ok) {
        const searchData = (await searchRes.json()) as {
          data?: Array<{ id?: { record_id?: string } }>;
        };
        if (searchData.data && searchData.data.length > 0) {
          isExistingContact = true;
          existingPersonRecordId = searchData.data[0]?.id?.record_id ?? null;
        }
      }
    } catch (checkErr) {
      console.warn("Could not check existing contact status:", checkErr);
    }

    // 2. Ensure person record exists in Attio People
    const trimmedArtistName = metadata?.artist_name?.trim();
    const personValues: Record<string, unknown> = {
      email_addresses: [trimmedEmail],
    };

    if (!isExistingContact && trimmedArtistName) {
      const nameParts = trimmedArtistName.split(/\s+/);
      personValues.name = [
        {
          first_name: nameParts[0] || trimmedArtistName,
          last_name: nameParts.slice(1).join(" "),
          full_name: trimmedArtistName,
        },
      ];
    }

    if (!isExistingContact && trimmedLink) {
      personValues.description = `Music/social link: ${trimmedLink}`;
    }

    const personUpsertRes = await fetch(
      "https://api.attio.com/v2/objects/people/records?matching_attribute=email_addresses",
      {
        method: "PUT",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          data: {
            values: personValues,
          },
        }),
      },
    );

    if (!personUpsertRes.ok) {
      const body = await personUpsertRes.text();
      console.error(
        `Attio Person API error (${personUpsertRes.status}):`,
        body,
      );
      return {
        ok: false,
        error: "Could not join the waitlist right now. Please try again.",
      };
    }

    const personData = (await personUpsertRes.json()) as {
      data?: { id?: { record_id?: string } };
    };
    const personRecordId =
      personData?.data?.id?.record_id || existingPersonRecordId;

    if (!personRecordId) {
      console.error("Attio returned no record_id for person:", trimmedEmail);
      return {
        ok: false,
        error: "Could not join the waitlist right now. Please try again.",
      };
    }

    // 3. Capture signup timestamp & Vercel geolocation headers
    const signedUpAt = new Date().toISOString();
    let country: string | null = null;
    let city: string | null = null;
    let region: string | null = null;
    let timezone: string | null = null;

    try {
      const headerList = await headers();
      country = headerList.get("x-vercel-ip-country");
      city = headerList.get("x-vercel-ip-city");
      region = headerList.get("x-vercel-ip-country-region");
      timezone = headerList.get("x-vercel-ip-timezone");
      if (city) {
        city = decodeURIComponent(city);
      }
    } catch (headerErr) {
      console.warn("Could not read incoming headers:", headerErr);
    }

    const entryValues: Record<string, unknown> = {
      signed_up_at: signedUpAt,
    };

    const trimmedRole = metadata?.role?.trim();
    const trimmedInterest = metadata?.interest?.trim();
    if (trimmedArtistName) entryValues.artist_name = trimmedArtistName;
    if (trimmedRole) entryValues.role = trimmedRole;
    if (trimmedInterest) entryValues.interest = trimmedInterest;
    if (trimmedLink) entryValues.music_link = trimmedLink;
    if (metadata?.utm_source) entryValues.utm_source = metadata.utm_source;
    if (metadata?.utm_medium) entryValues.utm_medium = metadata.utm_medium;
    if (metadata?.utm_campaign)
      entryValues.utm_campaign = metadata.utm_campaign;
    if (metadata?.utm_term) entryValues.utm_term = metadata.utm_term;
    if (metadata?.utm_content) entryValues.utm_content = metadata.utm_content;
    if (metadata?.ref) entryValues.referral = metadata.ref;
    if (country) entryValues.country = country;
    if (city) entryValues.city = city;
    if (region) entryValues.region = region;
    if (timezone) entryValues.timezone = timezone;

    // 4. Add/upsert entry into the Attio Waitlist List
    const listIdentifier =
      process.env.ATTIO_WAITLIST_LIST_ID?.trim() ||
      process.env.ATTIO_WAITLIST_LIST_SLUG?.trim() ||
      "waitlist";

    let listRes = await fetch(
      `https://api.attio.com/v2/lists/${encodeURIComponent(listIdentifier)}/entries`,
      {
        method: "PUT",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          data: {
            parent_record_id: personRecordId,
            parent_object: "people",
            entry_values: entryValues,
          },
        }),
      },
    );

    // Fallback: if custom list attributes don't match schema, still upsert into the list
    if (!listRes.ok && Object.keys(entryValues).length > 0) {
      const failedBody = await listRes.text();
      console.warn(
        `Attio list entry with attributes failed on list '${listIdentifier}':`,
        failedBody,
      );

      listRes = await fetch(
        `https://api.attio.com/v2/lists/${encodeURIComponent(listIdentifier)}/entries`,
        {
          method: "PUT",
          headers: {
            Authorization: `Bearer ${apiKey}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            data: {
              parent_record_id: personRecordId,
              parent_object: "people",
              entry_values: {},
            },
          }),
        },
      );
    }

    if (!listRes.ok) {
      const errBody = await listRes.text();
      console.error(`Attio list entry error (${listRes.status}):`, errBody);
      return {
        ok: false,
        error: "Could not join the waitlist right now. Please try again.",
      };
    }

    if (isExistingContact) {
      await updateWaitlistEmailStatus(
        apiKey,
        listIdentifier,
        personRecordId,
        "skipped",
      );
      return { ok: true, alreadyRegistered: true };
    }

    // 5. Send welcome confirmation email for new artist signup & log status in Attio
    try {
      const emailResult = await sendWelcomeArtistEmail(trimmedEmail, {
        artistName: trimmedArtistName || undefined,
        role: trimmedRole || undefined,
        interest: trimmedInterest || undefined,
      });

      await updateWaitlistEmailStatus(
        apiKey,
        listIdentifier,
        personRecordId,
        emailResult.success ? "sent" : "failed",
        emailResult.success ? undefined : emailResult.error,
      );
    } catch (emailErr) {
      console.error("[Waitlist Flow] Unexpected email error:", emailErr);
      await updateWaitlistEmailStatus(
        apiKey,
        listIdentifier,
        personRecordId,
        "failed",
        emailErr instanceof Error ? emailErr.message : String(emailErr),
      );
    }

    return { ok: true, alreadyRegistered: false };
  } catch (err) {
    console.error("Attio request failed:", err);
    return { ok: false, error: "Network error. Please try again." };
  }
}
