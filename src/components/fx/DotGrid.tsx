import { useEffect, useRef } from "react";
import { useReducedMotion } from "motion/react";

type Wave = { x: number; y: number; t: number };

const RADIUS = 160; // cursor influence, px
const WAVE_SPEED = 560; // shockwave px per second
const WAVE_LIFE = 1.5; // seconds
const STRIDE = 6; // floats per dot: x0, y0, dx, dy, vx, vy

/**
 * ReactBits-style DotGrid on canvas. Dots drift away from the pointer and spring back;
 * a click sends a shockwave through the field. Sleeps when idle or off-screen.
 */
export default function DotGrid({
  gap = 30,
  size = 1.25,
  className = "",
}: {
  gap?: number;
  size?: number;
  className?: string;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    let w = 0;
    let h = 0;
    let dots = new Float32Array(0);
    let count = 0;
    let raf = 0;
    let running = false;
    let visible = true;
    const pointer = { x: -1e4, y: -1e4, inside: false };
    const waves: Wave[] = [];

    const build = () => {
      const rect = canvas.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const cols = Math.ceil(w / gap) + 1;
      const rows = Math.ceil(h / gap) + 1;
      const offX = (w - (cols - 1) * gap) / 2;
      const offY = (h - (rows - 1) * gap) / 2;
      count = cols * rows;
      dots = new Float32Array(count * STRIDE);
      for (let r = 0, k = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++, k += STRIDE) {
          dots[k] = offX + c * gap;
          dots[k + 1] = offY + r * gap;
        }
      }
    };

    const draw = (now: number) => {
      ctx.clearRect(0, 0, w, h);
      for (let i = waves.length - 1; i >= 0; i--)
        if ((now - waves[i].t) / 1000 > WAVE_LIFE) waves.splice(i, 1);

      let energy = 0;
      ctx.beginPath();
      ctx.fillStyle = "rgba(255,255,255,0.13)";
      const lit: number[] = [];

      for (let k = 0; k < count * STRIDE; k += STRIDE) {
        const x0 = dots[k];
        const y0 = dots[k + 1];
        let dx = dots[k + 2];
        let dy = dots[k + 3];
        let vx = dots[k + 4];
        let vy = dots[k + 5];
        let glow = 0;

        if (pointer.inside) {
          const ex = x0 + dx - pointer.x;
          const ey = y0 + dy - pointer.y;
          const d = Math.hypot(ex, ey);
          if (d < RADIUS && d > 0.01) {
            const f = 1 - d / RADIUS;
            glow = f;
            const push = f * f * 1.6;
            vx += (ex / d) * push;
            vy += (ey / d) * push;
          }
        }

        for (const wv of waves) {
          const age = (now - wv.t) / 1000;
          const ex = x0 - wv.x;
          const ey = y0 - wv.y;
          const d = Math.hypot(ex, ey);
          const band = Math.abs(d - age * WAVE_SPEED);
          if (band < 46 && d > 0.01) {
            const f = (1 - band / 46) * (1 - age / WAVE_LIFE);
            vx += (ex / d) * f * 2.4;
            vy += (ey / d) * f * 2.4;
            glow = Math.max(glow, f);
          }
        }

        vx += -dx * 0.055;
        vy += -dy * 0.055;
        vx *= 0.86;
        vy *= 0.86;
        dx += vx;
        dy += vy;
        dots[k + 2] = dx;
        dots[k + 3] = dy;
        dots[k + 4] = vx;
        dots[k + 5] = vy;
        energy += Math.abs(vx) + Math.abs(vy) + Math.abs(dx) * 0.05 + Math.abs(dy) * 0.05;

        if (glow > 0.04) lit.push(x0 + dx, y0 + dy, glow);
        else {
          ctx.moveTo(x0 + dx + size, y0 + dy);
          ctx.arc(x0 + dx, y0 + dy, size, 0, Math.PI * 2);
        }
      }
      ctx.fill();

      for (let j = 0; j < lit.length; j += 3) {
        const g = lit[j + 2];
        ctx.beginPath();
        ctx.fillStyle = `rgba(255,255,255,${0.13 + g * 0.8})`;
        ctx.arc(lit[j], lit[j + 1], size + g * 1.3, 0, Math.PI * 2);
        ctx.fill();
      }
      return energy;
    };

    const loop = (now: number) => {
      const energy = draw(now);
      if (visible && (pointer.inside || waves.length > 0 || energy > 0.5))
        raf = requestAnimationFrame(loop);
      else running = false;
    };

    const wake = () => {
      if (running || !visible) return;
      running = true;
      raf = requestAnimationFrame(loop);
    };

    build();
    draw(performance.now());
    if (reduce) return;

    const local = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      return {
        x: e.clientX - r.left,
        y: e.clientY - r.top,
        inside:
          e.clientX >= r.left &&
          e.clientX <= r.right &&
          e.clientY >= r.top &&
          e.clientY <= r.bottom,
      };
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      Object.assign(pointer, local(e));
      if (pointer.inside) wake();
    };
    const onDown = (e: PointerEvent) => {
      const p = local(e);
      if (!p.inside) return;
      waves.push({ x: p.x, y: p.y, t: performance.now() });
      wake();
    };
    const onLeave = () => {
      pointer.inside = false;
    };

    const ro = new ResizeObserver(() => {
      build();
      draw(performance.now());
    });
    ro.observe(canvas);
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) wake();
    });
    io.observe(canvas);

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, [gap, size, reduce]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className={`pointer-events-none block h-full w-full ${className}`}
    />
  );
}
