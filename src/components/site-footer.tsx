import { ArrowUpRight } from "lucide-react";
import { site } from "@/content/site";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <a className="footer-brand" href="#top">{site.shortName}<span>.</span></a>
      <p>Designed and built with care.</p>
      <div className="footer-right">
        <span>© {new Date().getFullYear()} {site.name}</span>
        <a href={site.githubUrl} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={13} /></a>
      </div>
    </footer>
  );
}
