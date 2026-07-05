"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";

// Shared easing — matches the site's --ease-out-expo token.
const EASE = [0.16, 1, 0.3, 1] as const;

const VIEWPORT = { once: true, margin: "0px 0px -60px 0px" } as const;

const containerVariants: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.04 } },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: EASE } },
};

// `js-reveal` lets the <noscript> style in app/layout.tsx force these blocks
// visible when JavaScript is unavailable (Framer Motion SSRs them at opacity:0).
const withReveal = (className?: string) =>
  className ? `${className} js-reveal` : "js-reveal";

type BaseProps = { children: ReactNode; className?: string; style?: CSSProperties };

/** A single block that fades and rises into view once. */
export function Reveal({
  children,
  className,
  style,
  delay = 0,
}: BaseProps & { delay?: number }) {
  const reduce = useReducedMotion();
  if (reduce) return <div className={className} style={style}>{children}</div>;
  return (
    <motion.div
      className={withReveal(className)}
      style={style}
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT}
      transition={{ duration: 0.6, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  );
}

/** Container whose <StaggerLink> children cascade into view. */
export function Stagger({ children, className, style }: BaseProps) {
  const reduce = useReducedMotion();
  if (reduce) return <div className={className} style={style}>{children}</div>;
  return (
    <motion.div
      className={withReveal(className)}
      style={style}
      variants={containerVariants}
      initial="hidden"
      whileInView="show"
      viewport={VIEWPORT}
    >
      {children}
    </motion.div>
  );
}

/** A non-link child that cascades into view as part of a <Stagger> parent. */
export function StaggerItem({ children, className, style }: BaseProps) {
  const reduce = useReducedMotion();
  if (reduce) return <div className={className} style={style}>{children}</div>;
  return (
    <motion.div className={withReveal(className)} style={style} variants={itemVariants}>
      {children}
    </motion.div>
  );
}

const MotionLink = motion.create(Link);

/**
 * A card link that (a) cascades in as part of a <Stagger> parent and
 * (b) lifts on hover / dips on tap — Framer Motion owns the transform, so
 * these replace the CSS `:hover` transforms the cards used to rely on.
 */
export function StaggerLink({
  href,
  children,
  className,
  style,
}: BaseProps & { href: string }) {
  const reduce = useReducedMotion();
  if (reduce) {
    return <Link href={href} className={className} style={style}>{children}</Link>;
  }
  return (
    <MotionLink
      href={href}
      className={withReveal(className)}
      style={style}
      variants={itemVariants}
      whileHover={{ y: -4 }}
      whileTap={{ scale: 0.985 }}
      transition={{ type: "spring", stiffness: 380, damping: 30 }}
    >
      {children}
    </MotionLink>
  );
}
