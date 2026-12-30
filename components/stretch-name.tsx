"use client";

import { useEffect, useRef } from "react";

const letters = [..."Midhun O"];
const MIN = 50;
const MAX = 150;

/** The name in a variable-width face. Letters near the pointer widen while the rest give way. */
export function StretchName() {
  const ref = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const spans = [...el.querySelectorAll<HTMLElement>("[data-l]")];
    const now = spans.map(() => MIN);
    let pointer: number | null = null;
    let frame = 0;
    let start = 0;

    const tick = (t: number) => {
      start ||= t;
      const n = spans.length;
      // With no pointer on the name, a slow wave travels across it.
      const focus = pointer ?? (Math.sin((t - start) / 1900 - 1.2) * 0.5 + 0.5) * (n - 1);
      const pull = pointer === null ? 0.9 : 1.9;
      const weights = spans.map((_, i) => 1 + pull * Math.exp(-((i - focus) ** 2) / 1.8));
      const mean = weights.reduce((a, b) => a + b, 0) / n;
      spans.forEach((s, i) => {
        const goal = Math.min(MAX, Math.max(MIN, (weights[i] / mean) * 92));
        now[i] += (goal - now[i]) * 0.09;
        s.style.fontVariationSettings = `"wdth" ${now[i].toFixed(1)}`;
      });
      frame = requestAnimationFrame(tick);
    };

    const move = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const r = el.getBoundingClientRect();
      pointer = ((e.clientX - r.left) / r.width) * spans.length - 0.5;
    };
    const leave = () => { pointer = null; };
    const watch = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (entry.isIntersecting) frame = requestAnimationFrame(tick);
    });

    watch.observe(el);
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => {
      watch.disconnect();
      cancelAnimationFrame(frame);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
    };
  }, []);

  return (
    <h1 className="name" ref={ref} aria-label="Midhun O">
      {letters.map((l, i) =>
        l === " " ? (
          <span className="gap" key={i} aria-hidden />
        ) : (
          <span className="mask" key={i} aria-hidden>
            <span data-l style={{ animationDelay: `${i * 60}ms` }}>{l}</span>
          </span>
        ),
      )}
    </h1>
  );
}
