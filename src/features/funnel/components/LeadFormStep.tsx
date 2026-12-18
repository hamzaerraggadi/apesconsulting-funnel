'use client';

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { submitLead } from "@/app/actions";
import { Button } from "@/core/components/Button";
import { CITIES, isLanguage, type Language, type LeadErrorCode } from "@/lib/lead";
import { newEventId, newId } from "@/lib/tracking";
import { CONTACT_LANGUAGES } from "../content";
import { funnelPath, useLanguage } from "../language";
import { readAttribution, rememberAttribution, saveLeadSession } from "../session";
import { ErrorNote } from "./ErrorNote";
import { Spinner } from "./Spinner";

type Values = { name: string; phone: string; email: string; city: string };
type FormError = LeadErrorCode | "missing" | "network";

const FIELD =
  "w-full rounded-[10px] border-[1.5px] bg-[#fcfdfe] px-3.5 py-[13px] text-base text-foreground outline-none transition-colors placeholder:text-[#9aa7b2] focus:border-blue";
const LABEL = "mb-[5px] block text-sm font-semibold text-body";

/** Step 1: the form. On success the lead is in GHL and step 2 unlocks. */
export const LeadFormStep = () => {
  const router = useRouter();
  const { lang, t } = useLanguage();
  const [values, setValues] = useState<Values>({ name: "", phone: "", email: "", city: "" });
  /** « Langue de contact »: follows the UI language until the visitor picks one. */
  const [contactLanguage, setContactLanguage] = useState<Language | null>(null);
  const [honeypot, setHoneypot] = useState("");
  const [touched, setTouched] = useState(false);
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = useState<FormError | null>(null);

  // One id pair per form fill, reused on retries so the server posts it once.
  const ids = useRef<{ submissionId: string; eventId: string } | null>(null);
  const locked = useRef(false);

  useEffect(() => {
    rememberAttribution();
  }, []);

  const missing = (key: keyof Values) => touched && !values[key].trim();
  const anyMissing = (Object.keys(values) as (keyof Values)[]).some((k) => !values[k].trim());
  const set = (key: keyof Values) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setValues((v) => ({ ...v, [key]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (locked.current) return; // double click / double submit
    setError(null);
    if (anyMissing) {
      setTouched(true);
      setError("missing");
      return;
    }

    locked.current = true;
    setStatus("sending");
    ids.current ??= { submissionId: newId(), eventId: newEventId() };
    const langue = contactLanguage ?? lang;

    try {
      const result = await submitLead({
        ...ids.current,
        ...values,
        langue,
        uiLanguage: lang,
        attribution: readAttribution(),
        website: honeypot,
      });
      if (result.success) {
        saveLeadSession({
          leadSubmissionId: ids.current.submissionId,
          leadEventId: ids.current.eventId,
          leadTracked: false,
          firstName: result.firstName,
          phone: result.phone,
          email: result.email,
          langue,
        });
        setStatus("sent"); // stays disabled while step 2 loads
        // Query string kept, so utm_* / fbclid are still there for the FR | AR switch.
        router.push(funnelPath(lang, 2) + window.location.search);
        return;
      }
      setError(result.error);
    } catch {
      setError("network");
    }
    locked.current = false;
    setStatus("idle");
  };

  return (
    <section className="mx-auto w-full max-w-[620px] animate-up">
      <h1 className="mt-3.5 mb-2 text-center font-display text-[28px] leading-[1.1] font-extrabold text-balance text-heading sm:text-[36px] rtl:text-[25px] rtl:leading-[1.35] sm:rtl:text-[32px]">
        {t.h1[0]} <em className="text-blue not-italic">{t.h1[1]}</em>
      </h1>
      <p className="mb-4 text-center text-[15.5px] text-muted sm:text-[17px]">{t.sub1}</p>

      <form onSubmit={handleSubmit} noValidate className="card relative p-5">
        <h2 className="mb-1 text-center font-display text-[21px] font-bold text-heading">
          {t.formTitle}
        </h2>
        <p className="mb-3.5 text-center text-sm text-muted">{t.formHint}</p>

        <div className="mb-3">
          <label htmlFor="lead-name" className={LABEL}>{t.name}</label>
          <input
            id="lead-name"
            name="name"
            autoComplete="name"
            required
            placeholder={t.namePlaceholder}
            value={values.name}
            onChange={set("name")}
            aria-invalid={missing("name") || error === "name" || undefined}
            className={`${FIELD} ${missing("name") ? "border-[#e7a9a6]" : "border-field"}`}
          />
        </div>

        <div className="mb-3">
          <label htmlFor="lead-phone" className={LABEL}>{t.phone}</label>
          <input
            id="lead-phone"
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            required
            dir="ltr"
            placeholder="06 00 00 00 00"
            value={values.phone}
            onChange={set("phone")}
            aria-invalid={missing("phone") || error === "phone" || undefined}
            className={`${FIELD} rtl:text-right ${missing("phone") ? "border-[#e7a9a6]" : "border-field"}`}
          />
        </div>

        <div className="mb-3">
          <label htmlFor="lead-email" className={LABEL}>{t.email}</label>
          <input
            id="lead-email"
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            required
            dir="ltr"
            placeholder="vous@exemple.com"
            value={values.email}
            onChange={set("email")}
            aria-invalid={missing("email") || error === "email" || undefined}
            className={`${FIELD} rtl:text-right ${missing("email") ? "border-[#e7a9a6]" : "border-field"}`}
          />
        </div>

        <div className="mb-3">
          <label htmlFor="lead-city" className={LABEL}>{t.city}</label>
          <select
            id="lead-city"
            name="city"
            required
            value={values.city}
            onChange={set("city")}
            aria-invalid={missing("city") || error === "city" || undefined}
            className={`${FIELD} ${missing("city") ? "border-[#e7a9a6]" : "border-field"}`}
          >
            {/* No pre-selected city, so the answer is a real choice. */}
            <option value="" disabled>—</option>
            {CITIES.map((city) => (
              <option key={city} value={city}>{t.cities[city]}</option>
            ))}
          </select>
        </div>

        <div className="mb-4">
          <label htmlFor="lead-langue" className={LABEL}>{t.contactLanguage}</label>
          <select
            id="lead-langue"
            name="langue"
            value={contactLanguage ?? lang}
            onChange={(e) => isLanguage(e.target.value) && setContactLanguage(e.target.value)}
            className={`${FIELD} border-field`}
          >
            {CONTACT_LANGUAGES.map((option) => (
              <option key={option.value} value={option.value} lang={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        {/* Honeypot: invisible to people, tempting to bots. */}
        <div aria-hidden="true" className="pointer-events-none absolute top-0 h-px w-px overflow-hidden opacity-0">
          <label htmlFor="lead-website">Website</label>
          <input
            id="lead-website"
            name="website"
            tabIndex={-1}
            autoComplete="off"
            value={honeypot}
            onChange={(e) => setHoneypot(e.target.value)}
          />
        </div>

        <Button
          type="submit"
          disabled={status !== "idle"}
          aria-busy={status === "sending"}
          className="w-full p-4 text-lg"
        >
          {status !== "idle" && <Spinner />}
          {t.submit}
        </Button>

        <div aria-live="polite">{error && <ErrorNote code={error} />}</div>

        <p className="mt-3 text-center text-[11.5px] text-muted">{t.legal}</p>
      </form>

      <p className="mt-3 mb-[18px] text-center text-[14.5px] font-semibold text-body">
        <span className="text-star">★★★★★</span>{" "}
        <b className="text-heading">{t.trust.rating}</b> · {t.trust.rest}
      </p>
    </section>
  );
};
