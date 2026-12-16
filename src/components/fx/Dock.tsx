import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import Icon from "../Icon";
import type { IconName } from "../../data";

type DockLink = { label: string; href: string; icon: IconName };

function useCompact() {
  const query = "(max-width: 480px)";
  const [compact, setCompact] = useState(() => window.matchMedia(query).matches);
  useEffect(() => {
    const mq = window.matchMedia(query);
    const onChange = () => setCompact(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);
  return compact;
}

function DockItem({
  item,
  mouseX,
  base,
  peak,
}: {
  item: DockLink;
  mouseX: MotionValue<number>;
  base: number;
  peak: number;
}) {
  const ref = useRef<HTMLAnchorElement>(null);
  const [hover, setHover] = useState(false);
  const distance = useTransform(mouseX, (x) => {
    const r = ref.current?.getBoundingClientRect();
    return r ? x - r.left - r.width / 2 : Infinity;
  });
  const size = useSpring(useTransform(distance, [-150, 0, 150], [base, peak, base]), {
    mass: 0.1,
    stiffness: 170,
    damping: 13,
  });
  const external = item.href.startsWith("http");

  return (
    <motion.a
      ref={ref}
      href={item.href}
      target={external ? "_blank" : undefined}
      rel={external ? "noreferrer" : undefined}
      aria-label={item.label}
      style={{ width: size, height: size }}
      onHoverStart={() => setHover(true)}
      onHoverEnd={() => setHover(false)}
      onFocus={() => setHover(true)}
      onBlur={() => setHover(false)}
      className="relative grid shrink-0 place-items-center rounded-2xl border border-white/10 bg-white/[0.05] text-white transition-colors hover:bg-white/[0.12]"
    >
      <AnimatePresence>
        {hover && (
          <motion.span
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 4 }}
            className="absolute -top-9 rounded-lg border border-white/10 bg-ink px-2.5 py-1 text-xs whitespace-nowrap text-white"
          >
            {item.label}
          </motion.span>
        )}
      </AnimatePresence>
      <Icon name={item.icon} className="size-[42%]" />
    </motion.a>
  );
}

/** ReactBits-style Dock: icons magnify as the cursor passes over them, like the macOS dock. */
export default function Dock({ items }: { items: DockLink[] }) {
  const mouseX = useMotionValue(Infinity);
  const compact = useCompact();
  return (
    <div
      onPointerMove={(e) => e.pointerType === "mouse" && mouseX.set(e.clientX)}
      onPointerLeave={() => mouseX.set(Infinity)}
      className={`liquid-glass inline-flex max-w-full items-end rounded-3xl ${compact ? "h-[64px] gap-2 px-2 pb-2" : "h-[92px] gap-3 px-3 pb-3"}`}
    >
      {items.map((item) => (
        <DockItem
          key={item.label}
          item={item}
          mouseX={mouseX}
          base={compact ? 44 : 52}
          peak={compact ? 56 : 76}
        />
      ))}
    </div>
  );
}
