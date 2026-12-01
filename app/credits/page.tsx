import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/page-hero";

export const metadata: Metadata = {
  title: "Photo Credits",
  description:
    "Photography and open-source credits for the TTJ Neat Pro website.",
  alternates: { canonical: "/credits" },
};

const photos = [
  {
    title: "Hero — joyful vacuuming",
    creator: "Vitaly Gariev",
    handle: "@silverkblack",
    href: "https://unsplash.com/@silverkblack",
  },
  {
    title: "Home clean — caddy & stairs",
    creator: "Josue Michel",
    handle: "@josuemichelphotography",
    href: "https://unsplash.com/@josuemichelphotography",
  },
  {
    title: "Deep clean — mirror detailing",
    creator: "Cristina Radulescu",
    handle: "@cathristic16",
    href: "https://unsplash.com/@cathristic16",
  },
  {
    title: "Kitchen interior",
    creator: "Clay Banks",
    handle: "@claybanks",
    href: "https://unsplash.com/@claybanks",
  },
  {
    title: "Bedroom interior",
    creator: "Spacejoy",
    handle: "@spacejoy",
    href: "https://unsplash.com/@spacejoy",
  },
  {
    title: "Office interior",
    creator: "Nastuh Abootalebi",
    handle: "@sunday_digital",
    href: "https://unsplash.com/@sunday_digital",
  },
  {
    title: "Bathroom interior",
    creator: "Steven Ungermann",
    handle: "@steveungermann",
    href: "https://unsplash.com/@steveungermann",
  },
  {
    title: "Eco cleaning products",
    creator: "Sophie",
    handle: "@sophiebarrowauthor",
    href: "https://unsplash.com/@sophiebarrowauthor",
  },
  {
    title: "Dusting & mopping",
    creator: "Vitaly Gariev",
    handle: "@silverkblack",
    href: "https://unsplash.com/@silverkblack",
  },
  {
    title: "Window detailing",
    creator: "CDC",
    handle: "@cdc",
    href: "https://unsplash.com/@cdc",
  },
  {
    title: "Cleaning team",
    creator: "Dreame Vacuum Cleaner",
    handle: "@dreametech",
    href: "https://unsplash.com/@dreametech",
  },
];

export default function CreditsPage() {
  return (
    <>
      <PageHero
        compact
        crumbs={[{ label: "Photo credits" }]}
        eyebrow="With thanks"
        title="The people behind the pictures."
        description="Our photography comes from generous creators sharing their work on Unsplash. A little credit is the least we can offer."
      />

      <section className="credits-page">
        <div className="container">
          <h2>A note on photography</h2>
          <p style={{ maxWidth: 680, marginTop: 12, color: "var(--muted)", fontSize: ".9rem", lineHeight: 1.75 }}>
            All photographs on this site are licensed under the{" "}
            <a
              href="https://unsplash.com/license"
              target="_blank"
              rel="noreferrer"
              style={{ color: "var(--aqua-700)", textDecoration: "underline" }}
            >
              Unsplash License
            </a>
            . They are representative of the feeling we want to create—not actual
            photos of TTJ Neat Pro clients’ homes or of our team members.
          </p>
          <div className="credits-list">
            {photos.map((photo) => (
              <div className="credit-card" key={photo.title + photo.creator}>
                <div>
                  <strong>{photo.title}</strong>
                  <span>
                    {photo.creator} · {photo.handle}
                  </span>
                </div>
                <a href={photo.href} target="_blank" rel="noreferrer">
                  Unsplash <ArrowUpRight size={13} aria-hidden="true" />
                </a>
              </div>
            ))}
          </div>

          <div className="credits-software">
            <h2>Made with care &amp; good tools</h2>
            <p>
              This website is built with{" "}
              <a href="https://nextjs.org" target="_blank" rel="noreferrer">
                Next.js
              </a>
              , styled with hand-written CSS, and uses icons from{" "}
              <a href="https://lucide.dev" target="_blank" rel="noreferrer">
                Lucide
              </a>
              . The typeface is{" "}
              <a href="https://fonts.google.com/specimen/Roboto" target="_blank" rel="noreferrer">
                Roboto
              </a>{" "}
              by Christian Robertson, available through Google Fonts.
            </p>
            <p>
              The TTJ Neat Pro name, voice, and visual identity were created for
              this site. Photography is credited above and used under the Unsplash
              License.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
