import { useRef, type ReactNode } from "react";
import { motion } from "motion/react";
import Icon from "../components/Icon";
import PageHeader from "../components/PageHeader";
import Counter from "../components/fx/Counter";
import SpotlightCard from "../components/fx/SpotlightCard";
import SplitText from "../components/fx/SplitText";
import { easeOut } from "../lib/ease";
import { achievements, education, experience, interests, languages, me } from "../data";

function Card({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.8, delay, ease: easeOut }}
    >
      <SpotlightCard className="h-full p-6 md:p-10">{children}</SpotlightCard>
    </motion.div>
  );
}

function LevelDots({ score }: { score: number }) {
  return (
    <span className="flex gap-1.5" aria-hidden>
      {Array.from({ length: 5 }, (_, i) => (
        <motion.span
          key={i}
          className="size-2 rounded-full"
          initial={{ backgroundColor: "rgba(255,255,255,0.1)" }}
          whileInView={{
            backgroundColor: i < score ? "rgba(255,255,255,0.9)" : "rgba(255,255,255,0.1)",
          }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 + i * 0.08 }}
        />
      ))}
    </span>
  );
}

function Interests() {
  const box = useRef<HTMLDivElement>(null);
  return (
    <>
      <div ref={box} className="relative mt-6 flex min-h-36 flex-wrap content-start gap-2">
        {interests.map((t) => (
          <motion.span
            key={t}
            drag
            dragConstraints={box}
            dragElastic={0.15}
            dragTransition={{ bounceStiffness: 300, bounceDamping: 18 }}
            whileHover={{ y: -2 }}
            whileDrag={{ scale: 1.08, zIndex: 10 }}
            className="liquid-glass cursor-grab touch-none rounded-full px-4 py-2 text-sm text-white/85 select-none active:cursor-grabbing"
          >
            {t}
          </motion.span>
        ))}
      </div>
      <p className="mt-4 text-sm text-white/35">Drag them around.</p>
    </>
  );
}

export default function About() {
  const study = education[0];
  return (
    <>
      <PageHeader
        title="Who"
        accent="I am"
        intro="ICT undergraduate at Dhirubhai Ambani University in Gandhinagar, originally from Surat. This page covers what I study, what I've achieved and what I do away from the keyboard."
        interest="I'm drawn to the point where systems engineering meets AI: making models fast, cheap and dependable enough to run in production. Off the screen, I'm usually on the cricket field or out for a run."
      />
      <section className="px-6 md:px-10">
        <div className="mx-auto grid max-w-7xl gap-5 md:grid-cols-3">
          <Card className="md:col-span-2">
            <h2 className="font-display text-3xl leading-tight text-white md:text-5xl">
              <SplitText text={`Hello, I'm ${me.name}.`} />
            </h2>
            <p className="mt-6 max-w-[62ch] text-lg leading-relaxed">
              I'm a B.Tech student in Information and Communication Technology at Dhirubhai Ambani
              University, Gandhinagar. I enjoy building scalable backend systems, like an
              order-matching engine built on a Red-Black Tree, and teaching machines to learn, from
              fine-tuning LLaMA-2 with QLoRA to reinforcement-learning trading agents.
            </p>
            <p className="mt-4 max-w-[62ch] text-lg leading-relaxed">
              Outside code I'm vice captain of the DAU college cricket team, and I've led student
              teams in rural development work.
            </p>
          </Card>

          <Card delay={0.08}>
            <p className="text-sm text-white/45">Right now</p>
            <ul className="mt-5 space-y-5">
              <li>
                <p className="font-display text-xl text-white md:text-2xl">
                  {study.title.replace("B.Tech in ", "B.Tech, ")}
                </p>
                <p className="mt-1 text-sm text-white/50">
                  {study.place}, {study.period}
                </p>
              </li>
              <li>
                <p className="font-display text-xl text-white md:text-2xl">{experience[1].role}</p>
                <p className="mt-1 text-sm text-white/50">{experience[1].place}</p>
              </li>
            </ul>
          </Card>

          <Card>
            <p className="font-display text-5xl text-white md:text-7xl">
              <Counter value={String(me.leetcodeSolved)} suffix="+" />
            </p>
            <p className="mt-2 text-white/60">
              Data structures and algorithms problems solved on LeetCode
            </p>
            <a
              href={me.leetcode}
              target="_blank"
              rel="noreferrer"
              className="group mt-6 inline-flex items-center gap-1.5 text-white"
            >
              <span className="border-b border-white/30 pb-0.5 transition group-hover:border-white">
                LeetCode profile
              </span>
              <Icon name="arrow-up-right" className="size-3.5" />
            </a>
          </Card>

          <Card delay={0.08}>
            <p className="font-display text-5xl text-white md:text-7xl">
              <Counter value="98.98" />
            </p>
            <p className="mt-2 text-white/60">Percentile in JEE Main</p>
          </Card>

          <Card delay={0.16}>
            <h3 className="font-display text-2xl text-white italic md:text-3xl">Languages</h3>
            <ul className="mt-6 space-y-4">
              {languages.map((l) => (
                <li key={l.name} className="flex items-center justify-between gap-4">
                  <span className="text-white/85">
                    {l.name} <span className="text-white/40">{l.level}</span>
                  </span>
                  <LevelDots score={l.score} />
                </li>
              ))}
            </ul>
          </Card>

          <Card className="md:col-span-2">
            <h3 className="font-display text-2xl text-white italic md:text-3xl">Achievements</h3>
            <ul className="mt-6 space-y-4">
              {achievements.map((a) => (
                <li key={a} className="flex gap-3 text-lg leading-relaxed">
                  <span className="mt-3 size-1.5 shrink-0 rounded-full bg-white/60" />
                  {a}
                </li>
              ))}
            </ul>
          </Card>

          <Card delay={0.08}>
            <h3 className="font-display text-2xl text-white italic md:text-3xl">Beyond code</h3>
            <Interests />
          </Card>
        </div>
      </section>
    </>
  );
}
