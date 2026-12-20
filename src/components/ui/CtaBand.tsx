import Link from "next/link";
import { Reveal } from "./Reveal";

interface CtaAction {
  label: string;
  href: string;
  variant: "primary" | "outline";
}

interface CtaBandProps {
  title: string;
  description: string;
  actions: readonly CtaAction[];
  sectionAlt?: boolean;
}

export function CtaBand({
  title,
  description,
  actions,
  sectionAlt = false,
}: CtaBandProps) {
  return (
    <section className={sectionAlt ? "section section-alt" : "section"}>
      <div className="container">
        <Reveal>
          <div className="cta-band">
            <h2>{title}</h2>
            <p>{description}</p>
            <div className="cta-actions">
              {actions.map((action) => (
                <Link
                  key={action.label + action.href}
                  href={action.href}
                  className={
                    action.variant === "primary"
                      ? "btn btn-primary"
                      : "btn btn-outline btn-outline--on-dark"
                  }
                >
                  {action.label}
                </Link>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
