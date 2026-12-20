import type { Metadata } from "next";
import { DiscoveryBooking } from "@/components/sections/DiscoveryBooking";
import { PageHero } from "@/components/ui/PageHero";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Contact Us",
  description:
    "Get in touch with Vertexa Digital Agency for a free quote on website development, revamp & SEO, scalable builds, or hosting.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <PageHero
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]}
        eyebrow="Get in touch"
        title="Let's talk about your website"
        lead="Fill in the form and we'll reply within one business day — or pick an instant discovery call slot alongside it."
      />

      <section className="section">
        <DiscoveryBooking />
      </section>
    </>
  );
}
