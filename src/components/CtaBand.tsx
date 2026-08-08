import type { ReactNode } from "react";

interface CtaBandProps {
  title: string;
  text: string;
  children: ReactNode;
}

/** Full-width red call-to-action band with a heading and action buttons. */
export default function CtaBand({ title, text, children }: CtaBandProps) {
  return (
    <section className="cta-band">
      <div className="container">
        <div>
          <h2>{title}</h2>
          <p>{text}</p>
        </div>
        <div className="actions">{children}</div>
      </div>
    </section>
  );
}
