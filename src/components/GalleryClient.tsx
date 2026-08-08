"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { GALLERY, GALLERY_CATEGORIES } from "@/data/gallery";
import Filters from "./Filters";
import styles from "./Gallery.module.css";

export default function GalleryClient() {
  const [category, setCategory] = useState<string>("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const visible = useMemo(
    () =>
      category === "All"
        ? GALLERY
        : GALLERY.filter((g) => g.category === category),
    [category]
  );

  const open = lightboxIndex !== null;

  const close = useCallback(() => setLightboxIndex(null), []);
  const next = useCallback(
    () =>
      setLightboxIndex((i) =>
        i === null ? i : (i + 1) % visible.length
      ),
    [visible.length]
  );
  const prev = useCallback(
    () =>
      setLightboxIndex((i) =>
        i === null ? i : (i - 1 + visible.length) % visible.length
      ),
    [visible.length]
  );

  // Lock scroll + keyboard navigation while the lightbox is open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, close, next, prev]);

  const current = lightboxIndex !== null ? visible[lightboxIndex] : null;

  return (
    <>
      <Filters
        categories={GALLERY_CATEGORIES}
        active={category}
        onChange={(c) => {
          setCategory(c);
          setLightboxIndex(null);
        }}
      />

      <div className={styles.galleryGrid}>
        {visible.map((item, idx) => (
          <div
            key={item.id}
            className={`${styles.gitem} ${item.tone} reveal`}
            data-title={item.title}
            role="button"
            tabIndex={0}
            onClick={() => setLightboxIndex(idx)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                setLightboxIndex(idx);
              }
            }}
          >
            {item.image ? (
              <Image
                src={item.image}
                alt={item.title}
                fill
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 33vw"
                className={styles.galleryImage}
              />
            ) : (
              <i className={item.icon} aria-hidden="true" />
            )}
          </div>
        ))}
      </div>

      <div
        className={`${styles.lightbox} ${open ? styles.open : ""}`}
        onClick={(e) => {
          if (e.target === e.currentTarget) close();
        }}
      >
        {current ? (
          <div className={`${styles.lightboxInner} ${current.tone}`}>
            <button
              className={styles.lightboxClose}
              aria-label="Close"
              onClick={close}
            >
              <i className="fa-solid fa-xmark" />
            </button>
            <button
              className={styles.lightboxPrev}
              aria-label="Previous"
              onClick={prev}
            >
              <i className="fa-solid fa-chevron-left" />
            </button>
            <button
              className={styles.lightboxNext}
              aria-label="Next"
              onClick={next}
            >
              <i className="fa-solid fa-chevron-right" />
            </button>
            {current.image ? (
              <Image
                src={current.image}
                alt={current.title}
                fill
                sizes="(max-width: 760px) 100vw, 760px"
                className={styles.lightboxImage}
              />
            ) : (
              <i className={current.icon} aria-hidden="true" />
            )}
            <span className={styles.lightboxCaption}>
              {current.title} — {current.category}
            </span>
          </div>
        ) : null}
      </div>
    </>
  );
}
