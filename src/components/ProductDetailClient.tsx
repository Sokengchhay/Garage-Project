"use client";

import { useEffect } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import {
  formatPrice,
  getProductById,
  getRelatedProducts,
} from "@/data/products";
import ProductCard from "./ProductCard";
import styles from "./ProductDetail.module.css";

export default function ProductDetailClient() {
  const searchParams = useSearchParams();
  const product = getProductById(searchParams.get("id"));
  const related = getRelatedProducts(product);

  useEffect(() => {
    document.title = `${product.name} — GooDBy3 Garage`;
  }, [product.name]);

  return (
    <>
      <section className="section tight">
        <div className="container">
          <div className={styles.pdLayout}>
            <div className={`${styles.pdMedia} ${product.tone} chamfer`}>
              {product.image ? (
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className={styles.productImage}
                  priority
                />
              ) : (
                <i className={product.icon} aria-hidden="true" />
              )}
            </div>
            <div className={styles.pdInfo}>
              <span className={styles.pdCat}>{product.category}</span>
              <h1 className={styles.pdTitle}>{product.name}</h1>
              <div className={styles.pdPrice}>{formatPrice(product.price)}</div>
              <p className={styles.pdDesc}>
                {product.desc} Every unit is quality-checked in-house before it
                leaves GooDBy3 Garage, and our fitters can install it same week.
              </p>

              <div className={styles.specSheet}>
                <div className={styles.specRow}>
                  <span>Material</span>
                  <span>{product.material}</span>
                </div>
                <div className={styles.specRow}>
                  <span>Category</span>
                  <span>{product.category}</span>
                </div>
                <div className={styles.specRow}>
                  <span>Est. Fitting Time</span>
                  <span>1–3 Hours</span>
                </div>
                <div className={styles.specRow}>
                  <span>Warranty</span>
                  <span>12 Months</span>
                </div>
              </div>

              <h3 style={{ fontSize: "0.95rem", marginBottom: 12 }}>
                Compatible Models
              </h3>
              <div className={styles.fitTags}>
                {product.models.map((m) => (
                  <span key={m}>{m}</span>
                ))}
              </div>

              <div className={styles.pdActions}>
                <Link
                  href={`/contact?product=${encodeURIComponent(product.name)}`}
                  className="btn btn-primary"
                >
                  <i className="fa-solid fa-comment-dots" /> Contact to Order
                </Link>
                <Link href="/products" className="btn btn-outline-dark">
                  Back to Products
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="section-head reveal">
            <div className="eyebrow">You Might Also Like</div>
            <h2>Related Products</h2>
          </div>
          <div className="grid grid-4">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
