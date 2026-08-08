import Link from "next/link";
import Image from "next/image";
import Hero from "@/components/Hero";
import ProductCard from "@/components/ProductCard";
import ServiceCard from "@/components/ServiceCard";
import Feature from "@/components/Feature";
import HeroVisual from "@/components/HeroVisual";
import CtaBand from "@/components/CtaBand";
import { getFeaturedProducts } from "@/data/products";
import { GALLERY_PREVIEW } from "@/data/gallery";
import gallery from "@/components/Gallery.module.css";
import styles from "./page.module.css";

const FEATURES = [
  {
    icon: "fa-solid fa-certificate",
    title: "Certified Technicians",
    desc: "Every fitter on the floor is trained and certified on the brands we carry.",
  },
  {
    icon: "fa-solid fa-shield-halved",
    title: "12-Month Warranty",
    desc: "Parts and labor are backed for a full year on every job we complete.",
  },
  {
    icon: "fa-solid fa-clock",
    title: "Fast Turnaround",
    desc: "Most installs are done same-day so your car isn't sitting on the lift longer than it needs to.",
  },
  {
    icon: "fa-solid fa-tags",
    title: "Transparent Pricing",
    desc: "Every quote is itemized upfront — no surprise line items at pickup.",
  },
];

export default function HomePage() {
  const featured = getFeaturedProducts();

  return (
    <>
      <Hero />
      <div className="tread" />

      {/* Featured Products */}
      <section className="section">
        <div className="container">
          <div className="section-head reveal">
            <div className="eyebrow">Shop The Garage</div>
            <h2>Featured Products</h2>
            <p>
              A hand-picked cut of what&apos;s moving fastest off the shelf this
              month.
            </p>
          </div>
          <div className="grid grid-4">
            {featured.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
          <div className={styles.center}>
            <Link href="/products" className="btn btn-outline-dark">
              View All Products <i className="fa-solid fa-arrow-right" />
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Services */}
      <section className="section dark">
        <div className="container">
          <div className="section-head reveal">
            <div className="eyebrow">What We Do</div>
            <h2>Featured Services</h2>
            <p style={{ color: "#9CA3AF" }}>
              From a single part fitted right to a full ground-up build.
            </p>
          </div>
          <div className="grid grid-3">
            <ServiceCard
              num="01 / INSTALL"
              icon="fa-solid fa-screwdriver-wrench"
              title="Installation Services"
              desc="Certified fitters install every accessory to factory-plus standard — parts, wiring, and alignment included."
              ctaLabel="Learn More"
              ctaHref="/services"
            />
            <ServiceCard
              num="02 / BUILD"
              icon="fa-solid fa-gauge-high"
              title="Performance Tuning"
              desc="Suspension, exhaust, and intake packages tuned together for a build that actually behaves on the road."
              ctaLabel="Learn More"
              ctaHref="/services"
            />
            <ServiceCard
              num="03 / PACKAGE"
              icon="fa-solid fa-box-open"
              title="Service Packages"
              desc="Bundled maintenance and modification packages built around your car and your budget."
              ctaLabel="Learn More"
              ctaHref="/services"
            />
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section">
        <div className={`container ${styles.whyGrid}`}>
          <div className="reveal">
            <div className="eyebrow">Why GooDBy3</div>
            <h2>Every bolt, torqued right.</h2>
            <div style={{ marginTop: 10 }}>
              {FEATURES.map((f) => (
                <Feature key={f.title} {...f} />
              ))}
            </div>
          </div>
          <HeroVisual
            icon="fa-solid fa-oil-can"
            tag="GDB3 // TECH FLOOR"
            imageUrl="https://i.pinimg.com/736x/4d/c5/36/4dc536e00490c3be5cbf6e7530c059f1.jpg"
            className="chamfer reveal"
          />
        </div>
      </section>

      {/* Gallery Preview */}
      <section className="section dark">
        <div className="container">
          <div className="section-head center reveal">
            <div className="eyebrow">Completed Work</div>
            <h2>From the Gallery</h2>
            <p style={{ color: "#9CA3AF" }}>
              A snapshot of recent builds that rolled out of the bay.
            </p>
          </div>
          <div className={gallery.galleryGrid}>
            {GALLERY_PREVIEW.map((g) => (
              <div
                key={g.title}
                className={`${gallery.gitem} ${g.tone} reveal`}
                data-title={g.title}
              >
                <Image
                  src={g.image}
                  alt={g.title}
                  fill
                  sizes="(max-width: 640px) 100vw, 33vw"
                  style={{ objectFit: "cover" }}
                />
              </div>
            ))}
          </div>
          <div className={styles.center}>
            <Link href="/gallery" className="btn btn-outline">
              View Full Gallery <i className="fa-solid fa-arrow-right" />
            </Link>
          </div>
        </div>
      </section>

      <CtaBand
        title="Ready to build?"
        text="Get a free, itemized quotation for your project within 24 hours."
      >
        <Link href="/contact" className="btn btn-dark">
          Request a Quote
        </Link>
        <a href="tel:+85587273155" className="btn btn-outline">
          <i className="fa-solid fa-phone" /> Call Us
        </a>
      </CtaBand>
    </>
  );
}
