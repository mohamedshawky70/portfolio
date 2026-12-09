"use client";

import { Send } from "lucide-react";
import { useState, type FormEvent } from "react";
import { profile } from "@/data/portfolio";

const fieldClass =
  "w-full rounded-xl border border-border bg-background/70 px-4 py-3 text-[0.95rem] text-foreground shadow-inner shadow-black/5 outline-none transition-all duration-300 placeholder:text-muted-foreground/70 hover:border-foreground/25 focus:border-primary focus:ring-4 focus:ring-primary/15";

/**
 * No backend needed: the form composes an email in the visitor's mail app,
 * addressed to Mohamed, with their name, address and message filled in.
 */
export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "opened">("idle");

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();

    const subject = `Portfolio inquiry from ${name}`;
    const body = `${message}\n\n— ${name}\n${email}`;
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setStatus("opened");
  };

  return (
    <form
      onSubmit={onSubmit}
      className="relative flex h-full flex-col gap-5 rounded-3xl border border-border bg-card/70 p-6 shadow-2xl shadow-black/20 backdrop-blur sm:p-8"
    >
      <div>
        <h3 className="text-xl font-bold">Send a message</h3>
        <p className="mt-1 text-sm text-muted-foreground">Write your message here and send it from your email app.</p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className="mb-2 block text-sm font-semibold">
            Name
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            required
            autoComplete="name"
            placeholder="Your name"
            className={fieldClass}
          />
        </div>
        <div>
          <label htmlFor="contact-email" className="mb-2 block text-sm font-semibold">
            Email
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="you@company.com"
            className={fieldClass}
          />
        </div>
      </div>

      <div className="flex flex-1 flex-col">
        <label htmlFor="contact-message" className="mb-2 block text-sm font-semibold">
          Message
        </label>
        <textarea
          id="contact-message"
          name="message"
          required
          rows={6}
          placeholder="Tell me about the role or project…"
          className={`${fieldClass} min-h-40 flex-1 resize-y`}
        />
      </div>

      <button
        type="submit"
        className="group inline-flex items-center justify-center gap-2 rounded-xl bg-primary-strong px-6 py-3.5 font-semibold text-white shadow-lg shadow-primary/30 transition-all duration-300 hover:-translate-y-0.5 hover:bg-primary hover:shadow-primary/45"
      >
        <Send
          className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          aria-hidden="true"
        />
        Send message
      </button>

      <p aria-live="polite" className="min-h-5 text-center text-xs text-muted-foreground">
        {status === "opened" ? (
          <>
            Your email app should open with the message ready. If it doesn&apos;t, write to{" "}
            <a href={`mailto:${profile.email}`} className="font-semibold text-foreground underline underline-offset-4">
              {profile.email}
            </a>
            .
          </>
        ) : (
          "Opens your default email app — nothing is stored on this site."
        )}
      </p>
    </form>
  );
}
