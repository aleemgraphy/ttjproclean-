import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  BadgeCheck,
  Check,
  HeartHandshake,
  Leaf,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  Star,
} from "lucide-react";
import { site, stats } from "@/lib/site";
import { PageHero } from "@/components/page-hero";
import { ButtonLink } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import { CtaBand } from "@/components/cta-band";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "TTJ Neat Pro is a thoughtful, locally operated Bellevue cleaning team. Meet the people, values, and eco-first approach behind the calm.",
  alternates: { canonical: "/about" },
};

const values = [
  {
    icon: HeartHandshake,
    title: "Care is the method",
    description:
      "We treat your home like someone we love lives there—because someone does. The careful details are the whole point.",
  },
  {
    icon: ShieldCheck,
    title: "People, not gigs",
    description:
      "Our cleaners are valued employees with fair pay, paid training, and real support. Good work starts with good care.",
  },
  {
    icon: Leaf,
    title: "Lighter on the planet",
    description:
      "Plant-based products, refillable bottles, and low-waste tools. A clean home shouldn’t leave a heavy footprint.",
  },
  {
    icon: MessageCircle,
    title: "Clear, human, kind",
    description:
      "Straightforward quotes, thoughtful communication, and no pressure. You’ll always know what to expect.",
  },
];

const promises = [
  "We arrive when we say we will",
  "We bring a complete, plant-based kit",
  "We follow your personalized care notes",
  "We communicate like people, not a portal",
  "We make it right if something’s missed",
  "We treat your space (and your pets) with care",
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "About" }]}
        eyebrow="Our story"
        title={
          <>
            Cleaning is our craft.
            <br />
            <em>Care</em> is our why.
          </>
        }
        description={
          <>
            TTJ Pro Neat &amp; Support Services is a woman-owned business based
            in Bellevue, Washington. Founded by Julliet Lwakatare, our company is
            committed to providing reliable, professional and personalized
            cleaning services to families, businesses and communities.
            <br />
            <br />
            Our mission is to create clean, comfortable and welcoming
            environments while treating every client with respect, integrity and
            care.
          </>
        }
        aside={
          <div className="intro-media intro-media--about">
            <div className="intro-media__image">
              <Image
                src="/images/home-clean.jpg"
                alt="A cleaner carrying a caddy and broom up a sunlit staircase"
                fill
                priority
                sizes="(max-width: 820px) 90vw, 42vw"
              />
            </div>
            <div className="intro-media__badge intro-media__badge--rating">
              <span>
                <Star size={13} fill="currentColor" aria-hidden="true" /> Local
              </span>
              <small>Bellevue-based, neighbor-loved</small>
            </div>
            <div className="intro-media__card">
              <span className="intro-media__icon">
                <HeartHandshake size={18} aria-hidden="true" />
              </span>
              <div>
                <strong>Small team. Full care.</strong>
                <p>Consistent people, careful training, genuine pride in the work.</p>
              </div>
            </div>
          </div>
        }
      >
        <ButtonLink href="/contact#quote" variant="primary" size="lg" arrow="up">
          Book a clean
        </ButtonLink>
        <Link href="/services" className="btn btn--secondary btn--lg">
          <span>See our services</span>
        </Link>
      </PageHero>

      <div className="trust-bar">
        <div className="container trust-bar__inner">
          <span className="trust-bar__item">
            <BadgeCheck size={17} aria-hidden="true" /> Locally owned & operated
          </span>
          <span className="trust-bar__item">
            <ShieldCheck size={17} aria-hidden="true" /> Licensed, bonded & insured
          </span>
          <span className="trust-bar__item">
            <Leaf size={17} aria-hidden="true" /> Plant-based, always
          </span>
          <span className="trust-bar__item">
            <HeartHandshake size={17} aria-hidden="true" /> Employees, not contractors
          </span>
          <span className="trust-bar__item">
            <Sparkles size={17} aria-hidden="true" /> 100% happiness promise
          </span>
        </div>
      </div>

      <section className="section">
        <div className="container about-story">
          <div className="about-story__images">
            <div className="about-story__image about-story__image--large">
              <Image
                src="/images/dusting.jpg"
                alt="A TTJ cleaner carefully dusting a shelf in a plant-filled home"
                fill
                sizes="(max-width: 820px) 58vw, 30vw"
              />
            </div>
            <div className="about-story__image about-story__image--small">
              <Image
                src="/images/window-clean.jpg"
                alt="A cleaner carefully wiping a window frame"
                fill
                sizes="(max-width: 820px) 36vw, 18vw"
              />
            </div>
            <div className="about-story__stamp">
              <Sparkles size={17} aria-hidden="true" />
              The little things are the big things.
            </div>
          </div>
          <div className="about-story__copy">
            <SectionHeading
              eyebrow="Why we exist"
              title="A cleaner home. A softer landing."
            />
            <p className="about-story__lead">
              We started TTJ Neat Pro with a feeling we couldn’t shake: your home
              should be the place where the day softens, not another item on the
              to-do list.
            </p>
            <p>
              In a world that moves fast, cleaning is one of those quiet acts of
              love that changes how a whole day feels. A bed made with care. A
              kitchen that smells like fresh air. A bathroom that feels like a
              small exhale. We notice those things—and we’re a little obsessed with
              getting them right.
            </p>
            <p>
              We’re proudly independent, locally operated, and intentionally
              small. Our team is made up of background-checked, trained employees
              who are paid fairly and treated with respect. We use plant-based
              products that are safe for the people, pets, and spaces we care for.
              And we bring the same thoughtful attention to every home, whether
              it’s a first deep clean or a weekly ritual.
            </p>
            <div className="about-story__signature">
              <span className="about-story__signature-mark">TTJ</span>
              <div>
                <strong>The TTJ Neat Pro team</strong>
                <span>Bellevue, Washington</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--tint">
        <div className="container">
          <SectionHeading
            eyebrow="What we stand for"
            title="Four things we’ll never cut corners on."
            description="The products matter. The process matters. But how we treat people matters most."
            align="center"
          />
          <div className="values-grid" style={{ marginTop: 38 }}>
            {values.map((value) => {
              const Icon = value.icon;
              return (
                <article className="value-card" key={value.title}>
                  <span className="value-card__icon">
                    <Icon size={20} aria-hidden="true" />
                  </span>
                  <h3>{value.title}</h3>
                  <p>{value.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section section--tight">
        <div className="container">
          <div className="stats-band">
            <div className="stats-band__inner">
              {stats.map((stat) => (
                <div className="stat" key={stat.label}>
                  <strong>{stat.value}</strong>
                  <span>{stat.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="about-craft">
            <div className="about-craft__image">
              <Image
                src="/images/mopping.jpg"
                alt="A person carefully mopping the floor of a calm, light-filled bedroom"
                fill
                sizes="(max-width: 820px) 100vw, 48vw"
              />
            </div>
            <div className="about-craft__body">
              <SectionHeading
                eyebrow="Our everyday promise"
                title="The details we never skip."
                tone="light"
              />
              <p>
                We keep our standards high and our team small enough to care. These
                are the little agreements behind every TTJ clean.
              </p>
              <ul className="about-craft__list">
                {promises.map((promise) => (
                  <li key={promise}>
                    <Check size={15} aria-hidden="true" />
                    {promise}
                  </li>
                ))}
              </ul>
              <span className="about-craft__signoff">
                <Sparkles size={15} aria-hidden="true" />
                {site.tagline}
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--mint">
        <div className="container">
          <div className="about-team-split">
            <div>
              <SectionHeading
                eyebrow="The team"
                title="The people behind your clean."
                description="Our cleaners are the heart of TTJ Neat Pro. They’re trained carefully, paid fairly, and trusted to represent our name in your home. We keep the same faces as often as we can, so your clean feels familiar."
              />
              <div className="about-team-notes">
                <span>
                  <BadgeCheck size={15} aria-hidden="true" /> Background checks
                </span>
                <span>
                  <ShieldCheck size={15} aria-hidden="true" /> Insured & bonded
                </span>
                <span>
                  <HeartHandshake size={15} aria-hidden="true" /> Paid training
                </span>
                <span>
                  <Leaf size={15} aria-hidden="true" /> Eco focused
                </span>
              </div>
              <ButtonLink
                href="/green-living"
                variant="secondary"
                arrow="up"
                className="about-team-cta"
              >
                How we clean green
              </ButtonLink>
            </div>
            <div className="about-team-photo">
              <Image
                src="/images/team-cleaning.jpg"
                alt="A cleaning team working together in a bright, modern living room"
                fill
                sizes="(max-width: 820px) 90vw, 42vw"
              />
              <span className="about-team-photo__tag">
                <Sparkles size={14} aria-hidden="true" /> Every home, treated like
                our own
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--tight">
        <div className="container">
          <div className="about-cta-note">
            <div>
              <SectionHeading
                eyebrow="Let’s meet"
                title="We’d love to care for your home."
                description="Tell us a little about your space, and we’ll help you find the right rhythm of clean."
              />
            </div>
            <div className="about-cta-note__actions">
              <ButtonLink href="/contact#quote" variant="primary" arrow="up">
                Get a free quote
              </ButtonLink>
              <a href={site.phoneHref} className="text-link">
                Or call {site.phone}{" "}
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      <CtaBand
        title="Where cleaning meets care."
        description="A spotless space, a lighter load, and the calm of knowing every detail was considered. That’s a TTJ clean."
      />
    </>
  );
}
