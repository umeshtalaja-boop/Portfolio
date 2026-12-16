import type Lenis from "lenis";

let lenis: Lenis | null = null;

export function setLenis(instance: Lenis | null) {
  lenis = instance;
}

export function getLenis() {
  return lenis;
}

/** Smooth-scroll to a position or element; falls back to native scrolling when Lenis is off. */
export function scrollToTarget(
  target: number | string | HTMLElement,
  opts: { immediate?: boolean; offset?: number } = {},
) {
  const { immediate = false, offset = 0 } = opts;
  if (lenis) {
    lenis.scrollTo(target, { immediate, offset, duration: 1.3, force: true });
    return;
  }
  const behavior: ScrollBehavior = immediate ? "instant" : "smooth";
  if (typeof target === "number") {
    window.scrollTo({ top: target + offset, behavior });
    return;
  }
  const el = typeof target === "string" ? document.querySelector(target) : target;
  if (el)
    window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY + offset, behavior });
}

/** Freeze page scrolling (for dialogs). */
export function lockScroll(locked: boolean) {
  if (locked) lenis?.stop();
  else lenis?.start();
  document.documentElement.style.overflow = locked ? "hidden" : "";
}
