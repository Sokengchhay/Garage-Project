import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import GalleryClient from "@/components/GalleryClient";
import CtaBand from "@/components/CtaBand";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Browse completed custom modification projects from GooDBy3 Garage.",
};

export default function GalleryPage() {
  return (
    <>
      <PageHeader
        eyebrow="Completed Work"
        title="Gallery"
        crumbs={[{ label: "Home", href: "/" }, { label: "Gallery" }]}
      />

      <section className="section tight">
        <div className="container">
          <GalleryClient />
        </div>
      </section>

      <CtaBand
        title="Like what you see?"
        text="Bring in your car and let's talk about what's possible."
      >
        <Link href="/contact" className="btn btn-dark">
          Start Your Build
        </Link>
      </CtaBand>
    </>
  );
}
