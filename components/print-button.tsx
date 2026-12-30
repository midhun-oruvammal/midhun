"use client";

export function PrintButton() {
  return <button className="btn accent" onClick={() => window.print()}>Print or save as PDF</button>;
}
