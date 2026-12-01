import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  Check,
  Clock3,
  Info,
  Leaf,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import {
  addOns,
  cleanConditions,
  pageFaqs,
  plans,
  site,
} from "@/lib/site";
import { PageHero } from "@/components/page-hero";
import { ButtonLink } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import { FaqList } from "@/components/faq-list";
import { CtaBand } from "@/components/cta-band";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Clear, thoughtful cleaning prices for Bellevue, Seattle, and Eastside homes. See starting rates for home cleaning, deep cleans, and move-in / move-out cleaning, plus add-ons and how quotes work.",
  alternates: { canonical: "/pricing" },
};

export default function PricingPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Pricing" }]}
        eyebrow="Simple, transparent pricing"
        title={
          <>
            Honest pricing.
            <br />
            <em>Lovely</em> results.
          </>
        }
        description={
          <>
            No mystery fees, no awkward upsells, no “call us to find out.” These
            starting rates give you a clear sense of things—and your final quote
            is always confirmed in writing before we clean.
          </>
        }
        aside={
          <div className="quote-teaser">
            <div className="quote-teaser__top">
              <span>
                <Sparkles size={16} aria-hidden="true" />
              </span>
              <div>
                <small>A little example</small>
                <strong>2 bed · 2 bath · Bellevue</strong>
              </div>
            </div>
            <div className="quote-teaser__body">
              <div>
                <span>Home clean</span>
                <strong>$170–$210</strong>
                <small>per visit, biweekly care</small>
              </div>
              <div>
                <span>Deep clean</span>
                <strong>$300–$365</strong>
                <small>one-time refresh</small>
              </div>
            </div>
            <div className="quote-teaser__note">
              <Info size={14} aria-hidden="true" />
              Every home is unique. Your quote is personal, not algorithmic.
            </div>
            <ButtonLink href="/contact#quote" variant="primary" arrow="up">
              Get my exact quote
            </ButtonLink>
          </div>
        }
      >
        <ButtonLink href="/contact#quote" variant="primary" size="lg" arrow="up">
          Get my free quote
        </ButtonLink>
        <Link href="/services" className="btn btn--secondary btn--lg">
          <span>Browse the services</span>
        </Link>
      </PageHero>

      <div className="trust-bar">
        <div className="container trust-bar__inner">
          <span className="trust-bar__item">
            <Check size={17} aria-hidden="true" /> No hidden fees
          </span>
          <span className="trust-bar__item">
            <Clock3 size={17} aria-hidden="true" /> Quotes within one business day
          </span>
          <span className="trust-bar__item">
            <Leaf size={17} aria-hidden="true" /> Eco kit included
          </span>
          <span className="trust-bar__item">
            <ShieldCheck size={17} aria-hidden="true" /> Insured & vetted
          </span>
          <span className="trust-bar__item">
            <Sparkles size={17} aria-hidden="true" /> Happiness promise
          </span>
        </div>
      </div>

      <section className="pricing-intro">
        <div className="container">
          <SectionHeading
            eyebrow="Pick your pace"
            title="Start where you are."
            description="A one-time reset, a steady rhythm, or the empty-home clean before a big move. Your home can change—your clean can change with it."
            align="center"
          />
          <div className="pricing-grid" style={{ marginTop: 43 }}>
            {plans.map((plan) => (
              <article
                className={`price-card${plan.highlight ? " price-card--highlight" : ""}`}
                key={plan.name}
              >
                <div className="price-card__eyebrow">
                  <span>{plan.cadence}</span>
                  {plan.highlight && (
                    <span className="price-card__popular">Recommended first</span>
                  )}
                </div>
                <h3>{plan.name}</h3>
                <p className="price-card__description">{plan.description}</p>
                <div className="price-card__price-row">
                  <span className="price-card__price">{plan.price}</span>
                  <span className="price-card__suffix">
                    {plan.priceNote}
                    <br />
                    flexible timing
                  </span>
                </div>
                <ul className="price-card__features">
                  {plan.features.map((feature) => (
                    <li key={feature}>
                      <Check size={14} aria-hidden="true" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <ButtonLink
                  href={plan.href}
                  variant={plan.highlight ? "primary" : "secondary"}
                  arrow="up"
                >
                  {plan.cta}
                </ButtonLink>
                <p className="price-card__note">{plan.note}</p>
              </article>
            ))}
          </div>
          <p className="pricing-footnote">
            <Info size={14} aria-hidden="true" />
            Starting prices are for a 1 bed / 1 bath home in good condition. Final
            pricing depends on size, condition, and frequency.
          </p>
        </div>
      </section>

      <section className="section section--tint">
        <div className="container pricing-includes">
          <div className="pricing-includes__copy">
            <SectionHeading
              eyebrow="Always included"
              title="The things you shouldn’t have to ask for."
              description="Every TTJ clean comes with our full eco kit, a care-notes file, and the kind of details that make a room feel finished—not just clean."
            />
            <ul className="included-list">
              {[
                "Plant-based supplies & tools",
                "Room-by-room custom checklist",
                "Friendly, vetted cleaners",
                "Care notes kept on file",
                "Satisfaction promise",
                "Simple, upfront pricing",
                "Secure entry options",
                "Respectful, careful service",
              ].map((item) => (
                <li key={item}>
                  <Check size={14} aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
            <div style={{ marginTop: 25 }}>
              <Link href="/about" className="text-link">
                How we care for your home{" "}
                <ArrowUpRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </div>
          <div className="pricing-includes__image">
            <Image
              src="/images/clean-bathroom.jpg"
              alt="A fresh, sparkling bathroom with a freestanding tub and natural light"
              fill
              sizes="(max-width: 820px) 90vw, 44vw"
            />
          </div>
        </div>
      </section>

      <section className="section conditions-section">
        <div className="container">
          <SectionHeading
            eyebrow="How quotes work"
            title="Condition matters—and that’s a good thing."
            description="Two homes the same size can need very different amounts of care. We price for the time and attention your home actually needs, not a one-size-fits-all package."
            align="center"
          />
          <div className="conditions-grid">
            {cleanConditions.map((condition) => (
              <article className="condition-card" key={condition.level}>
                <div className="condition-card__top">
                  <span className="condition-card__level">{condition.level}</span>
                  <span className="condition-card__dot" aria-hidden="true" />
                </div>
                <h3>{condition.name}</h3>
                <p>{condition.description}</p>
              </article>
            ))}
          </div>
          <p className="pricing-footnote">
            <Info size={14} aria-hidden="true" />
            Not sure where your home lands? We’ll help you assess it—no pressure
            and no judgment.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="addons-layout">
            <div>
              <SectionHeading
                eyebrow="Make it yours"
                title="Little extras, big difference."
                description="Add anything below to your quote. We’ll make sure there’s enough time to do it beautifully."
              />
              <div className="pricing-addon-callout">
                <p>
                  <strong>Bundle and save.</strong> Add two or more extras to the
                  same visit and we’ll take 10% off the add-ons. Just mention it
                  when you request your quote.
                </p>
                <ButtonLink
                  href="/contact#quote"
                  variant="primary"
                  size="sm"
                  arrow="up"
                >
                  Ask about extras
                </ButtonLink>
              </div>
            </div>
            <div className="addons-grid">
              {addOns.map((addOn) => (
                <div className="addon-row" key={addOn.name}>
                  <strong>{addOn.name}</strong>
                  <span className="addon-row__dots" aria-hidden="true" />
                  <span className="addon-row__price">{addOn.price}</span>
                  <span className="addon-row__note">{addOn.note}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section section--tint faq-section">
        <div className="container faq-layout">
          <div className="faq-aside">
            <SectionHeading
              eyebrow="Pricing questions"
              title="The money stuff, made simple."
              description="No surprises. No hidden fees. And a real person to talk to if anything is unclear."
            />
            <div className="faq-aside__card">
              <p>
                Want a quick estimate? Our quote form takes about 60 seconds and
                gives you a helpful starting range.
              </p>
              <a href="/contact#quote">
                Start my quote <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            </div>
          </div>
          <FaqList items={pageFaqs.pricing} />
        </div>
      </section>

      <CtaBand
        title="A clear quote. A cleaner home."
        description="Tell us about your space and we’ll send a personal quote—no algorithms, no pressure, no surprises."
        primaryLabel="Get my exact quote"
        primaryHref="/contact#quote"
      />
    </>
  );
}
