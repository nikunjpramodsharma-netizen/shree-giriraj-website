"use client";

import { track } from "@/lib/analytics";

import { useEffect, useRef, useState } from "react";
import { isValidPhone } from "@/lib/lead-guard";
import { useTranslations } from "next-intl";
import { site, waLink } from "@/lib/config";
import { captureAttribution, getAttribution } from "@/lib/attribution";

/**
 * Two ways to get in touch, both explicit about what they do.
 *
 * The old form was a WhatsApp composer wearing a form's clothes: it collected
 * four fields and then opened WhatsApp. That left two gaps.
 *
 * 1. Anyone without WhatsApp, or unwilling to hand over a personal number to
 *    an unknown business, had no route at all.
 * 2. Nothing was ever stored, so no lead could carry a Google click id, and
 *    offline conversion import was impossible.
 *
 * So: one green button that says plainly it opens WhatsApp, and one real form
 * that captures name, phone, email and requirement and posts them to the site.
 * Neither pretends to be the other.
 *
 * LOCALE NOTE: every visible string comes from the translated `leadForm`
 * namespace. Until 10 September 2026 the strings new to this component were
 * English in all four locales, which the owner saw the moment the language
 * switch was used.
 */

type Props = {
  /** Where on the site this instance sits. Recorded with the lead. */
  formLocation: string;
  locale: string;
  /** Show the form expanded rather than behind the second button. */
  defaultOpen?: boolean;
  tone?: "light" | "dark";
  /**
   * Prefill the intent select from a service page. A translation KEY, not a
   * literal, or the prefill would silently fail on every non English locale
   * because the option values are translated.
   */
  presetIntentKey?:
    | "intentBuy"
    | "intentSell"
    | "intentRent"
    | "intentNewProject"
    | "intentInvest"
    | "intentMhada";
  presetArea?: string;
  /** A separate WhatsApp number for the button. Defaults to the main line. */
  whatsappNumber?: string;
};

type State = "idle" | "sending" | "done" | "error" | "unconfigured";

