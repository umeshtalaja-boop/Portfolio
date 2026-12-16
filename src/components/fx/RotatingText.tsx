import { useEffect, useState } from "react";
import { AnimatePresence, motion, type Variants } from "motion/react";

const word: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.025 } },
  exit: { transition: { staggerChildren: 0.015 } },
};

const letter: Variants = {
  hidden: { y: "105%", opacity: 0 },
  show: { y: "0%", opacity: 1, transition: { type: "spring", stiffness: 320, damping: 28 } },
  exit: { y: "-110%", opacity: 0, transition: { duration: 0.28, ease: [0.55, 0, 1, 0.45] } },
};

/** ReactBits-style RotatingText: letters roll out and the next word rolls in. */
export default function RotatingText({
  words,
  interval = 2600,
  delay = 0,
  className = "",
}: {
  words: string[];
  interval?: number;
  delay?: number;
  className?: string;
}) {
  const [index, setIndex] = useState(0);
  const [started, setStarted] = useState(delay === 0);

  useEffect(() => {
    if (started) return;
    const t = setTimeout(() => setStarted(true), delay * 1000);
    return () => clearTimeout(t);
  }, [delay, started]);

  useEffect(() => {
    if (!started) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % words.length), interval);
    return () => clearInterval(id);
  }, [started, interval, words.length]);

  const current = words[index];

  return (
    <motion.span
      layout
      transition={{ layout: { type: "spring", stiffness: 200, damping: 30 } }}
      className={`relative -mb-[0.24em] inline-flex pt-[0.04em] pr-[0.1em] pb-[0.24em] ${className}`}
      style={{ overflowY: "clip", overflowX: "visible" }}
    >
      <span className="sr-only">{current}</span>
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={current}
          aria-hidden
          className="inline-flex whitespace-pre"
          variants={word}
          initial="hidden"
          animate={started ? "show" : "hidden"}
          exit="exit"
        >
          {Array.from(current).map((c, i) => (
            <motion.span key={i} variants={letter} className="inline-block">
              {c === " " ? " " : c}
            </motion.span>
          ))}
        </motion.span>
      </AnimatePresence>
    </motion.span>
  );
}
