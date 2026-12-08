"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";

type NavigationItem = { label: string; href: string; featured?: boolean };

export function ActiveSectionNav({ items }: { items: readonly NavigationItem[] }) {
  const [activeHref, setActiveHref] = useState<string | null>(null);

  useEffect(() => {
    let frame = 0;
    const updateActiveSection = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const activationLine = Math.min(170, window.innerHeight * 0.3);
        const sections = items
          .map((item) => ({ item, section: document.querySelector<HTMLElement>(item.href) }))
          .filter((entry): entry is { item: NavigationItem; section: HTMLElement } => Boolean(entry.section));
        const current = sections
          .filter(({ section }) => section.getBoundingClientRect().top <= activationLine)
          .at(-1);
        setActiveHref(current?.item.href ?? null);
      });
    };

    updateActiveSection();
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    window.addEventListener("resize", updateActiveSection);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("resize", updateActiveSection);
    };
  }, [items]);

  return (
    <nav className="main-nav" aria-label="Main navigation">
      {items.map((item) => (
        <a
          className={[
            item.featured ? "nav-featured" : "",
            activeHref === item.href ? "nav-active" : "",
          ].filter(Boolean).join(" ")}
          href={item.href}
          key={item.label}
          aria-current={activeHref === item.href ? "location" : undefined}
        >
          {item.label}
          {item.featured && <ArrowUpRight size={13} aria-hidden="true" />}
        </a>
      ))}
    </nav>
  );
}
