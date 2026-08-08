import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import ProductDetailClient from "@/components/ProductDetailClient";
import CtaBand from "@/components/CtaBand";

export const metadata: Metadata = {
  title: "Product Detail",
  description:
    "Product details, specifications and compatible models — GooDBy3 Garage.",
};

export default function ProductDetailPage() {
  return (
    <>
      <PageHeader
        title=""
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Products", href: "/products" },
          { label: "Product Detail" },
        ]}
        paddingBottom={40}
      />

      <Suspense fallback={null}>
        <ProductDetailClient />
      </Suspense>

      <CtaBand
        title="Not sure about fitment?"
        text="Send us your car's make, model and year — we'll confirm compatibility."
      >
        <Link href="/contact" className="btn btn-dark">
          Ask a Question
        </Link>
      </CtaBand>
    </>
  );
}
