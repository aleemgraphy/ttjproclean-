import { ArrowUpRight, Check, PhoneCall, Sparkles } from "lucide-react";
import { site } from "@/lib/site";
import { ButtonLink } from "@/components/ui/button";

export function CtaBand({
  eyebrow = "Let’s make it lighter",
  title = "Your cleanest, calmest home starts here.",
  description = "Tell us a little about your space and we’ll send a clear, no-pressure quote—usually within one business day.",
  primaryLabel = "Get my free quote",
  primaryHref = "/contact#quote",
  secondary = true,
}: {
  eyebrow?: string;
  title?: string;
  description?: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondary?: boolean;
}) {
  return (
    <section className="cta-wrap">
      <div className="container">
        <div className="cta-band">
          <div className="cta-band__glow" aria-hidden="true" />
          <span className="cta-band__sparkle cta-band__sparkle--one" aria-hidden="true">
            <Sparkles size={28} strokeWidth={1.4} />
          </span>
          <span className="cta-band__sparkle cta-band__sparkle--two" aria-hidden="true">
            <Sparkles size={18} strokeWidth={1.4} />
          </span>
          <div className="cta-band__copy">
            <span className="cta-band__eyebrow">
              <span />
              {eyebrow}
            </span>
            <h2>{title}</h2>
            <p>{description}</p>
            <div className="cta-band__actions">
              <ButtonLink href={primaryHref} variant="aqua" size="lg" arrow="up">
                {primaryLabel}
              </ButtonLink>
              {secondary && (
                <a className="cta-band__phone" href={site.phoneHref}>
                  <span>
                    <PhoneCall size={17} aria-hidden="true" />
                  </span>
                  <span>
                    Prefer to chat?
                    <strong>{site.phone}</strong>
                  </span>
                </a>
              )}
            </div>
            <div className="cta-band__notes">
              <span>
                <Check size={14} aria-hidden="true" /> No obligation quote
              </span>
              <span>
                <Check size={14} aria-hidden="true" /> Reply within one business day
              </span>
            </div>
          </div>
          <div className="cta-band__stamp" aria-hidden="true">
            <div className="cta-band__stamp-inner">
              <span>where cleaning</span>
              <strong>meets care.</strong>
              <ArrowUpRight size={20} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
