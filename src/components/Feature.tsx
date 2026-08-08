import styles from "./Feature.module.css";

interface FeatureProps {
  icon: string;
  title: string;
  desc: string;
}

/** "Why choose us" feature row: chamfered icon + heading + copy. */
export default function Feature({ icon, title, desc }: FeatureProps) {
  return (
    <div className={styles.feature}>
      <div className={styles.icn}>
        <i className={icon} />
      </div>
      <div>
        <h3>{title}</h3>
        <p>{desc}</p>
      </div>
    </div>
  );
}
