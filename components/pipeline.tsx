"use client";

import { useMotionValueEvent, useScroll } from "motion/react";
import { useRef, useState } from "react";
import { pipeline } from "@/lib/data";

const fields = [
  ["Name", "A. Kumar"],
  ["Employer", "Northwind Ltd"],
  ["Net salary", "₹64,200"],
  ["Period", "March"],
];

export function Pipeline() {
  const ref = useRef<HTMLElement>(null);
  const [stage, setStage] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    setStage(Math.min(pipeline.length - 1, Math.max(0, Math.floor(v * pipeline.length))));
  });

  return (
    <section className="pipe" id="loans" ref={ref} aria-labelledby="pipe-title">
      <div className="pipe-pin">
        <div className="pipe-text">
          <p className="at">Project at MetaZ Digital</p>
          <h2 id="pipe-title">Loan origination system</h2>
          <p className="pipe-intro">A platform that handles loan applications. I designed the pipeline that reads and checks each applicant’s documents. Scroll to follow one through.</p>
          <ol>
            {pipeline.map((s, i) => (
              <li key={s.name} data-on={i === stage} data-done={i < stage}>
                <h3>{s.name}</h3>
                <div className="fold"><p>{s.text}</p></div>
              </li>
            ))}
          </ol>
        </div>

        <div className="scene" data-stage={stage} aria-hidden>
          <div className="sheet ghost g2" />
          <div className="sheet ghost g1" />
          <div className="sheet doc">
            <b>Salary slip</b>
            {fields.map(([k, v], i) => (
              <div className="field" key={k} style={{ transitionDelay: `${i * 130}ms` }}>
                <i />
                <span>{v}</span>
              </div>
            ))}
            <em /><em /><em />
            <div className="scan" />
          </div>
          <div className="record">
            {fields.map(([k, v], i) => (
              <div className="row" key={k} data-bad={i === 2} style={{ transitionDelay: `${i * 90}ms` }}>
                <span>{k}</span>
                <strong>{v}</strong>
                <svg viewBox="0 0 20 20">
                  {i === 2 ? <path d="M10 3v8M10 16v.6" /> : <path d="M4 10.5 8.5 15 16 6" />}
                </svg>
              </div>
            ))}
          </div>
          <div className="report">
            <b>First Time Report</b>
            <p>3 fields match</p>
            <p className="flag">1 needs review: net salary</p>
            <div className="meter"><i /></div>
          </div>
          <small>Sample data</small>
        </div>
      </div>
    </section>
  );
}
