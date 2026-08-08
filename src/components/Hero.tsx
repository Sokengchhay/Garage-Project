import Link from "next/link";
import HeroVisual from "./HeroVisual";
import styles from "./Hero.module.css";

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className="hero-stripes" />
      <div className={`container ${styles.heroGrid}`}>
        <div className={styles.heroCopy}>
          <div className="eyebrow">Custom Garage &amp; Accessories</div>
          <h1>
            Built different.
            <br />
            Driven by <span>you.</span>
          </h1>
          <p>
            GooDBy3 Garage fits out daily drivers and track builds alike —
            premium accessories, custom modification work, and installation done
            right the first time.
          </p>
          <div className={styles.heroActions}>
            <Link href="/products" className="btn btn-primary">
              <i className="fa-solid fa-cart-shopping" /> Browse Products
            </Link>
            <Link href="/contact" className="btn btn-outline">
              <i className="fa-solid fa-calendar-check" /> Book a Service
            </Link>
          </div>
          <div className={styles.heroStats}>
            <div className={styles.stat}>
              <b>1,200+</b>
              <span>Cars Modified</span>
            </div>
            <div className={styles.stat}>
              <b>9 Yrs</b>
              <span>In Business</span>
            </div>
            <div className={styles.stat}>
              <b>4.9★</b>
              <span>Customer Rating</span>
            </div>
          </div>
        </div>
        <HeroVisual
          icon="fa-solid fa-car-side"
          tag="GDB3 // WORKSHOP BAY 01"
          imageUrl="https://i.pinimg.com/736x/7b/c5/56/7bc556ea7e6b8bb0d4a11f1e49cc8bc5.jpg"
          className={`chamfer ${styles.heroMedia}`}
        />
      </div>
    </section>
  );
}