export function ContactCTA({
  formLocation,
  locale,
  defaultOpen = false,
  tone = "dark",
  presetIntentKey,
  presetArea,
  whatsappNumber,
}: Props) {
  const t = useTranslations("leadForm");
  const [open, setOpen] = useState(defaultOpen);
  const [state, setState] = useState<State>("idle");
  const [error, setError] = useState<string | null>(null);
  /** Resend's own reason for a refused send, shown small under the message so the owner can diagnose it. */
  const [reason, setReason] = useState<string | null>(null);

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [intent, setIntent] = useState(t(presetIntentKey ?? "intentBuy"));
  const [area, setArea] = useState(presetArea ?? "");
  const [message, setMessage] = useState("");
  const [company, setCompany] = useState(""); // honeypot

  // When the form appeared, so the server can drop sends too fast for a person.
  const shownAt = useRef<number>(0);

  // First touch attribution has to be captured on arrival, not at submit.
  useEffect(() => {
    captureAttribution();
    shownAt.current = Date.now();
  }, []);

  const intents = [
    t("intentBuy"),
    t("intentSell"),
    t("intentRent"),
    t("intentNewProject"),
    t("intentInvest"),
    t("intentMhada"),
  ];

  const dark = tone === "dark";
  const field = dark
    ? "w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-paper/40 outline-none focus:border-bronze"
    : "w-full rounded-xl border border-line bg-paper-alt px-4 py-3 text-sm text-ink placeholder:text-muted/70 outline-none focus:border-bronze";
  const label = dark ? "text-paper/60" : "text-muted";

  const waMessage =
    `${t("whatsappGreeting")}\n` +
    `${t("whatsappNameLabel")}: ${name || "-"}\n` +
    `${t("whatsappIntentLabel")}: ${intent}\n` +
    `${t("whatsappAreaLabel")}: ${area || "-"}`;

  const started = useRef(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    if (!name.trim() || (!phone.trim() && !email.trim())) {
      setError(t("validation"));
      track("form_field_error", { form_name: "lead_form", form_location: formLocation, field: !name.trim() ? "name" : "phone" });
      return;
    }

    if (phone.trim() && !isValidPhone(phone)) {
      setError(t("phoneInvalid"));
      track("form_field_error", { form_name: "lead_form", form_location: formLocation, field: "phone_format" });
      return;
    }

    setState("sending");
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          phone,
          email,
          intent,
          area,
          message,
          company,
          locale,
          formLocation,
          sourcePage: window.location.pathname,
          elapsedMs: shownAt.current ? Date.now() - shownAt.current : undefined,
          ...getAttribution(),
        }),
      });
      if (res.ok) {
        setState("done");
        // The macro conversion. Only the form's name and place are sent, never
        // the person's details.
        track("form_submit", { form_name: "lead_form", form_location: formLocation, intent, area });
        return;
      }
      const data = await res.json().catch(() => ({}));
      if (data?.error === "invalid_phone") {
        setState("idle");
        setError(t("phoneInvalid"));
        return;
      }
      setState(data?.error === "not_configured" ? "unconfigured" : "error");
      setReason(typeof data?.reason === "string" && data.reason ? data.reason : null);
      track("form_error", { form_name: "lead_form", form_location: formLocation, reason: String(data?.error ?? res.status) });
    } catch {
      setState("error");
      track("form_error", { form_name: "lead_form", form_location: formLocation, reason: "network" });
    }
  }

  if (state === "done") {
    return (
      <div
        className={`rounded-2xl border p-8 ${
          dark ? "border-white/10 bg-white/5" : "border-line bg-paper-alt"
        }`}
      >
        <h3 className={`font-display text-2xl ${dark ? "text-white" : "text-brand-indigo"}`}>
          {t("doneHeading")}
        </h3>
        <p className={`mt-3 text-sm ${dark ? "text-paper/75" : "text-muted"}`}>
          {t("doneBody", { phone: site.phonePrimary })}
        </p>
      </div>
    );
  }

  return (
    <div
      className={`rounded-2xl border p-6 sm:p-8 ${
        dark ? "border-white/10 bg-white/5 backdrop-blur" : "border-line bg-paper-alt"
      }`}
    >
      {/* --- Route one: WhatsApp, labelled as such --- */}
      <a
        href={waLink(waMessage, whatsappNumber)}
        target="_blank"
        rel="noopener"
        className="btn btn-wa w-full justify-center"
      >
        <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 2a10 10 0 0 0-8.7 15l-1.3 5 5.1-1.3A10 10 0 1 0 12 2zm5.8 14.2c-.2.7-1.4 1.3-2 1.4-.5.1-1.1.1-1.8-.1-.4-.1-1-.3-1.7-.6-2.9-1.3-4.8-4.3-5-4.5-.1-.2-1.1-1.5-1.1-2.9s.7-2 .9-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5s.8 2 .9 2.1c.1.1.1.3 0 .5s-.2.4-.3.5l-.4.5c-.1.1-.3.3-.1.6s.6 1.1 1.4 1.8c1 .9 1.8 1.1 2.1 1.3s.4.1.6-.1.7-.8.9-1.1.4-.2.6-.1 1.5.7 1.8.9.4.2.5.3.1.6-.1 1.3z" />
        </svg>
        {t("waButton")}
      </a>
      <p className={`mt-2 text-center text-xs ${label}`}>
        {t("waNote")}
      </p>

      {/* --- Route two: a real form, for everyone else --- */}
      {!open ? (
        <div className="mt-5 border-t border-white/10 pt-5">
          <button
            type="button"
            onClick={() => setOpen(true)}
            className={`btn w-full justify-center ${
              dark
                ? "btn-outline border-paper/40 text-paper"
                : "btn-outline border-brand-indigo text-brand-indigo"
            }`}
          >
            {t("formOpen")}
          </button>
          <p className={`mt-2 text-center text-xs ${label}`}>
            {t("formOpenNote")}
          </p>
        </div>
      ) : (
        <form
          onSubmit={submit}
          onFocusCapture={() => {
            if (!started.current) {
              started.current = true;
              track("form_start", { form_name: "lead_form", form_location: formLocation });
            }
          }}
          className="mt-5 space-y-3.5 border-t border-white/10 pt-5"
        >
          <p className={`text-xs ${label}`}>
            {t("formIntro")}
          </p>

          <input
            className={field}
            placeholder={t("namePlaceholder")}
            value={name}
            onChange={(e) => setName(e.target.value)}
            autoComplete="name"
            required
          />
          <input
            className={field}
            placeholder={t("phonePlaceholder")}
            inputMode="tel"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            autoComplete="tel"
          />
          <input
            className={field}
            placeholder={t("emailPlaceholder")}
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            autoComplete="email"
          />
          <select
            className={field}
            value={intent}
            onChange={(e) => setIntent(e.target.value)}
          >
            {intents.map((i) => (
              <option key={i} value={i} className="bg-brand-indigo-deep">
                {i}
              </option>
            ))}
          </select>
          <input
            className={field}
            placeholder={t("areaPlaceholder")}
            value={area}
            onChange={(e) => setArea(e.target.value)}
          />
          <textarea
            className={field}
            rows={3}
            placeholder={t("messagePlaceholder")}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />

          {/* Honeypot. Hidden from people, tempting to bots. */}
          <input
            type="text"
            name="company"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            className="absolute left-[-9999px] h-0 w-0 opacity-0"
          />

          <button
            type="submit"
            disabled={state === "sending"}
            className="btn btn-bronze w-full justify-center disabled:opacity-60"
          >
            {state === "sending" ? t("sending") : t("sendDetails")}
          </button>

          <div aria-live="polite">
            {error && <p className="text-center text-xs text-red-300">{error}</p>}
            {state === "error" && (
              <p className="text-center text-xs text-red-300">
                {t("failed", { phone: site.phonePrimary, email: site.email })}
                {reason && <span className="mt-1 block text-[0.68rem] text-red-200/80">Mail service said: {reason}</span>}
              </p>
            )}
            {state === "unconfigured" && (
              <p className="text-center text-xs text-red-300">
                {t("unconfigured", { phone: site.phonePrimary, email: site.email })}
              </p>
            )}
          </div>

          <p className={`text-center text-xs ${label}`}>
            {t("privacy")}
          </p>
        </form>
      )}
    </div>
  );
}
