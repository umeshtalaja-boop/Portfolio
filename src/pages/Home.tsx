import { useRef } from "react";
import { Link } from "react-router";
import { motion, useScroll, useTransform } from "motion/react";
import EmailCta from "../components/EmailCta";
import Icon from "../components/Icon";
import CardSwap from "../components/fx/CardSwap";
import CircularText from "../components/fx/CircularText";
import Counter from "../components/fx/Counter";
import DotGrid from "../components/fx/DotGrid";
import Magnet from "../components/fx/Magnet";
import RotatingText from "../components/fx/RotatingText";
import ScrollReveal from "../components/fx/ScrollReveal";
import ScrollVelocity from "../components/fx/ScrollVelocity";
import ShinyText from "../components/fx/ShinyText";
import SplitText from "../components/fx/SplitText";
import { introDelay } from "../lib/intro";
import { scrollToTarget } from "../lib/scroll";
import { easeOut } from "../lib/ease";
import { focus, homeProjects, me, projects, skills, type Project } from "../data";

const themes = [
  "Adaptive model routing",
  "Distributed systems",
  "LLM fine-tuning",
  "Reinforcement learning",
  "Order matching",
  "RAG pipelines",
  "Time-series forecasting",
];
const stack = Array.from(new Set(skills.flatMap((s) => s.items))).filter((t) => t.length < 16);

function Hero() {
  const ref = useRef<HTMLElement>(null);
  const d = useRef(introDelay()).current;
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, -120]);
  const opacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.96]);

  const rise = (delay: number) => ({
    initial: { opacity: 0, y: 16 },
    animate: { opacity: 1, y: 0 },
    transition: { delay: d + delay, duration: 0.8, ease: easeOut },
  });

  return (
    <section ref={ref} className="relative flex min-h-[100svh] flex-col overflow-hidden">
      <div className="absolute inset-0 [mask-image:radial-gradient(ellipse_75%_70%_at_50%_45%,#000_35%,transparent_100%)]">
        <DotGrid />
      </div>
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ink to-transparent"
      />

      <motion.div
        style={{ y, opacity, scale }}
        className="relative mx-auto flex w-full max-w-7xl flex-1 flex-col justify-end px-6 pt-36 pb-10 md:px-10 md:pb-12"
      >
        <motion.p
          {...rise(0.1)}
          className="liquid-glass inline-flex w-fit items-center gap-2.5 rounded-full px-4 py-1.5 text-sm"
        >
          <span className="relative flex size-2">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-60" />
            <span className="size-2 rounded-full bg-emerald-400" />
          </span>
          <ShinyText>Open to internships and collaborations</ShinyText>
        </motion.p>

        <h1 className="font-display mt-7 text-[clamp(2rem,10.5vw,4.25rem)] md:text-[clamp(3rem,9vw,7.75rem)] leading-[0.92] tracking-[-0.015em] text-white">
          <SplitText
            text={`Hi, I'm ${me.name}.`}
            by="chars"
            delay={d + 0.2}
            stagger={0.03}
            play={true}
          />
          <br />
          <SplitText text="I build" by="chars" delay={d + 0.85} stagger={0.03} play={true} />{" "}
          {/* Phones: the phrase gets its own line so the headline height never jumps. */}
          <br className="md:hidden" />
          <span className="text-white/50 italic">
            <RotatingText
              words={[
                "backend systems.",
                "GenAI applications.",
                "AI architectures.",
                "forecasting models.",
                "ML models.",
                "RL agents.",
                "AI chatbots.",
                "matching engines.",
              ]}
              delay={d + 1.2}
            />
          </span>
        </h1>

        <div className="mt-10 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <motion.p
            {...rise(0.9)}
            className="max-w-md text-base leading-relaxed text-white/60 md:text-lg"
          >
            B.Tech ICT student at Dhirubhai Ambani University. I build optimized backend systems and
            scalable AI architectures, and turn them into practical applications, from a real-time
            brokerage platform to a cost-aware AI chatbot.
          </motion.p>
          <motion.div
            {...rise(1.05)}
            className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center"
          >
            <Magnet className="w-full sm:w-auto">
              <Link
                to="/projects"
                className="group flex h-12 w-full items-center justify-between gap-3 rounded-full bg-white pr-2 pl-6 font-medium sm:inline-flex sm:h-13 sm:w-auto sm:pl-7 text-ink transition hover:bg-white/90"
              >
                View projects
                <span className="grid size-9 place-items-center rounded-full bg-ink text-white transition-transform duration-300 group-hover:rotate-45">
                  <Icon name="arrow-up-right" className="size-4" />
                </span>
              </Link>
            </Magnet>
            <Magnet className="w-full sm:w-auto">
              <Link
                to="/contact"
                className="liquid-glass flex h-12 w-full items-center justify-center rounded-full px-7 font-medium sm:inline-flex sm:h-13 sm:w-auto text-white transition hover:bg-white/10"
              >
                Get in touch
              </Link>
            </Magnet>
          </motion.div>
        </div>

        <motion.div
          {...rise(1.2)}
          className="mt-10 grid grid-cols-3 gap-4 gap-y-6 border-t md:mt-14 border-white/10 pt-6 md:grid-cols-[repeat(3,1fr)_auto]"
        >
          {[
            { v: String(me.leetcodeSolved), s: "+", l: "LeetCode problems solved" },
            { v: "98.98", s: "", l: "JEE Main percentile" },
            { v: String(projects.length), s: "", l: "Projects on GitHub" },
          ].map((stat) => (
            <div key={stat.l}>
              <p className="font-display text-3xl text-white sm:text-4xl md:text-5xl">
                <Counter value={stat.v} suffix={stat.s} delay={d + 1.2} />
              </p>
              <p className="mt-1 text-sm text-white/45">{stat.l}</p>
            </div>
          ))}
          <div className="hidden items-center md:flex">
            <CircularText
              text="Scroll to explore • Scroll to explore • "
              label="Scroll to the next section"
              onClick={() => scrollToTarget("#intro", { offset: -40 })}
            />
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}

