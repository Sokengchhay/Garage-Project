import Link from "next/link";
import styles from "./ServiceCard.module.css";

interface ServiceCardProps {
  num: string;
  icon: string;
  title: string;
  desc: string;
  items?: string[];
  ctaLabel: string;
  ctaHref: string;
  ctaVariant?: "outline" | "primary";
  highlight?: boolean;
}

export default function ServiceCard({
  num,
  icon,
  title,
  desc,
  items,
  ctaLabel,
  ctaHref,
  ctaVariant = "outline",
  highlight = false,
}: ServiceCardProps) {
  return (
    <div
      className={`${styles.cardService} reveal`}
      style={highlight ? { borderTopColor: "var(--white)" } : undefined}
    >
      <span
        className={styles.num}
        style={highlight ? { color: "var(--white)" } : undefined}
      >
        {num}
      </span>
      <i className={icon} />
      <h3>{title}</h3>
      <p>{desc}</p>
      {items && items.length > 0 ? (
        <ul>
          {items.map((item) => (
            <li key={item}>
              <i className="fa-solid fa-check" />
              {item}
            </li>
          ))}
        </ul>
      ) : null}
      <Link
        href={ctaHref}
        className={`btn btn-${
          ctaVariant === "primary" ? "primary" : "outline"
        } btn-sm`}
      >
        {ctaLabel}
      </Link>
    </div>
  );
}
