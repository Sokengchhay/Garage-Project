import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import ServiceCard from "@/components/ServiceCard";
import CtaBand from "@/components/CtaBand";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Installation services, performance tuning, and bundled service packages at GooDBy3 Garage.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        eyebrow="What We Do"
        title="Services"
        crumbs={[{ label: "Home", href: "/" }, { label: "Services" }]}
      />

      {/* Installation Services */}
      <section className="section">
        <div className="container">
          <div className="section-head reveal">
            <div className="eyebrow">Installation Services</div>
            <h2>Fitted right, first time.</h2>
            <p>
              Every part we sell — or every part you bring in — is installed by a
              certified technician on our own lift.
            </p>
          </div>
          <div className="grid grid-3">
            <ServiceCard
              num="01 / EXTERIOR"
              icon="fa-solid fa-car-side"
              title="Body & Aero Install"
              desc="Splitters, diffusers, fender flares, and full bodykits — aligned and gap-checked to factory tolerance."
              items={[
                "Panel alignment & gap check",
                "Paint-matched fasteners",
                "Post-install road test",
              ]}
              ctaLabel="Book This Service"
              ctaHref="/contact"
            />
            <ServiceCard
              num="02 / MECHANICAL"
              icon="fa-solid fa-gauge-high"
              title="Performance Install"
              desc="Suspension, exhaust, intake, and drivetrain components installed and torqued to spec."
              items={[
                "Alignment included",
                "Dyno verification available",
                "Torque-spec documentation",
              ]}
              ctaLabel="Book This Service"
              ctaHref="/contact"
            />
            <ServiceCard
              num="03 / ELECTRICAL"
              icon="fa-solid fa-bolt"
              title="Lighting & Electronics"
              desc="LED lighting, sound systems, and wiring integration done clean — no cut-and-splice shortcuts."
              items={[
                "Plug-and-play harnesses",
                "Sealed, weatherproof wiring",
                "Fuse & load testing",
              ]}
              ctaLabel="Book This Service"
              ctaHref="/contact"
            />
          </div>
        </div>
      </section>

      {/* Service Packages */}
      <section className="section dark">
        <div className="container">
          <div className="section-head reveal">
            <div className="eyebrow">Bundled &amp; Ready</div>
            <h2>Service Packages</h2>
            <p style={{ color: "#9CA3AF" }}>
              Popular combinations, bundled at a better price than booking piece
              by piece.
            </p>
          </div>
          <div className="grid grid-3">
            <ServiceCard
              num="STARTER"
              icon="fa-solid fa-flag-checkered"
              title="Daily Refresh Package"
              desc="Alignment, brake inspection, and a lighting upgrade — a quick refresh for the daily driver."
              items={[
                "4-wheel alignment",
                "Brake pad & rotor check",
                "LED headlight upgrade",
              ]}
              ctaLabel="Get a Quote"
              ctaHref="/contact"
            />
            <ServiceCard
              num="MOST BOOKED"
              icon="fa-solid fa-gauge-high"
              title="Stage 1 Performance Package"
              desc="Intake, cat-back exhaust, and coilover install — a balanced first step into performance."
              items={[
                "Cold air intake",
                "Cat-back exhaust",
                "Coilover suspension",
              ]}
              ctaLabel="Get a Quote"
              ctaHref="/contact"
              ctaVariant="primary"
              highlight
            />
            <ServiceCard
              num="FULL BUILD"
              icon="fa-solid fa-trophy"
              title="Track-Ready Package"
              desc="Full aero, coilovers, forged wheels, and a bucket seat swap for track-day builds."
              items={[
                "Widebody kit + aero",
                "Forged wheel set",
                "Racing seat & harness",
              ]}
              ctaLabel="Get a Quote"
              ctaHref="/contact"
            />
          </div>
        </div>
      </section>

      <CtaBand
        title="Ready to book your bay?"
        text="Tell us your car and what you need — we'll confirm timing and price."
      >
        <Link href="/contact" className="btn btn-dark">
          Book Service
        </Link>
      </CtaBand>
    </>
  );
}
