import { useId, useRef, type ReactNode } from "react";
import { motion, useInView, type Transition } from "motion/react";
import { easeInOut, easeOut } from "../../lib/ease";

/* Animated line drawings, one per project, that draw themselves when they scroll into view. */

type ArtProps = { show: boolean; uid: string };

function rng(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const line = (pts: [number, number][]) =>
  pts.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)},${y.toFixed(1)}`).join(" ");

function drawProps(show: boolean, delay = 0, duration = 1.4) {
  return {
    initial: { pathLength: 0, opacity: 0 },
    animate: show ? { pathLength: 1, opacity: 1 } : undefined,
    transition: {
      pathLength: { delay, duration, ease: easeInOut },
      opacity: { delay, duration: 0.2 },
    } satisfies Transition,
  };
}

function fadeProps(show: boolean, delay = 0, extra: Record<string, number> = {}) {
  return {
    initial: {
      opacity: 0,
      ...Object.fromEntries(
        Object.keys(extra).map((k) => [k, k === "scale" || k === "scaleY" ? 0 : 6]),
      ),
    },
    animate: show ? { opacity: 1, ...extra } : undefined,
    transition: { delay, duration: 0.7, ease: easeOut },
  };
}

/** Reveal for dashed strokes (pathLength would overwrite the dash pattern). */
function Wipe({
  show,
  uid,
  delay = 0,
  duration = 1.4,
  children,
}: ArtProps & { delay?: number; duration?: number; children: ReactNode }) {
  const id = `${uid}-wipe-${delay}`;
  return (
    <>
      <clipPath id={id}>
        <motion.rect
          x="0"
          y="0"
          height="220"
          initial={{ width: 0 }}
          animate={show ? { width: 400 } : undefined}
          transition={{ delay, duration, ease: easeInOut }}
        />
      </clipPath>
      <g clipPath={`url(#${id})`}>{children}</g>
    </>
  );
}

function OrderBook({ show }: ArtProps) {
  const r = rng(11);
  let p = 150;
  const candles = Array.from({ length: 15 }, (_, i) => {
    const o = p;
    const c = Math.max(48, Math.min(178, o - (r() - 0.4) * 30));
    p = c;
    return {
      x: 52 + i * 21,
      o,
      c,
      hi: Math.min(o, c) - 4 - r() * 12,
      lo: Math.max(o, c) + 4 + r() * 12,
    };
  });
  const last = candles[candles.length - 1];
  return (
    <g>
      {candles.map((k, i) => {
        const up = k.c < k.o;
        return (
          <motion.g key={i} {...fadeProps(show, 0.15 + i * 0.05, { scaleY: 1 })}>
            <line x1={k.x} x2={k.x} y1={k.hi} y2={k.lo} strokeOpacity={0.5} />
            <rect
              x={k.x - 5}
              y={Math.min(k.o, k.c)}
              width="10"
              height={Math.max(2, Math.abs(k.o - k.c))}
              rx="1.5"
              fill={up ? "currentColor" : "none"}
              fillOpacity={0.85}
              strokeOpacity={up ? 0 : 0.8}
            />
          </motion.g>
        );
      })}
      <motion.line
        x1="36"
        x2="372"
        y1={last.c}
        y2={last.c}
        strokeDasharray="3 5"
        strokeOpacity={0.35}
        {...fadeProps(show, 1)}
      />
      <motion.circle
        cx={last.x}
        cy={last.c}
        r="4"
        fill="currentColor"
        stroke="none"
        initial={{ opacity: 0 }}
        animate={show ? { opacity: [0, 1, 0.4, 1] } : undefined}
        transition={{ delay: 1.1, duration: 1.6, repeat: Infinity, repeatType: "mirror" }}
      />
    </g>
  );
}

