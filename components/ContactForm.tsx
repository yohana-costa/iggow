"use client";

import { useState, type FormEvent } from "react";
import type { Dictionary } from "@/lib/dictionary";
import type { Locale } from "@/lib/i18n";

type Status = "idle" | "sending" | "sent" | "error";

export function ContactForm({ lang, copy, email }: { lang: Locale; copy: Dictionary["contact"]; email: string }) {
  const [scopes, setScopes] = useState<string[]>([]);
  const [status, setStatus] = useState<Status>("idle");

  function toggle(scope: string) {
    setScopes((current) => (current.includes(scope) ? current.filter((s) => s !== scope) : [...current, scope]));
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, scopes, lang }),
      });
      if (!res.ok) throw new Error(String(res.status));
      form.reset();
      setScopes([]);
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  const f = copy.fields;

  return (
    <form className="contact-form" onSubmit={onSubmit} noValidate={false}>
      <div className="field">
        <label htmlFor="name">{f.name}</label>
        <input id="name" name="name" type="text" placeholder={f.namePh} autoComplete="name" required maxLength={120} />
      </div>
      <div className="field">
        <label htmlFor="email">{f.email}</label>
        <input id="email" name="email" type="email" placeholder={f.emailPh} autoComplete="email" required maxLength={160} />
      </div>
      <div className="field">
        <label htmlFor="company">{f.company}</label>
        <input id="company" name="company" type="text" placeholder={f.companyPh} autoComplete="organization" maxLength={160} />
      </div>

      <fieldset className="field">
        <legend>{f.scope}</legend>
        <div className="filters filters--wrap">
          {copy.scopes.map((scope) => (
            <button key={scope} type="button" className="chip" aria-pressed={scopes.includes(scope)} onClick={() => toggle(scope)}>
              {scope}
            </button>
          ))}
        </div>
      </fieldset>

      <div className="field">
        <label htmlFor="briefing">{f.briefing}</label>
        <textarea id="briefing" name="briefing" rows={5} placeholder={f.briefingPh} required maxLength={5000} />
      </div>

      {/* Honeypot: bots fill it, people never see it. */}
      <input className="hp" type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />

      <div className="form-footer">
        <button className="cta" type="submit" disabled={status === "sending"}>
          {status === "sending" ? copy.sending : copy.submit} <span aria-hidden="true">→</span>
        </button>
        <p className="form-status" role="status" aria-live="polite">
          {status === "sent" && copy.success}
          {status === "error" && (
            <>
              {copy.error} <a href={`mailto:${email}`}>{email}</a>.
            </>
          )}
        </p>
      </div>
    </form>
  );
}
