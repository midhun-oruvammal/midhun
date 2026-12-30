import type { Metadata } from "next";
import Link from "next/link";
import { PrintButton } from "@/components/print-button";
import { education, jobs, me, skills } from "@/lib/data";

export const metadata: Metadata = { title: "Resume" };

export default function Resume() {
  return (
    <main className="cv">
      <div className="cv-bar">
        <Link href="/">Back to portfolio</Link>
        <PrintButton />
      </div>
      <h1>{me.name}</h1>
      <p>{me.role}. {me.city}</p>
      <p>
        <a href={`mailto:${me.email}`}>{me.email}</a>, {me.phone}, <a href={me.linkedin}>LinkedIn</a>, <a href={me.github}>GitHub</a>
      </p>
      <p>{me.summary}</p>

      <h2>Experience</h2>
      {jobs.map((j) => (
        <section key={j.company}>
          <h3>{j.title}, {j.company} <span>{j.dates}</span></h3>
          {j.projects.map((p) => (
            <div key={p.name}>
              <h4>{p.name}</h4>
              <ul>{p.points.map((t) => <li key={t}>{t}</li>)}</ul>
            </div>
          ))}
        </section>
      ))}

      <h2>Skills</h2>
      {skills.map((s) => <p key={s.group}><strong>{s.group}:</strong> {s.items.join(", ")}</p>)}

      <h2>Education and certification</h2>
      {education.map((e) => <p key={e.name}><strong>{e.name}</strong>, {e.from}, {e.date}. {e.note}</p>)}
    </main>
  );
}
