import { about } from "../data/siteConfig";
import SectionHeading from "./SectionHeading";

export default function About() {
  return (
    <section className="section" id="about">
      <div className="container about-grid">
        <div className="avatar-wrap">
          {about.photo
            ? <img src={about.photo} alt={about.photoAlt} width="360" height="440" loading="lazy" decoding="async" />
            : <div className="avatar-placeholder" role="img" aria-label="Profile image placeholder"><span>Add your photo</span><small>Set about.photo in siteConfig.js</small></div>}
        </div>
        <div>
          <SectionHeading eyebrow="About" title={about.title} />
          {about.paragraphs.map((p) => <p className="body-text" key={p}>{p}</p>)}
          <ul className="chips" aria-label="Skills">{about.skills.map((s) => <li key={s}>{s}</li>)}</ul>
        </div>
      </div>
    </section>
  );
}
