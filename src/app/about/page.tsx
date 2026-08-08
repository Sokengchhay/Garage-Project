import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import HeroVisual from "@/components/HeroVisual";
import CtaBand from "@/components/CtaBand";
import styles from "./about.module.css";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about GooDBy3 Garage — our story, mission, vision and experience in custom car modification.",
};

const TIMELINE = [
  {
    year: "2017",
    title: "GooDBy3 Garage Opens",
    desc: "Two-lift workshop, three technicians, one goal: fit it right.",
  },
  {
    year: "2019",
    title: "Performance Floor Added",
    desc: "Expanded into suspension, exhaust, and drivetrain modification work.",
  },
  {
    year: "2021",
    title: "In-House Parts Counter",
    desc: "Began stocking premium accessories directly, cutting wait times for customers.",
  },
  {
    year: "2024",
    title: "6-Bay Facility",
    desc: "Moved into a larger facility with a dedicated alignment rack and paint booth.",
  },
  {
    year: "2026",
    title: "1,200th Car Modified",
    desc: "Crossed our 1,200th completed build — and we're just getting started.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="Who We Are"
        title="About GooDBy3"
        crumbs={[{ label: "Home", href: "/" }, { label: "About" }]}
      />

      {/* Company Story */}
      <section className="section">
        <div className={`container ${styles.storyGrid}`}>
          <HeroVisual
            icon="fa-solid fa-screwdriver-wrench"
            tag="GDB3 // SINCE 2017"
            className="chamfer reveal"
          />
          <div className="reveal">
            <div className="eyebrow">Our Story</div>
            <h2>
              Started in one small bay. Still obsessed with the same details.
            </h2>
            <p style={{ color: "var(--muted)", marginTop: 18 }}>
              GooDBy3 Garage opened in 2017 as a two-lift workshop for a handful
              of regulars who wanted their cars fitted properly instead of fast.
              Word spread through the local car community, and the same obsession
              with clean wiring, correct torque specs, and honest quotes has
              carried through every bay we&apos;ve added since.
            </p>
            <p style={{ color: "var(--muted)", marginTop: 14 }}>
              Today we carry premium accessories from trusted brands and run a
              full custom modification floor — but the standard hasn&apos;t
              moved: if we wouldn&apos;t put it on our own car, it doesn&apos;t
              go on yours.
            </p>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="section asphalt" style={{ padding: 0 }}>
        <div className={styles.statStrip}>
          <div className={styles.stat}>
            <b>9</b>
            <span>Years Running</span>
          </div>
          <div className={styles.stat}>
            <b>1,200+</b>
            <span>Cars Modified</span>
          </div>
          <div className={styles.stat}>
            <b>14</b>
            <span>Certified Technicians</span>
          </div>
          <div className={styles.stat}>
            <b>4.9★</b>
            <span>Average Rating</span>
          </div>
        </div>
      </section>

      {/* Mission / Vision */}
      <section className="section">
        <div className="container">
          <div className="grid grid-2">
            <div className={`${styles.valueCard} reveal`}>
              <i className="fa-solid fa-bullseye" />
              <h3>Our Mission</h3>
              <p>
                To give every car owner access to premium parts and installation
                quality that used to be reserved for factory-backed race teams —
                at honest, itemized pricing.
              </p>
            </div>
            <div className={`${styles.valueCard} reveal`}>
              <i className="fa-solid fa-eye" />
              <h3>Our Vision</h3>
              <p>
                To be the garage car communities point to first when they talk
                about a build that was done right — from the first bolt to the
                final road test.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Timeline */}
      <section className="section dark">
        <div className="container">
          <div className="section-head reveal">
            <div className="eyebrow">Experience</div>
            <h2>Nine years on the lift.</h2>
          </div>
          <div className={styles.timeline}>
            {TIMELINE.map((t) => (
              <div key={t.year} className={`${styles.tlItem} reveal`}>
                <span className={styles.yr}>{t.year}</span>
                <div>
                  <h3 style={{ color: "var(--white)" }}>{t.title}</h3>
                  <p>{t.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title="Come see the bay for yourself."
        text="Walk-ins welcome, or book ahead so a lift's ready for you."
      >
        <Link href="/contact" className="btn btn-dark">
          Get in Touch
        </Link>
      </CtaBand>
    </>
  );
}
