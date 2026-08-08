import type { CSSProperties } from "react";
import Image from "next/image";
import styles from "./HeroVisual.module.css";

interface HeroVisualProps {
  icon: string;
  tag: string;
  imageUrl?: string;
  className?: string;
  style?: CSSProperties;
}

/** The dark chamfered "workshop bay" panel with a big glyph and a mono tag. */
export default function HeroVisual({
  icon,
  tag,
  imageUrl,
  className = "",
  style,
}: HeroVisualProps) {
  return (
    <div className={`${styles.heroVisual} ${className}`} style={style}>
      {imageUrl ? (
        <Image
          src={imageUrl}
          alt={tag}
          fill
          sizes="(max-width: 900px) 100vw, 45vw"
          className={styles.heroImage}
        />
      ) : (
        <i className={icon} />
      )}
      <span className={styles.tag}>{tag}</span>
    </div>
  );
}
