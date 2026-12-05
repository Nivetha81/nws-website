import { process } from "../data/siteConfig";
import SectionHeading from "./SectionHeading";

export default function Process() {
  return (
    <section className="section dark" id="process">
      <div className="container">
        <SectionHeading eyebrow="Development process" title="From idea to launch, step by step" />
        <ol className="steps">
          {process.map((s, i) => (
            <li key={s.title}><span className="step-no">{String(i + 1).padStart(2, "0")}</span><h3>{s.title}</h3><p>{s.text}</p></li>
          ))}
        </ol>
      </div>
    </section>
  );
}
