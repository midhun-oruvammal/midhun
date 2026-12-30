"use client";

import { useEffect, useRef, useState } from "react";

const U = 46;
const r = (n: number) => Math.round(n * 10) / 10;
/** Isometric projection of grid units to SVG units. */
const iso = (x: number, y: number, z = 0): [number, number] => [r((x - y) * 0.866 * U), r((x + y) * 0.5 * U - z * U)];
const poly = (...pts: [number, number, number][]) => pts.map((p) => iso(...p).join(",")).join(" ");

type Tone = "white" | "hot" | "peach" | "deep";
const tones: Record<Tone, [string, string, string]> = {
  white: ["#fff", "var(--face-l)", "var(--face-r)"],
  hot: ["var(--hot-light)", "var(--hot)", "var(--hot-dark)"],
  peach: ["var(--soft-light)", "var(--soft)", "var(--soft-dark)"],
  deep: ["var(--slab-t)", "var(--slab-l)", "var(--slab-r)"],
};

/** A box centred on (x, y), drawn as its three visible faces. */
function Box({ x, y, w, d, h, z = 0, tone }: { x: number; y: number; w: number; d: number; h: number; z?: number; tone: Tone }) {
  const [a, b, c, e] = [x - w / 2, x + w / 2, y - d / 2, y + d / 2];
  const t = z + h;
  const [top, left, right] = tones[tone];
  return (
    <>
      <polygon points={poly([a, e, z], [b, e, z], [b, e, t], [a, e, t])} fill={left} />
      <polygon points={poly([b, c, z], [b, e, z], [b, e, t], [b, c, t])} fill={right} />
      <polygon points={poly([a, c, t], [b, c, t], [b, e, t], [a, e, t])} fill={top} />
    </>
  );
}

const lanes = [1.2, 3.6, 6];
const nodes = [
  { id: "app", label: "React app", note: "Forms and dashboards people use", x: 0.6, y: 3.6, top: 1.9 },
  { id: "w0", label: "", note: "", x: 7.2, y: lanes[0], top: 1 },
  { id: "api", label: "Node.js API", note: "Validates and answers at once", x: 2.9, y: 3.6, top: 1.5 },
  { id: "queue", label: "RabbitMQ", note: "Holds the work until a worker is free", x: 5, y: 3.6, top: 0.5 },
  { id: "model", label: "AI model", note: "Reads documents, returns fields", x: 10, y: 1.8, top: 2.9 },
  { id: "w1", label: "Python workers", note: "Process files side by side", x: 7.2, y: lanes[1], top: 1 },
  { id: "w2", label: "", note: "", x: 7.2, y: lanes[2], top: 1 },
  { id: "db", label: "Database", note: "Clean records, ready to use", x: 10, y: 5.4, top: 1.3 },
];

function Shape({ id, x, y }: { id: string; x: number; y: number }) {
  if (id === "app")
    return (
      <>
        <Box x={x} y={y} w={0.35} d={2} h={1.9} tone="white" />
        <polygon points={poly([x + 0.18, y - 0.85, 1.7], [x + 0.18, y + 0.85, 1.7], [x + 0.18, y + 0.85, 1.45], [x + 0.18, y - 0.85, 1.45])} fill="var(--main)" />
        <polygon points={poly([x + 0.18, y - 0.85, 1.3], [x + 0.18, y + 0.1, 1.3], [x + 0.18, y + 0.1, 0.3], [x + 0.18, y - 0.85, 0.3])} fill="var(--hot)" />
        <polygon points={poly([x + 0.18, y + 0.25, 1.3], [x + 0.18, y + 0.85, 1.3], [x + 0.18, y + 0.85, 0.3], [x + 0.18, y + 0.25, 0.3])} fill="#fff" />
      </>
    );
  if (id === "api")
    return (
      <>
        {[0, 0.52, 1.04].map((z) => <Box key={z} x={x} y={y} w={1.4} d={1.4} h={0.42} z={z} tone="white" />)}
        {[0, 0.52, 1.04].map((z, i) => {
          const [cx, cy] = iso(x + 0.7, y + 0.35, z + 0.21);
          return <circle key={z} className="led" style={{ animationDelay: `${i * 300}ms` }} cx={cx} cy={cy} r={4} fill="var(--hot)" />;
        })}
      </>
    );
  if (id === "queue")
    return (
      <>
        <Box x={x} y={y} w={0.9} d={6} h={0.28} tone="deep" />
        {[1.3, 2.3, 4.6, 5.7].map((q) => <Box key={q} x={x} y={q} w={0.5} d={0.5} h={0.4} z={0.28} tone="peach" />)}
      </>
    );
  if (id === "model")
    return (
      <>
        <Box x={x} y={y} w={1.9} d={1.9} h={0.3} tone="deep" />
        <Box x={x} y={y} w={1.4} d={1.4} h={1.5} z={0.3} tone="hot" />
        <g className="float"><Box x={x} y={y} w={0.9} d={0.9} h={0.7} z={2.1} tone="peach" /></g>
      </>
    );
  if (id === "db") {
    const [cx, cy] = iso(x, y);
    return (
      <>
        {[0, 1, 2].map((i) => {
          const b = cy - i * 21;
          return (
            <g key={i}>
              <path d={`M${cx - 46} ${b - 17}v17a46 25 0 0 0 92 0v-17z`} fill="url(#cyl)" />
              <ellipse cx={cx} cy={b - 17} rx={46} ry={25} fill="#fff" />
            </g>
          );
        })}
      </>
    );
  }
  return <Box x={x} y={y} w={1.1} d={1.1} h={1} tone="white" />;
}

const route = (lane: number): [number, number][] => [
  [0.9, 3.6], [5, 3.6], [5, lanes[lane]], [8.6, lanes[lane]], [8.6, 1.8], [10, 1.8], [10, 5.4],
];

