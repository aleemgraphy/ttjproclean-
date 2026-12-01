import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  Droplets,
  HeartHandshake,
  Leaf,
  Recycle,
  ShieldCheck,
  Sparkles,
  X,
} from "lucide-react";
import { greenClaims, site } from "@/lib/site";
import { PageHero } from "@/components/page-hero";
import { ButtonLink } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import { FaqList } from "@/components/faq-list";
import { CtaBand } from "@/components/cta-band";

export const metadata: Metadata = {
  title: "Green Living",
  description:
    "Why green cleaning matters—and how TTJ Neat Pro chooses plant-based, biodegradable products, refillable packaging, and low-waste tools for a healthier home.",
  alternates: { canonical: "/green-living" },
};

const icons = {
  leaf: Leaf,
  recycle: Recycle,
  droplets: Droplets,
  heart: HeartHandshake,
};

const greenFaqs = [
  {
    question: "Are your products safe around children and pets?",
    answer:
      "We choose 100% biodegradable, plant-based products with essential oils, used as directed. They’re designed to be safe for homes with kids and pets. Still, we ask that pets be kept comfortable and away from wet floors while we work. If anyone in your home has a specific sensitivity, tell us before your visit and we’ll adjust.",
  },
  {
    question: "Do I need to provide any supplies or equipment?",
    answer:
      "No. We arrive with our full kit: color-coded microfibre cloths, mops, vacuums, and plant-based products for every surface in your home. If you have a specialty surface or a product you prefer, let us know in advance so we can confirm it’s a good fit.",
  },
  {
    question: "Are “natural” and “non-toxic” labels regulated?",
    answer:
      "Not consistently—which is exactly why we’re transparent about what we use. Many products that call themselves natural still contain synthetic fragrance or undisclosed ingredients. Our kit is built around plant-based formulas, refillable packaging, and fragrance from essential oils, never synthetic perfume.",
  },
  {
    question: "What if I’m sensitive to a particular scent?",
    answer:
      "Fragrance sensitivity is real. Tell us about it when you request your quote and we can use unscented or low-scent options in your home. We keep these preferences on file so every visit feels comfortable.",
  },
  {
    question: "Can I recycle or refill your bottles?",
    answer:
      "Our goal is to keep packaging in use for as long as possible. We favor concentrates, refill systems, and reusable containers in our own operations. If you’re curious about low-waste swaps for your home, ask us on your next visit—we love sharing what works.",
  },
];

