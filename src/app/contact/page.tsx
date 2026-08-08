import type { Metadata } from "next";
import { Suspense } from "react";
import PageHeader from "@/components/PageHeader";
import ContactForm from "@/components/ContactForm";
import styles from "@/components/Contact.module.css";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact GooDBy3 Garage for quotations, service bookings and enquiries.",
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Get In Touch"
        title="Contact Us"
        crumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]}
      />

      <section className="section">
        <div className="container">
          <div className={styles.contactLayout}>
            {/* Contact Info */}
            <div>
              <div className={`${styles.contactInfoCard} reveal`}>
                <i className="fa-solid fa-location-dot" />
                <div>
                  <h4>Garage Address</h4>
                  <p>
                    128 Mao Tse Toung Blvd, Boeung Trabek,
                    <br />
                    Chamkarmon, Phnom Penh, Cambodia
                  </p>
                </div>
              </div>
              <div className={`${styles.contactInfoCard} reveal`}>
                <i className="fa-solid fa-phone" />
                <div>
                  <h4>Phone Number</h4>
                  <p>
                    <a href="tel:+85587273155">+855 87273155</a>
                  </p>
                </div>
              </div>
              <div className={`${styles.contactInfoCard} reveal`}>
                <i className="fa-brands fa-telegram" />
                <div>
                  <h4>Telegram</h4>
                  <p>
                    <a
                      href="https://t.me/goodby3garage"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      @goodby3garage
                    </a>
                  </p>
                </div>
              </div>
              <div className={`${styles.contactInfoCard} reveal`}>
                <i className="fa-brands fa-whatsapp" />
                <div>
                  <h4>WhatsApp</h4>
                  <p>
                    <a
                      href="https://wa.me/85587273155"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      +855 87273155
                    </a>
                  </p>
                </div>
              </div>
              <div className={`${styles.contactInfoCard} reveal`}>
                <i className="fa-brands fa-facebook-f" />
                <div>
                  <h4>Facebook</h4>
                  <p>
                    <a
                      href="https://www.facebook.com/profile.php?id=61592822768471"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      facebook.com/goodby3garage
                    </a>
                  </p>
                </div>
              </div>
              <div className={`${styles.contactInfoCard} reveal`}>
                <i className="fa-solid fa-clock" />
                <div style={{ flex: 1 }}>
                  <h4>Opening Hours</h4>
                  <table className={styles.hoursTable}>
                    <tbody>
                      <tr>
                        <td>Monday – Friday</td>
                        <td>8:00 AM – 6:00 PM</td>
                      </tr>
                      <tr>
                        <td>Saturday</td>
                        <td>8:00 AM – 5:00 PM</td>
                      </tr>
                      <tr>
                        <td>Sunday</td>
                        <td>9:00 AM – 2:00 PM</td>
                      </tr>
                      <tr>
                        <td>Public Holidays</td>
                        <td>Closed</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <Suspense fallback={null}>
              <ContactForm />
            </Suspense>
          </div>
        </div>
      </section>

      {/* Map */}
      <section className="section tight" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="section-head reveal">
            <div className="eyebrow">Find Us</div>
            <h2>Visit The Garage</h2>
          </div>
          <iframe
            className={`${styles.mapEmbed} reveal`}
            src="https://www.google.com/maps?q=Phnom%20Penh%2C%20Cambodia&output=embed"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="GooDBy3 Garage location map"
          />
        </div>
      </section>
    </>
  );
}
