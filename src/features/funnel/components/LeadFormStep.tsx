'use client';

import { useState } from "react";
import { createLead } from "@/app/actions";
import { Button } from "@/core/components/Button";
import { SITE } from "@/lib/site";
import { TRUST } from "../content";

interface LeadFormStepProps {
  /** Called once the lead is safely in GoHighLevel. */
  onSuccess: () => void;
}

const FIELDS = [
  { key: "name", label: "Nom complet", type: "text", placeholder: "Ex: Youssef El Amrani", autoComplete: "name" },
  { key: "email", label: "Email", type: "email", placeholder: "vous@exemple.com", autoComplete: "email" },
  { key: "phone", label: "Téléphone / WhatsApp", type: "tel", placeholder: "+212 6 00 00 00 00", autoComplete: "tel" },
] as const;

type FieldKey = (typeof FIELDS)[number]["key"];

export const LeadFormStep = ({ onSuccess }: LeadFormStepProps) => {
  const [values, setValues] = useState<Record<FieldKey, string>>({ name: "", email: "", phone: "" });
  const [touched, setTouched] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const missing = (key: FieldKey) => touched && !values[key].trim();
  const anyMissing = FIELDS.some((f) => !values[f.key].trim());

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    if (anyMissing) {
      setTouched(true);
      return;
    }

    setIsSubmitting(true);
    try {
      const result = await createLead(values);
      if (result.success) {
        onSuccess();
      } else {
        setError(result.error);
      }
    } catch {
      setError("Connexion impossible. Vérifiez votre réseau et réessayez.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="w-full max-w-[560px] animate-up">
      <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#E4EDF0] bg-white px-3.5 py-[7px] text-[12.5px] font-semibold text-[#2B8FB8]">
        <span className="size-[7px] rounded-full bg-teal" />
        Création d&apos;entreprise au Maroc
      </div>
      <h1 className="mb-4 font-display text-[32px] leading-[1.08] font-extrabold tracking-[-0.02em] text-balance text-navy sm:text-[38px]">
        Créez votre société sans prise de tête.
      </h1>
      <p className="mb-7 text-[17px] leading-[1.55] text-body">
        Laissez vos coordonnées et recevez un{" "}
        <strong className="text-foreground">appel gratuit</strong> avec un expert APES. Bghiti
        tlance charika dyalk? 7na m3ak f kola khotwa, de A à Z.
      </p>

      <form onSubmit={handleSubmit} noValidate className="card p-[26px]">
        {FIELDS.map((field, i) => (
          <div key={field.key} className={i === FIELDS.length - 1 ? "mb-[22px]" : "mb-4"}>
            <label
              htmlFor={`lead-${field.key}`}
              className="mb-[7px] block text-[13px] font-semibold text-[#3A4B59]"
            >
              {field.label}
            </label>
            <input
              id={`lead-${field.key}`}
              name={field.key}
              type={field.type}
              autoComplete={field.autoComplete}
              placeholder={field.placeholder}
              value={values[field.key]}
              onChange={(e) => setValues((v) => ({ ...v, [field.key]: e.target.value }))}
              aria-invalid={missing(field.key) || undefined}
              className={`w-full rounded-xl border-[1.5px] bg-[#FCFDFD] px-4 py-3.5 text-[15.5px] text-foreground outline-none transition-colors placeholder:text-[#A9B4BD] focus:border-sky ${
                missing(field.key) ? "border-[#E7A9A6]" : "border-[#E1E8EC]"
              }`}
            />
          </div>
        ))}

        <Button type="submit" disabled={isSubmitting} className="w-full p-4 text-base">
          {isSubmitting ? "Envoi en cours…" : "Je veux mon appel gratuit →"}
        </Button>

        <div aria-live="polite">
          {touched && anyMissing && (
            <p className="mt-3 text-center text-[13px] text-[#D9534F]">
              Remplissez tous les champs pour continuer 🙏
            </p>
          )}
          {error && (
            <p className="mt-3 text-center text-[13px] text-[#D9534F]">
              {error}{" "}
              <a
                href={SITE.whatsappUrl}
                target="_blank"
                rel="noopener"
                className="font-semibold underline"
              >
                WhatsApp
              </a>
            </p>
          )}
        </div>
      </form>

      <div className="mt-[22px] flex flex-wrap justify-center gap-x-5 gap-y-2.5">
        {TRUST.map((t) => (
          <span key={t} className="inline-flex items-center gap-[7px] text-[13px] font-semibold text-body">
            <span className="text-[15px] text-[#3FB89B]">✓</span>
            {t}
          </span>
        ))}
      </div>
    </section>
  );
};
