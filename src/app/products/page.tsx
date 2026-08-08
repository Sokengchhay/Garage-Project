import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import ProductsClient from "@/components/ProductsClient";
import CtaBand from "@/components/CtaBand";

export const metadata: Metadata = {
  title: "Products",
  description:
    "Browse premium car accessories at GooDBy3 Garage — exterior, interior, performance, lighting, wheels and audio.",
};

export default function ProductsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Shop The Garage"
        title="Products"
        crumbs={[{ label: "Home", href: "/" }, { label: "Products" }]}
      />

      <section className="section tight">
        <div className="container">
          <ProductsClient />
        </div>
      </section>

      <CtaBand
        title="Can't find the part?"
        text="Tell us the make, model, and what you're after — we'll source it."
      >
        <Link href="/contact" className="btn btn-dark">
          Contact Us
        </Link>
      </CtaBand>
    </>
  );
}
