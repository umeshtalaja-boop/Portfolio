import { useEffect, useState } from "react";

const LAYERS = 5;

/** ReactBits-style GradualBlur: a progressive blur along the bottom edge of the viewport. Fades out at the end of the page. */
export default function GradualBlur() {
  const [opacity, setOpacity] = useState(1);

  useEffect(() => {
    const update = () => {
      const left = document.documentElement.scrollHeight - (window.scrollY + window.innerHeight);
      setOpacity(Math.max(0, Math.min(1, left / 240)));
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  const step = 100 / LAYERS;
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-x-0 bottom-0 z-40 h-24 transition-opacity duration-300"
      style={{ opacity }}
    >
      {Array.from({ length: LAYERS }, (_, i) => {
        const mask = `linear-gradient(to bottom, transparent ${i * step}%, #000 ${(i + 1) * step}%)`;
        const blur = `blur(${0.5 * 2 ** i}px)`;
        return (
          <div
            key={i}
            className="absolute inset-0"
            style={{
              backdropFilter: blur,
              WebkitBackdropFilter: blur,
              maskImage: mask,
              WebkitMaskImage: mask,
            }}
          />
        );
      })}
      <div className="absolute inset-0 bg-gradient-to-t from-ink/70 to-transparent" />
    </div>
  );
}
