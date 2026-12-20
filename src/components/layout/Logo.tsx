import Link from "next/link";

interface LogoProps {
  variant?: "light" | "dark";
}

export function Logo({ variant = "light" }: LogoProps) {
  const isLight = variant === "light";

  return (
    <Link href="/" className="logo" aria-label="Vertexa Digital Agency — Home">
      <span className="logo-mark" aria-hidden="true">
        <svg width="22" height="22" viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <path
            d="M7 9L16 25L25 9"
            stroke="#0B1F3A"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="16" cy="13" r="2.2" fill="#FFFFFF" />
        </svg>
      </span>
      <span className="logo-text" style={{ color: isLight ? "#FFFFFF" : "#0B1F3A" }}>
        Vertexa
        <small style={{ color: isLight ? "#5EEAD4" : "#176B5E" }}>Digital Agency</small>
      </span>
    </Link>
  );
}