function LoraMatrices({ show }: ArtProps) {
  const ticks = Array.from({ length: 7 }, (_, i) => 36 + (i + 1) * 18.5);
  return (
    <g>
      <motion.rect x="40" y="36" width="148" height="148" rx="4" {...drawProps(show, 0, 1.2)} />
      <motion.g strokeOpacity={0.12} {...fadeProps(show, 0.7)}>
        {ticks.map((t) => (
          <g key={t}>
            <line x1="40" x2="188" y1={t} y2={t} />
            <line y1="36" y2="184" x1={t + 4} x2={t + 4} />
          </g>
        ))}
      </motion.g>
      <motion.text
        x="114"
        y="122"
        textAnchor="middle"
        className="font-display"
        fontSize="44"
        fontStyle="italic"
        fill="currentColor"
        stroke="none"
        {...fadeProps(show, 0.9)}
      >
        W
      </motion.text>
      <motion.text
        x="213"
        y="118"
        textAnchor="middle"
        fontSize="20"
        fill="currentColor"
        stroke="none"
        fillOpacity={0.5}
        {...fadeProps(show, 1.1)}
      >
        +
      </motion.text>
      <motion.rect
        x="238"
        y="36"
        width="20"
        height="148"
        rx="3"
        fill="currentColor"
        fillOpacity={0.08}
        {...drawProps(show, 1.1, 0.9)}
      />
      <motion.rect
        x="276"
        y="98"
        width="100"
        height="20"
        rx="3"
        fill="currentColor"
        fillOpacity={0.08}
        {...drawProps(show, 1.4, 0.9)}
      />
      <motion.g fill="currentColor" stroke="none" {...fadeProps(show, 1.8)}>
        <text
          x="248"
          y="26"
          textAnchor="middle"
          className="font-display"
          fontSize="18"
          fontStyle="italic"
        >
          B
        </text>
        <text
          x="326"
          y="88"
          textAnchor="middle"
          className="font-display"
          fontSize="18"
          fontStyle="italic"
        >
          A
        </text>
        <text x="267" y="113" textAnchor="middle" fontSize="14" fillOpacity={0.5}>
          ·
        </text>
        <text x="276" y="146" fontSize="11" fillOpacity={0.55}>
          rank r = 64, alpha = 16
        </text>
        <text x="40" y="204" fontSize="11" fillOpacity={0.4}>
          frozen 4-bit base
        </text>
        <text x="238" y="204" fontSize="11" fillOpacity={0.4}>
          trainable adapters
        </text>
      </motion.g>
    </g>
  );
}

function SchemaDiagram({ show, uid }: ArtProps) {
  const tables = [
    { name: "users", x: 28, y: 30, cols: ["id", "email", "name"] },
    { name: "projects", x: 226, y: 20, cols: ["id", "owner_id", "schema"] },
    { name: "queries", x: 244, y: 124, cols: ["id", "project_id", "sql"] },
  ];
  const w = 116;
  const rowY = (t: (typeof tables)[number], i: number) => t.y + 22 + 13 + i * 15;
  const links = [
    `M${28 + w},${rowY(tables[0], 0) - 4} C${190},${rowY(tables[0], 0) - 4} ${190},${rowY(tables[1], 1) - 4} 226,${rowY(tables[1], 1) - 4}`,
    `M${226 + w},${rowY(tables[1], 0) - 4} C${386},${rowY(tables[1], 0) - 4} ${392},${rowY(tables[2], 1) - 4} ${244 + w},${rowY(tables[2], 1) - 4}`,
  ];
  return (
    <g>
      {tables.map((t, i) => (
        <g key={t.name}>
          <motion.rect
            x={t.x}
            y={t.y}
            width={w}
            height={22 + t.cols.length * 15 + 8}
            rx="6"
            fill="currentColor"
            fillOpacity={0.03}
            {...drawProps(show, i * 0.25, 1)}
          />
          <motion.line
            x1={t.x}
            x2={t.x + w}
            y1={t.y + 22}
            y2={t.y + 22}
            strokeOpacity={0.3}
            {...drawProps(show, 0.5 + i * 0.25, 0.5)}
          />
          <motion.g fill="currentColor" stroke="none" {...fadeProps(show, 0.7 + i * 0.25)}>
            <text x={t.x + 10} y={t.y + 15} fontSize="11">
              {t.name}
            </text>
            {t.cols.map((c, ci) => (
              <text
                key={c}
                x={t.x + 10}
                y={rowY(t, ci)}
                fontSize="9.5"
                className="font-mono"
                fillOpacity={0.5}
              >
                {c}
              </text>
            ))}
          </motion.g>
        </g>
      ))}
      <Wipe show={show} uid={uid} delay={1.2} duration={1}>
        {links.map((d) => (
          <path key={d} d={d} strokeOpacity={0.6} strokeDasharray="4 4" className="dash-flow" />
        ))}
      </Wipe>
      <motion.g {...fadeProps(show, 1.6)}>
        <rect
          x="28"
          y="150"
          width="178"
          height="28"
          rx="14"
          fill="currentColor"
          fillOpacity={0.06}
          strokeOpacity={0.25}
        />
        <text x="44" y="168" fontSize="10.5" fill="currentColor" stroke="none" fillOpacity={0.75}>
          Which projects run the most queries?
        </text>
      </motion.g>
    </g>
  );
}

