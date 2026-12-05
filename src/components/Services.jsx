import { Check, Layout, GraduationCap, Store, Building2, Rocket, ShoppingCart, UtensilsCrossed, Code2, LayoutDashboard } from "lucide-react";
import { services } from "../data/siteConfig";
import SectionHeading from "./SectionHeading";
import Button from "./Button";

const icons = [Layout, GraduationCap, Store, Building2, Rocket, ShoppingCart, UtensilsCrossed, Code2, LayoutDashboard];

export default function Services({ onEnquire }) {
  return (
    <section className="section alt" id="services">
      <div className="container">
        <SectionHeading eyebrow="Services" title="Everything your online presence needs" text="From a first portfolio to a full management system, each project is designed and built around you." />
        <div className="grid cards-3">
          {services.map((s, i) => {
            const Icon = icons[i % icons.length];
            return (
              <article className="card" key={s.name}>
                <span className="icon-badge"><Icon size={22} aria-hidden="true" /></span>
                <h3>{s.name}</h3>
                <p>{s.desc}</p>
                <ul className="ticks">{s.features.map((f) => <li key={f}><Check size={16} aria-hidden="true" />{f}</li>)}</ul>
                <div className="card-foot">
                  <div><small>Starting at</small><strong className="price-sm">{s.price}</strong></div>
                  <Button variant="outline" onClick={() => onEnquire(s.name)} aria-label={`Enquire about ${s.name}`}>Enquire</Button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
