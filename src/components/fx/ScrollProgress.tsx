import { motion, useScroll, useSpring } from "motion/react";

/** Thin progress line along the top edge that tracks how far down the page you are. */
export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 });
  return (
    <motion.div
      aria-hidden
      className="fixed inset-x-0 top-0 z-[70] h-px origin-left bg-white/80"
      style={{ scaleX }}
    />
  );
}