function EquityCurves({ show, uid }: ArtProps) {
  const n = 56;
  const walk = (seed: number, end: number, vol: number) => {
    const r = rng(seed);
    const raw: number[] = [0];
    for (let i = 1; i < n; i++) raw.push(raw[i - 1] + (r() - 0.5) * vol);
    const drift = (end - raw[n - 1]) / (n - 1);
    return raw.map((v, i) => v + drift * i);
  };
  const toY = (v: number) => 104 - v * 4.4;
  const toX = (i: number) => 32 + (i / (n - 1)) * 300;
  const ppo = walk(4, 1.79, 2.2);
  const bench = walk(9, -17.99, 3.4);
  return (
    <g>
      <motion.line
        x1="32"
        x2="380"
        y1={toY(0)}
        y2={toY(0)}
        strokeOpacity={0.18}
        {...fadeProps(show, 0)}
      />
      <Wipe show={show} uid={uid} delay={0.2} duration={1.8}>
        <path
          d={line(bench.map((v, i) => [toX(i), toY(v)]))}
          strokeOpacity={0.45}
          strokeDasharray="3 4"
        />
      </Wipe>
      <motion.path
        d={line(ppo.map((v, i) => [toX(i), toY(v)]))}
        strokeWidth={1.6}
        {...drawProps(show, 0.2, 1.8)}
      />
      <motion.g fill="currentColor" stroke="none" fontSize="10.5" {...fadeProps(show, 1.9)}>
        <circle cx={toX(n - 1)} cy={toY(ppo[n - 1])} r="3" />
        <text x={toX(n - 1) + 8} y={toY(ppo[n - 1]) + 4}>
          PPO +1.79%
        </text>
        <circle cx={toX(n - 1)} cy={toY(bench[n - 1])} r="3" fillOpacity={0.5} />
        <text x={toX(n - 1) + 8} y={toY(bench[n - 1]) - 8} fillOpacity={0.55}>
          Equal-weight
        </text>
        <text x={toX(n - 1) + 8} y={toY(bench[n - 1]) + 6} fillOpacity={0.55}>
          −17.99%
        </text>
      </motion.g>
    </g>
  );
}

function Forecast({ show, uid }: ArtProps) {
  const r = rng(21);
  const n = 60;
  const cut = 38;
  const toX = (i: number) => 30 + (i / (n - 1)) * 340;
  const season = (i: number) => 118 - Math.sin((i / 7) * Math.PI * 2) * 26 - i * 0.35;
  const actual: [number, number][] = Array.from({ length: cut + 1 }, (_, i) => [
    toX(i),
    season(i) + (r() - 0.5) * 14,
  ]);
  const future = Array.from({ length: n - cut }, (_, k) => cut + k);
  const forecast: [number, number][] = future.map((i) => [toX(i), season(i)]);
  const band = [
    ...future.map((i, k) => [toX(i), season(i) - 6 - k * 0.9] as [number, number]),
    ...[...future]
      .reverse()
      .map((i) => [toX(i), season(i) + 6 + (i - cut) * 0.9] as [number, number]),
  ];
  return (
    <g>
      <motion.path d={line(actual)} strokeWidth={1.5} {...drawProps(show, 0, 1.4)} />
      <motion.line
        x1={toX(cut)}
        x2={toX(cut)}
        y1="30"
        y2="196"
        strokeOpacity={0.25}
        strokeDasharray="2 4"
        {...fadeProps(show, 1.2)}
      />
      <motion.path
        d={`${line(band)} Z`}
        fill="currentColor"
        fillOpacity={0.07}
        stroke="none"
        {...fadeProps(show, 1.4)}
      />
      <Wipe show={show} uid={uid} delay={1.3} duration={1}>
        <path d={line(forecast)} strokeWidth={1.5} strokeDasharray="4 4" strokeOpacity={0.8} />
      </Wipe>
      <motion.g fill="currentColor" stroke="none" fontSize="10.5" {...fadeProps(show, 1.6)}>
        <text x={toX(cut) + 8} y="40" fillOpacity={0.55}>
          Forecast
        </text>
        <text x={toX(cut) - 8} y="40" fillOpacity={0.55} textAnchor="end">
          Actual footfall
        </text>
        <text x="370" y="206" textAnchor="end">
          Test MAPE 6.4%
        </text>
      </motion.g>
    </g>
  );
}

