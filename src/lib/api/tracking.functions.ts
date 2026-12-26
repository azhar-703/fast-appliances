import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

export type Stage = "received" | "booked" | "on_the_way" | "waiting_part" | "part_here" | "finished" | "cancelled";
export type TrackResult =
  | { ok: true; ref: string; appliance: string; stage: Stage; visitDate: string | null; visitTime: string | null; partDue: string | null; updated: string | null }
  | { ok: false; error: "not_found" | "too_many" | "unavailable" };

// Looks up a repair by job reference and postcode. A wrong reference and a wrong postcode get
// the same answer, and no name, address or phone number is ever sent back.
export const trackJob = createServerFn({ method: "POST" })
  .inputValidator(z.object({ ref: z.string().min(1).max(20), postcode: z.string().min(1).max(12) }))
  .handler(async ({ data }): Promise<TrackResult> => {
    const { findJob } = await import("./tracking.server");
    const { getRequestHeader } = await import("@tanstack/react-start/server");
    return findJob(data.ref, data.postcode, getRequestHeader("x-forwarded-for")?.split(",")[0].trim() || "unknown");
  });
