import { useLayoutEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Reveal, SectionHead, gsap, prefersReducedMotion } from "./lib";
import { aboutChapters, aboutStatement, journey } from "./content";

/** Glass card that leans toward the cursor with a soft spotlight. */
function TiltCard({ href, k, i, t }: { href: string; k: string; i: number; t: string }) {
  const ref = useRef<HTMLAnchorElement>(null);
  const move = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const el = ref.current;
    if (!el || prefersReducedMotion() || !window.matchMedia("(hover: hover)").matches) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    gsap.to(el, { rotationY: x * 10, rotationX: -y * 8, duration: 0.5, ease: "power3.out", transformPerspective: 800 });
    el.style.setProperty("--sx", `${(x + 0.5) * 100}%`);
    el.style.setProperty("--sy", `${(y + 0.5) * 100}%`);
  };
  const leave = () => ref.current && gsap.to(ref.current, { rotationX: 0, rotationY: 0, duration: 0.7, ease: "power3.out" });
  return (
    <a ref={ref} href={href} className="ab-c" onMouseMove={move} onMouseLeave={leave} data-cursor="">
      <span className="ab-ic mono">0{i + 1}</span>
      <span className="ab-ar">↗</span>
      <span className="mono ab-k">{k}</span>
      <h3>{k === "Study" ? "Where the foundations were laid." : k === "Build" ? "Ideas shipped as products." : "Teams, events, and people."}</h3>
      <p>{t}</p>
    </a>
  );
}

export function About() {
  const root = useRef<HTMLElement>(null);

  // words light up as the paragraph scrolls through the viewport
  useLayoutEffect(() => {
    if (prefersReducedMotion() || !root.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".ab-w",
        { opacity: 0.16 },
        {
          opacity: 1,
          ease: "none",
          stagger: 0.12,
          scrollTrigger: { trigger: ".ab-text", start: "top 78%", end: "bottom 45%", scrub: true },
        }
      );
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section className="sec" id="about" ref={root}>
      <div className="wrap">
        <SectionHead n="01" label="About" title={<>Problems first.<br />Tools second.</>} />
        <p className="ab-text">
          {aboutStatement.split(" ").map((w, i) => (
            <span className="ab-w" key={i}>{w} </span>
          ))}
        </p>
        <div className="ab-chap">
          {aboutChapters.map((c, i) => (
            <Reveal key={c.k} delay={i * 110}>
              <TiltCard href={`#${c.to}`} k={c.k} i={i} t={c.t} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Journey() {
  const [active, setActive] = useState(0);
  const item = journey[active];

  return (
    <section className="sec" id="journey">
      <div className="wrap">
        <SectionHead n="02" label="Experience & leadership" title={<>The journey<br />so far.</>} />
        <div className="jr">
          <ol className="jr-list" role="tablist" aria-label="Experience timeline">
            {journey.map((j, i) => (
              <li key={j.id}>
                <button
                  role="tab"
                  aria-selected={i === active}
                  className={i === active ? "on" : ""}
                  onClick={() => setActive(i)}
                  onMouseEnter={() => window.matchMedia("(hover: hover)").matches && setActive(i)}
                  data-cursor=""
                >
                  <span className="mono">{j.period}</span>
                  <b>{j.org}</b>
                </button>
              </li>
            ))}
          </ol>
          <div className="jr-panel" role="tabpanel">
            <AnimatePresence mode="wait">
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="jr-meta mono">
                  <span className="chip">{item.kind}</span>
                  <span>{item.period}</span>
                  {item.place && <span>{item.place}</span>}
                </div>
                <h3>{item.org}</h3>
                <p className="jr-role">{item.role}</p>
                <ul className={item.placeholder ? "ph" : ""}>
                  {item.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
                {item.placeholder && <p className="ph-note mono">Placeholder — edit in content.ts</p>}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
