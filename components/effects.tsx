"use client";

import { motion, type MotionValue, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import { useRef } from "react";

export function ScrollBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 30 });
  return <motion.div className="scrollbar" style={{ scaleX }} aria-hidden />;
}

function Word({ children, progress, range }: { children: string; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.32, 1]);
  return <motion.span style={{ opacity }}>{children} </motion.span>;
}

/** Text whose words light up as the reader scrolls through it. */
export function LitText({ text }: { text: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.5"] });
  const words = text.split(" ");
  return (
    <p className="lit" ref={ref}>
      {words.map((w, i) =>
        reduce ? `${w} ` : <Word key={i} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>{w}</Word>,
      )}
    </p>
  );
}

/** A line that fills as the reader moves down the timeline. */
export function Timeline({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.6", "end 0.6"] });
  return (
    <div className="timeline" ref={ref}>
      <div className="track" aria-hidden><motion.div style={{ scaleY: scrollYProgress }} /></div>
      {children}
    </div>
  );
}
