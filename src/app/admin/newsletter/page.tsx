import { desc } from "drizzle-orm";
import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import {
  databaseConfigured,
  db,
  ensureNewsletterSubscribersTable,
} from "@/lib/db";
import { newsletterSubscribers } from "@/lib/db/schema";

const ADMIN_EMAIL = "eugenekarewa223@gmail.com";

export default async function AdminNewsletterPage() {
  const session = await getSession();
  if (!session?.user || session.user.email.toLowerCase() !== ADMIN_EMAIL) {
    redirect("/admin/login");
  }

  let subscribers: Array<{ email: string; consentedAt: Date }> = [];
  let loadError: "database-unavailable" | "query-failed" | null = null;

  if (!databaseConfigured) {
    loadError = "database-unavailable";
  } else {
    try {
      await ensureNewsletterSubscribersTable();
      subscribers = await db
        .select({
          email: newsletterSubscribers.email,
          consentedAt: newsletterSubscribers.consentedAt,
        })
        .from(newsletterSubscribers)
        .orderBy(desc(newsletterSubscribers.consentedAt));
    } catch (error) {
      console.error("[Admin Newsletter] Failed to load subscribers:", error);
      loadError = "query-failed";
    }
  }

  return (
    <main className="surface-grid min-h-screen bg-cream-bg px-4 py-12 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-teal-brand">
              Zollani / Admin
            </p>
            <h1 className="mt-2 text-4xl font-black text-brand-dark">Newsletter subscribers</h1>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-brand-muted">
              View people who opted in to service updates. Newsletter emails are not being sent yet.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            {!loadError && (
              <a
                href="/api/admin/newsletter/export"
                className="rounded-xl bg-teal-brand px-4 py-3 text-sm font-bold text-white"
              >
                Download CSV
              </a>
            )}
            <a
              href="/admin/about"
              className="rounded-xl border border-cream-border bg-white px-4 py-3 text-sm font-bold text-brand-dark"
            >
              Admin home
            </a>
          </div>
        </div>

        <section className="mt-8 rounded-3xl border border-cream-border bg-white p-6 shadow-sm sm:p-8">
          {loadError ? (
            <p role="alert" className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
              {loadError === "database-unavailable"
                ? "The database is not configured in this environment, so subscriber data cannot be loaded."
                : "Subscribers could not be loaded. Check the PostgreSQL connection and try again."}
            </p>
          ) : subscribers.length === 0 ? (
            <p className="text-sm text-brand-muted">No newsletter signups yet.</p>
          ) : (
            <>
              <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                <h2 className="text-lg font-black text-brand-dark">
                  Subscribers <span className="text-brand-muted">({subscribers.length})</span>
                </h2>
                <p className="text-xs text-brand-muted">Newest signups first</p>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[32rem] text-left text-sm">
                  <thead>
                    <tr className="border-b border-cream-border text-xs uppercase tracking-wide text-brand-muted">
                      <th scope="col" className="px-3 py-3 font-bold">Email address</th>
                      <th scope="col" className="px-3 py-3 font-bold">Consent date</th>
                    </tr>
                  </thead>
                  <tbody>
                    {subscribers.map((subscriber) => (
                      <tr key={subscriber.email} className="border-b border-cream-border/70 last:border-0">
                        <td className="px-3 py-4 font-semibold text-brand-dark">{subscriber.email}</td>
                        <td className="px-3 py-4 text-brand-slate">
                          {new Date(subscriber.consentedAt).toLocaleString()}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          )}
        </section>
      </div>
    </main>
  );
}
