"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type { CSSProperties, MouseEvent } from "react";
import {
  AnimatePresence,
  LazyMotion,
  domAnimation,
  m,
  useInView,
  useReducedMotion,
} from "framer-motion";
import {
  ArrowUpRight,
  Box,
  BrainCircuit,
  Cloud,
  Database,
  FileText,
  GitBranch,
  Github,
  Monitor,
  Network,
  Search,
  Server,
  ShieldCheck,
  Sparkles,
  Workflow,
  Zap,
} from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { projectArchitectures } from "@/content/project-architectures";
import { projects } from "@/content/site";

const nodeIcons = {
  box: Box,
  cloud: Cloud,
  database: Database,
  files: FileText,
  git: GitBranch,
  monitor: Monitor,
  network: Network,
  search: Search,
  server: Server,
  shield: ShieldCheck,
  sparkles: Sparkles,
  workflow: Workflow,
  zap: Zap,
} as const;

function connectionPath(from: { x: number; y: number }, to: { x: number; y: number }) {
  const bend = (from.x + to.x) / 2;
  return `M ${from.x} ${from.y} C ${bend} ${from.y}, ${bend} ${to.y}, ${to.x} ${to.y}`;
}

export function ProjectArchitectureExplorer() {
  const [projectIndex, setProjectIndex] = useState(0);
  const [selectedNode, setSelectedNode] = useState<string | null>(null);
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const tooltipRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const stageInView = useInView(stageRef, { amount: 0.12 });
  const project = projects[projectIndex];
  const architecture = projectArchitectures[project.number];
  const focusNodeId = selectedNode ?? hoveredNode;
  const selected = architecture.nodes.find((node) => node.id === selectedNode);
  const SelectedIcon = selected ? nodeIcons[selected.icon as keyof typeof nodeIcons] : null;

  const nodesById = useMemo(
    () => new Map(architecture.nodes.map((node) => [node.id, node])),
    [architecture],
  );
  const connectedNodeIds = useMemo(() => {
    const neighbors = new Set<string>();
    if (focusNodeId) {
      architecture.edges.forEach(([from, to]) => {
        if (from === focusNodeId) neighbors.add(to);
        if (to === focusNodeId) neighbors.add(from);
      });
    }
    return neighbors;
  }, [architecture, focusNodeId]);

  useEffect(() => {
    if (!selectedNode) return;
    const onPointerDown = (event: PointerEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      if (tooltipRef.current?.contains(target)) return;
      if (target.closest(".architecture-node")) return;
      setSelectedNode(null);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedNode(null);
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [selectedNode]);

  function switchProject(index: number) {
    setProjectIndex(index);
    setSelectedNode(null);
    setHoveredNode(null);
  }

  function stopPropagation(event: MouseEvent) {
    event.stopPropagation();
  }

  const reducedTransition = reduceMotion ? { duration: 0 } : { duration: 0.42, ease: [0.2, 0.75, 0.25, 1] as const };

  return (
    <LazyMotion features={domAnimation}>
      <section
        className="section work-section project-architecture-section"
        id="work"
        aria-labelledby="work-title"
        data-reveal
      >
      <div className="section-inner">
        <SectionHeading
          className="reveal-item"
          eyebrow="Selected work · Interactive architecture"
          title="Explore how the"
          italic="pieces connect."
          description="Choose a project, then select any component to see what it does and how it communicates with the rest of the system."
          id="work-title"
        />

        <div className="project-explorer relative isolate">
          <div className="project-switcher" role="tablist" aria-label="Choose a project">
            {projects.map((item, index) => (
                <m.button
                key={item.number}
                type="button"
                role="tab"
                aria-selected={projectIndex === index}
                aria-controls="project-architecture-panel"
                className={`project-switch${projectIndex === index ? " is-active" : ""}`}
                onClick={() => switchProject(index)}
                whileHover={reduceMotion ? undefined : { y: -2 }}
                whileTap={reduceMotion ? undefined : { scale: 0.98 }}
              >
                <span>{item.number}</span>{item.title}
                </m.button>
            ))}
          </div>

          <AnimatePresence mode="wait" initial={false}>
            <m.div
              key={project.number}
              id="project-architecture-panel"
              className="architecture-project"
              initial={reduceMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={reduceMotion ? undefined : { opacity: 0 }}
              transition={reducedTransition}
              role="tabpanel"
            >
              <div className="architecture-project-heading flex flex-wrap items-start justify-between gap-6">
                <div className="architecture-project-copy">
                  <span className="architecture-kicker">{project.category}</span>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <ul className="architecture-stack" aria-label="Project technologies">
                    {project.tags.map((tag) => <li key={tag}>{tag}</li>)}
                  </ul>
                </div>
                <a className="architecture-project-link" href={project.href} target="_blank" rel="noreferrer">
                  {project.number === "01" ? <Github size={16} aria-hidden="true" /> : <ArrowUpRight size={16} aria-hidden="true" />}
                  {project.number === "01" ? "GitHub repository" : "Recordent website"}
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              </div>

              <div className="architecture-stage-wrap">
                <div ref={stageRef} className={`architecture-stage${stageInView ? " is-in-view" : ""}`} role="group" aria-label={`${project.title} software architecture`}>
                  <div className="architecture-stage-grid" aria-hidden="true" />
                  <svg className="architecture-connections" viewBox="0 0 1000 560" preserveAspectRatio="none" aria-hidden="true">
                    <defs>
                      <linearGradient id="architecture-link-gradient" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stopColor="#64e2d0" />
                        <stop offset="50%" stopColor="#8ca8ff" />
                        <stop offset="100%" stopColor="#c48bff" />
                      </linearGradient>
                      <filter id="architecture-link-glow" x="-40%" y="-40%" width="180%" height="180%">
                        <feGaussianBlur stdDeviation="4" result="blur" />
                        <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
                      </filter>
                    </defs>
                    {architecture.edges.map(([fromId, toId], index) => {
                      const from = nodesById.get(fromId)!;
                      const to = nodesById.get(toId)!;
                      const path = connectionPath(from, to);
                      const active = focusNodeId === fromId || focusNodeId === toId;
                      const muted = Boolean(focusNodeId) && !active;
                      const midpoint = { x: (from.x + to.x) / 2, y: (from.y + to.y) / 2 };
                      return (
                        <g key={`${fromId}-${toId}`}>
                          <m.path
                            d={path}
                            className={`architecture-edge${active ? " is-active" : ""}`}
                            stroke="url(#architecture-link-gradient)"
                            initial={reduceMotion ? false : { pathLength: 0, opacity: 0 }}
                            animate={{ pathLength: 1, opacity: muted ? 0.11 : active ? 0.95 : 0.42 }}
                            transition={{ ...reducedTransition, duration: stageInView && !reduceMotion ? 0.42 : 0, delay: reduceMotion || !stageInView ? 0 : index * 0.055 }}
                            filter={active ? "url(#architecture-link-glow)" : undefined}
                          />
                          {!reduceMotion && stageInView && (
                            <m.circle
                              r={active ? 3.5 : 2.5}
                              fill={active ? "#d6fff8" : "#a8b6ff"}
                              className="architecture-particle"
                              animate={{ cx: [from.x, midpoint.x, to.x], cy: [from.y, midpoint.y, to.y], opacity: muted ? [0, 0, 0] : [0.08, active ? 0.95 : 0.68, 0.08] }}
                              transition={{ duration: active ? 1.55 : 2.8, delay: index * 0.12, repeat: Infinity, ease: "linear" }}
                            />
                          )}
                        </g>
                      );
                    })}
                  </svg>

                  {architecture.nodes.map((node, index) => {
                    const Icon = nodeIcons[node.icon as keyof typeof nodeIcons] ?? BrainCircuit;
                    const active = focusNodeId === node.id;
                    const connected = connectedNodeIds.has(node.id);
                    const muted = Boolean(focusNodeId) && !active && !connected;
                    return (
                      <div
                        className="architecture-node-anchor"
                        key={node.id}
                        style={{ left: `${node.x / 10}%`, top: `${node.y / 5.6}%` }}
                      >
                      <m.button
                        type="button"
                        className={`architecture-node${active ? " is-active" : ""}${connected ? " is-connected" : ""}${muted ? " is-muted" : ""}`}
                        onClick={(event) => { stopPropagation(event); setSelectedNode((current) => current === node.id ? null : node.id); }}
                        onMouseEnter={() => setHoveredNode(node.id)}
                        onMouseLeave={() => setHoveredNode(null)}
                        onFocus={() => setHoveredNode(node.id)}
                        onBlur={() => setHoveredNode(null)}
                        aria-label={`${node.name}, ${node.technology}. Click for details.`}
                        aria-pressed={selectedNode === node.id}
                        initial={reduceMotion ? false : { opacity: 0, scale: 0.88 }}
                        animate={{ opacity: muted ? 0.42 : 1, scale: active ? 1.06 : 1 }}
                        transition={{ ...reducedTransition, duration: stageInView && !reduceMotion ? 0.42 : 0, delay: reduceMotion || !stageInView ? 0 : index * 0.045 }}
                        whileHover={reduceMotion ? undefined : { scale: 1.06, y: -3 }}
                        whileTap={reduceMotion ? undefined : { scale: 0.97 }}
                      >
                        <span className="architecture-node-icon"><Icon size={17} aria-hidden="true" /></span>
                        <span className="architecture-node-text"><strong>{node.name}</strong><small>{node.technology}</small></span>
                        <span className="architecture-node-dot" />
                      </m.button>
                      </div>
                    );
                  })}

                  <AnimatePresence>
                    {selected && SelectedIcon && (
                      <>
                        <button className="architecture-sheet-backdrop" type="button" aria-label="Close component details" onClick={() => setSelectedNode(null)} />
                        <m.aside
                          ref={tooltipRef}
                          className={`architecture-detail${selected.x >= 550 ? " detail-left" : ""}${selected.y >= 300 ? " detail-above" : ""}`}
                          style={{ left: `${selected.x / 10}%`, top: `${selected.y / 5.6}%` } as CSSProperties}
                          initial={reduceMotion ? false : { opacity: 0, y: 8, scale: 0.97 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={reduceMotion ? undefined : { opacity: 0, y: 6, scale: 0.98 }}
                          transition={reducedTransition}
                          role="dialog"
                          aria-label={`${selected.name} component details`}
                          onClick={stopPropagation}
                        >
                          <button className="architecture-detail-close" type="button" onClick={() => setSelectedNode(null)} aria-label="Close details">×</button>
                          <div className="architecture-detail-title">
                            <span className="architecture-detail-icon"><SelectedIcon size={19} aria-hidden="true" /></span>
                            <div><span className="architecture-kicker">{selected.technology}</span><h4>{selected.name}</h4></div>
                          </div>
                          <p>{selected.description}</p>
                          <div className="architecture-detail-block"><strong>Communication</strong><p>{selected.communicates}</p></div>
                          <div className="architecture-detail-badges">{selected.badges.map((badge, index) => (
                            <m.span
                              key={badge}
                              initial={reduceMotion ? false : { opacity: 0, y: 6, scale: 0.96 }}
                              animate={{ opacity: 1, y: 0, scale: 1 }}
                              transition={{ ...reducedTransition, delay: reduceMotion ? 0 : index * 0.045 }}
                            >{badge}</m.span>
                          ))}</div>
                        </m.aside>
                      </>
                    )}
                  </AnimatePresence>
                </div>
                <div className="architecture-legend"><span><i className="legend-dot" /> Application component</span><span><i className="legend-line" /> Data / delivery flow</span><span>Select a node to inspect it</span></div>
              </div>
            </m.div>
          </AnimatePresence>
        </div>
      </div>
      </section>
    </LazyMotion>
  );
}
