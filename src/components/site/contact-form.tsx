"use client";

import { useActionState, useEffect, useRef } from "react";
import { sendMessage, type ContactState } from "@/app/actions/contact";
import { TOPICS } from "@/content/topics";

const initial: ContactState = { status: "idle" };

export function ContactForm() {
  const [state, action, pending] = useActionState(sendMessage, initial);
  const form = useRef<HTMLFormElement>(null);
  const done = useRef<HTMLDivElement>(null);
  const { errors, values } = state;

  // Take the visitor to what changed: the first mistake, or the confirmation.
  useEffect(() => {
    if (state.status === "invalid") form.current?.querySelector<HTMLElement>("[aria-invalid=true]")?.focus();
    if (state.status === "sent") done.current?.focus();
  }, [state]);

  if (state.status === "sent") {
    return (
      <div ref={done} tabIndex={-1} role="status" className="rounded-xl border border-line bg-raised p-8 outline-none">
        <h2 className="display-sm text-2xl">Message sent</h2>
        <p className="mt-2 text-muted">Thank you. I will reply to the email address you gave.</p>
      </div>
    );
  }

  const field = (name: keyof NonNullable<ContactState["values"]>) => ({
    id: `contact-${name}`,
    name,
    defaultValue: values?.[name] ?? "",
    "aria-invalid": errors?.[name] ? true : undefined,
    "aria-describedby": errors?.[name] ? `contact-${name}-error` : undefined,
    className: "field",
  });
  const problem = (name: string) =>
    errors?.[name] && (
      <p id={`contact-${name}-error`} className="mt-1.5 text-sm font-medium text-red">{errors[name]}</p>
    );

  return (
    <form
      ref={form}
      action={action}
      noValidate
      className="relative grid gap-5"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className="mb-1.5 block font-semibold text-strong">Your name</label>
          <input {...field("name")} autoComplete="name" maxLength={100} />
          {problem("name")}
        </div>
        <div>
          <label htmlFor="contact-email" className="mb-1.5 block font-semibold text-strong">Email</label>
          <input {...field("email")} type="email" autoComplete="email" maxLength={200} />
          {problem("email")}
        </div>
      </div>
      <div>
        <label htmlFor="contact-topic" className="mb-1.5 block font-semibold text-strong">What is it about?</label>
        <select key={values?.topic} {...field("topic")}>
          <option value="" disabled>Choose one</option>
          {TOPICS.map((topic) => <option key={topic}>{topic}</option>)}
        </select>
        {problem("topic")}
      </div>
      <div>
        <label htmlFor="contact-body" className="mb-1.5 block font-semibold text-strong">Message</label>
        <textarea {...field("body")} rows={6} maxLength={4000} />
        {problem("body")}
      </div>
      <div className="absolute -left-[9999px]" aria-hidden="true">
        <label htmlFor="company_site">Leave this empty</label>
        <input id="company_site" name="company_site" tabIndex={-1} autoComplete="off" />
      </div>
      <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
        <button type="submit" className="btn btn-primary" disabled={pending}>
          {pending ? "Sending" : "Send message"}
        </button>
        <p role="alert" className="font-medium text-red">{state.status === "failed" ? state.message : ""}</p>
      </div>
    </form>
  );
}
