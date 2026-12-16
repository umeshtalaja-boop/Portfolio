import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { INTRO_MS, markIntroSeen, showIntro } from "../../lib/intro";
import { easeInOut, easeOut } from "../../lib/ease";

/** Motionsites-style intro: a counter runs to 100, then the curtain lifts. Plays once per session. */
export default function Preloader() {
  const [visible, setVisible] = useState(showIntro);
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!showIntro) return;
    markIntroSeen();
    const t0 = performance.now();
    let raf = 0;
    let done: ReturnType<typeof setTimeout>;
    const tick = (t: number) => {
      const p = Math.min((t - t0) / (INTRO_MS - 250), 1);
      setN(Math.round((1 - Math.pow(1 - p, 3)) * 100));
      if (p < 1) raf = requestAnimationFrame(tick);
      else done = setTimeout(() => setVisible(false), 250);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(done);
    };
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-0 z-[100] flex flex-col justify-between bg-ink p-6 md:p-10"
          exit={{ clipPath: "inset(0 0 100% 0)" }}
          initial={{ clipPath: "inset(0 0 0% 0)" }}
          transition={{ duration: 0.9, ease: easeInOut }}
          aria-hidden
        >
          <span className="text-sm text-white/45">Portfolio, 2026</span>
          <div className="overflow-hidden">
            <motion.p
              className="font-display text-[18vw] leading-[0.9] text-white md:text-[11vw]"
              initial={{ y: "100%" }}
              animate={{ y: "0%" }}
              transition={{ duration: 1, ease: easeOut }}
            >
              Smit <span className="text-white/40 italic">Limbasiya</span>
            </motion.p>
          </div>
          <div>
            <div className="flex items-end justify-between">
              <span className="text-sm text-white/45">Software engineer, AI/ML developer</span>
              <span className="font-display text-6xl text-white tabular-nums md:text-8xl">{n}</span>
            </div>
            <div className="mt-4 h-px w-full bg-white/10">
              <div className="h-px bg-white" style={{ width: `${n}%` }} />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
