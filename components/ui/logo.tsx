import Link from "next/link";
import { site } from "@/lib/site";

export function Logo({ inverted = false }: { inverted?: boolean }) {
  return (
    <Link
      href="/"
      className={`logo${inverted ? " logo--inverted" : ""}`}
      aria-label={`${site.displayName} home`}
    >
      <span className="logo__mark" aria-hidden="true">
        <svg viewBox="0 0 44 44" fill="none">
          <defs>
            <linearGradient id="logo-bg" x1="0" y1="0" x2="44" y2="44">
              <stop stopColor="#0A3431" />
              <stop offset="1" stopColor="#041F20" />
            </linearGradient>
            <linearGradient id="logo-spark" x1="12" y1="8" x2="34" y2="37">
              <stop stopColor="#9CFCDF" />
              <stop offset="1" stopColor="#08F7AF" />
            </linearGradient>
          </defs>
          <rect width="44" height="44" rx="14" fill="url(#logo-bg)" />
          <path
            d="M12.2 25.9c5.2-.8 8.1-3.7 8.9-8.9.8 5.2 3.7 8.1 8.9 8.9-5.2.8-8.1 3.7-8.9 8.9-.8-5.2-3.7-8.1-8.9-8.9Z"
            fill="url(#logo-spark)"
          />
          <circle cx="31.5" cy="12.5" r="3.1" fill="#fff" />
          <path
            d="M9 33.5c5.7 2.3 18 2.4 25.6-2"
            stroke="#4AE5E8"
            strokeWidth="1.5"
            strokeLinecap="round"
            opacity=".75"
          />
        </svg>
      </span>
      <span className="logo__wordmark">
        <span className="logo__name">ttj</span>
        <span className="logo__sub">neat pro</span>
      </span>
    </Link>
  );
}