function Bars({ show }: ArtProps) {
  const r = rng(5);
  const vals = Array.from(
    { length: 12 },
    (_, i) => 42 + Math.sin(((i - 2) / 12) * Math.PI * 2) * -22 + i * 4 + r() * 22,
  );
  const toX = (i: number) => 46 + i * 27;
  const avg = vals.map((_, i) => {
    const win = vals.slice(Math.max(0, i - 2), i + 1);
    return win.reduce((a, b) => a + b, 0) / win.length;
  });
  return (
    <g>
      <line x1="34" x2="370" y1="186" y2="186" strokeOpacity={0.25} />
      {vals.map((v, i) => (
        <motion.rect
          key={i}
          x={toX(i)}
          y={186 - v}
          width="14"
          height={v}
          rx="2"
          fill="currentColor"
          fillOpacity={0.14}
          strokeOpacity={0.55}
          style={{ originY: 1 }}
          {...fadeProps(show, 0.1 + i * 0.05, { scaleY: 1 })}
        />
      ))}
      <motion.path
        d={line(avg.map((v, i) => [toX(i) + 7, 186 - v - 14]))}
        strokeWidth={1.5}
        {...drawProps(show, 0.9, 1.2)}
      />
      <motion.g
        fill="currentColor"
        stroke="none"
        fontSize="10.5"
        fillOpacity={0.55}
        {...fadeProps(show, 1.6)}
      >
        <text x="34" y="206">
          Jan
        </text>
        <text x="370" y="206" textAnchor="end">
          Dec
        </text>
      </motion.g>
    </g>
  );
}

function EntityGraph({ show }: ArtProps) {
  const nodes: Record<string, [number, number]> = {
    rides: [200, 108],
    users: [86, 52],
    drivers: [316, 52],
    vehicles: [346, 158],
    payments: [262, 190],
    ratings: [70, 160],
    promotions: [150, 190],
  };
  const edges: [string, string][] = [
    ["users", "rides"],
    ["drivers", "rides"],
    ["drivers", "vehicles"],
    ["rides", "payments"],
    ["rides", "ratings"],
    ["users", "ratings"],
    ["payments", "promotions"],
  ];
  return (
    <g>
      {edges.map(([a, b], i) => (
        <motion.line
          key={a + b}
          x1={nodes[a][0]}
          y1={nodes[a][1]}
          x2={nodes[b][0]}
          y2={nodes[b][1]}
          strokeOpacity={0.35}
          {...drawProps(show, 0.1 + i * 0.08, 0.7)}
        />
      ))}
      {Object.entries(nodes).map(([name, [x, y]], i) => {
        const hub = name === "rides";
        const w = name.length * 6.4 + 22;
        return (
          <motion.g key={name} {...fadeProps(show, 0.5 + i * 0.07, { scale: 1 })}>
            <rect
              x={x - w / 2}
              y={y - 12}
              width={w}
              height="24"
              rx="12"
              fill={hub ? "currentColor" : "#0c0c0f"}
              strokeOpacity={hub ? 0 : 0.5}
            />
            <text
              x={x}
              y={y + 4}
              textAnchor="middle"
              fontSize="11"
              stroke="none"
              fill={hub ? "#050506" : "currentColor"}
              className="font-mono"
            >
              {name}
            </text>
          </motion.g>
        );
      })}
    </g>
  );
}