function along(pts: [number, number][], dist: number) {
  for (let i = 1; i < pts.length; i++) {
    const [ax, ay] = pts[i - 1];
    const [bx, by] = pts[i];
    const len = Math.hypot(bx - ax, by - ay);
    if (dist <= len) return { x: ax + ((bx - ax) * dist) / (len || 1), y: ay + ((by - ay) * dist) / (len || 1), leg: i };
    dist -= len;
  }
  return null;
}

const POOL = 9;

export function SystemScene() {
  const svg = useRef<SVGSVGElement>(null);
  const send = useRef<() => void>(() => {});
  const [active, setActive] = useState("model");
  const [count, setCount] = useState(0);
  const held = useRef(false);
  const info = nodes.find((n) => n.id === active)!;

  // Walk through the parts in order until the visitor picks one.
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const tour = ["app", "api", "queue", "w1", "model", "db"];
    const id = setInterval(() => {
      if (!held.current) setActive((a) => tour[(tour.indexOf(a) + 1) % tour.length]);
    }, 2600);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const el = svg.current;
    if (!el) return;
    const groups = [...el.querySelectorAll<SVGGElement>("[data-packet]")];
    const packets = groups.map(() => ({ on: false, dist: 0, lane: 0 }));
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let lane = 0;
    let frame = 0;
    let last = 0;
    let wait = 0;

    const launch = (dist = 0) => {
      const p = packets.find((q) => !q.on);
      if (p) Object.assign(p, { on: true, dist, lane: lane++ % 3 });
    };
    const draw = () => packets.forEach((p, i) => {
      const at = p.on ? along(route(p.lane), p.dist) : null;
      if (p.on && !at) { p.on = false; setCount((c) => c + 1); }
      groups[i].style.display = at ? "" : "none";
      if (!at) return;
      const [x, y] = iso(at.x, at.y);
      groups[i].setAttribute("transform", `translate(${r(x)} ${r(y)})`);
      groups[i].dataset.done = String(at.leg >= 6);
    });
    const tick = (t: number) => {
      const dt = Math.min(0.05, (t - (last || t)) / 1000);
      last = t;
      wait -= dt;
      if (wait <= 0) { launch(); wait = 1.5; }
      packets.forEach((p) => { if (p.on) p.dist += dt * 2.3; });
      draw();
      frame = requestAnimationFrame(tick);
    };

    [2, 5, 9, 12].forEach(launch);
    draw();
    send.current = () => { launch(); draw(); };
    if (reduce) return;
    const watch = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(frame);
      last = 0;
      if (e.isIntersecting) frame = requestAnimationFrame(tick);
    });
    watch.observe(el);
    return () => { watch.disconnect(); cancelAnimationFrame(frame); };
  }, []);

  return (
    <div className="system" onPointerLeave={() => { held.current = false; }}>
      <svg ref={svg} viewBox="-316 -62 788 518" role="img" aria-label="Animated map of a system: documents move from a React app through a Node.js API, a RabbitMQ queue and Python workers to an AI model, then into a database.">
        <defs>
          <linearGradient id="cyl"><stop stopColor="#fff" /><stop offset="0.45" stopColor="var(--face-l)" /><stop offset="1" stopColor="var(--face-r)" /></linearGradient>
          <linearGradient id="floor" x1="0" y1="0" x2="1" y2="1"><stop stopColor="color-mix(in oklab, var(--main) 86%, white)" /><stop offset="1" stopColor="color-mix(in oklab, var(--main) 92%, black)" /></linearGradient>
        </defs>
        <polygon points={poly([-0.5, 7.3, -0.35], [11.6, 7.3, -0.35], [11.6, 7.3, 0], [-0.5, 7.3, 0])} fill="var(--slab-l)" />
        <polygon points={poly([11.6, -0.1, -0.35], [11.6, 7.3, -0.35], [11.6, 7.3, 0], [11.6, -0.1, 0])} fill="var(--slab-r)" />
        <polygon points={poly([-0.5, -0.1, 0], [11.6, -0.1, 0], [11.6, 7.3, 0], [-0.5, 7.3, 0])} fill="url(#floor)" />
        <g stroke="#fff" strokeOpacity="0.09">
          {Array.from({ length: 12 }, (_, i) => <polyline key={i} points={poly([i, -0.1, 0], [i, 7.3, 0])} />)}
          {Array.from({ length: 8 }, (_, i) => <polyline key={i} points={poly([-0.5, i, 0], [11.6, i, 0])} />)}
        </g>
        <g className="wires">
          {lanes.map((_, i) => <polyline key={i} points={poly(...route(i).map(([x, y]) => [x, y, 0] as [number, number, number]))} />)}
        </g>
        {Array.from({ length: POOL }, (_, i) => (
          <g key={i} data-packet style={{ display: "none" }}>
            <g className="raw"><Box x={0} y={0} w={0.42} d={0.42} h={0.3} tone="peach" /></g>
            <g className="ready"><Box x={0} y={0} w={0.42} d={0.42} h={0.3} tone="hot" /></g>
          </g>
        ))}
        {nodes.map((n) => {
          const key = n.id.startsWith("w") ? "w1" : n.id;
          return (
            <g key={n.id} className="node" data-on={active === key} onPointerEnter={() => { held.current = true; setActive(key); }}>
              <Shape id={n.id} x={n.x} y={n.y} />
            </g>
          );
        })}
      </svg>
      <div className="system-bar">
        <p><strong>{info.label}</strong>{info.note}</p>
        <button className="btn accent" onClick={() => send.current()}>Send a document</button>
        <p className="tally"><strong>{count}</strong>processed</p>
      </div>
    </div>
  );
}
