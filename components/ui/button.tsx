import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";

type Variant = "primary" | "secondary" | "light" | "aqua" | "ghost";
type Size = "md" | "lg" | "sm";
type Arrow = "right" | "up" | "none";

type BaseProps = {
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  arrow?: Arrow;
  className?: string;
};

type ButtonLinkProps = BaseProps &
  Omit<ComponentProps<typeof Link>, "className" | "children">;

export function ButtonLink({
  children,
  variant = "primary",
  size = "md",
  arrow = "right",
  className = "",
  ...props
}: ButtonLinkProps) {
  return (
    <Link
      className={`btn btn--${variant} btn--${size}${className ? ` ${className}` : ""}`}
      {...props}
    >
      <span>{children}</span>
      {arrow === "right" && (
        <ArrowRight className="btn__icon" aria-hidden="true" size={17} />
      )}
      {arrow === "up" && (
        <ArrowUpRight className="btn__icon" aria-hidden="true" size={17} />
      )}
    </Link>
  );
}

type ButtonProps = BaseProps &
  Omit<ComponentProps<"button">, "className" | "children">;

export function Button({
  children,
  variant = "primary",
  size = "md",
  arrow = "right",
  className = "",
  ...props
}: ButtonProps) {
  return (
    <button
      className={`btn btn--${variant} btn--${size}${className ? ` ${className}` : ""}`}
      {...props}
    >
      <span>{children}</span>
      {arrow === "right" && (
        <ArrowRight className="btn__icon" aria-hidden="true" size={17} />
      )}
      {arrow === "up" && (
        <ArrowUpRight className="btn__icon" aria-hidden="true" size={17} />
      )}
    </button>
  );
}
