import Link from "next/link";
import type { ReactNode } from "react";
import { ChevronRight } from "lucide-react";
import { Eyebrow } from "@/components/ui/section-heading";

export type Crumb = { label: string; href?: string };

export function PageHero({
  crumbs,
  eyebrow,
  title,
  description,
  children,
  aside,
  compact = false,
}: {
  crumbs?: Crumb[];
  eyebrow: string;
  title: ReactNode;
  description: ReactNode;
  children?: ReactNode;
  aside?: ReactNode;
  compact?: boolean;
}) {
  return (
    <section className={`page-hero${compact ? " page-hero--compact" : ""}`}>
      <div className="page-hero__orb page-hero__orb--one" aria-hidden="true" />
      <div className="page-hero__orb page-hero__orb--two" aria-hidden="true" />
      <div className="container">
        {crumbs && (
          <nav className="breadcrumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            {crumbs.map((crumb) => (
              <span key={crumb.label}>
                <ChevronRight size={12} aria-hidden="true" />
                {crumb.href ? (
                  <Link href={crumb.href}>{crumb.label}</Link>
                ) : (
                  <span aria-current="page">{crumb.label}</span>
                )}
              </span>
            ))}
          </nav>
        )}
        <div className={`page-hero__grid${aside ? " has-aside" : ""}`}>
          <div className="page-hero__copy">
            <Eyebrow>{eyebrow}</Eyebrow>
            <h1>{title}</h1>
            <p className="page-hero__description">{description}</p>
            {children && <div className="page-hero__actions">{children}</div>}
          </div>
          {aside && <div className="page-hero__aside">{aside}</div>}
        </div>
      </div>
    </section>
  );
}
