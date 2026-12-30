import Image from "next/image";
import Link from "next/link";
import profile from "@/assets/midhun-profile.jpg";
import { CopyEmail } from "@/components/copy-email";
import { Pipeline } from "@/components/pipeline";
import { CountUp, Reveal } from "@/components/reveal";
import { LitText, ScrollBar, Timeline } from "@/components/effects";
import { SystemScene } from "@/components/system-scene";
import { SiteHeader } from "@/components/site-header";
import { StretchName } from "@/components/stretch-name";
import { BankVisual, ChatVisual, CrmVisual, TestVisual } from "@/components/visuals";
import { about, education, jobs, me, skills, work, workIntro } from "@/lib/data";

const cases = [
  { ...work.tests, tone: "peach", visual: <TestVisual /> },
  { ...work.bank, tone: "ink", visual: <BankVisual /> },
  { ...work.crm, tone: "tangerine", visual: <CrmVisual /> },
  { ...work.chatbot, tone: "teal", visual: <ChatVisual /> },
];

const marquee = ["Node.js", "React", "NestJS", "Python", "RAG", "LangChain", "RabbitMQ", "MongoDB", "AWS", "Next.js", "FastAPI", "Playwright"];

export default function Home() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <ScrollBar />
      <SiteHeader />

      <main id="main">
        <section className="hero" id="top">
          <div className="hero-text">
            <p className="who">Software Engineer at MetaZ Digital, {me.city}</p>
            <StretchName />
            <p className="lead">{me.summary}</p>
            <div className="actions">
              <a className="btn accent" href="#work">See my work</a>
              <Link className="btn line" href="/resume">Resume</Link>
            </div>
          </div>
          <SystemScene />
        </section>

        <div className="marquee" aria-hidden>
          <div>{[...marquee, ...marquee].map((m, i) => <span key={i}>{m}</span>)}</div>
        </div>

        <section className="about" id="about">
          <h2>{about.title}</h2>
          <div className="about-in">
            <div>{about.text.map((t) => <LitText key={t} text={t} />)}</div>
            <Reveal><Image src={profile} alt="Midhun O in profile, black and white" sizes="(max-width: 860px) 60vw, 340px" /></Reveal>
          </div>
          <Reveal>
            <dl>{about.facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
          </Reveal>
        </section>

        <div id="work">
        <section className="band work-intro">
          <Reveal>
            <h2>{workIntro.title}</h2>
            <p className="lead-in">{workIntro.text}</p>
          </Reveal>
          <div className="companies">
            {workIntro.companies.map((c) => (
              <Reveal className="company" key={c.name}>
                <h3>{c.name}</h3>
                <p className="dates">{c.dates}</p>
                <ul>
                  {c.projects.map((p) => (
                    <li key={p.id}><a href={`#${p.id}`}><strong>{p.name}</strong>{p.text}</a></li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </section>
        <Pipeline />
        <div className="cases">
          {cases.map((c) => (
            <section className={`case ${c.tone}`} id={c.id} key={c.id}>
              <div className="case-in">
                <Reveal className="case-text">
                  <p className="at">Project at {c.company}</p>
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
        </div>

        <section className="band tint" id="experience">
          <Reveal><h2>Experience</h2></Reveal>
          <Timeline>
            {jobs.map((j) => (
              <div className="job" key={j.company}>
                <div className="job-head">
                  <h3>{j.company}</h3>
                  <p>{j.title}, {j.place}</p>
                  <p className="dates">{j.dates}</p>
                </div>
                <div className="roles">
                  {j.projects.map((p) => (
                    <Reveal className="role" key={p.name}>
                      <h4>{p.name}</h4>
                      <ul>{p.points.map((t) => <li key={t}>{t}</li>)}</ul>
                    </Reveal>
                  ))}
                </div>
              </div>
            ))}
          </Timeline>
          <div className="edu">
            {education.map((e) => (
              <Reveal key={e.name}>
                <h3>{e.name}</h3>
                <p>{e.from}, {e.date}</p>
                {e.note && <p>{e.note}</p>}
              </Reveal>
            ))}
          </div>
        </section>

        <section className="band" id="skills">
          <Reveal><h2>What I work with</h2></Reveal>
          <div className="skills">
            {skills.map((s) => (
              <Reveal className="skill" key={s.group}>
                <h3>{s.group}</h3>
                <ul>{s.items.map((i) => <li key={i}>{i}</li>)}</ul>
              </Reveal>
            ))}
          </div>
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