function ModelRouter({ show, uid }: ArtProps) {
  const lanes = [
    { label: "Cache", cost: "$0" },
    { label: "SQL", cost: "$0" },
    { label: "M1", cost: "$" },
    { label: "M2", cost: "$$" },
    { label: "M3", cost: "$$$" },
  ];
  const laneY = (i: number) => 24 + i * 36;
  const route = (i: number) => `M98,96 C170,96 176,${laneY(i)} 246,${laneY(i)}`;
  return (
    <g>
      <motion.g {...fadeProps(show, 0)}>
        <rect
          x="22"
          y="83"
          width="76"
          height="26"
          rx="13"
          fill="currentColor"
          fillOpacity={0.06}
          strokeOpacity={0.4}
        />
        <text x="60" y="100" textAnchor="middle" fontSize="11" fill="currentColor" stroke="none">
          Question
        </text>
      </motion.g>
      {lanes.map((_, i) => (
        <motion.path
          key={i}
          d={route(i)}
          strokeOpacity={0.18}
          {...drawProps(show, 0.15 + i * 0.06, 0.9)}
        />
      ))}
      <motion.path d={route(2)} strokeWidth={1.7} {...drawProps(show, 0.9, 0.8)} />
      {lanes.map((l, i) => {
        const active = i === 2;
        return (
          <motion.g key={l.label} {...fadeProps(show, 0.5 + i * 0.07, { x: 0 })}>
            <rect
              x="246"
              y={laneY(i) - 12}
              width="128"
              height="24"
              rx="12"
              fill={active ? "currentColor" : "#0c0c0f"}
              fillOpacity={active ? 0.92 : 1}
              strokeOpacity={active ? 0 : 0.4}
            />
            <text
              x="260"
              y={laneY(i) + 4}
              fontSize="11"
              stroke="none"
              fill={active ? "#050506" : "currentColor"}
            >
              {l.label}
            </text>
            <text
              x="362"
              y={laneY(i) + 4}
              textAnchor="end"
              fontSize="10"
              stroke="none"
              fill={active ? "#050506" : "currentColor"}
              fillOpacity={0.55}
            >
              {l.cost}
            </text>
          </motion.g>
        );
      })}
      <Wipe show={show} uid={uid} delay={1.5} duration={0.6}>
        <path
          d={`M374,${laneY(2)} C394,${laneY(2)} 394,${laneY(3)} 374,${laneY(3)}`}
          strokeOpacity={0.7}
          strokeDasharray="3 3"
          className="dash-flow"
        />
      </Wipe>
      <motion.text
        x="22"
        y="212"
        fontSize="10"
        fill="currentColor"
        stroke="none"
        fillOpacity={0.5}
        {...fadeProps(show, 1.7)}
      >
        Cheapest path first, escalate only when unsure
      </motion.text>
    </g>
  );
}

function ChatAgent({ show }: ArtProps) {
  const rows = [
    { side: "in", x: 24, y: 14, w: 168, text: "Is the umbrella in stock?" },
    { side: "tool", x: 120, y: 52, w: 160, text: "check_stock(umbrella)" },
    { side: "out", x: 236, y: 84, w: 140, text: "Yes, 2 in stock." },
    { side: "in", x: 24, y: 122, w: 150, text: "I want to order one." },
    { side: "out", x: 196, y: 162, w: 180, text: "Order placed, ID 7f3a…" },
  ] as const;
  return (
    <g>
      {rows.map((r, i) => {
        const h = r.side === "tool" ? 22 : 30;
        const out = r.side === "out";
        return (
          <motion.g key={i} {...fadeProps(show, 0.15 + i * 0.32, { y: 0 })}>
            <rect
              x={r.x}
              y={r.y}
              width={r.w}
              height={h}
              rx={h / 2}
              fill="currentColor"
              fillOpacity={out ? 0.92 : r.side === "tool" ? 0 : 0.06}
              strokeOpacity={out ? 0 : r.side === "tool" ? 0.45 : 0.3}
              strokeDasharray={r.side === "tool" ? "3 3" : undefined}
            />
            <text
              x={r.x + 13}
              y={r.y + h / 2 + 4}
              fontSize={r.side === "tool" ? 9.5 : 10.5}
              stroke="none"
              fill={out ? "#050506" : "currentColor"}
              fillOpacity={r.side === "tool" ? 0.7 : 1}
              className={r.side === "tool" ? "font-mono" : undefined}
            >
              {r.text}
            </text>
          </motion.g>
        );
      })}
      <motion.g
        fill="currentColor"
        stroke="none"
        fontSize="9.5"
        fillOpacity={0.4}
        {...fadeProps(show, 1.8)}
      >
        <text x="24" y="212">
          Customer
        </text>
        <text x="376" y="212" textAnchor="end">
          LangGraph agent
        </text>
      </motion.g>
    </g>
  );
}

const SEVEN = [
  "01111110",
  "00000110",
  "00001100",
  "00011000",
  "00010000",
  "00110000",
  "00100000",
  "00100000",
];

