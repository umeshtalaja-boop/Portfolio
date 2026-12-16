import { useEffect, useRef, useState } from "react";
import { motion, useInView, type Variants } from "motion/react";
import PageHeader from "../components/PageHeader";
import Counter from "../components/fx/Counter";
import SplitText from "../components/fx/SplitText";
import { scrollToTarget } from "../lib/scroll";
import { easeOut } from "../lib/ease";
import { coursework, skills } from "../data";

type Section = (typeof skills)[number];

/** Tool total: skill areas only, coursework is listed separately. */
const total = skills.reduce((n, s) => n + s.items.length, 0);

const list: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.04, delayChildren: 0.15 } },
};
const chip: Variants = {
  hidden: { opacity: 0, y: 14, filter: "blur(6px)" },
  show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.6, ease: easeOut } },
};

function Category({
  skill,
  unit = "tools",
  onActive,
}: {
  skill: Section;
  unit?: string;
  onActive: (id: string) => void;
}) {
  const ref = useRef<HTMLElement>(null);
  const active = useInView(ref, { margin: "-45% 0px -50% 0px" });

  useEffect(() => {
    if (active) onActive(skill.id);
  }, [active, onActive, skill.id]);

  return (
    <section
      ref={ref}
      id={skill.id}
      className="scroll-mt-32 border-t border-white/[0.08] py-9 md:py-16"
    >
      <div className="flex items-baseline justify-between gap-6">
        <h2 className="font-display text-[1.75rem] leading-tight text-white md:text-5xl">
          <SplitText text={skill.title} />
        </h2>
        <span className="shrink-0 text-sm text-white/40">
          {skill.items.length} {unit}
        </span>
      </div>
      <motion.ul
        className="mt-5 flex flex-wrap gap-2 md:mt-8 md:gap-2.5"
        variants={list}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-60px" }}
      >
        {skill.items.map((t) => (
          <motion.li
            key={t}
            variants={chip}
            whileHover={{ y: -3 }}
            className="rounded-full border border-white/12 bg-white/[0.03] px-4 py-2 text-white/85 transition-colors hover:border-white/40 hover:bg-white/[0.08]"
          >
            {t}
          </motion.li>
        ))}
      </motion.ul>
    </section>
  );
}

function NavItem({ section, active }: { section: Section; active: boolean }) {
  return (
    <li>
      <button
        onClick={() => scrollToTarget(`#${section.id}`, { offset: -120 })}
        className={`relative w-full rounded-xl px-4 py-2 text-left text-sm transition-colors ${active ? "text-white" : "text-white/45 hover:text-white/80"}`}
      >
        {active && (
          <motion.span
            layoutId="skills-active"
            className="absolute inset-0 rounded-xl bg-white/[0.07]"
            transition={{ type: "spring", stiffness: 380, damping: 34 }}
          />
        )}
        <span className="relative flex justify-between">
          {section.title}
          <span className="text-white/30">{section.items.length}</span>
        </span>
      </button>
    </li>
  );
}

export default function Skills() {
  const [active, setActive] = useState(skills[0].id);

  return (
    <>
      <PageHeader
        title="My"
        accent="toolkit"
        intro={`The languages, frameworks and tools I use to design backend services, build data pipelines and develop machine learning and generative AI applications: ${total} tools in ${skills.length} areas, followed by the university coursework behind them.`}
        interest="My current focus is retrieval-augmented generation: building RAG pipelines, adding semantic caching to keep costs down, and evaluating whether every answer is grounded in its sources."
      />
      <div className="px-6 md:px-10">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[300px_1fr] lg:gap-20">
          <aside className="lg:sticky lg:top-32 lg:self-start">
            <p className="font-display text-6xl leading-none text-white md:text-8xl">
              <Counter value={String(total)} />
            </p>
            <p className="mt-2 text-white/50">tools across {skills.length} areas</p>
            <nav aria-label="Skill areas" className="mt-10 hidden lg:block">
              <ul className="space-y-1">
                {skills.map((s) => (
                  <NavItem key={s.id} section={s} active={active === s.id} />
                ))}
                <li aria-hidden className="mx-4 my-3 h-px bg-white/[0.08]" />
                <NavItem section={coursework} active={active === coursework.id} />
              </ul>
            </nav>
          </aside>
          <div>
            {skills.map((s) => (
              <Category key={s.id} skill={s} onActive={setActive} />
            ))}
            <Category skill={coursework} unit="courses" onActive={setActive} />
          </div>
        </div>
      </div>
    </>
  );
}
