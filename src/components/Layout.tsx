import { useState } from "react";
import { useLocation, useOutlet } from "react-router";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import Footer from "./Footer";
import Nav from "./Nav";
import GradualBlur from "./fx/GradualBlur";
import Preloader from "./fx/Preloader";
import ScrollProgress from "./fx/ScrollProgress";
import SmoothScroll from "./fx/SmoothScroll";
import { scrollToTarget } from "../lib/scroll";
import { easeOut } from "../lib/ease";

/** Keeps the outgoing page's content on screen while its exit animation plays. */
function FrozenOutlet() {
  const outlet = useOutlet();
  const [frozen] = useState(outlet);
  return frozen;
}

export default function Layout() {
  const { pathname } = useLocation();

  return (
    <MotionConfig reducedMotion="user">
      <div className="grain relative min-h-screen bg-ink font-sans font-light text-white/70">
        <a
          href="#main"
          className="sr-only z-[90] rounded-full bg-white px-4 py-2 text-ink focus:not-sr-only focus:fixed focus:top-4 focus:left-4"
        >
          Skip to content
        </a>
        <SmoothScroll />
        <Preloader />
        <ScrollProgress />
        <Nav />

        <div className="min-h-screen">
          <AnimatePresence
            mode="wait"
            onExitComplete={() => scrollToTarget(0, { immediate: true })}
          >
            <motion.main
              id="main"
              key={pathname}
              initial={{ opacity: 0, y: 24, filter: "blur(8px)" }}
              animate={{
                opacity: 1,
                y: 0,
                filter: "blur(0px)",
                transition: { duration: 0.6, ease: easeOut },
                transitionEnd: { filter: "none" },
              }}
              exit={{
                opacity: 0,
                y: -16,
                filter: "blur(6px)",
                transition: { duration: 0.3, ease: "easeIn" },
              }}
              className="relative z-10"
            >
              <FrozenOutlet />
            </motion.main>
          </AnimatePresence>
        </div>

        <Footer />
        <GradualBlur />
      </div>
    </MotionConfig>
  );
}
