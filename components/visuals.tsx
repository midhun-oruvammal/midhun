"use client";

import { useInView } from "motion/react";
import { useRef } from "react";

function Stage({ className, children }: { className: string; children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { once: true, amount: 0.45 });
  return <div ref={ref} className={`visual ${className}`} data-play={seen} aria-hidden>{children}</div>;
}

const delay = (i: number, step = 260) => ({ "--d": `${i * step}ms` }) as React.CSSProperties;

const steps = [
  ["Open login page", 'await page.goto("/login");'],
  ["Type email", 'await page.getByLabel("Email").fill(user.email);'],
  ["Click sign in", 'await page.getByRole("button").click();'],
  ["See dashboard", 'await expect(page).toHaveURL("/home");'],
];

export function TestVisual() {
  return (
    <Stage className="v-test">
      <div className="browser">
        <div className="bar"><i /><i /><i /></div>
        <div className="form">
          <div className="input" /><div className="input" /><div className="submit" />
          <svg className="cursor" viewBox="0 0 24 24"><path d="M4 2 20 12l-7 1.500L9.500 20z" /></svg>
        </div>
      </div>
      <div className="script">
        {steps.map(([a, code], i) => (
          <div key={a} style={delay(i, 650)}><span>{a}</span><code>{code}</code></div>
        ))}
      </div>
    </Stage>
  );
}

const rows = [
  ["House rent", "−₹18,000", "Recurring"],
  ["To own savings a/c", "−₹25,000", "Self-transfer"],
  ["Salary credit", "+₹64,200", "Income"],
  ["Kumar Traders", "−₹90,000", "Related party"],
  ["Phone bill", "−₹799", "Recurring"],
];

export function BankVisual() {
  return (
    <Stage className="v-bank">
      {rows.map(([who, amt, tag], i) => (
        <div className="txn" key={who} style={delay(i)} data-hot={tag === "Related party"}>
          <span>{who}</span><strong>{amt}</strong><em>{tag}</em>
        </div>
      ))}
      <small>Sample data</small>
    </Stage>
  );
}

export function CrmVisual() {
  return (
    <Stage className="v-crm">
      <div className="contract">
        <b>Service agreement</b>
        <i /><i /><i /><i />
        <svg viewBox="0 0 220 70">
          <path className="sig" pathLength={1} d="M8 50C22 8 38 6 34 34s-12 26 2 6 18-22 20-4 10 14 18-4 14-14 14 2 8 12 18-6 16-18 18-2-4 22 8 14 20-26 30-20-2 26 14 18 18-14 36-16" />
          <path className="rule" d="M4 62h212" />
        </svg>
      </div>
      <ul>
        {["PDF generated", "Signature received", "Welcome email sent"].map((t, i) => (
          <li key={t} style={delay(i, 900)}>{t}</li>
        ))}
      </ul>
    </Stage>
  );
}

export function ChatVisual() {
  return (
    <Stage className="v-chat">
      <p className="ask" style={delay(0)}>Do you have waterproof running shoes under ₹4,000?</p>
      <div className="found" style={delay(1, 900)}>
        <b>Searching the catalogue</b>
        <span>Trail Runner</span><span>City Sprint</span><span>Rain Guard</span>
      </div>
      <p className="answer" style={delay(2, 900)}>Yes. Rain Guard is waterproof and costs ₹3,499. Shall I check your size?</p>
      <p className="ask" style={delay(3, 900)}>Size 9, please</p>
      <p className="answer" style={delay(4, 900)}>Size 9 is in stock.</p>
      <small>Sample data</small>
    </Stage>
  );
}
