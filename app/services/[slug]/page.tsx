import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowRight,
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
    description: `${service.description} ${service.startingPrice === "Custom" ? "Request a tailored quote" : `Starting from ${service.startingPrice}`} with TTJ Neat Pro in ${site.serviceArea}.`,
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
      priceCurrency: "USD",
      description:
        service.startingPrice === "Custom"
          ? "Custom quote after consultation"
          : `Starting from ${service.startingPrice}`,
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
                <div className="detail-hero__price">
                  <span>
                    {service.startingPrice === "Custom" ? "Pricing" : "Starting from"}
                  </span>
                  <strong>
                    {service.startingPrice === "Custom"
                      ? "Let’s talk"
                      : service.startingPrice}
                  </strong>
                </div>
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
                  href={`/contact?service=${service.slug}#quote`}
                  variant="primary"
                  size="lg"
                  arrow="up"
                >
                  Book this clean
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
                <strong>Every detail, considered.</strong>
                <p>Your personalized checklist is confirmed before we arrive.</p>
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
              {service.description} Here’s what you can expect from your visit—and
              if there’s something specific you’d like us to focus on, just add it
              to your care notes.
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
                Your kind of clean
              </span>
              <h3 style={{ marginTop: 12 }}>
                {service.startingPrice === "Custom"
                  ? "Let’s build your quote."
                  : `From ${service.startingPrice}, tailored to your home.`}
              </h3>
              <p>
                Tell us about your space and we’ll confirm a clear, personal quote
                within one business day.
              </p>
              <ButtonLink
                href={`/contact?service=${service.slug}#quote`}
                variant="aqua"
                arrow="up"
              >
                Request my quote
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
              <h3>Before we arrive</h3>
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

      <section className="detail-perfect">
        <div className="container">
          <SectionHeading
            eyebrow="Perfect for"
            title="Made for the way you actually live."
            description="The best clean isn’t one-size-fits-all. Here’s who this service tends to feel just right for."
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
              description="Add any of these to your quote. We’ll make sure there’s enough time to do them beautifully."
            />
            <div style={{ marginTop: 26 }}>
              <Link href="/pricing" className="text-link">
                See all add-ons <ArrowRight size={15} aria-hidden="true" />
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
                We serve {site.serviceArea} with flexible weekly, biweekly, and
                one-time appointments.
              </p>
              <a href="/contact#quote">
                Ask us anything <ArrowUpRight size={14} aria-hidden="true" />
              </a>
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
        title={`Ready for ${service.name.toLowerCase()}?`}
        description="We’ll confirm your home’s details, recommend the right level of care, and send a clear quote before we book."
        primaryLabel="Get my free quote"
        primaryHref={`/contact?service=${service.slug}#quote`}
      />
    </>
  );
}
