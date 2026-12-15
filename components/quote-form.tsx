"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  Check,
  CheckCircle2,
  ChevronDown,
  LoaderCircle,
  Mail,
  MapPin,
  Phone,
  Sparkles,
} from "lucide-react";
import { services, site } from "@/lib/site";
import { ServiceGlyph } from "@/components/ui/service-glyph";

type FormValues = {
  service: string;
  bedrooms: string;
  bathrooms: string;
  condition: string;
  frequency: string;
  name: string;
  email: string;
  phone: string;
  zip: string;
  notes: string;
};

type FormErrors = Partial<Record<keyof FormValues, string>>;

const basePrices: Record<string, number> = {
  "home-cleaning": 139,
  "deep-cleaning": 249,
  "move-in-move-out": 329,
  "vacation-rental": 159,
  "kitchen-bath-detailing": 109,
};

const frequencyLabels = [
  { value: "weekly", label: "Weekly", note: "Save 15%" },
  { value: "biweekly", label: "Every 2 weeks", note: "Save 10%" },
  { value: "monthly", label: "Monthly", note: "Save 5%" },
  { value: "one-time", label: "One-time", note: "No commitment" },
];

const conditionLabels = [
  { value: "maintained", label: "Maintained", note: "Generally tidy" },
  { value: "lived-in", label: "Lived in", note: "A little buildup" },
  { value: "needs-love", label: "Needs some love", note: "Extra detail needed" },
];

function roundPrice(value: number) {
  return Math.round(value / 5) * 5;
}

function getEstimate(values: FormValues) {
  const service = services.find((item) => item.slug === values.service);
  if (!service) return null;
  if (service.startingPrice === "Custom") return null;

  const base = basePrices[service.slug] ?? Number(service.startingPrice.replace(/\D/g, ""));
  const sizeAdjust =
    Math.max(0, Number(values.bedrooms) - 1) * 24 +
    Math.max(0, Number(values.bathrooms) - 1) * 28;

  const conditionMultiplier =
    values.condition === "needs-love"
      ? 1.18
      : values.condition === "lived-in"
        ? 1.08
        : 1;

  const frequencyDiscount =
    values.frequency === "weekly"
      ? 0.85
      : values.frequency === "biweekly"
        ? 0.9
        : values.frequency === "monthly"
          ? 0.95
          : 1;

  const recurring =
    values.service === "home-cleaning" &&
    values.frequency !== "one-time";
  const low = roundPrice(
    (base + sizeAdjust) * conditionMultiplier * (recurring ? frequencyDiscount : 1),
  );
  const high = roundPrice(low * (values.condition === "needs-love" ? 1.3 : 1.22));

  return { low, high };
}

