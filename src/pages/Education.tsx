import { useRef } from "react";
import { motion, useInView, useScroll, useSpring } from "motion/react";
import PageHeader from "../components/PageHeader";
import SplitText from "../components/fx/SplitText";
import { education, experience, me } from "../data";

type Entry = { when: string; title: string; where: string; note: string };

function Item({ entry }: { entry: Entry }) {
  const ref = useRef<HTMLLIElement>(null);
  const reached = useInView(ref, { margin: "0px 0px -45% 0px" });
  return (
    <li ref={ref} className="relative">
      <motion.span
        aria-hidden
        className="absolute top-2 -left-[39px] size-3 rounded-full border border-white/30"
        animate={{
          backgroundColor: reached ? "#ffffff" : "#050506",
          scale: reached ? 1 : 0.75,
          boxShadow: reached ? "0 0 22px rgba(255,255,255,.6)" : "0 0 0 rgba(255,255,255,0)",
        }}
        transition={{ duration: 0.4 }}
      />
      <motion.div animate={{ opacity: reached ? 1 : 0.4 }} transition={{ duration: 0.5 }}>
        <p className="text-sm text-white/50">{entry.when}</p>
        <h3 className="font-display mt-1 text-2xl leading-tight text-white md:text-4xl">
          {entry.title}
        </h3>
        <p className="mt-2 text-white/60">{entry.where}</p>
        <p className="mt-2 max-w-[56ch] text-white/45">{entry.note}</p>
      </motion.div>
    </li>
  );
}

/** Timeline whose line draws itself as you scroll; each stop lights up when it reaches the middle of the screen. */
function Timeline({ heading, entries }: { heading: string; entries: Entry[] }) {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 55%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  return (
    <div>
      <h2 className="font-display mb-9 text-3xl text-white italic md:mb-12 md:text-5xl">
        <SplitText text={heading} />
      </h2>
      <ol ref={ref} className="relative space-y-16 pl-10">
        <span aria-hidden className="absolute top-2 bottom-2 left-[5px] w-px bg-white/10" />
        <motion.span
          aria-hidden
          className="absolute top-2 bottom-2 left-[5px] w-px origin-top bg-white"
          style={{ scaleY }}
        />
        {entries.map((e) => (
          <Item key={e.title} entry={e} />
        ))}
      </ol>
    </div>
  );
}

export default function Education() {
  return (
    <>
      <PageHeader
        title="Learning &"
        accent="experience"
        intro="B.Tech in Information and Communication Technology at Dhirubhai Ambani University (2023 to 2027), schooling in Surat, an AI/ML internship and the leadership roles I've taken on along the way."
        interest={`Alongside coursework I keep my fundamentals sharp with data structures and algorithms practice, ${me.leetcodeSolved}+ problems on LeetCode so far, and I learn best by building real projects around what I study.`}
      />
      <section className="px-6 md:px-10">
        <div className="mx-auto grid max-w-7xl gap-24 lg:grid-cols-2 lg:gap-16">
          <Timeline
            heading="Education"
            entries={education.map((e) => ({
              when: e.period,
              title: e.title,
              where: e.place,
              note: e.detail,
            }))}
          />
          <Timeline
            heading="Experience"
            entries={experience.map((e) => ({
              when: e.period,
              title: e.role,
              where: e.place,
              note: e.copy,
            }))}
          />
        </div>
      </section>
    </>
  );
}
