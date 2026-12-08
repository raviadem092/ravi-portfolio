import { ArrowUpRight, Github } from "lucide-react";
import { Hero } from "@/components/hero";
import { ProjectArchitectureExplorer } from "@/components/project-architecture-explorer";
import { SectionHeading } from "@/components/section-heading";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { AskRaviWidget } from "@/components/ask-ravi-widget";
import { SectionReveals } from "@/components/section-reveals";
import { SkillRoad } from "@/components/skill-road";
import { recordentHighlights, site } from "@/content/site";

export default function HomePage() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <SiteHeader />
      <SectionReveals />
      <main id="main">
        <Hero />

        <ProjectArchitectureExplorer />

        <section
          className="section experience-section"
          data-reveal
          id="experience"
          aria-labelledby="experience-title"
        >
          <div className="section-inner">
            <SectionHeading
              className="reveal-item"
              eyebrow="Recordent · Full Stack Developer"
              title="Business software"
              italic="for real workflows."
              description="My work spans collections, payment recovery, credit risk, reporting and integrations for financial operations."
              id="experience-title"
            />
            <div className="experience-grid">
              {recordentHighlights.map((item, index) => (
                <article className="experience-card reveal-item" key={item.title}>
                  <span className="experience-index">0{index + 1}</span>
                  <h3>{item.title}</h3>
                  <p>{item.detail}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          className="section about-section"
          data-reveal
          id="about"
          aria-labelledby="about-title"
        >
          <div className="section-inner about-grid">
            <div className="reveal-item">
              <SectionHeading
                eyebrow="A little about me"
                title="Curious by nature."
                italic="Practical by design."
                id="about-title"
              />
            </div>
            <div className="about-copy reveal-item">
              <p className="about-lead">
                I&apos;m {site.name}, a Full Stack Developer based in {site.location}.
              </p>
              <p>
                At Recordent, I build business applications for collections,
                payment recovery, credit risk and financial operations.
              </p>
              <p>
                My work spans dashboards, reporting, messaging workflows and
                finance integrations, alongside moving application, database
                and document services from Azure to AWS.
              </p>
              <a
                className="text-link"
                href={site.githubUrl}
                target="_blank"
                rel="noreferrer"
              >
                <Github size={17} aria-hidden="true" /> Explore my GitHub{" "}
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>

        <SkillRoad />

        <section
          className="contact-section"
          data-reveal
          id="contact"
          aria-labelledby="contact-title"
        >
          <div className="contact-glow" aria-hidden="true" />
          <div className="contact-content reveal-item">
            <span className="eyebrow">
              <span className="status-dot" /> Open to meaningful conversations
            </span>
            <h2 id="contact-title">Have an idea?</h2>
            <p>Let’s talk about building something thoughtful and useful.</p>
            <div className="contact-actions">
              {site.email ? (
                <a
                  className="button button-primary"
                  href={`mailto:${site.email}`}
                >
                  Get in touch <ArrowUpRight size={17} aria-hidden="true" />
                </a>
              ) : (
                <a
                  className="button button-primary"
                  href={site.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  Find me on GitHub{" "}
                  <ArrowUpRight size={17} aria-hidden="true" />
                </a>
              )}
              {site.linkedinUrl && (
                <a
                  className="button button-quiet"
                  href={site.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  LinkedIn <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              )}
              {site.whatsappUrl && (
                <a
                  className="button button-quiet"
                  href={site.whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  WhatsApp <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              )}
              {site.phoneUrl && (
                <a className="button button-quiet" href={site.phoneUrl}>
                  {site.phone} <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
      <AskRaviWidget />
    </>
  );
}
