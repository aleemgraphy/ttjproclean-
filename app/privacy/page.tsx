import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How TTJ Neat Pro collects, uses, and protects the information you share when requesting a cleaning quote or booking a service.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        compact
        crumbs={[{ label: "Privacy policy" }]}
        eyebrow="Legal"
        title="Your privacy matters."
        description="Plain-English information about what we collect, why we collect it, and how we care for it."
      />

      <section className="legal-page">
        <div className="container">
          <div className="legal-page__inner">
            <p className="legal-page__updated">Last updated: November 30, 2026</p>
            <div className="legal-content">
              <h2>What we collect</h2>
              <p>
                When you request a quote or book a clean, we may collect your name,
                email address, phone number, home ZIP code, home details (such as
                bedrooms, bathrooms, and condition), preferred service and timing,
                entry instructions, and any notes you choose to share. If you subscribe
                to our newsletter, we collect the email address you provide.
              </p>

              <h2>How we use it</h2>
              <p>
                We use your information to respond to your quote request, prepare and
                deliver cleaning services, communicate about scheduling, improve our
                services, and—only if you opt in—send occasional updates. We do not
                sell your personal information.
              </p>

              <h2>Who we share it with</h2>
              <p>
                We share information only with trusted service providers who help us
                operate our business (for example, scheduling, payments, email, and
                website hosting), and only as needed. They are expected to protect it.
                We may also disclose information if required by law or to protect the
                safety and rights of our team, clients, or others.
              </p>

              <h2>How we protect it</h2>
              <p>
                We use reasonable administrative and technical safeguards designed to
                protect personal information. No method of transmission or storage is
                completely secure, so we encourage you to avoid sending sensitive
                information (such as full payment card details) by email or through
                our website forms.
              </p>

              <h2>How long we keep it</h2>
              <p>
                We retain booking and service records for as long as needed to provide
                services, meet tax and legal obligations, and resolve concerns. You can
                ask us to delete information that we are not required to retain.
              </p>

              <h2>Cookies and analytics</h2>
              <p>
                This website uses only the technical storage needed to display pages and
                remember basic preferences. If we add analytics or marketing cookies in
                the future, we will update this policy and provide appropriate choices.
              </p>

              <h2>Your choices</h2>
              <p>
                You can ask us to access, correct, or delete your personal information,
                or to stop sending marketing messages. You can unsubscribe from any
                marketing email using the link in that email.
              </p>

              <h2>Children</h2>
              <p>
                Our services and website are intended for adults. We do not knowingly
                collect personal information from children under 13.
              </p>

              <h2>Contact</h2>
              <p>
                Questions about this policy or your information? Email{" "}
                <a href={site.emailHref}>{site.email}</a> or call{" "}
                <a href={site.phoneHref}>{site.phone}</a>. You can also write to{" "}
                {site.legalName}, {site.address}.
              </p>

              <div className="legal-note">
                This policy is intended to provide a clear overview of our current
                practices. We may update it as our services evolve, and the date above
                will reflect the latest version.
              </div>
            </div>
            <div style={{ marginTop: 32 }}>
              <Link href="/contact" className="text-link">
                Contact us with a question
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
