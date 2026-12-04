"use client";

import { useActionState, useState } from "react";
import { sendContact, type ContactState } from "@/app/actions/contact";
import { contact } from "@/lib/content";
import { Icon } from "./Icon";

const initial: ContactState = { status: "idle" };

const inputCls =
  "mt-1.5 w-full rounded-sm border border-line bg-white px-4 py-3 text-ink outline-none transition placeholder:text-muted/60 focus:border-pine focus:ring-2 focus:ring-pine/20 aria-[invalid=true]:border-red-600";

function Field({
  label,
  name,
  error,
  required,
  children,
}: {
  label: string;
  name: string;
  error?: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={name} className="text-sm font-medium text-ink">
        {label}
        {required && <span className="text-brass"> *</span>}
      </label>
      {children}
      {error && (
        <p id={`${name}-error`} className="mt-1.5 text-sm text-red-700">
          {error}
        </p>
      )}
    </div>
  );
}

export function ContactForm() {
  const [state, action, pending] = useActionState(sendContact, initial);
  const [topic, setTopic] = useState("");
  const isExpert = topic === "Expert witness";

  if (state.status === "success") {
    return (
      <div className="flex h-full flex-col items-center justify-center bg-white p-10 text-center" role="status">
        <span className="grid h-14 w-14 place-items-center rounded-full bg-pine text-white">
          <Icon name="check" className="h-7 w-7" />
        </span>
        <p className="mt-6 font-display text-3xl">Message sent</p>
        <p className="mt-2 text-muted">{state.message}</p>
      </div>
    );
  }

  const v = state.values ?? {};
  const e = state.errors ?? {};
  const err = (k: keyof typeof e) =>
    e[k] ? { "aria-invalid": true, "aria-describedby": `${k}-error` } : {};

  return (
    <form action={action} noValidate className="relative grid gap-5 bg-white p-7 shadow-2xl shadow-black/20 sm:p-10">
      <p className="font-display text-2xl">Send a message</p>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Name" name="name" error={e.name} required>
          <input id="name" name="name" autoComplete="name" defaultValue={v.name} className={inputCls} {...err("name")} />
        </Field>
        <Field label="Email" name="email" error={e.email} required>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            defaultValue={v.email}
            className={inputCls}
            {...err("email")}
          />
        </Field>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Phone" name="phone">
          <input id="phone" name="phone" type="tel" autoComplete="tel" defaultValue={v.phone} className={inputCls} />
        </Field>
        <Field label="Organization / firm" name="organization">
          <input
            id="organization"
            name="organization"
            autoComplete="organization"
            defaultValue={v.organization}
            className={inputCls}
          />
        </Field>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Topic" name="topic" error={e.topic} required>
          <select
            id="topic"
            name="topic"
            value={topic}
            onChange={(ev) => setTopic(ev.target.value)}
            className={inputCls}
            {...err("topic")}
          >
            <option value="" disabled>
              Choose one…
            </option>
            {contact.topics.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </Field>
        <Field label="Timing / deadlines" name="timing">
          <input id="timing" name="timing" placeholder="e.g. report due March" defaultValue={v.timing} className={inputCls} />
        </Field>
      </div>

      {isExpert && (
        <div className="grid gap-5 border-l-2 border-gold bg-paper p-5 sm:grid-cols-2">
          <p className="text-sm text-muted sm:col-span-2">For a conflict check, please list the parties and opposing counsel.</p>
          <Field label="Parties involved" name="parties">
            <input id="parties" name="parties" defaultValue={v.parties} className={inputCls} />
          </Field>
          <Field label="Opposing counsel" name="opposingCounsel">
            <input id="opposingCounsel" name="opposingCounsel" defaultValue={v.opposingCounsel} className={inputCls} />
          </Field>
        </div>
      )}

      <Field label="Message" name="message" error={e.message} required>
        <textarea
          id="message"
          name="message"
          rows={5}
          defaultValue={v.message}
          className={`${inputCls} resize-y`}
          {...err("message")}
        />
      </Field>

      {/* Honeypot */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>
          Website
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <p className="text-xs leading-relaxed text-muted">
        Counsel: please do not include confidential case details in this form. Sending a message does not
        create an engagement.
      </p>

      {state.status === "error" && state.message && (
        <p role="alert" className="rounded-sm bg-red-50 px-4 py-3 text-sm text-red-800">
          {state.message}
        </p>
      )}

      <button
        type="submit"
        disabled={pending}
        className="inline-flex items-center justify-center gap-2 rounded-sm bg-pine px-7 py-3.5 font-semibold text-white transition hover:bg-pine-dark disabled:opacity-60"
      >
        {pending ? "Sending…" : "Send message"}
        {!pending && <Icon name="arrow" className="h-4 w-4" />}
      </button>
    </form>
  );
}
