import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/api/job-status")({
  server: {
    handlers: {
      POST: async ({ request }) => (await import("@/lib/api/tracking.server")).saveUpdates(request),
    },
  },
});
