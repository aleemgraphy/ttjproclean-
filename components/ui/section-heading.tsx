import type { ReactNode } from "react";
import { Sparkles } from "lucide-react";

export function Eyebrow({
  children,
  tone = "dark",
  sparkle = true,
}: {
  children: ReactNode;
  tone?: "dark" | "light";
  sparkle?: boolean;
}) {
  return (
    <span className={`eyebrow eyebrow--${tone}`}>
      {sparkle && <Sparkles size={13} aria-hidden="true" />}
      {children}
    </span>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  tone = "dark",
  className = "",
}: {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  tone?: "dark" | "light";
  className?: string;
}) {
  return (
    <div
      className={`section-heading section-heading--${align} section-heading--${tone}${className ? ` ${className}` : ""}`}
    >
      {eyebrow && <Eyebrow tone={tone}>{eyebrow}</Eyebrow>}
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}
