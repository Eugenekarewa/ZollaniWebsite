"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";

type SubmissionStatus = "idle" | "submitting" | "success" | "error";

export const NewsletterSignup = () => {
  const [status, setStatus] = useState<SubmissionStatus>("idle");
  const [message, setMessage] = useState("");

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus("submitting");
    setMessage("");

    const form = event.currentTarget;
    const formData = new FormData(form);

    try {
      const response = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: formData.get("email"),
          consent: formData.get("consent") === "on",
        }),
      });
      const result = (await response.json()) as { error?: string };

      if (!response.ok) {
        throw new Error(result.error || "We couldn't save your signup. Please try again.");
      }

      form.reset();
      setStatus("success");
      setMessage("Thanks — your email has been added to our updates list.");
    } catch (error) {
      setStatus("error");
      setMessage(
        error instanceof Error ? error.message : "We couldn't save your signup. Please try again.",
      );
    }
  };

  return (
    <form onSubmit={handleSubmit} className="w-full space-y-3">
      <div className="flex flex-col gap-2 sm:flex-row">
        <label htmlFor="newsletter-email" className="sr-only">
          Email address
        </label>
        <input
          id="newsletter-email"
          name="email"
          type="email"
          autoComplete="email"
          maxLength={254}
          required
          placeholder="Your email address"
          className="min-w-0 flex-1 rounded-xl border border-white/20 bg-white px-4 py-3 text-sm text-brand-dark placeholder:text-brand-muted focus:border-teal-brand focus:outline-none focus:ring-2 focus:ring-teal-light/40"
        />
        <button
          type="submit"
          disabled={status === "submitting"}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-coral-brand px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-coral-hover disabled:cursor-wait disabled:opacity-70"
        >
          {status === "submitting" ? "Saving..." : "Sign me up"}
          {status === "success" ? (
            <CheckCircle2 className="h-4 w-4" />
          ) : (
            <ArrowRight className="h-4 w-4" />
          )}
        </button>
      </div>

      <label className="flex items-start gap-2 text-xs leading-5 text-cream-bg/75">
        <input
          type="checkbox"
          name="consent"
          required
          className="mt-1 h-3.5 w-3.5 shrink-0 accent-coral-brand"
        />
        <span>I agree to receive occasional service and product updates from Zollani Tech.</span>
      </label>

      <p className="text-xs leading-5 text-cream-bg/60">
        Signups are saved for future campaigns; email updates aren’t being sent yet.{" "}
        <Link href="/contact" className="underline underline-offset-2 hover:text-white">
          Contact us to request removal.
        </Link>
      </p>

      {message && (
        <p
          role={status === "error" ? "alert" : "status"}
          aria-live={status === "error" ? "assertive" : "polite"}
          className={`text-sm ${
            status === "error" ? "text-red-200" : "text-teal-light"
          }`}
        >
          {message}
        </p>
      )}
    </form>
  );
};
