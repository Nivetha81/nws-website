import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { faqs } from "../data/siteConfig";
import SectionHeading from "./SectionHeading";

export default function FAQ() {
  const [open, setOpen] = useState(0);
  return (
    <section className="section" id="faq">
      <div className="container narrow">
        <SectionHeading eyebrow="FAQ" title="Questions, answered" />
        <div className="faq">
          {faqs.map((f, i) => (
            <div className={`faq-item ${open === i ? "open" : ""}`} key={f.q}>
              <h3>
                <button aria-expanded={open === i} aria-controls={`faq-${i}`} id={`faq-btn-${i}`} onClick={() => setOpen(open === i ? -1 : i)}>
                  {f.q}<ChevronDown size={20} aria-hidden="true" />
                </button>
              </h3>
              <div id={`faq-${i}`} role="region" aria-labelledby={`faq-btn-${i}`} hidden={open !== i}><p>{f.a}</p></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