export function QuoteForm({ initialService }: { initialService?: string }) {
  const allowedInitial = services.some(
    (service) => service.slug === initialService,
  )
    ? initialService!
    : "home-cleaning";
  const [values, setValues] = useState<FormValues>({
    service: allowedInitial,
    bedrooms: "2",
    bathrooms: "1",
    condition: "maintained",
    frequency: "biweekly",
    name: "",
    email: "",
    phone: "",
    zip: "",
    notes: "",
  });
  const [step, setStep] = useState(1);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const previousStep = useRef(step);
  const estimate = useMemo(() => getEstimate(values), [values]);
  const selectedService = services.find(
    (service) => service.slug === values.service,
  );
  const totalSteps = 3;

  // Static deployments (GitHub Pages) do not have server-side search params.
  // Read the service from the URL after hydration so deep links still preselect it.
  useEffect(() => {
    if (initialService) return;
    const queryService = new URLSearchParams(window.location.search).get(
      "service",
    );
    if (
      !queryService ||
      !services.some((service) => service.slug === queryService)
    ) {
      return;
    }
    setValues((current) =>
      current.service === queryService
        ? current
        : { ...current, service: queryService },
    );
  }, [initialService]);

  useEffect(() => {
    if (previousStep.current !== step) {
      const root = document.getElementById("quote-form-root");
      const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      root?.scrollIntoView({
        behavior: reduceMotion ? "auto" : "smooth",
        block: "start",
      });
      previousStep.current = step;
    }
  }, [step]);

  useEffect(() => {
    if (submitted) {
      document
        .getElementById("quote-form-root")
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [submitted]);

  function update<K extends keyof FormValues>(key: K, value: FormValues[K]) {
    setValues((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: undefined }));
  }

  function validate(currentStep: number) {
    const nextErrors: FormErrors = {};
    if (currentStep === 1 && !values.service) {
      nextErrors.service = "Please choose the clean you’re interested in.";
    }
    if (currentStep === 3) {
      if (!values.name.trim()) nextErrors.name = "Please share your name.";
      if (!values.email.trim()) {
        nextErrors.email = "Please add your email.";
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
        nextErrors.email = "That email doesn’t look quite right.";
      }
      if (!values.phone.trim()) {
        nextErrors.phone = "Please add a phone number.";
      } else if (values.phone.replace(/\D/g, "").length < 10) {
        nextErrors.phone = "Please enter a 10-digit phone number.";
      }
      if (!/^\d{5}$/.test(values.zip.trim())) {
        nextErrors.zip = "Please enter a 5-digit ZIP code.";
      }
    }
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      window.requestAnimationFrame(() => {
        document
          .querySelector<HTMLElement>(
            '.quote-form [aria-invalid="true"]:not(fieldset), .quote-form .has-error input',
          )
          ?.focus();
      });
    }
    return Object.keys(nextErrors).length === 0;
  }

  function next() {
    if (!validate(step)) return;
    setStep((current) => Math.min(totalSteps, current + 1));
  }

  function back() {
    setErrors({});
    setStep((current) => Math.max(1, current - 1));
  }

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!validate(3)) return;
    setSubmitting(true);
    await new Promise((resolve) => window.setTimeout(resolve, 800));
    setSubmitting(false);
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="quote-success" role="status" id="quote-form-root">
        <span className="quote-success__icon">
          <CheckCircle2 size={32} aria-hidden="true" />
        </span>
        <p className="quote-success__eyebrow">Request received</p>
        <h2>Lovely. We’ll take it from here.</h2>
        <p>
          Thanks, {values.name.split(" ")[0] || "friend"}. Your quote request is
          in—a real person from our small local team will get back to you
          within one business day with next steps and a confirmed price.
        </p>
        <div className="quote-success__summary">
          <div>
            <span>Your clean</span>
            <strong>{selectedService?.name}</strong>
          </div>
          <div>
            <span>Home</span>
            <strong>
              {values.bedrooms} bed · {values.bathrooms} bath
            </strong>
          </div>
          <div>
            <span>Email</span>
            <strong>{values.email}</strong>
          </div>
          {estimate && (
            <div>
              <span>Starting range</span>
              <strong>
                ${estimate.low}–${estimate.high}
              </strong>
            </div>
          )}
        </div>
        <div className="quote-success__actions">
          <a className="btn btn--primary btn--md" href={site.phoneHref}>
            <span>Call {site.phone}</span>
            <Phone size={16} aria-hidden="true" />
          </a>
          <Link className="text-link" href="/services">
            Explore our services <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
        <p className="quote-success__fineprint">
          Need to add something? Email us at{" "}
          <a href={site.emailHref}>{site.email}</a>.
        </p>
      </div>
    );
  }

  return (
    <form
      className="quote-form"
      onSubmit={submit}
      noValidate
      id="quote-form-root"
    >
      <div className="quote-form__head">
        <div>
          <p className="quote-form__eyebrow">
            <Sparkles size={14} aria-hidden="true" />
            60-second quote request
          </p>
          <h2>Let’s find your clean.</h2>
        </div>
        <span className="quote-form__step-count" aria-live="polite">
          Step {step} of {totalSteps}
        </span>
      </div>

      <div className="quote-progress" aria-hidden="true">
        {[1, 2, 3].map((item) => (
          <span
            key={item}
            className={item <= step ? "is-active" : undefined}
          />
        ))}
      </div>

      {step === 1 && (
        <div className="quote-step">
          <div className="quote-step__intro">
            <span>01</span>
            <div>
              <h3>What can we take off your plate?</h3>
              <p>Choose the clean that’s closest. We can fine-tune everything later.</p>
            </div>
          </div>
          <div
            className="service-picker"
            role="radiogroup"
            aria-label="Choose a cleaning service"
          >
            {services.map((service) => {
              const selected = values.service === service.slug;
              return (
                <button
                  key={service.slug}
                  type="button"
                  className={`service-picker__option${selected ? " is-selected" : ""}`}
                  role="radio"
                  aria-checked={selected}
                  onClick={() => update("service", service.slug)}
                >
                  <span
                    className={`service-picker__icon service-picker__icon--${service.tint}`}
                  >
                    <ServiceGlyph name={service.icon} size={20} />
                  </span>
                  <span>
                    <strong>{service.navName}</strong>
                    <small>
                      {service.startingPrice === "Custom"
                        ? "Custom quote"
                        : `From ${service.startingPrice}`}
                    </small>
                  </span>
                  <span className="service-picker__check" aria-hidden="true">
                    <Check size={13} />
                  </span>
                </button>
              );
            })}
          </div>
          {errors.service && (
            <p className="field__error" role="alert">
              {errors.service}
            </p>
          )}
        </div>
      )}

      {step === 2 && (
        <div className="quote-step">
          <div className="quote-step__intro">
            <span>02</span>
            <div>
              <h3>A little about your space.</h3>
              <p>This helps us give you a thoughtful starting range.</p>
            </div>
          </div>

          <div className="quote-fields">
            <label className="field">
              <span>Bedrooms</span>
              <span className="select-wrap">
                <select
                  name="bedrooms"
                  value={values.bedrooms}
                  onChange={(event) => update("bedrooms", event.target.value)}
                >
                  <option value="0">Studio</option>
                  {[1, 2, 3, 4, 5].map((number) => (
                    <option key={number} value={number}>
                      {number} {number === 1 ? "bedroom" : "bedrooms"}
                    </option>
                  ))}
                </select>
                <ChevronDown size={16} aria-hidden="true" />
              </span>
            </label>
            <label className="field">
              <span>Bathrooms</span>
              <span className="select-wrap">
                <select
                  name="bathrooms"
                  value={values.bathrooms}
                  onChange={(event) => update("bathrooms", event.target.value)}
                >
                  {[1, 2, 3, 4].map((number) => (
                    <option key={number} value={number}>
                      {number} {number === 1 ? "bathroom" : "bathrooms"}
                    </option>
                  ))}
                </select>
                <ChevronDown size={16} aria-hidden="true" />
              </span>
            </label>
          </div>

          <fieldset className="choice-group">
            <legend>How does the space feel right now?</legend>
            <div className="pill-choice">
              {conditionLabels.map((option) => (
                <label
                  key={option.value}
                  className={values.condition === option.value ? "is-selected" : undefined}
                >
                  <input
                    type="radio"
                    name="condition"
                    value={option.value}
                    checked={values.condition === option.value}
                    onChange={() => update("condition", option.value)}
                  />
                  <strong>{option.label}</strong>
                  <small>{option.note}</small>
                </label>
              ))}
            </div>
          </fieldset>

          <fieldset className="choice-group">
            <legend>How often would you like us?</legend>
            <div className="frequency-choice">
              {frequencyLabels.map((option) => (
                <label
                  key={option.value}
                  className={values.frequency === option.value ? "is-selected" : undefined}
                >
                  <input
                    type="radio"
                    name="frequency"
                    value={option.value}
                    checked={values.frequency === option.value}
                    onChange={() => update("frequency", option.value)}
                  />
                  <span>{option.label}</span>
                  <small>{option.note}</small>
                </label>
              ))}
            </div>
          </fieldset>

          <div className="live-estimate">
            <div>
              <span>Your starting range</span>
              {estimate ? (
                <strong>
                  ${estimate.low}–${estimate.high}
                </strong>
              ) : (
                <strong>Let’s talk it through</strong>
              )}
            </div>
            <p>
              {estimate
                ? "An estimate, not a final bill. We’ll confirm the details with you before booking."
                : "Commercial spaces and specialty cleans are quoted personally after a quick walkthrough."}
            </p>
          </div>
        </div>
      )}

      {step === 3 && (
        <div className="quote-step">
          <div className="quote-step__intro">
            <span>03</span>
            <div>
              <h3>Where should we send it?</h3>
              <p>No spam, no pressure—just a thoughtful reply from a real human.</p>
            </div>
          </div>

          <div className="quote-fields">
            <label className={`field${errors.name ? " has-error" : ""}`}>
              <span>Your name</span>
              <input
                id="quote-name"
                name="name"
                type="text"
                autoComplete="name"
                placeholder="First and last name"
                value={values.name}
                onChange={(event) => update("name", event.target.value)}
                aria-required="true"
                aria-invalid={errors.name ? "true" : undefined}
                aria-describedby={errors.name ? "quote-name-error" : undefined}
              />
              {errors.name && (
                <small className="field__error" id="quote-name-error" role="alert">
                  {errors.name}
                </small>
              )}
            </label>
            <label className={`field${errors.email ? " has-error" : ""}`}>
              <span>Email</span>
              <input
                id="quote-email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                value={values.email}
                onChange={(event) => update("email", event.target.value)}
                aria-required="true"
                aria-invalid={errors.email ? "true" : undefined}
                aria-describedby={errors.email ? "quote-email-error" : undefined}
              />
              {errors.email && (
                <small className="field__error" id="quote-email-error" role="alert">
                  {errors.email}
                </small>
              )}
            </label>
            <label className={`field${errors.phone ? " has-error" : ""}`}>
              <span>Phone</span>
              <input
                id="quote-phone"
                name="phone"
                type="tel"
                autoComplete="tel"
                inputMode="tel"
                placeholder="(425) 555-0123"
                value={values.phone}
                onChange={(event) => update("phone", event.target.value)}
                aria-required="true"
                aria-invalid={errors.phone ? "true" : undefined}
                aria-describedby={errors.phone ? "quote-phone-error" : undefined}
              />
              {errors.phone && (
                <small className="field__error" id="quote-phone-error" role="alert">
                  {errors.phone}
                </small>
              )}
            </label>
            <label className={`field${errors.zip ? " has-error" : ""}`}>
              <span>Home ZIP code</span>
              <input
                id="quote-zip"
                name="zip"
                type="text"
                inputMode="numeric"
                autoComplete="postal-code"
                maxLength={5}
                placeholder="98103"
                value={values.zip}
                onChange={(event) =>
                  update("zip", event.target.value.replace(/\D/g, ""))
                }
                aria-required="true"
                aria-invalid={errors.zip ? "true" : undefined}
                aria-describedby={errors.zip ? "quote-zip-error" : undefined}
              />
              {errors.zip && (
                <small className="field__error" id="quote-zip-error" role="alert">
                  {errors.zip}
                </small>
              )}
            </label>
          </div>

          <label className="field">
            <span>Anything we should know? <em>Optional</em></span>
            <textarea
              name="notes"
              rows={3}
              placeholder="Pets, parking, a room you’d like us to focus on, the date you have in mind…"
              value={values.notes}
              onChange={(event) => update("notes", event.target.value)}
            />
          </label>

          <div className="quote-form__assurance">
            <span>
              <CalendarDays size={16} aria-hidden="true" />
              Flexible scheduling
            </span>
            <span>
              <MapPin size={16} aria-hidden="true" />
              {site.serviceArea}
            </span>
            <span>
              <Mail size={16} aria-hidden="true" />
              Reply within 1 business day
            </span>
          </div>
        </div>
      )}

      <div className="quote-form__actions">
        {step > 1 ? (
          <button type="button" className="quote-back" onClick={back}>
            <ArrowLeft size={16} aria-hidden="true" />
            Back
          </button>
        ) : (
          <span className="quote-form__required">
            <span>*</span> No payment required
          </span>
        )}
        {step < totalSteps ? (
          <button type="button" className="btn btn--primary btn--md" onClick={next}>
            <span>Continue</span>
            <ArrowRight className="btn__icon" size={17} aria-hidden="true" />
          </button>
        ) : (
          <button
            type="submit"
            className="btn btn--aqua btn--md"
            disabled={submitting}
          >
            <span>{submitting ? "Sending your request…" : "Send my free quote request"}</span>
            {submitting ? (
              <LoaderCircle className="btn__spinner" size={17} aria-hidden="true" />
            ) : (
              <Sparkles size={17} aria-hidden="true" />
            )}
          </button>
        )}
      </div>
      <p className="quote-form__privacy">
        By submitting, you agree to be contacted about your quote. We never sell
        your details.
      </p>
    </form>
  );
}
