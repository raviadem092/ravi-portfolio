"use client";

import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import {
  Cloud, Database, GitBranch, Monitor, Server, Wrench,
} from "lucide-react";
import { skills } from "@/content/site";

const road = "M105 125 H820 C875 125 905 160 905 212 C905 264 875 300 820 300 H105";
const points = [
  { x: 105, y: 125 }, { x: 340, y: 125 }, { x: 580, y: 125 },
  { x: 820, y: 300 }, { x: 580, y: 300 }, { x: 105, y: 300 },
];
const icons = [Monitor, Server, Database, GitBranch, Cloud, Wrench];
const marks: Record<string, string> = {
  Angular: "A", React: "⚛", "Next.js": "N", TypeScript: "TS",
  "Node.js": "JS", "Express.js": "EX", NestJS: "N",
  MySQL: "SQL", Redis: "R", Docker: "D", "GitHub Actions": "GH",
  "CI/CD": "↻", Terraform: "TF", Nginx: "N",
  AWS: "AWS", "Microsoft Azure": "Az", Linux: "L", "Cloud Computing": "☁",
  Serverless: "λ", Git: "G", GitHub: "GH", Postman: "P",
};

export function SkillRoad() {
  const rootRef = useRef<HTMLElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const progressPathRef = useRef<SVGPathElement>(null);
  const carRef = useRef<SVGGElement>(null);
  const haloRef = useRef<SVGCircleElement>(null);
  const [selected, setSelected] = useState(0);
  const [passed, setPassed] = useState(0);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const section = rootRef.current;
        const path = pathRef.current;
        if (!section || !path) return;
        const bounds = section.getBoundingClientRect();
        const amount = Math.max(0, Math.min(1,
          (window.innerHeight - bounds.top) / (window.innerHeight + bounds.height),
        ));
        section.style.setProperty("--road-progress", `${amount * 100}%`);
        progressPathRef.current?.setAttribute("stroke-dashoffset", String(1 - amount));
        setPassed((current) => {
          const next = Math.round(amount * (skills.length - 1));
          return current === next ? current : next;
        });
        const point = path.getPointAtLength(path.getTotalLength() * amount);
        const position = `translate(${point.x} ${point.y})`;
        carRef.current?.setAttribute("transform", position);
        haloRef.current?.setAttribute("cx", String(point.x));
        haloRef.current?.setAttribute("cy", String(point.y));
      });
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  const selectedSkill = skills[selected];
  const SelectedIcon = icons[selected];

  return (
    <section className="section approach-section" id="approach" aria-labelledby="approach-title" data-reveal ref={rootRef}>
      <div className="section-inner">
        <div className="section-heading reveal-item">
          <span className="eyebrow">Skills &amp; tools</span>
          <h2 id="approach-title">A toolkit for <em>end-to-end delivery.</em></h2>
          <p>Follow the road through the tools I use to build, connect and ship products.</p>
        </div>

        <div className="skill-road-wrap reveal-item">
          <div className="skill-road-stage" role="group" aria-label="Interactive skills road">
            <svg className="skill-road-svg" viewBox="0 0 1000 420" preserveAspectRatio="none" aria-hidden="true">
              <defs>
                <linearGradient id="skill-road-glow" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#5eead4" />
                  <stop offset="52%" stopColor="#60a5fa" />
                  <stop offset="100%" stopColor="#c084fc" />
                </linearGradient>
                <filter id="skill-road-blur" x="-30%" y="-30%" width="160%" height="160%">
                  <feGaussianBlur stdDeviation="9" />
                </filter>
              </defs>
              <path d={road} fill="none" stroke="url(#skill-road-glow)" strokeWidth="78" opacity=".27" filter="url(#skill-road-blur)" />
              <path d={road} fill="none" stroke="url(#skill-road-glow)" strokeWidth="62" opacity=".82" />
              <path d={road} fill="none" stroke="#10121d" strokeWidth="52" />
              <path d={road} fill="none" stroke="#8273ae" strokeWidth="2" strokeDasharray="12 14" className="road-dashes" />
              <path ref={progressPathRef} d={road} fill="none" stroke="url(#skill-road-glow)" strokeWidth="4" strokeDasharray="1" strokeDashoffset="1" pathLength={1} className="road-progress" />
              <path ref={pathRef} d={road} fill="none" stroke="transparent" strokeWidth="1" />
              <circle ref={haloRef} cx={points[0].x} cy={points[0].y} r="22" className="road-car-halo" />
              <g ref={carRef} transform={`translate(${points[0].x} ${points[0].y})`} className="road-car">
                <circle r="13" />
                <path d="M-6 4V-3a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v7h-12Zm2-7h8m-8 8v2m8-2v2" />
              </g>
            </svg>
            <div className="road-mobile-track" aria-hidden="true"><span /><i /></div>
            {skills.map((group, index) => {
              const Icon = icons[index];
              const point = points[index];
              const row = index < 3 ? "above" : "below";
              return (
                <button
                  className={`road-stop road-stop-${row}${selected === index ? " is-selected" : ""}${passed >= index ? " is-passed" : ""}`}
                  key={group.category}
                  type="button"
                  style={{ left: `${point.x / 10}%`, top: `${point.y / 4.2}%` }}
                  onClick={() => setSelected(index)}
                  aria-pressed={selected === index}
                  aria-controls="skill-road-details"
                >
                  <span className="road-stop-pin"><Icon size={17} aria-hidden="true" /></span>
                  <span className="road-stop-label"><span>0{index + 1}</span>{group.category}</span>
                </button>
              );
            })}
          </div>

          <div className="road-details" id="skill-road-details" key={selectedSkill.category}>
            <div className="road-details-heading">
              <span className="road-details-icon"><SelectedIcon size={19} aria-hidden="true" /></span>
              <div><span className="eyebrow">Milestone 0{selected + 1}</span><h3>{selectedSkill.category}</h3></div>
            </div>
            <div className="road-tech-list" aria-live="polite">
              {selectedSkill.tags.map((tag, index) => (
                  <span className="road-tech-badge" key={tag} style={{ "--badge-index": index } as CSSProperties}>
                  <span className="road-tech-mark" aria-hidden="true">{marks[tag] ?? tag.slice(0, 1)}</span>{tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
