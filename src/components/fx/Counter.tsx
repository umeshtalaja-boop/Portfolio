import { useRef } from "react";
import { motion, useInView } from "motion/react";
import { easeExpo } from "../../lib/ease";

const reel = Array.from({ length: 20 }, (_, i) => i % 10);

/** ReactBits-style Counter: each digit rolls like an odometer when it scrolls into view. */
export default function Counter({
  value,
  suffix = "",
  delay = 0,
  className = "",
}: {
  value: string;
  suffix?: string;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const chars = Array.from(value);

  return (
    <span ref={ref} className={`inline-flex items-baseline ${className}`}>
      <span className="sr-only">
        {value}
        {suffix}
      </span>
      <span aria-hidden className="inline-flex">
        {chars.map((ch, i) => {
          if (!/\d/.test(ch)) return <span key={i}>{ch}</span>;
          const target = 10 + Number(ch);
          return (
            <span
              key={i}
              className="relative inline-block h-[1.05em] overflow-hidden leading-[1.05em]"
            >
              <motion.span
                className="flex flex-col"
                initial={{ y: "0%" }}
                animate={inView ? { y: `${(-target / reel.length) * 100}%` } : undefined}
                transition={{ duration: 1.8 + (chars.length - i) * 0.12, delay, ease: easeExpo }}
              >
                {reel.map((d, k) => (
                  <span key={k} className="block h-[1.05em]">
                    {d}
                  </span>
                ))}
              </motion.span>
            </span>
          );
        })}
        {suffix && <span>{suffix}</span>}
      </span>
    </span>
  );
}
