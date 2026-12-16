import { motion } from "motion/react";
import SplitText from "./fx/SplitText";
import { easeExpo, easeOut } from "../lib/ease";

/**
 * Large two-part title used at the top of each inner page, followed by what the
 * section holds (intro) and what draws me to that area (interest).
 */
export default function PageHeader({
  title,
  accent,
  intro,
  interest,
}: {
  title: string;
  accent: string;
  intro: string;
  interest?: string;
}) {
  const rise = (delay: number) => ({
    initial: { opacity: 0, y: 12 },
    animate: { opacity: 1, y: 0 },
    transition: { delay, duration: 0.8, ease: easeOut },
  });

  return (
    <header className="px-6 pt-32 pb-10 md:px-10 md:pt-52 md:pb-12">
      {/* Centered on phones, where the title and both paragraphs stack in one column. */}
      <div className="mx-auto max-w-7xl text-center md:text-left">
        <h1 className="font-display text-[2.6rem] leading-[0.9] sm:text-[clamp(3.5rem,11vw,10.5rem)] tracking-[-0.01em] text-white">
          <SplitText text={title} by="chars" delay={0.1} />{" "}
          <SplitText
            text={accent}
            by="chars"
            delay={0.1 + title.length * 0.028}
            className="text-white/45 italic"
          />
        </h1>
        <div className="mt-7 grid max-w-5xl gap-5 md:mt-10 md:grid-cols-2 md:gap-14">
          <motion.p
            {...rise(0.45)}
            className="text-[1.0625rem] leading-relaxed text-white/75 md:text-xl"
          >
            {intro}
          </motion.p>
          {interest && (
            <motion.p
              {...rise(0.6)}
              className="text-base leading-relaxed text-white/50 md:border-l md:text-lg md:border-white/10 md:pl-10"
            >
              {interest}
            </motion.p>
          )}
        </div>
        <motion.div
          aria-hidden
          className="mt-14 h-px origin-left bg-white/[0.12]"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ delay: 0.3, duration: 1.4, ease: easeExpo }}
        />
      </div>
    </header>
  );
}
