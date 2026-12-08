import { ArrowUpRight, Github, Linkedin } from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";
import { ActiveSectionNav } from "@/components/active-section-nav";
import { site } from "@/content/site";

export function SiteHeader() {
  return (
    <header className="site-header">
      <a className="brand-mark" href="#top" aria-label={`${site.name} home`}>
        AR<span>.</span>
      </a>
      <div className="header-tools">
        <ActiveSectionNav items={site.navigation} />
      </div>
      <div className="header-actions">
        <div className="header-links">
          {site.linkedinUrl && (
            <a className="header-social-icon" href={site.linkedinUrl} target="_blank" rel="noreferrer" aria-label="LinkedIn profile" title="LinkedIn">
              <Linkedin size={16} aria-hidden="true" />
            </a>
          )}
          {site.whatsappUrl && (
            <a className="header-social-icon" href={site.whatsappUrl} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp" title="WhatsApp">
              <svg viewBox="0 0 24 24" width="17" height="17" fill="currentColor" aria-hidden="true">
                <path d="M20.52 3.48A11.82 11.82 0 0 0 12.1 0C5.55 0 .22 5.33.22 11.88c0 2.1.55 4.15 1.59 5.96L.12 24l6.3-1.65a11.9 11.9 0 0 0 5.68 1.45h.01c6.55 0 11.88-5.33 11.89-11.88a11.82 11.82 0 0 0-3.48-8.44ZM12.1 21.78a9.9 9.9 0 0 1-5.04-1.38l-.36-.21-3.74.98 1-3.64-.24-.38a9.86 9.86 0 0 1-1.52-5.27c0-5.46 4.44-9.9 9.91-9.9a9.84 9.84 0 0 1 7.01 2.9 9.84 9.84 0 0 1 2.9 7.02c0 5.47-4.45 9.9-9.92 9.9Zm5.43-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.47-.89-.79-1.49-1.76-1.66-2.06-.17-.3-.02-.46.13-.61.14-.13.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.38-.03-.53-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.08-.8.38-.27.3-1.04 1.02-1.04 2.48s1.07 2.87 1.22 3.07c.15.2 2.1 3.2 5.1 4.5.71.3 1.27.49 1.7.62.72.23 1.37.2 1.89.12.58-.09 1.76-.72 2.01-1.42.25-.7.25-1.3.17-1.42-.07-.13-.27-.2-.57-.35Z" />
              </svg>
            </a>
          )}
          {site.resumeUrl && (
            <a href={site.resumeUrl} target="_blank" rel="noreferrer">
              Resume <ArrowUpRight size={14} />
            </a>
          )}
          <a
            className="header-github"
            href={site.githubUrl}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub profile"
          >
            <Github size={17} aria-hidden="true" />
          </a>
        </div>
        <ThemeToggle />
      </div>
    </header>
  );
}
