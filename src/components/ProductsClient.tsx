"use client";

import { useMemo, useState } from "react";
import { PRODUCTS, PRODUCT_CATEGORIES } from "@/data/products";
import ProductCard from "./ProductCard";
import Filters from "./Filters";
import styles from "./ProductsClient.module.css";

export default function ProductsClient() {
  const [category, setCategory] = useState<string>("All");
  const [search, setSearch] = useState("");

  const list = useMemo(() => {
    let result = PRODUCTS.slice();
    if (category !== "All") {
      result = result.filter((p) => p.category === category);
    }
    const q = search.trim().toLowerCase();
    if (q !== "") {
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.desc.toLowerCase().includes(q)
      );
    }
    return result;
  }, [category, search]);

  return (
    <>
      <div className={styles.toolbar}>
        <Filters
          categories={PRODUCT_CATEGORIES}
          active={category}
          onChange={setCategory}
          className={styles.noMargin}
        />
        <div className={styles.searchWrap}>
          <i className="fa-solid fa-magnifying-glass" />
          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            aria-label="Search products"
          />
        </div>
      </div>

      <p className={styles.resultCount}>
        {list.length} product{list.length === 1 ? "" : "s"} found
      </p>

      {list.length ? (
        <div className="grid grid-4">
          {list.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      ) : (
        <div className={styles.empty}>
          <i className="fa-solid fa-magnifying-glass" />
          No products match your search. Try a different keyword or category.
        </div>
      )}
    </>
  );
}
