import { useRef } from "react";
import { motion, useInView } from "motion/react";
import { easeOut } from "../../lib/ease";

type Props = {
  text: string;
  className?: string;
  /** Animate each character or each word. */
  by?: "chars" | "words";
  delay?: number;
  stagger?: number;
  /** Force the animation on/off instead of waiting for the element to scroll into view. */
  play?: boolean;
};

/** ReactBits-style SplitText: characters or words blur and rise into place. */
export default function SplitText({
  text,
  className = "",
  by = "words",
  delay = 0,
  stagger,
  play,
}: Props) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -8% 0px" });
  const show = play ?? inView;
  const step = stagger ?? (by === "chars" ? 0.028 : 0.08);
  const words = text.split(" ");
  let unit = 0;

  return (
    <span ref={ref} className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden>
        {words.map((word, wi) => {
          const parts = by === "chars" ? Array.from(word) : [word];
          return (
            <span key={wi}>
              <span className="inline-block whitespace-nowrap">
                {parts.map((part, pi) => {
                  const i = unit++;
                  return (
                    <motion.span
                      key={pi}
                      className="inline-block will-change-transform"
                      initial={{ opacity: 0, y: "0.35em", filter: "blur(10px)" }}
                      animate={show ? { opacity: 1, y: "0em", filter: "blur(0px)" } : undefined}
                      transition={{ duration: 0.9, delay: delay + i * step, ease: easeOut }}
                    >
                      {part}
                    </motion.span>
                  );
                })}
              </span>
              {wi < words.length - 1 ? " " : null}
            </span>
          );
        })}
      </span>
    </span>
  );
}
