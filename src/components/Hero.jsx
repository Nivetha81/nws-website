import { ArrowRight, Sparkles } from "lucide-react";
import Button from "./Button";
import { hero, brand } from "../data/siteConfig";

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero-glow" aria-hidden="true" />
      <div className="container hero-inner">
        <p className="pill"><Sparkles size={14} aria-hidden="true" /> {hero.eyebrow}</p>
        <h1>{hero.headline}</h1>
        <p className="hero-sub">{hero.subheading}</p>
        <div className="hero-actions">
          <Button href="#services">Explore Services <ArrowRight size={18} aria-hidden="true" /></Button>
          <Button href="#work" variant="ghost">View Our Work</Button>
          <Button href="#contact" variant="light">Get a Free Quote</Button>
        </div>
        <p className="hero-tag">{brand.tagline}</p>
      </div>
    </section>
  );
}
