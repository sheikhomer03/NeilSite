"use client";

import { useActionState, useState } from "react";
import { sendContact, type ContactState } from "@/app/actions/contact";
import { contact } from "@/lib/content";
import { Icon } from "./Icon";

const initial: ContactState = { status: "idle" };

const inputCls =
  "mt-2 w-full rounded-lg border border-white/12 bg-white/[0.04] px-4 py-3 text-white outline-none transition placeholder:text-white/30 hover:border-white/25 focus:border-white/60 focus:bg-white/[0.07] focus:ring-4 focus:ring-white/10 aria-[invalid=true]:border-red-400 [&>option]:bg-[#141416] [&>option]:text-white";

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
      <label htmlFor={name} className="text-sm font-medium text-white/75">
        {label}
        {required && <span className="text-gold"> *</span>}
      </label>
      {children}
      {error && (
        <p id={`${name}-error`} className="mt-1.5 text-sm text-red-300">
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
      <div
        className="flex h-full flex-col items-center justify-center rounded-2xl border border-white/10 bg-[#141416] p-10 text-center"
        role="status"
      >
        <span className="grid h-14 w-14 place-items-center rounded-full bg-white text-black">
          <Icon name="check" className="h-7 w-7" />
        </span>
        <p className="mt-6 text-3xl font-bold tracking-tight">Message sent</p>
        <p className="mt-2 text-white/60">{state.message}</p>
      </div>
    );
  }

  const v = state.values ?? {};
  const e = state.errors ?? {};
  const err = (k: keyof typeof e) =>
    e[k] ? { "aria-invalid": true, "aria-describedby": `${k}-error` } : {};

  return (
    <form
      action={action}
      noValidate
      className="relative grid gap-5 rounded-2xl border border-white/10 bg-gradient-to-b from-[#18181b] to-[#111113] p-5 shadow-2xl shadow-black/50 sm:p-10"
    >
      <p className="text-2xl font-bold tracking-tight">Send a message</p>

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
        <div className="grid gap-5 rounded-xl border border-white/10 bg-white/[0.03] p-5 sm:grid-cols-2">
          <p className="text-sm text-white/60 sm:col-span-2">For a conflict check, please list the parties and opposing counsel.</p>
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

      <p className="text-xs leading-relaxed text-white/45">
        Counsel: please do not include confidential case details in this form. Sending a message does not
        create an engagement.
      </p>

      {state.status === "error" && state.message && (
        <p role="alert" className="rounded-lg border border-red-400/30 bg-red-500/10 px-4 py-3 text-sm text-red-200">
          {state.message}
        </p>
      )}

      <button
        type="submit"
        disabled={pending}
        className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-8 py-4 sm:w-auto sm:justify-self-start font-semibold text-black shadow-lg shadow-black/30 transition duration-300 hover:bg-gold disabled:opacity-60"
      >
        {pending ? "Sending…" : "Send message"}
        {!pending && <Icon name="arrow" className="h-4 w-4 transition group-hover:translate-x-1" />}
      </button>
    </form>
  );
}
