import { useEffect, useState, type ReactNode } from "react";
import { motion } from "motion/react";

/** ReactBits-style CardSwap: a 3D stack that cycles on its own, pauses on hover and advances on click. */
export default function CardSwap({
  cards,
  labels,
  interval = 3600,
}: {
  cards: ReactNode[];
  labels: string[];
  interval?: number;
}) {
  const [front, setFront] = useState(0);
  const [paused, setPaused] = useState(false);
  const n = cards.length;

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => setFront((f) => (f + 1) % n), interval);
    return () => clearInterval(id);
  }, [paused, interval, n]);

  return (
    <div onPointerEnter={() => setPaused(true)} onPointerLeave={() => setPaused(false)}>
      <div className="relative mx-auto h-[320px] w-full max-w-md" style={{ perspective: 1200 }}>
        {cards.map((card, i) => {
          const pos = (i - front + n) % n;
          return (
            <motion.div
              key={i}
              aria-hidden={pos !== 0}
              onClick={() => setFront((f) => (f + 1) % n)}
              className="liquid-glass absolute inset-x-0 bottom-0 h-[260px] cursor-pointer rounded-3xl bg-surface/90 p-6 md:p-8"
              animate={{
                y: pos * -30,
                scale: 1 - pos * 0.06,
                z: -pos * 70,
                opacity: 1 - pos * 0.3,
                rotateX: pos * 3,
              }}
              transition={{ type: "spring", stiffness: 130, damping: 20 }}
              style={{ zIndex: n - pos, transformOrigin: "50% 100%" }}
            >
              {card}
            </motion.div>
          );
        })}
      </div>
      <div className="mt-8 flex justify-center gap-2" role="tablist" aria-label="Focus areas">
        {labels.map((label, i) => (
          <button
            key={label}
            role="tab"
            aria-selected={front === i}
            aria-label={label}
            onClick={() => setFront(i)}
            className="group grid h-6 place-items-center px-1"
          >
            <span className="relative block h-[3px] w-8 overflow-hidden rounded-full bg-white/15">
              {front === i && (
                <motion.span
                  key={`${front}-${paused}`}
                  className="absolute inset-y-0 left-0 bg-white"
                  initial={{ width: paused ? "100%" : "0%" }}
                  animate={{ width: "100%" }}
                  transition={{ duration: paused ? 0 : interval / 1000, ease: "linear" }}
                />
              )}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
