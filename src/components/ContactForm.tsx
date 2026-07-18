"use client";

import { useState } from "react";
import { site } from "@/lib/site";

const field =
  "w-full border border-line bg-paper px-4 py-3 text-base text-ink outline-none transition-colors focus:border-accent focus:ring-1 focus:ring-accent";

/**
 * No backend is wired yet — submission opens the user's mail client.
 * Swap `onSubmit` for a POST to the chosen CRM/endpoint once decided.
 */
export function ContactForm() {
  const [sent, setSent] = useState(false);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const body = [
      `Name: ${data.get("name")}`,
      `Company: ${data.get("company")}`,
      `Email: ${data.get("email")}`,
      "",
      String(data.get("message") ?? ""),
    ].join("\n");

    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(
      `Enquiry from ${data.get("name")}`
    )}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="text-eyebrow text-accent-deep">
            Name
          </label>
          <input id="name" name="name" required className={`mt-2 ${field}`} />
        </div>
        <div>
          <label htmlFor="company" className="text-eyebrow text-accent-deep">
            Company
          </label>
          <input id="company" name="company" className={`mt-2 ${field}`} />
        </div>
      </div>
      <div>
        <label htmlFor="email" className="text-eyebrow text-accent-deep">
          Work email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          className={`mt-2 ${field}`}
        />
      </div>
      <div>
        <label htmlFor="message" className="text-eyebrow text-accent-deep">
          What are you trying to decide?
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          className={`mt-2 ${field} resize-y`}
        />
      </div>
      <button
        type="submit"
        className="border border-accent bg-accent px-5 py-3.5 text-base text-ink transition-colors hover:bg-transparent hover:border-accent-deep hover:text-accent-deep"
      >
        Send enquiry
      </button>
      {sent && (
        <p role="status" className="text-base text-muted">
          Your mail client should have opened. If not, write to us directly at{" "}
          {site.email}.
        </p>
      )}
    </form>
  );
}
