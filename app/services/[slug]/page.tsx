import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowUpRight,
  BadgeCheck,
  Check,
  Clock3,
  HeartHandshake,
  Leaf,
  Sparkles,
  Star,
} from "lucide-react";
import { services, site } from "@/lib/site";
import { ButtonLink } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import { ServiceGlyph } from "@/components/ui/service-glyph";
import { FaqList } from "@/components/faq-list";
import { CtaBand } from "@/components/cta-band";
import { CommercialSectors } from "@/components/commercial-sectors";

type ServicePageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);
  if (!service) return {};

  return {
    title: service.name,
    description: `${service.description} ${
      service.isCommercial
        ? `Request a commercial cleaning proposal from TTJ Neat Pro in ${site.serviceArea}.`
        : `Request a personalized quote with TTJ Neat Pro in ${site.serviceArea}.`
    }`,
    alternates: { canonical: `/services/${service.slug}` },
    openGraph: {
      title: `${service.name} | TTJ Neat Pro`,
      description: service.description,
      images: [{ url: service.image, alt: service.imageAlt }],
    },
  };
}

export default async function ServiceDetailPage({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);
  if (!service) notFound();

  const isCommercial = service.isCommercial === true;
  const consultHref = isCommercial
    ? "/commercial-proposal#proposal"
    : `/contact?service=${service.slug}#quote`;

  const related = services
    .filter((item) => item.slug !== service.slug)
    .slice(0, 3);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.name,
    description: service.longDescription,
    serviceType: service.name,
    provider: {
      "@type": "LocalBusiness",
      name: site.displayName,
      url: site.url,
      telephone: site.phone,
    },
    areaServed: site.serviceArea,
    offers: {
      "@type": "Offer",
      description: service.isCommercial
        ? "Written commercial cleaning proposal after a walkthrough"
        : "Personalized quote after a consultation",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <section className="detail-hero">
        <div className="container">
          <nav className="breadcrumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span>
              <span aria-hidden="true">/</span>
              <Link href="/services">Services</Link>
            </span>
            <span>
              <span aria-hidden="true">/</span>
              <span aria-current="page">{service.name}</span>
            </span>
          </nav>

          <div className="detail-hero__inner">
            <div className="detail-hero__copy">
              <span className={`service-row__meta`}>
                <ServiceGlyph name={service.icon} size={14} />
                {service.eyebrow}
              </span>
              <h1>{service.name}</h1>
              <p className="detail-hero__description">{service.longDescription}</p>

              <div className="detail-hero__meta">
                <span className="detail-hero__meta-item">
                  <Clock3 size={14} aria-hidden="true" />
                  {service.duration}
                </span>
                <span className="detail-hero__meta-item">
                  <Star size={14} fill="currentColor" aria-hidden="true" />
                  {site.rating} client rating
                </span>
              </div>

              <div className="detail-hero__actions">
                <ButtonLink
                  href={consultHref}
                  variant="primary"
                  size="lg"
                  arrow="up"
                  className={isCommercial ? "btn--wrap" : undefined}
                >
                  {isCommercial
                    ? "Request a Commercial Cleaning Proposal"
                    : "Book this clean"}
                </ButtonLink>
                <a className="btn btn--secondary btn--lg" href={site.phoneHref}>
                  <span>Ask a question</span>
                </a>
              </div>

              <div className="detail-hero__assurances">
                <span>
                  <Leaf size={14} aria-hidden="true" /> Plant-based kit included
                </span>
                <span>
                  <BadgeCheck size={14} aria-hidden="true" /> Vetted, insured team
                </span>
                <span>
                  <HeartHandshake size={14} aria-hidden="true" /> Happiness promise
                </span>
              </div>
            </div>

            <div className="detail-hero__visual">
              <div className="detail-hero__image">
                <Image
                  src={service.image}
                  alt={service.imageAlt}
                  fill
                  priority
                  sizes="(max-width: 820px) 100vw, 42vw"
                />
              </div>
              <div className="detail-hero__floating">
                <Sparkles size={18} aria-hidden="true" />
                <strong>
                  {isCommercial
                    ? "A written scope before we begin."
                    : "Every detail, considered."}
                </strong>
                <p>
                  {isCommercial
                    ? "Your service plan is documented and agreed before the first clean."
                    : "Your personalized checklist is confirmed before we arrive."}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="detail-body">
        <div className="container detail-body__grid">
          <div className="detail-includes">
            <SectionHeading
              eyebrow="What’s included"
              title="A checklist that goes the extra mile."
              className="detail-includes__heading"
            />
            <p className="detail-includes__lead">
              {service.description}{" "}
              {isCommercial
                ? "Here's what your team can expect from a commercial contract - and if your organization needs something specific, we will build it into the written scope."
                : "Here's what you can expect from your visit—and if there's something specific you'd like us to focus on, just add it to your care notes."}
            </p>
            <ul className="detail-checklist">
              {service.includes.map((item) => (
                <li key={item}>
                  <Check size={15} aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <aside className="detail-aside">
            <div className="detail-aside__card detail-aside__card--dark">
              <span className="service-row__meta" style={{ color: "var(--aqua-300)" }}>
                <Sparkles size={13} aria-hidden="true" />
                {isCommercial ? "Commercial & government" : "Your kind of clean"}
              </span>
              <h3 style={{ marginTop: 12 }}>
                {isCommercial
                  ? "A scope built around your organization."
                  : "A clean built around your home."}
              </h3>
              <p>
                {isCommercial
                  ? "Tell us about your facilities, schedules, and requirements. We'll prepare a written proposal within one business day."
                  : "Tell us about your space and we'll build a clear, personal quote within one business day."}
              </p>
              <ButtonLink
                href={consultHref}
                variant="aqua"
                arrow="up"
                className={isCommercial ? "btn--wrap" : undefined}
              >
                {isCommercial
                  ? "Request a commercial proposal"
                  : "Request my quote"}
              </ButtonLink>
            </div>

            <div className="detail-aside__card">
              <h3>Good to know</h3>
              <div className="detail-facts">
                <div className="detail-fact">
                  <span>Cadence</span>
                  <strong>{service.cadence}</strong>
                </div>
                <div className="detail-fact">
                  <span>Typical time</span>
                  <strong>{service.duration}</strong>
                </div>
                <div className="detail-fact">
                  <span>Best for</span>
                  <strong>{service.bestFor}</strong>
                </div>
                <div className="detail-fact">
                  <span>Supplies</span>
                  <strong>Included</strong>
                </div>
              </div>
            </div>

            <div className="detail-aside__card">
              <h3>{isCommercial ? "Contract notes" : "Before we arrive"}</h3>
              <ul className="detail-aside__list">
                {service.goodToKnow.map((item) => (
                  <li key={item}>
                    <Check size={13} aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
              <a className="contact-card__link" href={site.phoneHref}>
                Questions? Call {site.phone}
                <ArrowUpRight size={13} aria-hidden="true" />
              </a>
            </div>
          </aside>
        </div>
      </section>

      {isCommercial && <CommercialSectors />}

      <section className="detail-perfect">
        <div className="container">
          <SectionHeading
            eyebrow="Perfect for"
            title={
              isCommercial
                ? "Made for the way your organization works."
                : "Made for the way you actually live."
            }
            description={
              isCommercial
                ? "Every facility has its own rhythm. These are the organizations and teams we are built to support."
                : "The best clean isn’t one-size-fits-all. Here’s who this service tends to feel just right for."
            }
          />
          <div className="detail-perfect__grid">
            {service.perfectFor.map((item, index) => (
              <article className="detail-perfect__card" key={item.title}>
                <span className="detail-perfect__number">
                  0{index + 1} / 0{service.perfectFor.length}
                </span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="detail-extras">
        <div className="container detail-extras__grid">
          <div>
            <SectionHeading
              eyebrow="Make it yours"
              title="A few favorite extras."
              description={
                isCommercial
                  ? "Add any of these to your proposal. We'll make sure your scope and schedule cover them from the start."
                  : "Add any of these to your quote. We’ll make sure there’s enough time to do them beautifully."
              }
            />
            <div style={{ marginTop: 26 }}>
              <Link href={consultHref} className="text-link">
                {isCommercial ? "Add extras to your proposal" : "Ask about extras"}{" "}
                <ArrowUpRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </div>
          <ul className="extras-list">
            {service.extras.map((extra) => (
              <li key={extra}>
                <Sparkles size={15} aria-hidden="true" />
                {extra}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section--tint faq-section">
        <div className="container faq-layout">
          <div className="faq-aside">
            <SectionHeading
              eyebrow={`${service.navName} questions`}
              title="A little more clarity."
              description="If you don’t see your question, send it our way—we love a good detail."
            />
            <div className="faq-aside__card">
              <p>
                {isCommercial
                  ? `We support churches, government offices, community centers, property teams, and other organizations across ${site.serviceArea} with written scopes and recurring schedules.`
                  : `We serve ${site.serviceArea} with flexible weekly, biweekly, and one-time appointments.`}
              </p>
              <Link
                href={
                  isCommercial
                    ? "/commercial-proposal#proposal"
                    : "/contact#quote"
                }
              >
                {isCommercial ? "Request a proposal" : "Ask us anything"}{" "}
                <ArrowUpRight size={14} aria-hidden="true" />
              </Link>
            </div>
          </div>
          <FaqList items={service.faqs} />
        </div>
      </section>

      <section className="section detail-related">
        <div className="container">
          <SectionHeading
            eyebrow="Keep exploring"
            title="You might also love."
          />
          <div className="detail-related__grid">
            {related.map((item) => (
              <Link
                href={`/services/${item.slug}`}
                className="related-card"
                key={item.slug}
              >
                <span className="related-card__icon">
                  <ServiceGlyph name={item.icon} size={19} />
                </span>
                <h3>{item.name}</h3>
                <p>{item.tagline}</p>
                <span className="related-card__link">
                  Discover {item.navName.toLowerCase()}{" "}
                  <ArrowUpRight size={13} aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title={
          isCommercial
            ? "Let’s build a cleaning proposal for your organization."
            : `Ready for ${service.name.toLowerCase()}?`
        }
        description={
          isCommercial
            ? "Tell us about your facilities, schedules, and requirements. We’ll prepare a written commercial proposal for your team."
            : "We’ll confirm your home’s details, recommend the right level of care, and send a clear quote before we book."
        }
        primaryLabel={
          isCommercial
            ? "Request a Commercial Cleaning Proposal"
            : "Get my free quote"
        }
        primaryHref={consultHref}
      />
    </>
  );
}
