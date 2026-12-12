import { desc } from "drizzle-orm";
import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import {
  databaseConfigured,
  db,
  ensureNewsletterSubscribersTable,
} from "@/lib/db";
import { newsletterSubscribers } from "@/lib/db/schema";

const ADMIN_EMAIL = "eugenekarewa223@gmail.com";

function csvCell(value: string) {
  return `"${value.replace(/"/g, '""')}"`;
}

export async function GET() {
  const session = await getSession();
  if (!session?.user || session.user.email.toLowerCase() !== ADMIN_EMAIL) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  if (!databaseConfigured) {
    return NextResponse.json({ error: "Database is not configured." }, { status: 503 });
  }

  try {
    await ensureNewsletterSubscribersTable();
    const subscribers = await db
      .select({
        email: newsletterSubscribers.email,
        consentedAt: newsletterSubscribers.consentedAt,
      })
      .from(newsletterSubscribers)
      .orderBy(desc(newsletterSubscribers.consentedAt));

    const rows = [
      "email,consented_at",
      ...subscribers.map((subscriber) =>
        [
          csvCell(subscriber.email),
          csvCell(new Date(subscriber.consentedAt).toISOString()),
        ].join(","),
      ),
    ];

    return new Response(`${rows.join("\r\n")}\r\n`, {
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": 'attachment; filename="newsletter-subscribers.csv"',
        "Cache-Control": "no-store",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch (error) {
    console.error("[Admin Newsletter] Failed to export subscribers:", error);
    return NextResponse.json(
      { error: "Could not export subscribers. Check the PostgreSQL connection." },
      { status: 500 },
    );
  }
}
