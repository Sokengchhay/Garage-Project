import Link from "next/link";
import Image from "next/image";
import type { Product } from "@/data/products";
import { formatPrice } from "@/data/products";
import styles from "./ProductCard.module.css";

export default function ProductCard({ product: p }: { product: Product }) {
  return (
    <article className={`${styles.cardProduct} reveal`}>
      <div className={`${styles.cardMedia} ${p.tone}`}>
        {p.badge ? <span className={styles.badge}>{p.badge}</span> : null}
        {p.image ? (
          <Image
            src={p.image}
            alt={p.name}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className={styles.productImage}
          />
        ) : (
          <i className={p.icon} aria-hidden="true" />
        )}
      </div>
      <div className={styles.cardBody}>
        <span className={styles.cardCat}>{p.category}</span>
        <h3>{p.name}</h3>
        <p className={styles.desc}>{p.desc}</p>
        <div className={styles.cardFoot}>
          <span className={styles.price}>{formatPrice(p.price)}</span>
        </div>
        <div className={styles.cardActions}>
          <Link
            href={`/product-detail?id=${p.id}`}
            className="btn btn-outline-dark btn-sm"
          >
            View Details
          </Link>
          <Link
            href={`/contact?product=${encodeURIComponent(p.name)}`}
            className="btn btn-primary btn-sm"
          >
            Order
          </Link>
        </div>
      </div>
    </article>
  );
}
