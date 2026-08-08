import Link from "next/link";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.footerGrid}>
          <div>
            <div className={styles.brand}>
              <span className={styles.mark}>
                <i className="fa-solid fa-wrench" />
              </span>
              <span>
                GooDBy3
                <br />
                <small>GARAGE</small>
              </span>
            </div>
            <p>
              Premium car accessories and custom modification services, fitted
              right the first time.
            </p>
            <div className={styles.footerSocial}>
              <a
                href="https://www.facebook.com/profile.php?id=61592822768471"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
              >
                <i className="fa-brands fa-facebook-f" />
              </a>
              <a
                href="https://api.qrserver.com/v1/create-qr-code/?size=600x600&data=https%3A%2F%2Ft.me%2FENGCHHAY16"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Telegram"
              >
                <i className="fa-brands fa-telegram" />
              </a>
              <a
                href="https://www.youtube.com/channel/UC78Q8PcLrBijda4TaNTdFBQ"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
              >
                <i className="fa-brands fa-youtube" />
              </a>
              <a
                href="https://www.instagram.com/goodby3garage?igsh=MTdkcG5uMms5YnFteA%3D%3D&utm_source=qr"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
              >
                <i className="fa-brands fa-instagram" />
              </a>
            </div>
          </div>
          <div>
            <h4>Explore</h4>
            <ul>
              <li>
                <Link href="/products">Products</Link>
              </li>
              <li>
                <Link href="/services">Services</Link>
              </li>
              <li>
                <Link href="/gallery">Gallery</Link>
              </li>
              <li>
                <Link href="/about">About Us</Link>
              </li>
            </ul>
          </div>
          <div>
            <h4>Support</h4>
            <ul>
              <li>
                <Link href="/contact">Contact Us</Link>
              </li>
              <li>
                <Link href="/contact">Book a Service</Link>
              </li>
              <li>
                <Link href="/products">Order a Part</Link>
              </li>
            </ul>
          </div>
          <div>
            <h4>Visit The Garage</h4>
            <p>
              <i className="fa-solid fa-location-dot" /> Street G House No 117,
              Phnom Penh, Sensok
            </p>
            <p style={{ marginTop: 8 }}>
              <i className="fa-solid fa-phone" /> +855 87 273155
            </p>
            <p style={{ marginTop: 8 }}>
              <i className="fa-solid fa-envelope" /> hello@goodby3garage.com
            </p>
          </div>
        </div>
        <div className={styles.footerBottom}>
          <span>© 2026 GooDBy3 Garage. All rights reserved.</span>
          <span>Built with Next.js, TypeScript &amp; CSS Modules</span>
        </div>
      </div>
    </footer>
  );
}
