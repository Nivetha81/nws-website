import { ExternalLink } from "lucide-react";
import { projects, projectsNote } from "../data/siteConfig";
import SectionHeading from "./SectionHeading";

export default function Portfolio() {
  return (
    <section className="section alt" id="work">
      <div className="container">
        <SectionHeading eyebrow="Portfolio & demos" title="Demo projects" text={projectsNote} />
        <div className="grid cards-3">
          {projects.map((p) => (
            <article className="card project" key={p.title}>
              <div className="thumb" style={{ background: `linear-gradient(135deg, ${p.from}, ${p.to})` }} role="img" aria-label={`${p.title} placeholder preview`}>
                <span className="demo-tag">Demo content</span>
                <div className="mock"><i /><i /><i /></div>
              </div>
              <h3>{p.title}</h3>
              <p className="muted">{p.type}</p>
              <ul className="chips small">{p.tags.map((t) => <li key={t}>{t}</li>)}</ul>
              {p.link
                ? <a className="link" href={p.link} target="_blank" rel="noopener noreferrer">View demo <ExternalLink size={14} aria-hidden="true" /></a>
                : <span className="muted small-text">Live demo coming soon</span>}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