export default function GreenLivingPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Green living" }]}
        eyebrow="A lighter footprint"
        title={
          <>
            A clean you can
            <br />
            <em>feel good</em> about.
          </>
        }
        description={
          <>
            A healthier home and a healthier planet shouldn’t be a trade-off. We
            clean with plant-based, biodegradable products, low-waste tools, and a
            whole lot of intention—so your fresh start stays gentle on everything
            you love.
          </>
        }
        aside={
          <div className="intro-media intro-media--green">
            <div className="intro-media__image">
              <Image
                src="/images/eco-products.jpg"
                alt="A flat lay of refillable plant-based cleaning products and natural tools"
                fill
                priority
                sizes="(max-width: 820px) 90vw, 42vw"
              />
            </div>
            <div className="intro-media__badge">
              <span>
                <Leaf size={13} aria-hidden="true" /> 100%
              </span>
              <small>plant-based formulas</small>
            </div>
            <div className="intro-media__card">
              <span className="intro-media__icon">
                <ShieldCheck size={18} aria-hidden="true" />
              </span>
              <div>
                <strong>No harsh chemicals.</strong>
                <p>No chlorine bleach, synthetic dyes, or artificial fragrance.</p>
              </div>
            </div>
          </div>
        }
      >
        <ButtonLink href="/contact#quote" variant="primary" size="lg" arrow="up">
          Book a green clean
        </ButtonLink>
        <Link href="/services" className="btn btn--secondary btn--lg">
          <span>Explore services</span>
        </Link>
      </PageHero>

      <div className="trust-bar">
        <div className="container trust-bar__inner">
          <span className="trust-bar__item">
            <Leaf size={17} aria-hidden="true" /> 100% biodegradable
          </span>
          <span className="trust-bar__item">
            <ShieldCheck size={17} aria-hidden="true" /> Pet & family friendly
          </span>
          <span className="trust-bar__item">
            <Droplets size={17} aria-hidden="true" /> Low-waste tools
          </span>
          <span className="trust-bar__item">
            <Recycle size={17} aria-hidden="true" /> Refill over landfill
          </span>
          <span className="trust-bar__item">
            <HeartHandshake size={17} aria-hidden="true" /> People-first products
          </span>
        </div>
      </div>

      <section className="section">
        <div className="container green-story">
          <div className="green-story__copy">
            <SectionHeading
              eyebrow="Why green matters"
              title="Your home is part of your health."
            />
            <p>
              We spend most of our lives indoors. What we use to clean those spaces
              enters our air, our skin, and our water. So the products we bring into
              your home deserve more thought than a label that says “natural.”
            </p>
            <p>
              Over the years, we’ve learned that gentle doesn’t mean less effective.
              With the right plant-based formulas and a little extra dwell time,
              you can get a genuinely clean home without the chemical hangover.
            </p>
            <p className="green-story__quote">
              “Real clean doesn’t leave a smell behind. It leaves a calm, fresh
              feeling—and nothing else.”
            </p>
            <div style={{ marginTop: 28 }}>
              <Link href="/contact#quote" className="text-link">
                Ask about our green kit <ArrowUpRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </div>
          <div className="green-story__image">
            <Image
              src="/images/eco-flatlay.jpg"
              alt="Plant-based cleaning bottles and wooden brushes arranged on a light surface"
              fill
              sizes="(max-width: 820px) 90vw, 43vw"
            />
            <span className="green-story__badge">
              <span>
                <Sparkles size={16} aria-hidden="true" />
              </span>
              Thoughtfully chosen for your home and the planet.
            </span>
          </div>
        </div>
      </section>

      <section className="section green-numbers">
        <div className="container">
          <SectionHeading
            eyebrow="The bigger picture"
            title="Small choices. Real difference."
            description="These numbers remind us why thoughtful products matter—and why we keep raising the bar for our own kit."
            align="center"
          />
          <div className="green-numbers__grid">
            <article className="green-number">
              <strong>17,000</strong>
              <h3>Petrochemicals in use</h3>
              <p>
                The number available for home use, around 70% of which have not
                been tested for human health or environmental safety.
              </p>
              <small>Research shared by Green Cleaning Seattle</small>
            </article>
            <article className="green-number">
              <strong>63</strong>
              <h3>Products in an average home</h3>
              <p>
                The typical American household contains dozens of synthetic
                chemical cleaning products—often many more than we realize.
              </p>
              <small>Average based on US household research</small>
            </article>
            <article className="green-number">
              <strong>2–5×</strong>
              <h3>Higher indoor pollution possible</h3>
              <p>
                Indoor pollutant levels can be two to five times higher than
                outdoor levels, according to the US EPA.
              </p>
              <small>
                Source:{" "}
                <a
                  href="https://www.epa.gov/indoor-air-quality-iaq/introduction-indoor-air-quality"
                  target="_blank"
                  rel="noreferrer"
                >
                  epa.gov
                </a>
              </small>
            </article>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="Our green promise"
            title="How we show up for your home."
            description="The products are a start. The standard behind them is what makes the difference."
            align="center"
          />
          <div className="values-grid" style={{ marginTop: 38 }}>
            {greenClaims.map((claim) => {
              const Icon = icons[claim.icon];
              return (
                <article className="value-card" key={claim.title}>
                  <span className="value-card__icon">
                    <Icon size={20} aria-hidden="true" />
                  </span>
                  <h3>{claim.title}</h3>
                  <p>{claim.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section section--tint">
        <div className="container green-kit">
          <div className="green-kit__image">
            <Image
              src="/images/eco-products.jpg"
              alt="Refillable cleaning concentrate bottles, brushes, and natural soap"
              fill
              sizes="(max-width: 820px) 90vw, 44vw"
            />
            <span className="green-kit__tag">
              <Leaf
                size={13}
                aria-hidden="true"
                style={{ display: "inline", marginRight: 4, verticalAlign: -2 }}
              />
              In every TTJ kit
            </span>
          </div>
          <div className="green-kit__copy">
            <SectionHeading
              eyebrow="What we bring"
              title="A simple kit, held to a high standard."
            />
            <ul className="green-kit__list">
              <li>
                <Leaf size={16} aria-hidden="true" />
                <div>
                  <strong>Plant-based surface care</strong>
                  <p>Biodegradable formulas for kitchens, baths, and everyday surfaces.</p>
                </div>
              </li>
              <li>
                <ShieldCheck size={16} aria-hidden="true" />
                <div>
                  <strong>Color-coded microfibre</strong>
                  <p>Separate cloths for separate spaces—then washed and reused, not tossed.</p>
                </div>
              </li>
              <li>
                <Droplets size={16} aria-hidden="true" />
                <div>
                  <strong>Low-waste tools</strong>
                  <p>Durable mops, brushes, and refillable bottles designed to last.</p>
                </div>
              </li>
              <li>
                <HeartHandshake size={16} aria-hidden="true" />
                <div>
                  <strong>Fragrance with intention</strong>
                  <p>Essential-oil freshness—never synthetic perfume—with unscented options available.</p>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="green-leave-out">
            <div className="green-leave-out__top">
              <div>
                <span className="eyebrow eyebrow--light">
                  <Sparkles size={13} aria-hidden="true" /> What we leave out
                </span>
                <h2>Less of the stuff you don’t want.</h2>
              </div>
              <ButtonLink href="/green-living#green-faqs" variant="ghost" arrow="right">
                Read our green FAQs
              </ButtonLink>
            </div>
            <ul className="green-leave-out__list">
              {[
                "Chlorine bleach",
                "Synthetic dyes",
                "Artificial fragrance",
                "Single-use paper",
                "Harsh acid cleaners",
                "Aerosol sprays",
              ].map((item) => (
                <li key={item}>
                  <X size={14} aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section section--tint">
        <div className="container">
          <SectionHeading
            eyebrow="Go greener at home"
            title="Three easy places to start."
            description="You don’t need to overhaul everything. A few thoughtful swaps can make your home feel fresher—and your routine a little lighter."
            align="center"
          />
          <div className="green-tips" style={{ marginTop: 38 }}>
            <article className="green-tip">
              <span className="green-tip__number">01 / READ THE LABEL</span>
              <h3>Choose transparency over “natural.”</h3>
              <p>
                Look for full ingredient lists, plant-based formulas, and refill
                options. If a label is vague about fragrance, ask the company.
              </p>
            </article>
            <article className="green-tip">
              <span className="green-tip__number">02 / USE LESS</span>
              <h3>Start with water and microfibre.</h3>
              <p>
                For everyday dust and fingerprints, a damp high-quality microfibre
                cloth often does the job with no product at all.
              </p>
            </article>
            <article className="green-tip">
              <span className="green-tip__number">03 / REFILL FIRST</span>
              <h3>Keep bottles in the loop.</h3>
              <p>
                Concentrates and refill pouches use significantly less plastic.
                Keep one set of beautiful bottles and refill them again and again.
              </p>
            </article>
          </div>
          <p className="pricing-footnote" style={{ marginTop: 27 }}>
            <Sparkles size={14} aria-hidden="true" />
            Want our exact product list? <a href={site.emailHref}>Email us</a> and we’ll happily share it.
          </p>
        </div>
      </section>

      <section className="section faq-section" id="green-faqs">
        <div className="container faq-layout">
          <div className="faq-aside">
            <SectionHeading
              eyebrow="Green questions"
              title="Curious about the details?"
              description="We love talking about this stuff. Here are the questions we hear most."
            />
            <div className="faq-aside__card">
              <p>
                Have a sensitivity, allergy, or a specific ingredient you’d like to
                avoid? We’ll make a plan for it.
              </p>
              <a href={site.emailHref}>
                {site.email} <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            </div>
          </div>
          <FaqList items={greenFaqs} />
        </div>
      </section>

      <CtaBand
        title="Clean that feels good in every way."
        description="Let’s make your home fresh, comfortable, and free of the stuff you’d rather not bring through the door."
        primaryLabel="Get my green quote"
        primaryHref="/contact#quote"
      />
    </>
  );
}
