import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "motion/react";
import Icon from "./Icon";
import { easeOut } from "../lib/ease";
import { resumes } from "../data";

/** Nav button that opens a small panel with one download per role-specific resume. */
export default function ResumeMenu({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const button = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onPointer = (e: PointerEvent) => {
      const target = e.target as Node;
      if (!panel.current?.contains(target) && !button.current?.contains(target)) {
        onOpenChange(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      onOpenChange(false);
      button.current?.focus();
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open, onOpenChange]);

  return (
    <>
      <button
        ref={button}
        type="button"
        onClick={() => onOpenChange(!open)}
        aria-expanded={open}
        aria-controls="resume-menu"
        className="ml-1 inline-flex items-center gap-1.5 rounded-full bg-white py-2 pr-3.5 pl-4 text-sm font-medium text-ink transition hover:bg-white/85 md:pl-5"
      >
        Resume
        <Icon
          name="chevron"
          className={`size-4 transition-transform duration-300 ${open ? "rotate-180" : ""}`}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            ref={panel}
            id="resume-menu"
            initial={{ opacity: 0, y: -8, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.98 }}
            transition={{ duration: 0.28, ease: easeOut }}
            className="absolute inset-x-0 top-full mt-2 origin-top-right rounded-3xl border border-white/10 bg-surface p-2 shadow-2xl shadow-black/60 md:left-auto md:w-96"
          >
            <p className="px-3 pt-2 pb-1 text-sm text-white/50">Choose the resume for your role</p>
            <ul>
              {resumes.map((r, i) => (
                <motion.li
                  key={r.id}
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 + 0.04 * i, duration: 0.25, ease: easeOut }}
                >
                  <a
                    href={r.file}
                    download
                    onClick={() => onOpenChange(false)}
                    className="group flex items-center gap-3 rounded-2xl px-3 py-2.5 transition-colors hover:bg-white/[0.06] focus-visible:bg-white/[0.06]"
                  >
                    <span className="min-w-0 flex-1">
                      <span className="block text-[0.95rem] text-white">{r.label}</span>
                      <span className="block text-sm text-white/50">{r.note}</span>
                    </span>
                    <span className="grid size-9 shrink-0 place-items-center rounded-full border border-white/15 text-white/70 transition-colors group-hover:border-white group-hover:bg-white group-hover:text-ink">
                      <Icon name="download" className="size-4" />
                    </span>
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
