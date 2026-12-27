import Anthropic from "@anthropic-ai/sdk";
import { zodOutputFormat } from "@anthropic-ai/sdk/helpers/zod";
import { z } from "zod";

const Plate = z.object({
  make: z.string().describe("Brand on the plate. Empty if it can't be read."),
  model: z.string().describe("Model number exactly as printed. Empty if it can't be read with certainty."),
  serial: z.string().describe("Serial number exactly as printed. Empty if it can't be read with certainty."),
});
export type RatingPlate = z.infer<typeof Plate>;

const PROMPT = `This photo should show the rating plate of a household appliance in the UK. Read the make, the model number and the serial number.

An engineer orders parts from these, so a wrong character is worse than a blank. Copy each number exactly as printed, and leave a field empty if any of its characters are unclear or cut off.

- Bosch, Siemens and Neff: the model number is the E-Nr, including the part after the slash. The serial number is the FD number and any number after it, or the one marked S/N.
- Hotpoint, Indesit and Whirlpool: the model is beside "Mod" or "Model", and the serial beside "S/N" or "Serial". The industrial or product code is neither.
- Don't give voltages, wattages, capacities, approval numbers or barcodes as either number.`;

export const plateReaderOn = () => !!process.env.ANTHROPIC_API_KEY;

// Reads one photo. Only the photo is sent: no customer, address or job details.
export async function readRatingPlate(jpeg: string): Promise<RatingPlate | null> {
  const client = new Anthropic({ timeout: 25_000, maxRetries: 1 });
  try {
    const response = await client.beta.messages.parse({
      model: "claude-opus-5-6",
      max_tokens: 4000,
      betas: ["server-side-fallback-2026-07-01"],
      fallbacks: "default",
      output_config: { effort: "low", format: zodOutputFormat(Plate) },
      messages: [{ role: "user", content: [{ type: "image", source: { type: "base64", media_type: "image/jpeg", data: jpeg } }, { type: "text", text: PROMPT }] }],
    });
    if (response.stop_reason !== "end_turn" || !response.parsed_output) return null;
    const { make, model, serial } = response.parsed_output;
    const tidy = (s: string, max: number) => s.replace(/\s+/g, " ").trim().slice(0, max);
    return { make: tidy(make, 30), model: tidy(model, 45), serial: tidy(serial, 60) };
  } catch (e) {
    if (e instanceof Anthropic.AuthenticationError) console.error("[rating plate] the ANTHROPIC_API_KEY is not accepted");
    else if (e instanceof Anthropic.RateLimitError) console.error("[rating plate] too many requests");
    else if (e instanceof Anthropic.APIConnectionError) console.error("[rating plate] could not connect");
    else if (e instanceof Anthropic.APIError) console.error("[rating plate] failed:", e.status, e.message);
    else console.error("[rating plate] unreadable answer:", e instanceof Error ? e.message : e);
    return null;
  }
}
