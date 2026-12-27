import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/api/engineer-sync")({
  server: {
    handlers: {
      GET: async ({ request }) => (await import("@/lib/api/engineer.server")).officePhoto(request),
      POST: async ({ request }) => (await import("@/lib/api/engineer.server")).officeSync(request),
    },
  },
});
