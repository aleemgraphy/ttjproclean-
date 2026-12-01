"use client";

import { useState } from "react";
import { ArrowRight, Check } from "lucide-react";

export function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  if (submitted) {
    return (
      <p className="newsletter__success" role="status">
        <Check size={16} aria-hidden="true" />
        You’re on the list. Welcome to calmer inboxes.
      </p>
    );
  }

  return (
    <form
      className="newsletter"
      onSubmit={(event) => {
        event.preventDefault();
        if (email.trim()) setSubmitted(true);
      }}
    >
      <label className="sr-only" htmlFor="newsletter-email">
        Email address
      </label>
      <input
        id="newsletter-email"
        name="email"
        type="email"
        required
        autoComplete="email"
        placeholder="Your email address"
        value={email}
        onChange={(event) => setEmail(event.target.value)}
      />
      <button type="submit" aria-label="Subscribe to the newsletter">
        <ArrowRight size={18} aria-hidden="true" />
      </button>
    </form>
  );
}
