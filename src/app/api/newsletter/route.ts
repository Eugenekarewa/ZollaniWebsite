import { NextResponse } from "next/server";
import { z } from "zod";
import { databaseConfigured, db, ensureNewsletterSubscribersTable } from "@/lib/db";
import { newsletterSubscribers } from "@/lib/db/schema";

const subscriptionSchema = z.object({
  email: z.string().trim().toLowerCase().email().max(254),
  consent: z.literal(true),
});

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Please submit a valid signup form." }, { status: 400 });
  }

  const parsed = subscriptionSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Enter a valid email address and agree to receive updates." },
      { status: 400 },
    );
  }

  if (!databaseConfigured) {
    return NextResponse.json(
      { error: "Newsletter signup is temporarily unavailable. Please try again later." },
      { status: 503 },
    );
  }

  try {
    await ensureNewsletterSubscribersTable();
    await db
      .insert(newsletterSubscribers)
      .values({
        id: crypto.randomUUID(),
        email: parsed.data.email,
      })
      .onConflictDoNothing({ target: newsletterSubscribers.email });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("[Newsletter API] Failed to save subscription:", error);
    return NextResponse.json(
      { error: "We couldn't save your signup. Please try again later." },
      { status: 500 },
    );
  }
}
