import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/api/engineer")({
  server: {
    handlers: {
      GET: async ({ request }) => (await import("@/lib/api/engineer.server")).getDiary(request),
      POST: async ({ request }) => (await import("@/lib/api/engineer.server")).engineerAction(request),
    },
  },
});