function DigitNetwork({ show, uid }: ArtProps) {
  const r = rng(3);
  const layers = [8, 6, 5, 10];
  const xs = [150, 214, 278, 342];
  const ys = (n: number) => {
    const gap = n === 10 ? 18 : 22;
    return Array.from({ length: n }, (_, i) => 106 + (i - (n - 1) / 2) * gap);
  };
  const nodes = layers.map((n, li) =>
    ys(n).map((y) => ({ x: xs[li], y, a: li === 3 ? 0.08 : 0.15 + r() * 0.8 })),
  );
  nodes[3][7].a = 1;
  const edges: { x1: number; y1: number; x2: number; y2: number; hot: boolean }[] = [];
  for (let l = 0; l < 3; l++)
    for (const a of nodes[l])
      for (const [bi, b] of nodes[l + 1].entries())
        edges.push({
          x1: a.x,
          y1: a.y,
          x2: b.x,
          y2: b.y,
          hot: l === 2 ? bi === 7 && a.a > 0.5 : a.a > 0.7 && b.a > 0.6,
        });
  return (
    <g>
      {SEVEN.map((row, ry) =>
        Array.from(row).map((c, cx) => (
          <motion.rect
            key={`${ry}-${cx}`}
            x={20 + cx * 11}
            y={66 + ry * 11}
            width="10"
            height="10"
            rx="1.5"
            fill="currentColor"
            stroke="none"
            initial={{ opacity: 0 }}
            animate={show ? { opacity: c === "1" ? 0.9 : 0.06 } : undefined}
            transition={{ delay: 0.05 + ry * 0.05 + cx * 0.01, duration: 0.4 }}
          />
        )),
      )}
      <motion.path d="M114,110 L136,110" strokeOpacity={0.5} {...drawProps(show, 0.5, 0.4)} />
      <Wipe show={show} uid={uid} delay={0.6} duration={1.2}>
        {edges.map((e, i) => (
          <line
            key={i}
            x1={e.x1}
            y1={e.y1}
            x2={e.x2}
            y2={e.y2}
            strokeOpacity={e.hot ? 0.55 : 0.07}
            strokeWidth={e.hot ? 1.1 : 0.8}
          />
        ))}
      </Wipe>
      {nodes.map((col, li) =>
        col.map((n, ni) => (
          <motion.circle
            key={`${li}-${ni}`}
            cx={n.x}
            cy={n.y}
            r={li === 3 ? 4.5 : 5}
            fill="currentColor"
            fillOpacity={n.a}
            strokeOpacity={0.35}
            {...fadeProps(show, 0.5 + li * 0.25 + ni * 0.02, { scale: 1 })}
          />
        )),
      )}
      <motion.g fill="currentColor" stroke="none" fontSize="10" {...fadeProps(show, 1.6)}>
        {nodes[3].map((n, d) => (
          <text key={d} x={n.x + 12} y={n.y + 3.5} fillOpacity={d === 7 ? 1 : 0.35}>
            {d}
          </text>
        ))}
        {["64", "32", "16", "10"].map((t, i) => (
          <text key={t} x={xs[i]} y="212" textAnchor="middle" fontSize="9" fillOpacity={0.4}>
            {t}
          </text>
        ))}
        <text x="64" y="212" textAnchor="middle" fontSize="9" fillOpacity={0.4}>
          8×8 input
        </text>
      </motion.g>
    </g>
  );
}

const arts: Record<string, (p: ArtProps) => ReactNode> = {
  "capitalup-ai": OrderBook,
  "llama2-qlora": LoraMatrices,
  dbuddy: SchemaDiagram,
  "profit-pilot": EquityCurves,
  "smart-temple": Forecast,
  "amazon-analytics": Bars,
  "uber-db": EntityGraph,
  neuroroute: ModelRouter,
  "whatsapp-agent": ChatAgent,
  "digit-net": DigitNetwork,
};

export default function ProjectArt({ id, className = "" }: { id: string; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const show = useInView(ref, { once: true, margin: "-12% 0px" });
  const uid = `art-${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;
  const Art = arts[id];

  return (
    <div
      ref={ref}
      className={`relative h-full w-full overflow-hidden bg-[radial-gradient(120%_90%_at_50%_0%,rgba(255,255,255,0.07),transparent_60%)] text-white ${className}`}
    >
      <svg
        viewBox="0 0 400 220"
        className="absolute inset-0 h-full w-full"
        preserveAspectRatio="xMidYMid meet"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.2}
        aria-hidden
      >
        <defs>
          <pattern id={`${uid}-grid`} width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M20 0H0V20" strokeOpacity={0.05} />
          </pattern>
        </defs>
        <rect width="400" height="220" fill={`url(#${uid}-grid)`} stroke="none" />
        {Art && <Art show={show} uid={uid} />}
      </svg>
    </div>
  );
}
