import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Plus } from "lucide-react";
import { Reveal, SectionHead, gsap, hasFinePointer } from "./lib";
import { Project, projects } from "./content";

/** Small monochrome motifs, one per project. They are illustrations, not screenshots. */
const Art = ({ id }: { id: string }) => {
  const s = { fill: "none", stroke: "currentColor", strokeWidth: 1.4 } as const;
  let body;
  switch (id) {
    case "calmana":
      body = [20, 42, 64, 86].map((r, i) => <circle key={r} cx="160" cy="110" r={r} {...s} opacity={1 - i * 0.2} />);
      break;
    case "asguard":
      body = (
        <>
          <path d="M70 120 L160 50 L250 120 V190 H70 Z" {...s} />
          <path d="M70 120 L160 50 L250 120" {...s} strokeDasharray="4 5" transform="translate(0 -14)" opacity=".5" />
          {[110, 150, 190].map((x, i) => <rect key={x} x={x} y={190 - (30 + i * 22)} width="22" height={30 + i * 22} {...s} />)}
        </>
      );
      break;
    case "grainsight":
      body = Array.from({ length: 18 }).map((_, i) => (
        <ellipse key={i} cx={50 + (i % 6) * 44} cy={50 + Math.floor(i / 6) * 55} rx="12" ry="22" transform={`rotate(${(i * 37) % 80 - 40} ${50 + (i % 6) * 44} ${50 + Math.floor(i / 6) * 55})`} {...s} opacity={i % 5 === 0 ? 0.3 : 1} strokeDasharray={i % 5 === 0 ? "3 3" : undefined} />
      ));
      break;
    case "visionai":
      body = (
        <>
          <ellipse cx="160" cy="110" rx="48" ry="62" {...s} />
          <path d="M70 60 V40 H90 M250 60 V40 H230 M70 160 V180 H90 M250 160 V180 H230" {...s} />
          <path d="M138 100 h12 M170 100 h12 M148 140 q12 8 24 0" {...s} />
        </>
      );
      break;
    case "roadsense":
      body = (
        <>
          <path d="M40 200 L140 30 M280 200 L180 30" {...s} />
          <path d="M160 200 V150 M160 120 V80" {...s} strokeDasharray="8 8" opacity=".5" />
          <rect x="105" y="125" width="44" height="30" {...s} />
          <rect x="178" y="85" width="34" height="24" {...s} />
          <rect x="150" y="165" width="48" height="30" {...s} opacity=".6" />
        </>
      );
      break;
    case "nlp":
      body = [150, 120, 96, 70, 52, 36].map((w, i) => <rect key={i} x="50" y={40 + i * 24} width={w * 1.8} height="12" {...s} opacity={1 - i * 0.12} />);
      break;
    default:
      body = (
        <>
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <path key={i} d={`M50 ${40 + i * 25} H${i % 2 ? 230 : 190}`} {...s} opacity={i === 2 || i === 3 ? 1 : 0.4} />
          ))}
          <path d="M50 90 H190 M50 115 H230" stroke="var(--accent)" strokeWidth="2.2" fill="none" />
        </>
      );
  }
  return (
    <svg viewBox="0 0 320 220" className="art" aria-hidden="true">
      {body}
    </svg>
  );
};

const Case = ({ p }: { p: Project }) => (
  <div className="case">
    <div className="case-art">
      <Art id={p.id} />
      {p.highlight && <span className="mono hl">{p.highlight}</span>}
    </div>
    <div className="case-body">
      <div>
        <h4>Problem</h4>
        <p>{p.problem}</p>
      </div>
      <div>
        <h4>What I built</h4>
        <p>{p.built}</p>
      </div>
      <div>
        <h4>Key functionality</h4>
        <ul>{p.features.map((f) => <li key={f}>{f}</li>)}</ul>
      </div>
      <div>
        <h4>My contribution</h4>
        {p.contribution ? <p>{p.contribution}</p> : <p className="ph">To be added — edit in content.ts</p>}
      </div>
      <div className="case-foot">
        <div className="tags">{p.tech.map((t) => <span className="tag" key={t}>{t}</span>)}</div>
        {p.links?.length ? (
          <div className="lnks">
            {p.links.map((l) => (
              <a className="btn" key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" data-cursor="">
                {l.label} <ArrowUpRight size={14} />
              </a>
            ))}
          </div>
        ) : (
          <span className="mono ph">Link coming soon</span>
        )}
      </div>
    </div>
  </div>
);

export default function Work() {
  const [open, setOpen] = useState<string | null>("calmana");
  const [hover, setHover] = useState<string | null>(null);
  const prev = useRef<HTMLDivElement>(null);

  // floating preview that trails the cursor while hovering a collapsed row
  useEffect(() => {
    const el = prev.current;
    if (!el || !hasFinePointer()) return;
    const x = gsap.quickTo(el, "x", { duration: 0.6, ease: "power3.out" });
    const y = gsap.quickTo(el, "y", { duration: 0.6, ease: "power3.out" });
    const move = (e: MouseEvent) => {
      x(e.clientX + 28);
      y(e.clientY - 120);
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  const showPreview = hover && hover !== open;

  return (
    <section className="sec" id="work">
      <div className="wrap">
        <SectionHead n="03" label="Selected work" title={<>Things I've<br />built & explored.</>} />
        <div className="wk">
          {projects.map((p, i) => {
            const isOpen = open === p.id;
            return (
              <Reveal key={p.id} className={`wk-item ${isOpen ? "open" : ""}`}>
                <button
                  className="wk-row"
                  aria-expanded={isOpen}
                  aria-controls={`case-${p.id}`}
                  onClick={() => setOpen(isOpen ? null : p.id)}
                  onMouseEnter={() => setHover(p.id)}
                  onMouseLeave={() => setHover(null)}
                  data-cursor={isOpen ? "Close" : "Open"}
                >
                  <span className="mono n">{String(i + 1).padStart(2, "0")}</span>
                  <span className="t">
                    <b>{p.name}</b>
                    <em>{p.tagline}</em>
                  </span>
                  <span className="mono st">{p.status}</span>
                  <Plus className="plus" size={22} />
                </button>
                <div className="wk-case" id={`case-${p.id}`} role="region" aria-label={`${p.name} case study`}>
                  <div className="wk-in">
                    <Case p={p} />
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
      <div ref={prev} className={`wk-prev ${showPreview ? "on" : ""}`} aria-hidden="true">
        {hover && <Art id={hover} />}
      </div>
    </section>
  );
}
