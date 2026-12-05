import { Check, Info } from "lucide-react";
import { pricing } from "../data/siteConfig";
import SectionHeading from "./SectionHeading";
import Button from "./Button";

export default function Pricing({ onEnquire }) {
  return (
    <section className="section" id="pricing">
      <div className="container">
        <SectionHeading eyebrow="Pricing" title="Clear, honest starting prices" text="Choose a starting point. Every project gets a written quote based on your requirements." />
        <div className="grid cards-4">
          {pricing.packages.map((p) => (
            <article key={p.name} className={`card price-card ${p.featured ? "featured" : ""}`}>
              {p.featured && <span className="badge">Popular</span>}
              <h3>{p.name}</h3>
              <p className="price"><strong>{p.price}</strong> <span>{p.suffix}</span></p>
              <ul className="ticks">{p.features.map((f) => <li key={f}><Check size={16} aria-hidden="true" />{f}</li>)}</ul>
              <Button variant={p.featured ? "primary" : "outline"} onClick={() => onEnquire(p.name)}>Get a quote</Button>
            </article>
          ))}
        </div>
        <p className="notice"><Info size={18} aria-hidden="true" /> {pricing.note}</p>
      </div>
    </section>
  );
}
