import type { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";

export const Reveal = ({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) => {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
};

interface SectionProps {
  id?: string;
  eyebrow: string;
  title: string;
  text?: string;
  tone?: "plain" | "tint" | "ink";
  children: ReactNode;
}

const Section = ({ id, eyebrow, title, text, tone = "plain", children }: SectionProps) => (
  <section
    id={id}
    className={`scroll-mt-20 ${tone === "tint" ? "bg-muted/60" : ""} ${tone === "ink" ? "ink" : ""}`}
  >
    <div className="section-container">
      <Reveal className="max-w-2xl mb-10 md:mb-14">
        <p className="eyebrow">{eyebrow}</p>
        <h2 className="section-title">{title}</h2>
        {text && <p className="section-subtitle">{text}</p>}
      </Reveal>
      {children}
    </div>
  </section>
);

export default Section;
