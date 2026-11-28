"use client";

import { useState, type FormEvent } from "react";
import { whatsappHref } from "@/lib/site";

const roles = ["Landlord", "Property manager or agent", "Tenant", "Other"];

const field =
  "mt-1.5 block w-full rounded-lg bg-white px-3 py-2.5 text-[0.9375rem] text-ink shadow-[0_1px_2px_rgba(14,21,18,0.04)] ring-1 ring-line-strong ring-inset placeholder:text-faint focus:ring-2 focus:ring-brand focus:outline-none";

export function ContactForm() {
  const [error, setError] = useState("");

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const role = String(data.get("role") ?? "");
    const units = String(data.get("units") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();
    if (!name) {
      setError("Enter your name so we know who we're talking to.");
      return;
    }
    setError("");
    const text = [
      `Hi HomeLink, I'm ${name} (${role.toLowerCase()}).`,
      units && `I have ${units} units.`,
      message,
    ]
      .filter(Boolean)
      .join(" ");
    window.open(whatsappHref(text), "_blank", "noopener");
  }

  return (
    <form onSubmit={onSubmit} noValidate className="rounded-xl bg-white p-6 ring-1 ring-line sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block text-[0.875rem] font-medium sm:col-span-2">
          Your name
          <input name="name" autoComplete="name" className={field} aria-invalid={error ? true : undefined} />
        </label>
        <label className="block text-[0.875rem] font-medium">
          I am a
          <select name="role" defaultValue={roles[0]} className={field}>
            {roles.map((r) => (
              <option key={r}>{r}</option>
            ))}
          </select>
        </label>
        <label className="block text-[0.875rem] font-medium">
          Number of units <span className="font-normal text-muted">(optional)</span>
          <input name="units" inputMode="numeric" className={field} placeholder="e.g. 12" />
        </label>
        <label className="block text-[0.875rem] font-medium sm:col-span-2">
          How can we help? <span className="font-normal text-muted">(optional)</span>
          <textarea name="message" rows={4} className={field} />
        </label>
      </div>
      {error && (
        <p role="alert" className="mt-4 text-[0.875rem] font-medium text-red-700">
          {error}
        </p>
      )}
      <button
        type="submit"
        className="mt-6 inline-flex h-10 w-full items-center justify-center rounded-lg bg-ink px-4 text-[0.875rem] font-medium text-white hover:bg-ink-2 sm:w-auto"
      >
        Send on WhatsApp
      </button>
      <p className="mt-3 text-[0.8125rem] text-muted">This opens WhatsApp with your message ready to send.</p>
    </form>
  );
}
