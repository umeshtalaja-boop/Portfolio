import { useId } from "react";
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";

/** ReactBits-style CircularText: text spins around a ring and speeds up on hover. */
export default function CircularText({
  text,
  onClick,
  label,
  size = 116,
}: {
  text: string;
  onClick: () => void;
  label: string;
  size?: number;
}) {
  const id = `ring-${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;
  const reduce = useReducedMotion();
  const rotate = useMotionValue(0);
  const speed = useSpring(18, { stiffness: 60, damping: 20 });

  useAnimationFrame((_, delta) => {
    if (reduce) return;
    rotate.set((rotate.get() + speed.get() * (delta / 1000)) % 360);
  });

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      onPointerEnter={() => speed.set(90)}
      onPointerLeave={() => speed.set(18)}
      className="group relative grid place-items-center rounded-full text-white/60 transition-colors hover:text-white"
      style={{ width: size, height: size }}
    >
      <motion.svg viewBox="0 0 100 100" className="absolute inset-0" style={{ rotate }} aria-hidden>
        <defs>
          <path id={id} d="M50,50 m-40,0 a40,40 0 1,1 80,0 a40,40 0 1,1 -80,0" />
        </defs>
        <text
          fill="currentColor"
          fontSize="8.4"
          className="font-sans"
          style={{ letterSpacing: "0.12em" }}
        >
          <textPath href={`#${id}`} textLength={248} lengthAdjust="spacing">
            {text}
          </textPath>
        </text>
      </motion.svg>
      <span className="grid size-11 place-items-center rounded-full border border-white/15 bg-white/5 transition-transform duration-500 group-hover:translate-y-1">
        <svg
          viewBox="0 0 24 24"
          className="size-4"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          aria-hidden
        >
          <path d="M12 5v14M6 13l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
    </button>
  );
}
