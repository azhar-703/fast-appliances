// TEMPORARY page: /gmail-check shows whether Gmail accepts the app password saved in Hostinger.
// Not linked anywhere and hidden from search engines. Remove once the Gmail question is settled.
import { createFileRoute } from "@tanstack/react-router";
import { checkGmailLogin } from "@/lib/api/gmail-check.functions";

export const Route = createFileRoute("/gmail-check")({
  head: () => ({
    meta: [{ title: "Gmail sign-in check" }, { name: "robots", content: "noindex, nofollow" }],
  }),
  loader: () => checkGmailLogin(),
  component: GmailCheckPage,
});

function GmailCheckPage() {
  const r = Route.useLoaderData();
  return (
    <main style={{ padding: 32, fontFamily: "Arial, sans-serif", maxWidth: 640 }}>
      <h1 style={{ fontSize: 24, marginBottom: 16 }}>Gmail sign-in check</h1>
      <p id="gmail-result" style={{ fontSize: 20, fontWeight: 700, color: r.ok ? "#15803d" : "#b91c1c" }}>
        {r.ok ? "ACCEPTED: Gmail signed in with the saved app password." : "NOT ACCEPTED"}
      </p>
      <p>Gmail account: {r.user}</p>
      <p>Saved password length: {r.passwordLength} characters (an app password is 16)</p>
      {r.error && (
        <pre style={{ whiteSpace: "pre-wrap", background: "#f4f4f5", padding: 12, borderRadius: 8 }}>{r.error}</pre>
      )}
      <p style={{ color: "#71717a", fontSize: 13 }}>Checked at {r.checkedAt}. Nothing was sent.</p>
    </main>
  );
}
