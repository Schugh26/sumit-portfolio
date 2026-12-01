"use client";

import { useEffect, useRef, useState } from "react";
import { projects } from "./projects";

const sections = ["About", "Projects", "Experience", "Contact"] as const;
type Section = (typeof sections)[number];
const trace = Array.from({ length: 601 }, (_, x) =>
  `${x},${40 - 25 * Math.sin(x * Math.PI / 95)}`
).join(" ");

export default function Home() {
  const [section, setSection] = useState<Section>("About");
  const [dark, setDark] = useState(true);
  const [index, setIndex] = useState(0);
  const [open, setOpen] = useState(false);
  const drag = useRef<{ x: number; y: number; steps: number } | null>(null);
  const dragged = useRef(false);
  const active = section === "Projects";
  const project = projects[index];

  useEffect(() => {
    try { setDark(localStorage.getItem("scope-theme") !== "light"); } catch {}
  }, []);

  function toggleTheme() {
    setDark(!dark);
    try { localStorage.setItem("scope-theme", dark ? "light" : "dark"); } catch {}
  }

  function browse(steps: number) {
    setIndex(i => ((i + steps) % projects.length + projects.length) % projects.length);
    setOpen(false);
  }

  return (
    <main className="chassis" data-dark={dark}>
      {["tl","tr","bl","br"].map(pos => <i key={pos} aria-hidden="true" className={`screw ${pos}`}/>)}
      <div className="instrument">
        <section className="bezel" aria-label={section}>
          <div className="glass">
            <div className="screen-label">{section}</div>
            {section === "About" && <>
              <div className="about">
                <div className="portrait"><img src="/sumit.jpg" alt="Sumit Chugh" /></div>
                <div><h1>Sumit Chugh</h1><p className="degree">I’m Sumit, an electrical engineering student at Penn State. I love chip design, and my favorite way to unwind is a long drive somewhere new with music playing.</p></div>
              </div>
              <div className="wave" aria-hidden="true"><svg viewBox="0 0 600 80" preserveAspectRatio="none"><path d="M0 40H600" className="axis"/><polyline points={trace}/></svg></div>
              <div className="interests"><div className="screen-label">Interests</div><p>CMOS &amp; chip design · Analog circuits · Embedded systems</p></div>
            </>}
            {active && <div className="content" aria-live="polite">
              <h1>{open ? project.title : "Projects"}</h1>
              {open ? <><p>{project.description}</p>
                {project.award && <p className="award">{project.award}</p>}
                {project.links && <div className="project-links">{project.links.map(link =>
                  <a key={link.href} href={link.href}>{link.label} ↗</a>
                )}</div>}
                <div className="photo-gallery">{project.photos?.map(photo => (
                  <figure className="project-photo" key={photo.src}>
                    <a href={photo.src}><img src={photo.src} alt={photo.alt} loading="lazy" /></a>
                    <figcaption>{photo.caption}</figcaption>
                  </figure>
                ))}</div>
                <button className="ink-button" onClick={() => setOpen(false)}>← All projects</button></> :
                <div className="project-list">{projects.map((item, i) =>
                  <button key={item.title} data-selected={i === index} onClick={() => { setIndex(i); setOpen(true); }}>
                    <small>{String(i+1).padStart(2,"0")}</small>{item.title}<span>↗</span>
                  </button>)}</div>}
            </div>}
            {section === "Experience" && <div className="content experience">
              <h1>Experience</h1>
              <article>
                <h2>Undergraduate Researcher</h2>
                <p className="role-meta">E-BioE Lab · Penn State · Summer 2026–present</p>
                <p>I work on hardware for plant-health sensing in Professor Aida Ebrahimi’s lab. I design and test 3D-printed microneedles and develop an ESP32-based potentiostat to read electrochemical sensors.</p>
              </article>
              <article>
                <h2>Math Grader</h2>
                <p className="role-meta">Penn State · August 2024–present</p>
                <p>I grade undergraduate calculus and algebra assignments and quizzes, reviewing students’ reasoning and applying the grading criteria consistently.</p>
              </article>
            </div>}
            {section === "Contact" && <div className="content"><h1>Contact</h1><p>Get in touch or explore my work.</p>
              <div className="links">{[
                ["Email", "mailto:schugh147@gmail.com"], ["LinkedIn", "https://www.linkedin.com/in/sumit-chugh-531194248/"],
                ["GitHub", "https://github.com/Schugh26"], ["View résumé", "/Sumit_Chugh_Resume.pdf"]
              ].map(([label, href]) => <a href={href} key={label}>{label}<span>↗</span></a>)}</div>
            </div>}
          </div>
        </section>
        <aside className="controls" aria-label="Instrument controls">
          <nav className="panel" aria-label="Portfolio sections"><div className="engraved">Section</div>
            {sections.map(s => <button className="key" key={s} aria-pressed={section === s} onClick={() => {setSection(s); setOpen(false);}}>{s}<i/></button>)}
          </nav>
          <div className="panel selector" data-active={active}>
            <div className="engraved">Project select</div>
            <div className="dial-row">
              {active && <button className="step" aria-label="Previous project" onClick={() => browse(-1)}>‹</button>}
              <button className="dial" aria-label={active ? `Open ${project.title}. Use arrow keys to browse.` : "Project selector inactive"} disabled={!active}
                onPointerDown={e => {dragged.current = false; drag.current = { x:e.clientX, y:e.clientY, steps:0 }; e.currentTarget.setPointerCapture(e.pointerId);}}
                onPointerMove={e => {
                  if (!drag.current) return;
                  const steps = Math.trunc((e.clientX - drag.current.x + drag.current.y - e.clientY) / 24);
                  if (steps !== drag.current.steps) {browse(steps - drag.current.steps); drag.current.steps = steps; dragged.current = true;}
                }}
                onPointerUp={() => {drag.current = null;}} onPointerCancel={() => {drag.current = null; dragged.current = false;}}
                onClick={e => {if (e.detail === 0 || !dragged.current) setOpen(true); dragged.current = false;}}
                onKeyDown={e => {if (["ArrowRight","ArrowLeft"].includes(e.key)) { e.preventDefault(); browse(e.key === "ArrowRight" ? 1 : -1); }}}
              ><i style={{transform:`rotate(${active ? -60 + index * 120 / Math.max(1, projects.length-1) : 0}deg)`}}/></button>
              {active && <button className="step" aria-label="Next project" onClick={() => browse(1)}>›</button>}
            </div>
            <small>Drag to browse · Press to open</small>
          </div>
          <button className="panel theme" role="switch" aria-label="Dark mode" aria-checked={dark} onClick={toggleTheme}><span>Dark</span><i/><span>Light</span></button>
          <div className="panel channels" aria-label="Channel inputs">
            {["CH 1", "CH 2"].map(label => <div className="channel" key={label}>
              <span>{label}</span><i className="socket" aria-hidden="true"/>
            </div>)}
          </div>
        </aside>
      </div>
    </main>
  );
}
