import Link from "next/link";
import type { Metadata } from "next";
import { Sparkles } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Page not found",
  description: "That page could not be found.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function NotFound() {
  return (
    <div className="not-found">
      <span className="not-found__mark">
        <Sparkles size={42} strokeWidth={1.4} aria-hidden="true" />
      </span>
      <p className="eyebrow eyebrow--dark">404 — a little dust</p>
      <h1>This page isn’t here.</h1>
      <p>
        Maybe it’s off being cleaned. Let’s get you back to somewhere calm and
        useful.
      </p>
      <div className="not-found__actions">
        <ButtonLink href="/" variant="primary" arrow="up">
          Back home
        </ButtonLink>
        <Link href="/contact#quote" className="btn btn--secondary">
          <span>Get a quote</span>
        </Link>
      </div>
    </div>
  );
}
