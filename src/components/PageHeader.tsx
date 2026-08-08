import Link from "next/link";
import { Fragment } from "react";

interface Crumb {
  label: string;
  href?: string;
}

interface PageHeaderProps {
  eyebrow?: string;
  title: string;
  crumbs: Crumb[];
  paddingBottom?: number;
}

/** Dark interior-page header with eyebrow, title and breadcrumb. */
export default function PageHeader({
  eyebrow,
  title,
  crumbs,
  paddingBottom,
}: PageHeaderProps) {
  return (
    <section
      className="page-header"
      style={paddingBottom !== undefined ? { paddingBottom } : undefined}
    >
      <div className="hero-stripes" />
      <div className="container" style={{ position: "relative", zIndex: 2 }}>
        {eyebrow ? <div className="eyebrow">{eyebrow}</div> : null}
        {title ? <h1>{title}</h1> : null}
        <div className="breadcrumb">
          {crumbs.map((c, i) => (
            <Fragment key={i}>
              {i > 0 ? <span className="sep">/</span> : null}
              {c.href ? <Link href={c.href}>{c.label}</Link> : c.label}
            </Fragment>
          ))}
        </div>
      </div>
    </section>
  );
}
