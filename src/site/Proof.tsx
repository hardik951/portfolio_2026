import { useLayoutEffect, useRef } from "react";
import { Reveal, SectionHead, gsap, prefersReducedMotion } from "./lib";
import { counters, education, stack, wins } from "./content";

const Counter = ({ c }: { c: (typeof counters)[number] }) => {
  const ref = useRef<HTMLSpanElement>(null);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const fmt = (n: number) => Math.round(n).toLocaleString("en-IN");
    if (prefersReducedMotion()) {
      el.textContent = fmt(c.to);
      return;
    }
    const o = { v: 0 };
    el.textContent = "0";
    let tw: gsap.core.Tween | null = null;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        tw = gsap.to(o, { v: c.to, duration: 1.8, ease: "power3.out", onUpdate: () => (el.textContent = fmt(o.v)) });
      },
      { threshold: 0.4 }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      tw?.kill();
    };
  }, [c.to]);
  return (
    <div className="ct">
      <div className="ct-n">
        {c.prefix}
        <span ref={ref}>{c.to}</span>
        {c.ord && <sup>{c.ord}</sup>}
      </div>
      <b className="mono">{c.label}</b>
      <p>{c.sub}</p>
    </div>
  );
};

export function Wins() {
  return (
    <section className="sec" id="wins">
      <div className="wrap">
        <SectionHead n="04" label="Achievements" title={<>Proof, in<br />numbers.</>} />
        <div className="ct-grid">
          {counters.map((c, i) => (
            <Reveal key={c.sub} delay={i * 90}>
              <Counter c={c} />
            </Reveal>
          ))}
        </div>
        <div className="wn">
          {wins.map((w) => (
            <Reveal key={w.title} className="wn-row">
              <span className="mono">{w.year}</span>
              <div>
                <h3>{w.title}</h3>
                <div className="tg">{w.tag}</div>
              </div>
              <p>{w.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Stack() {
  return (
    <section className="sec" id="stack">
      <div className="wrap">
        <SectionHead n="05" label="Skills" title={<>The toolbox.</>} />
        <div className="sk">
          {stack.map((g) => (
            <Reveal key={g.k} className="sk-g">
              <span className="mono">{g.k}</span>
              <p>
                {g.items.map((it, i) => (
                  <span key={it}>
                    <b data-cursor="">{it}</b>
                    {i < g.items.length - 1 && <i> / </i>}
                  </span>
                ))}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Education() {
  const e = education;
  return (
    <section className="sec" id="education">
      <div className="wrap">
        <SectionHead n="06" label="Education" title={<>Where it<br />started.</>} />
        <Reveal className="ed">
          <div className="ed-big" aria-hidden="true">{e.short}</div>
          <div className="ed-grid">
            <div>
              <span className="mono">Institution</span>
              <h3>{e.school}</h3>
              <p>{e.degree}</p>
              <p className="mono">{e.period} · {e.place}</p>
            </div>
            <div>
              <span className="mono">CGPA</span>
              <div className="ed-cg">{e.cgpa}<small>/10</small></div>
            </div>
            <div>
              <span className="mono">Coursework</span>
              <div className="tags">{e.coursework.map((c) => <span className="tag" key={c}>{c}</span>)}</div>
              <span className="mono" style={{ display: "block", marginTop: 22 }}>Certifications</span>
              <div className="tags">{e.certifications.map((c) => <span className="tag" key={c}>{c}</span>)}</div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
