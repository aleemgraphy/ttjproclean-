import type { LucideIcon } from "lucide-react";
import {
  Building2,
  Church,
  ClipboardCheck,
  HeartHandshake,
  KeyRound,
  Landmark,
  RefreshCw,
  Store,
  Users,
} from "lucide-react";
import { commercialSectors, type CommercialSectorId } from "@/lib/site";
import { ButtonLink } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";

const sectorIcons: Record<CommercialSectorId, LucideIcon> = {
  churches: Church,
  government: Landmark,
  community: Users,
  "office-buildings": Building2,
  "property-management": KeyRound,
  retail: Store,
  nonprofit: HeartHandshake,
  janitorial: RefreshCw,
};

export function CommercialSectors() {
  return (
    <section
      className="section section--navy commercial-contracts"
      id="commercial-contracts"
    >
      <div className="container">
        <div className="commercial-contracts__top">
          <SectionHeading
            eyebrow="Commercial & government"
            title="Built for organizations with different needs."
            description="From Sunday services to city offices and multi-tenant buildings, we build a reliable scope around the way your organization operates."
            tone="light"
          />
          <span className="commercial-contracts__tag">
            <ClipboardCheck size={14} aria-hidden="true" />
            Proposal-ready care
          </span>
        </div>

        <div className="commercial-contracts__grid">
          {commercialSectors.map((sector) => {
            const Icon = sectorIcons[sector.id];
            return (
              <article className="commercial-sector" key={sector.id}>
                <span className="commercial-sector__icon">
                  <Icon size={20} aria-hidden="true" />
                </span>
                <h3>{sector.title}</h3>
                <p>{sector.description}</p>
              </article>
            );
          })}
        </div>

        <div className="commercial-contracts__cta">
          <div>
            <span className="commercial-contracts__cta-eyebrow">
              Commercial & government contracts
            </span>
            <h3>Commercial customers have different needs. Let&apos;s build a scope that fits.</h3>
            <p>
              Tell us about your facilities, schedules, and requirements. We&apos;ll
              prepare a written proposal built around your organization, not a
              residential checklist.
            </p>
          </div>
          <ButtonLink
            href="/commercial-proposal#proposal"
            variant="primary"
            size="lg"
            arrow="up"
            className="commercial-proposal-btn"
          >
            Request a Commercial Cleaning Proposal
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
