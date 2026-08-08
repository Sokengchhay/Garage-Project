import styles from "./Filters.module.css";

interface FiltersProps {
  categories: readonly string[];
  active: string;
  onChange: (category: string) => void;
  className?: string;
}

/** Row of chamfer-free "cut-corner" category filter buttons. */
export default function Filters({
  categories,
  active,
  onChange,
  className = "",
}: FiltersProps) {
  return (
    <div className={`${styles.galleryFilters} ${className}`}>
      {categories.map((cat) => (
        <button
          key={cat}
          className={`${styles.gfilter} ${active === cat ? styles.active : ""}`}
          onClick={() => onChange(cat)}
        >
          {cat}
        </button>
      ))}
    </div>
  );
}
