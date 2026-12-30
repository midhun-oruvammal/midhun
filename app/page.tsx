import Image from "next/image";
import Link from "next/link";
import midhun from "@/assets/midhun.png";
import { CopyEmail } from "@/components/copy-email";
import { Pipeline } from "@/components/pipeline";
import { CountUp, Reveal } from "@/components/reveal";
import { StretchName } from "@/components/stretch-name";
import { BankVisual, CrmVisual, TestVisual } from "@/components/visuals";
import { about, builds, education, jobs, me, skills, work } from "@/lib/data";

const cases = [
  { ...work.tests, tone: "peach", visual: <TestVisual /> },
  { ...work.bank, tone: "ink", visual: <BankVisual /> },
  { ...work.crm, tone: "tangerine", visual: <CrmVisual /> },
];

export default function Home() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <header className="nav">
        <a href="#top" className="nav-name">Midhun O</a>
        <nav aria-label="Main">
          <a href="#about" className="wide">About</a>
          <a href="#work">Work</a>
          <a href="#experience">Experience</a>
          <a href="#skills" className="wide">Skills</a>
          <a href="#projects" className="wide">Projects</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main id="main">
        <section className="hero" id="top">
          <StretchName />
          <div className="hero-foot">
            <div className="hero-text">
              <p className="lead">{me.summary}</p>
              <div className="actions">
                <a className="btn accent" href="#work">See my work</a>
                <Link className="btn line" href="/resume">Resume</Link>
              </div>
            </div>
            <Image className="portrait" src={midhun} alt="Midhun O, smiling, in a blue checked shirt" preload sizes="(max-width: 860px) 80vw, 480px" />
          </div>
        </section>

        <section className="band about" id="about">
          <Reveal><h2>{about.title}</h2></Reveal>
          <Reveal className="about-in">
            <div>{about.text.map((t) => <p key={t}>{t}</p>)}</div>
            <dl>
              {about.facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
            </dl>
          </Reveal>
        </section>

        <Pipeline />

        <div id="work">
          {cases.map((c) => (
            <section className={`case ${c.tone}`} key={c.title}>
              <div className="case-in">
                <Reveal className="case-text">
                  <h2>{c.title}</h2>
                  <p>{c.text}</p>
                  {c.stats.length > 0 && (
                    <dl className="stats">
                      {c.stats.map((s) => (
                        <div key={s.label}>
                          <dt>{s.label}</dt>
                          <dd><CountUp value={s.value} />%</dd>
                        </div>
                      ))}
                    </dl>
                  )}
                  <p className="stack">{c.stack}</p>
                </Reveal>
                {c.visual}
              </div>
            </section>
          ))}
        </div>

        <section className="band" id="experience">
          <Reveal><h2>Experience</h2></Reveal>
          {jobs.map((j) => (
            <Reveal className="job" key={j.company}>
              <div>
                <h3>{j.company}</h3>
                <p>{j.title}, {j.place}</p>
                <p className="dates">{j.dates}</p>
              </div>
              <div className="roles">
                {j.projects.map((p) => (
                  <div key={p.name}>
                    <h4>{p.name}</h4>
                    <ul>{p.points.map((t) => <li key={t}>{t}</li>)}</ul>
                  </div>
                ))}
              </div>
            </Reveal>
          ))}
          <Reveal className="job">
            <div><h3>Education</h3></div>
            <div className="edu">
              {education.map((e) => (
                <div key={e.name}>
                  <strong>{e.name}</strong>
                  <p>{e.from}, {e.date}</p>
                  {e.note && <p>{e.note}</p>}
                </div>
              ))}
            </div>
          </Reveal>
        </section>

        <section className="band peach" id="skills">
          <Reveal><h2>What I work with</h2></Reveal>
          <dl className="skills">
            {skills.map((s) => (
              <Reveal className="skill" key={s.group}>
                <dt>{s.group}</dt>
                <dd>{s.items.map((i) => <span key={i}>{i}</span>)}</dd>
              </Reveal>
            ))}
          </dl>
        </section>

        <section className="band" id="projects">
          <Reveal><h2>Side projects</h2></Reveal>
          <ul className="builds">
            {builds.map((b) => (
              <li key={b.name}>
                <div className="shot"><Image src={b.image} alt={`${b.name} screenshot`} sizes="(max-width: 600px) 92vw, (max-width: 1000px) 46vw, 410px" /></div>
                <h3>{b.name}</h3>
                <p>{b.text}</p>
                <p className="stack">{b.stack}</p>
                <div className="links">
                  {b.links.map(([label, href]) => (
                    <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={`${b.name}: ${label}`}>{label}</a>
                  ))}
                </div>
              </li>
            ))}
          </ul>
        </section>
      </main>

      <footer className="contact" id="contact">
        <Reveal>
          <h2>Have a role or a project in mind?</h2>
          <a className="mail" href={`mailto:${me.email}`}>{me.email}</a>
        </Reveal>
        <div className="contact-row">
          <CopyEmail email={me.email} />
          <a className="btn line" href={`tel:${me.phone.replaceAll(" ", "")}`}>{me.phone}</a>
          <a className="btn line" href={me.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          <a className="btn line" href={me.github} target="_blank" rel="noreferrer">GitHub</a>
          <Link className="btn line" href="/resume">Resume</Link>
        </div>
      </footer>
    </>
  );
}
