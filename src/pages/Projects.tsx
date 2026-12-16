import { useEffect, useRef, useState, type Ref } from "react";
import { createPortal } from "react-dom";
import { useSearchParams } from "react-router";
import { AnimatePresence, LayoutGroup, motion } from "motion/react";
import Icon from "../components/Icon";
import PageHeader from "../components/PageHeader";
import ProjectArt from "../components/fx/ProjectArt";
import SpotlightCard from "../components/fx/SpotlightCard";
import { lockScroll } from "../lib/scroll";
import { easeOut } from "../lib/ease";
import { projects, type Project } from "../data";

/** Projects in an area; "All" means every project. */
const inArea = (area: string) =>
  area === "All" ? projects : projects.filter((p) => p.categories.includes(area));

/** Filter pills: every area, busiest first. */
const areas = [
  "All",
  ...Array.from(new Set(projects.flatMap((p) => p.categories))).sort(
    (a, b) => inArea(b).length - inArea(a).length,
  ),
];

function ProjectDialog({ project, onClose }: { project: Project; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null;
    lockScroll(true);
    closeRef.current?.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onCloseRef.current();
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      lockScroll(false);
      opener?.focus({ preventScroll: true });
    };
  }, []);

  return createPortal(
    <div className="fixed inset-0 z-[80] flex items-end justify-center p-3 md:items-center md:p-8">
      <motion.div
        className="absolute inset-0 bg-ink/75 backdrop-blur-md"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      />
      <motion.article
        layoutId={`card-${project.id}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby={`title-${project.id}`}
        data-lenis-prevent
        style={{ borderRadius: 28 }}
        className="relative max-h-[90svh] w-full max-w-3xl overflow-y-auto border border-white/10 bg-surface"
      >
        <motion.div
          layoutId={`art-${project.id}`}
          className="relative h-56 border-b border-white/[0.08] md:h-72"
        >
          <ProjectArt id={project.id} />
        </motion.div>
        <button
          ref={closeRef}
          onClick={onClose}
          aria-label="Close project details"
          className="liquid-glass absolute top-4 right-4 grid size-10 place-items-center rounded-full text-white transition hover:bg-white/15"
        >
          <Icon name="close" className="size-4" />
        </button>
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0, transition: { delay: 0.18, duration: 0.5, ease: easeOut } }}
          exit={{ opacity: 0, transition: { duration: 0.1 } }}
          className="p-6 md:p-10"
        >
          <p className="text-sm text-white/45">{project.categories.join(", ")}</p>
          <h2
            id={`title-${project.id}`}
            className="font-display mt-2 text-4xl leading-none text-white md:text-6xl"
          >
            {project.title}
          </h2>
          <p className="mt-2 text-white/50">{project.sub}</p>
          <p className="mt-5 text-base leading-relaxed text-white/75 md:mt-6 md:text-lg">
            {project.detail}
          </p>
          <h3 className="font-display mt-9 text-2xl text-white italic">Highlights</h3>
          <ul className="mt-4 space-y-3">
            {project.highlights.map((h, i) => (
              <motion.li
                key={h}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + i * 0.06 }}
                className="flex gap-3 leading-relaxed"
              >
                <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-white/60" />
                {h}
              </motion.li>
            ))}
          </ul>
          <ul className="mt-8 flex flex-wrap gap-2 text-sm text-white/80">
            {project.tech.map((t) => (
              <li key={t} className="rounded-full border border-white/15 px-3 py-1">
                {t}
              </li>
            ))}
          </ul>
          <div className="mt-9 flex flex-wrap gap-3">
            {project.live && (
              <a
                href={project.live}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-12 items-center gap-2 rounded-full bg-white px-6 font-medium text-ink transition hover:bg-white/85"
              >
                <Icon name="arrow-up-right" className="size-4" /> Open live demo
              </a>
            )}
            <a
              href={project.repo}
              target="_blank"
              rel="noreferrer"
              className={`inline-flex h-12 items-center gap-2 rounded-full px-6 font-medium transition ${project.live ? "border border-white/20 text-white hover:border-white/50 hover:bg-white/10" : "bg-white text-ink hover:bg-white/85"}`}
            >
              <Icon name="github" className="size-4" /> View code on GitHub
            </a>
          </div>
        </motion.div>
      </motion.article>
    </div>,
    document.body,
  );
}

function ProjectCard({
  project,
  onOpen,
  ref,
}: {
  project: Project;
  onOpen: () => void;
  ref?: Ref<HTMLLIElement>;
}) {
  return (
    <motion.li
      ref={ref}
      layout
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.4, ease: easeOut }}
      className="list-none"
    >
      <motion.div
        layoutId={`card-${project.id}`}
        style={{ borderRadius: 20 }}
        className="h-full overflow-hidden"
      >
        <SpotlightCard className="group h-full rounded-[20px] transition-colors duration-500 hover:border-white/20">
          <div className="flex h-full flex-col">
            <motion.div
              layoutId={`art-${project.id}`}
              className="relative h-28 shrink-0 border-b border-white/[0.08] sm:h-36"
            >
              <ProjectArt
                id={project.id}
                className="transition-transform duration-700 group-hover:scale-[1.03]"
              />
            </motion.div>
            <div className="flex flex-1 flex-col p-5">
              <p className="text-xs text-white/45">{project.categories.join(", ")}</p>
              <h2 className="font-display mt-1 text-[1.75rem] leading-tight text-white">
                <button
                  onClick={onOpen}
                  className="text-left after:absolute after:inset-0 after:content-['']"
                >
                  {project.title}
                </button>
              </h2>
              <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-white/60">
                {project.description}
              </p>
              <div className="mt-auto flex items-center justify-between gap-3 pt-4">
                <ul className="flex min-w-0 flex-wrap gap-1.5 text-xs text-white/70">
                  {project.tech.slice(0, 2).map((t) => (
                    <li key={t} className="rounded-full border border-white/12 px-2.5 py-0.5">
                      {t}
                    </li>
                  ))}
                  {project.tech.length > 2 && (
                    <li className="px-1 py-0.5 text-white/40">+{project.tech.length - 2}</li>
                  )}
                </ul>
                <div className="flex shrink-0 gap-1.5">
                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${project.title} live demo`}
                      className="relative z-10 grid size-8 shrink-0 place-items-center rounded-full bg-white text-ink transition hover:bg-white/85"
                    >
                      <Icon name="arrow-up-right" className="size-3.5" />
                    </a>
                  )}
                  <a
                    href={project.repo}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`${project.title} on GitHub`}
                    className="relative z-10 grid size-8 shrink-0 place-items-center rounded-full border border-white/15 text-white transition hover:border-white/50 hover:bg-white/10"
                  >
                    <Icon name="github" className="size-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </SpotlightCard>
      </motion.div>
    </motion.li>
  );
}

