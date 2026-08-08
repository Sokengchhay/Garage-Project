"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./Navbar.module.css";
import { api, User } from "@/lib/api";

const LINKS = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Products" },
  { href: "/services", label: "Services" },
  { href: "/gallery", label: "Gallery" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    api<{ user: User }>("/api/users/profile").then(({ user: profile }) => setUser(profile)).catch(() => setUser(null));
  }, [pathname]);

  const logout = async () => {
    await api("/api/auth/logout", { method: "POST" });
    setUser(null);
    setOpen(false);
  };

  // Navbar shadow on scroll (ported from main.js)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll while the mobile drawer is open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header
      className={styles.navbar}
      style={scrolled ? { boxShadow: "0 8px 24px rgba(0,0,0,0.25)" } : undefined}
    >
      <div className="container">
        <Link href="/" className={styles.brand}>
          <span className={styles.mark}>
            <i className="fa-solid fa-wrench" />
          </span>
          <span>
            GooDBy3
            <br />
            <small>GARAGE</small>
          </span>
        </Link>

        <nav className={`${styles.navLinks} ${open ? styles.open : ""}`}>
          {LINKS.filter((link) => !(user?.role === "admin" && link.href === "/contact")).map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={isActive(link.href) ? styles.active : ""}
              onClick={() => setOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          {user?.role === "admin" ? (
            <Link href="/admin" onClick={() => setOpen(false)}>
              Admin
            </Link>
          ) : !user ? (
            <Link href="/login" onClick={() => setOpen(false)}>
              Sign in
            </Link>
          ) : null}
          <div className={styles.navCta}>
            {user ? <button className="btn btn-primary btn-sm" onClick={logout}>Log out</button> : <Link href="/contact" className="btn btn-primary btn-sm" onClick={() => setOpen(false)}>Book a Service</Link>}
          </div>
        </nav>

        <button
          className={`${styles.hamburger} ${open ? styles.open : ""}`}
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </header>
  );
}
