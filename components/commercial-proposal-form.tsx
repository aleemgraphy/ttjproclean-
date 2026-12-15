"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  LoaderCircle,
  Phone,
  Sparkles,
} from "lucide-react";
import { commercialSectors, commercialServices, site } from "@/lib/site";

type ProposalValues = {
  orgType: string;
  orgName: string;
  contactName: string;
  email: string;
  phone: string;
  locations: string;
  squareFootage: string;
  frequency: string;
  services: string[];
  notes: string;
};

type ProposalErrors = Partial<
  Record<"orgType" | "orgName" | "contactName" | "email" | "phone" | "frequency", string>
>;

const orgTypes = [
  ...commercialSectors
    .filter((sector) => sector.id !== "janitorial")
    .map((sector) => sector.title),
  "Other",
];

const frequencies = [
  "Nightly",
  "3-5 times per week",
  "1-3 times per week",
  "Weekly",
  "One-time or project",
  "Custom schedule",
];

const locationOptions = ["1 location", "2-5 locations", "6-10 locations", "11+ locations"];

const squareFootageOptions = [
  "Under 2,500 sq ft",
  "2,500-5,000 sq ft",
  "5,000-10,000 sq ft",
  "10,000-25,000 sq ft",
  "25,000+ sq ft",
  "Not sure yet",
];