/** Small link row: project name and a one-line summary. Opens the project's details. */
function HomeProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <motion.li
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, delay: index * 0.1, ease: easeOut }}
    >
      <Link
        to={`/projects?open=${project.id}`}
        aria-label={`${project.title}: ${project.sub}. View details`}
        className="group flex items-center justify-between gap-6 rounded-2xl border border-white/[0.08] bg-white/[0.02] px-6 py-5 transition-colors duration-300 hover:border-white/25 hover:bg-white/[0.04]"
      >
        <div className="min-w-0">
          <h3 className="font-display text-2xl leading-tight text-white md:text-3xl">
            {project.title}
          </h3>
          <p className="mt-1 text-white/55">{project.sub}</p>
        </div>
        <span className="grid size-10 shrink-0 place-items-center rounded-full border border-white/15 text-white transition duration-300 group-hover:rotate-45 group-hover:border-white group-hover:bg-white group-hover:text-ink">
          <Icon name="arrow-up-right" className="size-4" />
        </span>
      </Link>
    </motion.li>
  );
}

export default function Home() {
  return (
    <>
      <Hero />

      <section
        id="intro"
        aria-label="Topics"
        className="space-y-5 border-y border-white/[0.08] py-10"
      >
        <ScrollVelocity velocity={1.6}>
          {themes.map((t) => (
            <span
              key={t}
              className="font-display flex items-center text-4xl text-white/80 italic md:text-7xl"
            >
              <span className="px-8">{t}</span>
              <span className="size-2.5 rounded-full bg-white/40" />
            </span>
          ))}
        </ScrollVelocity>
        <ScrollVelocity velocity={-1.2}>
          {stack.map((t) => (
            <span key={t} className="flex items-center text-lg text-white/40 md:text-xl">
              <span className="px-6">{t}</span>
              <span className="size-1 rounded-full bg-white/25" />
            </span>
          ))}
        </ScrollVelocity>
      </section>

      <section className="px-6 pt-24 md:px-10 md:pt-48">
        <div className="mx-auto max-w-6xl">
          <ScrollReveal
            className="font-display text-[1.75rem] leading-[1.2] text-white sm:text-4xl md:text-6xl md:leading-[1.12]"
            text="I build scalable backend systems. CapitalUP is a real-time trading platform powered by its own order matching engine. NeuroRoute is an optimized AI architecture with a decision-making router that picks the fastest, most cost-efficient way to answer each question. DBuddy creates and queries databases from plain English. Smart Temple Management forecasts pilgrim crowds in advance so temples can plan ahead."
          />
        </div>
      </section>

      <section className="px-6 pt-24 md:px-10 md:pt-48">
        <div className="mx-auto grid max-w-7xl items-center gap-16 md:grid-cols-2">
          <div>
            <h2 className="font-display text-[2.5rem] leading-[0.95] text-white sm:text-5xl md:text-7xl">
              <SplitText text="Where I spend" />{" "}
              <SplitText text="my time" delay={0.2} className="text-white/45 italic" />
            </h2>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-white/60">
              Three areas I keep coming back to. Each one is a deep dive into building systems that
              hold up in production.
            </p>
            <Link to="/skills" className="group mt-8 inline-flex items-center gap-2 text-white">
              <span className="border-b border-white/30 pb-0.5 transition group-hover:border-white">
                See all skills
              </span>
            </Link>
          </div>
          <CardSwap
            labels={focus.map((f) => f.title)}
            cards={focus.map((f) => (
              <div key={f.title} className="flex h-full flex-col">
                <h3 className="font-display text-4xl text-white italic md:text-5xl">{f.title}</h3>
                <p className="mt-3 text-[0.95rem] text-white/60 md:mt-4 md:text-base">{f.copy}</p>
                <ul className="mt-auto flex flex-wrap gap-2 text-xs text-white/75">
                  {f.tags.map((t) => (
                    <li key={t} className="rounded-full border border-white/15 px-3 py-1">
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          />
        </div>
      </section>

      <section className="px-6 pt-24 md:px-10 md:pt-48">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
            <h2 className="font-display text-[2.5rem] leading-[0.95] text-white sm:text-5xl md:text-7xl">
              <SplitText text="Selected" />{" "}
              <SplitText text="work" delay={0.15} className="text-white/45 italic" />
            </h2>
            <Link to="/projects" className="group inline-flex items-center gap-2 text-white">
              <span className="border-b border-white/30 pb-0.5 transition group-hover:border-white">
                All {projects.length} projects
              </span>
            </Link>
          </div>
          <ul className="grid gap-4 md:grid-cols-2">
            {homeProjects.map((p, i) => (
              <HomeProjectCard key={p.id} project={p} index={i} />
            ))}
          </ul>
        </div>
      </section>

      <EmailCta />
    </>
  );
}
