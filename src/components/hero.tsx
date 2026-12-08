import { ArrowDown, ArrowRight, ArrowUpRight, Sparkles } from "lucide-react";
import { site } from "@/content/site";

export function Hero() {
  return (
    <section className="hero" id="top" aria-labelledby="hero-title" data-reveal>
      <div className="hero-aurora" aria-hidden="true" />
      <div className="star-field" aria-hidden="true" />
      <div className="hero-content">
        <a className="announcement" href="#work">
          <Sparkles size={13} aria-hidden="true" />
          <span>Building thoughtful digital experiences</span>
          <ArrowUpRight size={12} aria-hidden="true" />
        </a>
        <h1 id="hero-title">
          I build useful products<br className="desktop-break" />
          <span>with thoughtful <em>digital craft.</em></span>
        </h1>
        <p className="hero-intro">
          Hello, I’m <strong>{site.name}</strong>
          <span className="avatar-monogram" aria-hidden="true">AR</span>
          a {site.role}
        </p>
        <div className="hero-actions">
          <a className="button button-primary" href="#contact">
            Let’s connect <span className="button-icon"><ArrowRight size={17} aria-hidden="true" /></span>
          </a>
          <a className="button button-quiet" href="#work">
            Explore work <ArrowDown size={15} aria-hidden="true" />
          </a>
        </div>
        <div className="hero-meta">
          <span><i /> Based in {site.location}</span>
          <span>Web · Product · Cloud</span>
        </div>
      </div>
      <div className="horizon" aria-hidden="true"><span /></div>
      <a className="scroll-cue" href="#work" aria-label="Scroll to selected work"><ArrowDown size={16} /></a>
    </section>
  );
}
