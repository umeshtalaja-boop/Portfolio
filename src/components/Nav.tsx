import { useCallback, useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import Logo from "./Logo";
import ResumeMenu from "./ResumeMenu";
import { easeOut } from "../lib/ease";
import { me } from "../data";

export const pages = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Skills", to: "/skills" },
  { label: "Projects", to: "/projects" },
  { label: "Education", to: "/education" },
  { label: "Contact", to: "/contact" },
];

/** Floating glass nav: hides while scrolling down, returns on scroll up, with a sliding active pill. */
export default function Nav() {
  const { pathname } = useLocation();
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setHidden(y > prev && y > 180);
    setScrolled(y > 24);
    if (Math.abs(y - prev) > 6) {
      setOpen(false);
      setResumeOpen(false);
    }
  });

  useEffect(() => {
    setOpen(false);
    setResumeOpen(false);
  }, [pathname]);

  // Only one panel at a time: opening the resume list closes the mobile menu.
  const onResumeChange = useCallback((next: boolean) => {
    setResumeOpen(next);
    if (next) setOpen(false);
  }, []);

  return (
    <motion.header
      initial={{ y: -90, opacity: 0 }}
      animate={{ y: hidden && !open && !resumeOpen ? -110 : 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: easeOut }}
      className="fixed inset-x-0 top-4 z-50 flex flex-col items-center px-4"
    >
      <div
        className={`liquid-glass flex items-center gap-1 rounded-full py-1.5 pr-1.5 pl-5 transition-colors duration-500 ${scrolled ? "bg-ink/60" : ""}`}
      >
        <Link
          to="/"
          className="mr-3 grid h-9 place-items-center px-1 text-white"
          aria-label={`${me.name}, home`}
        >
          <Logo className="h-6 w-auto transition-transform duration-300 hover:scale-110" />
        </Link>
        <nav className="hidden md:block" aria-label="Main">
          <ul className="flex text-sm" onPointerLeave={() => setHovered(null)}>
            {pages.map((p) => (
              <li key={p.to} onPointerEnter={() => setHovered(p.to)}>
                <NavLink
                  to={p.to}
                  end={p.to === "/"}
                  className={({ isActive }) =>
                    `relative block rounded-full px-4 py-2 transition-colors ${isActive ? "text-white" : "text-white/60 hover:text-white"}`
                  }
                >
                  {({ isActive }) => (
                    <>
                      {hovered === p.to && !isActive && (
                        <motion.span
                          layoutId="nav-hover"
                          className="absolute inset-0 rounded-full bg-white/[0.06]"
                          transition={{ type: "spring", stiffness: 420, damping: 34 }}
                        />
                      )}
                      {isActive && (
                        <motion.span
                          layoutId="nav-active"
                          className="absolute inset-0 rounded-full bg-white/[0.14]"
                          transition={{ type: "spring", stiffness: 380, damping: 32 }}
                        />
                      )}
                      <span className="relative">{p.label}</span>
                    </>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
        <button
          onClick={() => {
            setOpen((o) => !o);
            setResumeOpen(false);
          }}
          aria-expanded={open}
          aria-controls="mobile-menu"
          className="rounded-full px-3 py-2 text-sm text-white md:hidden"
        >
          {open ? "Close" : "Menu"}
        </button>
        <ResumeMenu open={resumeOpen} onOpenChange={onResumeChange} />
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-menu"
            aria-label="Main"
            initial={{ opacity: 0, y: -10, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.3, ease: easeOut }}
            className="liquid-glass mt-2 w-full max-w-sm rounded-3xl bg-ink/80 p-2 md:hidden"
          >
            {pages.map((p, i) => (
              <motion.div
                key={p.to}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.04 * i }}
              >
                <NavLink
                  to={p.to}
                  end={p.to === "/"}
                  className={({ isActive }) =>
                    `font-display block rounded-2xl px-4 py-2.5 text-3xl ${isActive ? "bg-white/10 text-white italic" : "text-white/70"}`
                  }
                >
                  {p.label}
                </NavLink>
              </motion.div>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
