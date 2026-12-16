import { useEffect, useRef, useState } from "react";

const GLYPHS = "!<>-_\\/[]{}=+*^?#";

/** ReactBits-style DecryptedText: characters scramble and resolve left to right, on mount and on hover. */
export default function DecryptedText({
  text,
  className = "",
}: {
  text: string;
  className?: string;
}) {
  const [out, setOut] = useState(text);
  const timer = useRef<ReturnType<typeof setInterval>>(undefined);

  const run = () => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    clearInterval(timer.current);
    let frame = 0;
    timer.current = setInterval(() => {
      setOut(
        Array.from(text)
          .map((c, i) =>
            i < frame / 2 || c === " " ? c : GLYPHS[Math.floor(Math.random() * GLYPHS.length)],
          )
          .join(""),
      );
      if (++frame > text.length * 2) {
        clearInterval(timer.current);
        setOut(text);
      }
    }, 32);
  };

  useEffect(() => {
    run();
    return () => clearInterval(timer.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [text]);

  return (
    <span className={className} onPointerEnter={run}>
      <span className="sr-only">{text}</span>
      <span aria-hidden>{out}</span>
    </span>
  );
}