export function CommercialProposalForm() {
  const [values, setValues] = useState<ProposalValues>({
    orgType: "",
    orgName: "",
    contactName: "",
    email: "",
    phone: "",
    locations: "1 location",
    squareFootage: "Not sure yet",
    frequency: "",
    services: [],
    notes: "",
  });
  const [errors, setErrors] = useState<ProposalErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!submitted) return;
    document
      .getElementById("commercial-proposal-form")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [submitted]);

  function update<K extends keyof ProposalValues>(
    key: K,
    value: ProposalValues[K],
  ) {
    setValues((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: undefined }));
  }

  function toggleService(service: string) {
    setValues((current) => ({
      ...current,
      services: current.services.includes(service)
        ? current.services.filter((item) => item !== service)
        : [...current.services, service],
    }));
  }

  function validate() {
    const nextErrors: ProposalErrors = {};
    if (!values.orgType) nextErrors.orgType = "Please choose your organization type.";
    if (!values.orgName.trim()) nextErrors.orgName = "Please add your organization name.";
    if (!values.contactName.trim()) nextErrors.contactName = "Please add a contact name.";
    if (!values.email.trim()) {
      nextErrors.email = "Please add your email address.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
      nextErrors.email = "That email doesn't look quite right.";
    }
    if (!values.phone.trim()) {
      nextErrors.phone = "Please add a phone number.";
    } else if (values.phone.replace(/\D/g, "").length < 10) {
      nextErrors.phone = "Please enter a 10-digit phone number.";
    }
    if (!values.frequency) nextErrors.frequency = "Please choose a preferred schedule.";

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      window.requestAnimationFrame(() => {
        document
          .querySelector<HTMLElement>('.commercial-form [aria-invalid="true"]')
          ?.focus();
      });
    }
    return Object.keys(nextErrors).length === 0;
  }

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!validate()) return;
    setSubmitting(true);
    await new Promise((resolve) => window.setTimeout(resolve, 800));
    setSubmitting(false);
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div
        className="quote-success"
        role="status"
        id="commercial-proposal-form"
      >
        <span className="quote-success__icon">
          <CheckCircle2 size={32} aria-hidden="true" />
        </span>
        <p className="quote-success__eyebrow">Proposal request received</p>
        <h2>We&apos;ll get to work on your proposal.</h2>
        <p>
          Thanks, {values.contactName.split(" ")[0] || "there"}. A member of our
          commercial team will review your details and follow up within one
          business day with next steps.
        </p>
        <div className="quote-success__summary">
          <div>
            <span>Organization</span>
            <strong>{values.orgName}</strong>
          </div>
          <div>
            <span>Organization type</span>
            <strong>{values.orgType}</strong>
          </div>
          <div>
            <span>Preferred schedule</span>
            <strong>{values.frequency}</strong>
          </div>
          <div>
            <span>Email</span>
            <strong>{values.email}</strong>
          </div>
        </div>
        <div className="quote-success__actions">
          <a className="btn btn--primary btn--md" href={site.phoneHref}>
            <span>Call {site.phone}</span>
            <Phone size={16} aria-hidden="true" />
          </a>
          <Link className="text-link" href="/services/office-cleaning">
            Explore commercial cleaning <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
        <p className="quote-success__fineprint">
          Want to add something? Email{" "}
          <a href={site.emailHref}>{site.email}</a>.
        </p>
      </div>
    );
  }

  return (
    <form
      className="quote-form commercial-form"
      id="commercial-proposal-form"
      onSubmit={submit}
      noValidate
    >
      <div className="quote-form__head">
        <div>
          <p className="quote-form__eyebrow">
            <Sparkles size={14} aria-hidden="true" />
            Commercial &amp; government proposals
          </p>
          <h2>Tell us about your organization.</h2>
        </div>
        <span className="quote-form__step-count">No obligation</span>
      </div>
      <p className="commercial-form__lead">
        Share the essentials and our commercial team will follow up within one
        business day to schedule a walkthrough and prepare your written proposal.
      </p>

      <div className="quote-fields">
        <label className={`field${errors.orgType ? " has-error" : ""}`}>
          <span>Organization type</span>
          <span className="select-wrap">
            <select
              id="proposal-org-type"
              name="orgType"
              value={values.orgType}
              onChange={(event) => update("orgType", event.target.value)}
              aria-required="true"
              aria-invalid={errors.orgType ? "true" : undefined}
              aria-describedby={errors.orgType ? "proposal-org-type-error" : undefined}
            >
              <option value="">Choose one</option>
              {orgTypes.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
            <ChevronDown size={16} aria-hidden="true" />
          </span>
          {errors.orgType && (
            <small className="field__error" id="proposal-org-type-error" role="alert">
              {errors.orgType}
            </small>
          )}
        </label>

        <label className={`field${errors.orgName ? " has-error" : ""}`}>
          <span>Organization name</span>
          <input
            id="proposal-org-name"
            name="orgName"
            type="text"
            autoComplete="organization"
            placeholder="Church, company, or agency name"
            value={values.orgName}
            onChange={(event) => update("orgName", event.target.value)}
            aria-required="true"
            aria-invalid={errors.orgName ? "true" : undefined}
            aria-describedby={errors.orgName ? "proposal-org-name-error" : undefined}
          />
          {errors.orgName && (
            <small className="field__error" id="proposal-org-name-error" role="alert">
              {errors.orgName}
            </small>
          )}
        </label>

        <label className={`field${errors.contactName ? " has-error" : ""}`}>
          <span>Contact name</span>
          <input
            id="proposal-contact-name"
            name="contactName"
            type="text"
            autoComplete="name"
            placeholder="First and last name"
            value={values.contactName}
            onChange={(event) => update("contactName", event.target.value)}
            aria-required="true"
            aria-invalid={errors.contactName ? "true" : undefined}
            aria-describedby={
              errors.contactName ? "proposal-contact-name-error" : undefined
            }
          />
          {errors.contactName && (
            <small className="field__error" id="proposal-contact-name-error" role="alert">
              {errors.contactName}
            </small>
          )}
        </label>

        <label className={`field${errors.email ? " has-error" : ""}`}>
          <span>Email</span>
          <input
            id="proposal-email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@organization.org"
            value={values.email}
            onChange={(event) => update("email", event.target.value)}
            aria-required="true"
            aria-invalid={errors.email ? "true" : undefined}
            aria-describedby={errors.email ? "proposal-email-error" : undefined}
          />
          {errors.email && (
            <small className="field__error" id="proposal-email-error" role="alert">
              {errors.email}
            </small>
          )}
        </label>

        <label className={`field${errors.phone ? " has-error" : ""}`}>
          <span>Phone</span>
          <input
            id="proposal-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            placeholder="(425) 555-0123"
            value={values.phone}
            onChange={(event) => update("phone", event.target.value)}
            aria-required="true"
            aria-invalid={errors.phone ? "true" : undefined}
            aria-describedby={errors.phone ? "proposal-phone-error" : undefined}
          />
          {errors.phone && (
            <small className="field__error" id="proposal-phone-error" role="alert">
              {errors.phone}
            </small>
          )}
        </label>

        <label className="field">
          <span>Locations</span>
          <span className="select-wrap">
            <select
              name="locations"
              value={values.locations}
              onChange={(event) => update("locations", event.target.value)}
            >
              {locationOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
            <ChevronDown size={16} aria-hidden="true" />
          </span>
        </label>

        <label className="field">
          <span>Approximate square footage</span>
          <span className="select-wrap">
            <select
              name="squareFootage"
              value={values.squareFootage}
              onChange={(event) => update("squareFootage", event.target.value)}
            >
              {squareFootageOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
            <ChevronDown size={16} aria-hidden="true" />
          </span>
        </label>

        <label className={`field${errors.frequency ? " has-error" : ""}`}>
          <span>Preferred cleaning schedule</span>
          <span className="select-wrap">
            <select
              id="proposal-frequency"
              name="frequency"
              value={values.frequency}
              onChange={(event) => update("frequency", event.target.value)}
              aria-required="true"
              aria-invalid={errors.frequency ? "true" : undefined}
              aria-describedby={errors.frequency ? "proposal-frequency-error" : undefined}
            >
              <option value="">Choose one</option>
              {frequencies.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
            <ChevronDown size={16} aria-hidden="true" />
          </span>
          {errors.frequency && (
            <small className="field__error" id="proposal-frequency-error" role="alert">
              {errors.frequency}
            </small>
          )}
        </label>
      </div>

      <fieldset className="choice-group">
        <legend>
          Services you&apos;re interested in <em>Optional</em>
        </legend>
        <div className="checkbox-grid">
          {commercialServices.map((service) => {
            const selected = values.services.includes(service);
            return (
              <label
                key={service}
                className={`checkbox-card${selected ? " is-selected" : ""}`}
              >
                <input
                  type="checkbox"
                  name="services"
                  value={service}
                  checked={selected}
                  onChange={() => toggleService(service)}
                />
                <span>{service}</span>
              </label>
            );
          })}
        </div>
      </fieldset>

      <label className="field commercial-form__notes">
        <span>
          Tell us about your facility, priorities, RFP, or ideal start date{" "}
          <em>Optional</em>
        </span>
        <textarea
          name="notes"
          rows={4}
          placeholder="For example: a 12,000 sq ft community center needing evening janitorial service, or a multi-site office portfolio with a bid deadline."
          value={values.notes}
          onChange={(event) => update("notes", event.target.value)}
        />
      </label>

      <div className="commercial-form__note">
        <Sparkles size={14} aria-hidden="true" />
        <p>
          Government agency or property manager? Include your procurement
          requirements or bid deadline in the notes and we&apos;ll follow up with
          the right documents.
        </p>
      </div>

      <div className="quote-form__actions">
        <span className="quote-form__required">
          <span>*</span> No cost, no obligation
        </span>
        <button type="submit" className="btn btn--aqua btn--md" disabled={submitting}>
          <span>{submitting ? "Sending your request…" : "Send proposal request"}</span>
          {submitting ? (
            <LoaderCircle className="btn__spinner" size={17} aria-hidden="true" />
          ) : (
            <Sparkles size={17} aria-hidden="true" />
          )}
        </button>
      </div>
      <p className="quote-form__privacy">
        By submitting, you agree to be contacted about your commercial proposal.
        We never sell your details.
      </p>
    </form>
  );
}
