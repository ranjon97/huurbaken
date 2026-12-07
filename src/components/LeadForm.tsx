"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import type { Dict } from "@/content";
import type { Locale } from "@/lib/i18n";
import { fieldErrors, leadSchema, propertyTypes, type LeadFieldErrors } from "@/lib/lead-schema";

type FormText = Dict["form"];
type Status = "idle" | "sending" | "success";
type Problem = keyof FormText["problems"] | null;

const FIELD_ORDER = ["postcode", "houseNumber", "name", "email", "phone", "propertyType", "message", "consent"] as const;

export function LeadForm({
  locale,
  text,
  privacyHref,
  variant,
}: {
  locale: Locale;
  text: FormText;
  privacyHref: string;
  variant: "compact" | "full";
}) {
  const uid = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const successRef = useRef<HTMLDivElement>(null);
  const startedAt = useRef<number>(0);
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<LeadFieldErrors>({});
  const [problem, setProblem] = useState<Problem>(null);
  const [reference, setReference] = useState("");

  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  const id = (name: string) => `${uid}-${name}`;
  const errorText = (code?: string) => (code ? (text.errors as Record<string, string>)[code] ?? text.errors.required : undefined);

  function focusField(name: string) {
    const el = formRef.current?.elements.namedItem(name);
    if (el instanceof HTMLElement) el.focus();
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;
    const data = new FormData(event.currentTarget);
    const raw = {
      name: String(data.get("name") ?? ""),
      email: String(data.get("email") ?? ""),
      phone: String(data.get("phone") ?? ""),
      postcode: String(data.get("postcode") ?? ""),
      houseNumber: String(data.get("houseNumber") ?? ""),
      propertyType: String(data.get("propertyType") ?? "home"),
      message: String(data.get("message") ?? ""),
      locale,
      consent: data.get("consent") === "on",
      website: String(data.get("website") ?? ""),
      startedAt: startedAt.current || undefined,
    };

    setProblem(null);
    const parsed = leadSchema.safeParse(raw);
    if (!parsed.success) {
      const found = fieldErrors(parsed.error);
      setErrors(found);
      const first = FIELD_ORDER.find((f) => found[f]);
      if (first) focusField(first);
      return;
    }
    setErrors({});
    setStatus("sending");

    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(raw),
      });
      const json = (await res.json().catch(() => ({}))) as { ok?: boolean; id?: string; code?: string; fields?: LeadFieldErrors };
      if (res.ok && json.ok) {
        setReference((json.id ?? "").replace(/-/g, "").slice(0, 8).toUpperCase());
        setStatus("success");
        window.dispatchEvent(new CustomEvent("huurbaken:lead-sent"));
        requestAnimationFrame(() => successRef.current?.focus());
        return;
      }
      setStatus("idle");
      if (res.status === 422 && json.fields) {
        setErrors(json.fields);
        const first = FIELD_ORDER.find((f) => json.fields?.[f]);
        if (first) focusField(first);
      } else if (json.code === "rateLimited") setProblem("rateLimited");
      else if (json.code === "tooFast") setProblem("tooFast");
      else if (json.code === "delivery") setProblem("delivery");
      else setProblem("generic");
    } catch {
      setStatus("idle");
      setProblem("network");
    }
  }

  function reset() {
    formRef.current?.reset();
    startedAt.current = Date.now();
    setErrors({});
    setProblem(null);
    setReference("");
    setStatus("idle");
  }

  if (status === "success") {
    return (
      <div className="form-success" role="status" tabIndex={-1} ref={successRef}>
        <p className="form-success__title">{text.success.title}</p>
        <p>{text.success.text}</p>
        {reference && (
          <p className="form-success__ref">
            {text.success.reference}: <strong>{reference}</strong>
          </p>
        )}
        <button type="button" className="btn btn--ghost btn--small" onClick={reset}>
          {text.success.another}
        </button>
      </div>
    );
  }

  const errorKeys = FIELD_ORDER.filter((f) => errors[f]);

  const field = (
    name: "name" | "email" | "phone" | "postcode" | "houseNumber",
    opts: { type?: string; autoComplete?: string; inputMode?: "tel" | "email" | "text"; hint?: string; required?: boolean },
  ) => {
    const err = errors[name];
    const describedBy = [opts.hint ? id(`${name}-hint`) : null, err ? id(`${name}-error`) : null].filter(Boolean).join(" ") || undefined;
    return (
      <div className="field" data-invalid={err ? "true" : undefined}>
        <label htmlFor={id(name)}>
          {text.labels[name]}
          {opts.hint && name === "phone" ? <span className="field__optional"> ({opts.hint.toLowerCase()})</span> : null}
        </label>
        <input
          id={id(name)}
          name={name}
          type={opts.type ?? "text"}
          autoComplete={opts.autoComplete ?? "off"}
          inputMode={opts.inputMode}
          required={opts.required}
          aria-required={opts.required || undefined}
          aria-invalid={err ? true : undefined}
          aria-describedby={describedBy}
          maxLength={name === "email" ? 200 : name === "phone" ? 30 : 100}
        />
        {opts.hint && name !== "phone" && (
          <p className="field__hint" id={id(`${name}-hint`)}>{opts.hint}</p>
        )}
        {err && (
          <p className="field__error" id={id(`${name}-error`)}>{errorText(err)}</p>
        )}
      </div>
    );
  };

  return (
    <form ref={formRef} className="form" onSubmit={onSubmit} noValidate data-variant={variant}>
      {errorKeys.length > 0 && (
        <div className="form__summary" role="alert">
          <p>{text.errorSummary}</p>
          <ul>
            {errorKeys.map((key) => (
              <li key={key}>
                <a
                  href={`#${id(key)}`}
                  onClick={(e) => {
                    e.preventDefault();
                    focusField(key);
                  }}
                >
                  {key in text.labels ? `${text.labels[key as keyof typeof text.labels]}: ` : ""}
                  {errorText(errors[key])}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
      {problem && (
        <p className="form__problem" role="alert">
          {text.problems[problem]}
        </p>
      )}

      <div className="form__row form__row--address">
        {field("postcode", { autoComplete: "off", hint: text.hints.postcode, required: true })}
        {field("houseNumber", { autoComplete: "off", hint: text.hints.houseNumber, required: true })}
      </div>
      {field("name", { autoComplete: "name", required: true })}
      <div className="form__row">
        {field("email", { type: "email", autoComplete: "email", inputMode: "email", required: true })}
        {field("phone", { type: "tel", autoComplete: "tel", inputMode: "tel", hint: text.hints.phone })}
      </div>

      {variant === "full" && (
        <>
          <div className="field">
            <label htmlFor={id("propertyType")}>{text.labels.propertyType}</label>
            <select id={id("propertyType")} name="propertyType" defaultValue="home">
              {propertyTypes.map((type) => (
                <option key={type} value={type}>
                  {text.propertyTypes[type]}
                </option>
              ))}
            </select>
          </div>
          <div className="field" data-invalid={errors.message ? "true" : undefined}>
            <label htmlFor={id("message")}>{text.labels.message}</label>
            <textarea
              id={id("message")}
              name="message"
              rows={4}
              maxLength={1000}
              aria-describedby={id("message-hint")}
              aria-invalid={errors.message ? true : undefined}
            />
            <p className="field__hint" id={id("message-hint")}>{text.hints.message}</p>
            {errors.message && <p className="field__error">{errorText(errors.message)}</p>}
          </div>
        </>
      )}

      {/* Honeypot: hidden from people and assistive tech; bots tend to fill it. */}
      <div className="hp" aria-hidden="true">
        <label>
          Website
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="field field--consent" data-invalid={errors.consent ? "true" : undefined}>
        <input
          id={id("consent")}
          name="consent"
          type="checkbox"
          aria-invalid={errors.consent ? true : undefined}
          aria-describedby={errors.consent ? id("consent-error") : undefined}
        />
        <label htmlFor={id("consent")}>
          {text.consent.before}
          <Link href={privacyHref} target="_blank">{text.consent.link}</Link>
          {text.consent.after}
        </label>
        {errors.consent && (
          <p className="field__error" id={id("consent-error")}>{errorText(errors.consent)}</p>
        )}
      </div>

      <button type="submit" className="btn btn--ink btn--block" disabled={status === "sending"} aria-busy={status === "sending"}>
        {status === "sending" ? text.sending : text.submit}
      </button>
      <p className="form__note">{text.testNote}</p>
    </form>
  );
}
