const KEY = "smit-intro-seen";

function readFirstVisit() {
  try {
    return !sessionStorage.getItem(KEY);
  } catch {
    return false;
  }
}

const prefersReduced =
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Whether the preloader plays on this page load (once per browser session). */
export const showIntro = readFirstVisit() && !prefersReduced;

export const INTRO_MS = 1600;

const introEnd = showIntro ? performance.now() + INTRO_MS + 350 : 0;

export function markIntroSeen() {
  try {
    sessionStorage.setItem(KEY, "1");
  } catch {
    /* storage unavailable */
  }
}

/** Seconds left until the preloader has lifted; 0 when it has already gone. */
export function introDelay() {
  return Math.max(0, introEnd - performance.now()) / 1000;
}