export default function Projects() {
  const [params, setParams] = useSearchParams();
  const [area, setArea] = useState("All");
  const openId = params.get("open");
  const open = projects.find((p) => p.id === openId) ?? null;
  const list = inArea(area);

  const setOpen = (id: string | null) => {
    const next = new URLSearchParams(params);
    if (id) next.set("open", id);
    else next.delete("open");
    setParams(next, { replace: true, preventScrollReset: true });
  };

  return (
    <>
      <PageHeader
        title="Selected"
        accent="work"
        intro={`${projects.length} projects spanning backend engineering, generative AI, machine learning, fintech and data, with CapitalUP and NeuroRoute as the flagship builds. Filter by area, or open any project to see its architecture, tech stack and results.`}
        interest="I'm drawn to problems with a hard constraint at their core: a matching engine that must stay deterministic, a chatbot that must stay affordable, and a forecast that must be accurate before the crowd arrives."
      />
      <section className="px-6 md:px-10">
        <div className="mx-auto max-w-7xl">
          <div
            className="mb-10 flex flex-wrap gap-2"
            role="group"
            aria-label="Filter projects by area"
          >
            {areas.map((c) => {
              const active = area === c;
              const count = inArea(c).length;
              return (
                <button
                  key={c}
                  onClick={() => setArea(c)}
                  aria-pressed={active}
                  className={`relative rounded-full px-5 py-2 text-sm transition-colors ${active ? "text-ink" : "text-white/70 hover:text-white"}`}
                >
                  {active && (
                    <motion.span
                      layoutId="filter-pill"
                      className="absolute inset-0 rounded-full bg-white"
                      transition={{ type: "spring", stiffness: 400, damping: 34 }}
                    />
                  )}
                  {!active && (
                    <span className="absolute inset-0 rounded-full border border-white/12" />
                  )}
                  <span className="relative">
                    {c} <span className={active ? "text-ink/50" : "text-white/35"}>{count}</span>
                  </span>
                </button>
              );
            })}
          </div>

          <LayoutGroup>
            <motion.ul layout className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              <AnimatePresence mode="popLayout">
                {list.map((p) => (
                  <ProjectCard key={p.id} project={p} onOpen={() => setOpen(p.id)} />
                ))}
              </AnimatePresence>
            </motion.ul>
            <AnimatePresence>
              {open && <ProjectDialog key={open.id} project={open} onClose={() => setOpen(null)} />}
            </AnimatePresence>
          </LayoutGroup>
        </div>
      </section>
    </>
  );
}
