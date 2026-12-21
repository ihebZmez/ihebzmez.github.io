"use client";

import { Check, CircleX, LoaderCircle, Send } from "lucide-react";
import { type FormEvent, useId, useState } from "react";

type Provider = "formspree" | "web3forms";
type Status = "idle" | "submitting" | "success" | "error";

const ENDPOINT: Record<Provider, (id: string) => string> = {
  formspree: (id) => `https://formspree.io/f/${encodeURIComponent(id)}`,
  web3forms: () => "https://api.web3forms.com/submit",
};

/**
 * Contact form posting directly to a third-party form service (no backend).
 * Formspree form IDs and Web3Forms access keys are public by design.
 */
export function ContactForm({
  provider,
  formId,
}: {
  provider: Provider;
  formId: string;
}) {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string | null>(null);
  const uid = useId();

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);

    // Honeypot: bots fill hidden fields, humans don't.
    if (data.get("botcheck")) return;

    setStatus("submitting");
    setError(null);

    const payload: Record<string, string> = {
      name: String(data.get("name") ?? "").trim(),
      email: String(data.get("email") ?? "").trim(),
      message: String(data.get("message") ?? "").trim(),
      subject: "New message from ihebzmez.github.io",
    };
    if (provider === "web3forms") payload.access_key = formId;

    try {
      const response = await fetch(ENDPOINT[provider](formId), {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(payload),
      });
      const body = (await response.json().catch(() => null)) as {
        success?: boolean;
        ok?: boolean;
        message?: string;
      } | null;
      const ok =
        response.ok &&
        (provider === "formspree"
          ? body?.ok !== false
          : body?.success !== false);
      if (!ok)
        throw new Error(body?.message || "The message could not be sent.");
      form.reset();
      setStatus("success");
    } catch (err) {
      setStatus("error");
      setError(
        err instanceof Error ? err.message : "The message could not be sent.",
      );
    }
  }

  const field =
    "w-full rounded-xl border border-line bg-ink-800/60 px-4 py-3 text-sm text-fg placeholder:text-muted transition-colors focus:border-accent/60 focus:outline-none";

  return (
    <form
      onSubmit={onSubmit}
      className="card space-y-4 p-6 sm:p-8"
      noValidate={false}
      aria-describedby={`${uid}-status`}
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="mb-2 block text-xs text-fg-soft">Name</span>
          <input
            name="name"
            required
            autoComplete="name"
            maxLength={100}
            className={field}
            placeholder="Your name"
          />
        </label>
        <label className="block">
          <span className="mb-2 block text-xs text-fg-soft">Email</span>
          <input
            name="email"
            type="email"
            required
            autoComplete="email"
            maxLength={200}
            className={field}
            placeholder="you@company.com"
          />
        </label>
      </div>
      <label className="block">
        <span className="mb-2 block text-xs text-fg-soft">Message</span>
        <textarea
          name="message"
          required
          rows={5}
          minLength={10}
          maxLength={5000}
          className={`${field} resize-y`}
          placeholder="Tell me about your project or role…"
        />
      </label>
      <input
        type="checkbox"
        name="botcheck"
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
        aria-hidden="true"
      />

      <div className="flex flex-wrap items-center gap-4 pt-2">
        <button
          type="submit"
          className="btn-primary disabled:opacity-60"
          disabled={status === "submitting"}
        >
          {status === "submitting" ? (
            <>
              Sending{" "}
              <LoaderCircle
                className="h-4 w-4 animate-spin"
                aria-hidden="true"
              />
            </>
          ) : (
            <>
              Send message <Send className="h-4 w-4" aria-hidden="true" />
            </>
          )}
        </button>
        <p
          id={`${uid}-status`}
          role="status"
          aria-live="polite"
          className="text-sm"
        >
          {status === "success" ? (
            <span className="inline-flex items-center gap-1.5 text-accent">
              <Check className="h-4 w-4" aria-hidden="true" /> Thanks — your
              message has been sent.
            </span>
          ) : null}
          {status === "error" ? (
            <span className="inline-flex items-center gap-1.5 text-red-300">
              <CircleX className="h-4 w-4" aria-hidden="true" /> {error}
            </span>
          ) : null}
        </p>
      </div>
    </form>
  );
}
