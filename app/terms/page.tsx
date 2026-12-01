import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "The terms that apply to TTJ Neat Pro cleaning quotes, bookings, cancellations, and service in Bellevue, Seattle, and the Eastside.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <>
      <PageHero
        compact
        crumbs={[{ label: "Terms of service" }]}
        eyebrow="Legal"
        title="The caring details."
        description="The practical agreements that help every TTJ clean feel clear, safe, and considerate for everyone."
      />

      <section className="legal-page">
        <div className="container">
          <div className="legal-page__inner">
            <p className="legal-page__updated">Last updated: November 30, 2026</p>
            <div className="legal-content">
              <h2>Quotes and booking</h2>
              <p>
                Quotes are based on the information you provide, including the size,
                condition, and frequency of service. They are valid for 30 days unless
                otherwise noted. A booking is confirmed only after we accept the service
                and you receive a written confirmation. If the actual condition of the
                home materially differs from what was described, we may adjust the scope
                or quote before service begins and will contact you first.
              </p>

              <h2>Access to your home</h2>
              <p>
                Please provide secure entry instructions at least 48 hours before your
                visit. If our team cannot access the home at the agreed time, we may need
                to charge for the reserved service time. Please secure pets and remove
                hazards or clutter from areas that need cleaning.
              </p>

              <h2>Rescheduling and cancellations</h2>
              <p>
                We ask for at least 48 hours’ notice to reschedule or cancel a one-time
                service, and 72 hours’ notice for recurring service. Cancellations with
                less than 48 hours’ notice may incur a $50 fee. Same-day cancellations,
                lockouts, and cancellations at arrival are charged at the full service
                amount, as the time has been reserved for you and our team has planned
                around it.
              </p>

              <h2>What we clean</h2>
              <p>
                Our teams clean interior residential and light commercial spaces. We do
                not provide biohazard, post-death, sewage, pest, pet-waste, mold, or
                exterior cleaning; moving of heavy items; wet-cleaning of carpets or
                blinds; or work above a one-step stool. If you are unsure whether a task
                is included, please ask before booking.
              </p>

              <h2>Supplies and equipment</h2>
              <p>
                We bring our own plant-based cleaning products and tools. For safety and
                consistency, our team may decline to use a product supplied by a client.
                If a specialty product is required for a surface in your home, please
                discuss it with us in advance.
              </p>

              <h2>Payment</h2>
              <p>
                Payment terms are confirmed at booking. Unless otherwise agreed, payment
                is due when service is completed. Late payments may incur fees, and
                recurring clients may be required to keep a card on file. Returned
                payments may be subject to a processing fee. Prices are in US dollars.
              </p>

              <h2>Our happiness promise</h2>
              <p>
                If something was missed, tell us within 24 hours of your service and we
                will return to correct it at no additional cost. This promise does not
                cover a change in scope, work limited at your request, or pre-existing
                damage and permanent stains that cleaning cannot reasonably resolve.
              </p>

              <h2>Damage and liability</h2>
              <p>
                We take great care in your home. If our team breaks or damages an item,
                please notify us within 48 hours and provide photos and any relevant
                receipts. We will work with you to resolve the matter. Please secure
                irreplaceable, fragile, or high-value items before cleaning. We are not
                responsible for normal wear, pre-existing damage, or items that were not
                properly secured.
              </p>

              <h2>Photography</h2>
              <p>
                We may occasionally ask to photograph before-and-after details for
                training or portfolio use. We will never publish photos that identify you
                or your home without your written permission.
              </p>

              <h2>Contact</h2>
              <p>
                Questions about these terms? Email{" "}
                <a href={site.emailHref}>{site.email}</a> or call{" "}
                <a href={site.phoneHref}>{site.phone}</a>. Our mailing address is{" "}
                {site.address}.
              </p>

              <div className="legal-note">
                These terms are a starting point for our service relationship. We may
                update them from time to time, and the date above reflects the current
                version.
              </div>
            </div>
            <div style={{ marginTop: 32 }}>
              <Link href="/contact" className="text-link">
                Ask us a question
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
