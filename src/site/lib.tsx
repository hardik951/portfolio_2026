import { ElementType, ReactNode, useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "@studio-freight/lenis";

gsap.registerPlugin(ScrollTrigger);

export { gsap, ScrollTrigger };

export const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
export const hasFinePointer = () =>
  typeof window !== "undefined" && window.matchMedia("(hover: hover) and (pointer: fine)").matches;

/* ---------- smooth scroll (Lenis) driven by the GSAP ticker ---------- */
let lenis: Lenis | null = null;

export function startSmoothScroll() {
  if (prefersReducedMotion()) return () => {};
  lenis = new Lenis({ duration: 1.1, easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)) });
  lenis.on("scroll", ScrollTrigger.update);
  const tick = (t: number) => lenis?.raf(t * 1000);
  gsap.ticker.add(tick);
  gsap.ticker.lagSmoothing(0);
  return () => {
    gsap.ticker.remove(tick);
    lenis?.destroy();
    lenis = null;
  };
}

export const stopScroll = () => lenis?.stop();
export const resumeScroll = () => lenis?.start();

export function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  if (lenis) lenis.scrollTo(el, { offset: 0, duration: 1.4 });
  else el.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth" });
}

/* ---------- small building blocks ---------- */

/** Fades and slides children in once when scrolled into view. */
export const Reveal = ({
  children,
  delay = 0,
  as: Tag = "div",
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  as?: ElementType;
  className?: string;
}) => {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          el.classList.add("in");
          io.disconnect();
        }
      },
      { threshold: 0.12 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <Tag ref={ref} className={`rv ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </Tag>
  );
};

/** Splits a string into masked characters (`.sc > .c`) for stagger animations. */
export const SplitChars = ({ text, className = "" }: { text: string; className?: string }) => (
  <span className={className} aria-label={text}>
    {text.split("").map((ch, i) => (
      <span className="sc" aria-hidden="true" key={i}>
        <span className="c">{ch === " " ? " " : ch}</span>
      </span>
    ))}
  </span>
);

/** Button/link that leans toward the cursor. Falls back to a plain wrapper on touch. */
export const Magnetic = ({ children, strength = 0.35 }: { children: ReactNode; strength?: number }) => {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || !hasFinePointer() || prefersReducedMotion()) return;
    const x = gsap.quickTo(el, "x", { duration: 0.5, ease: "power3.out" });
    const y = gsap.quickTo(el, "y", { duration: 0.5, ease: "power3.out" });
    const move = (e: MouseEvent) => {
      const r = el.getBoundingClientRect();
      x((e.clientX - (r.left + r.width / 2)) * strength);
      y((e.clientY - (r.top + r.height / 2)) * strength);
    };
    const leave = () => {
      x(0);
      y(0);
    };
    el.addEventListener("mousemove", move);
    el.addEventListener("mouseleave", leave);
    return () => {
      el.removeEventListener("mousemove", move);
      el.removeEventListener("mouseleave", leave);
    };
  }, [strength]);
  return (
    <span ref={ref} className="mag">
      {children}
    </span>
  );
};

const SUBS: Record<string, string> = {
  About: "A few lines on who I am and how I think.",
  "Experience & leadership": "Internships, research and the teams I've led.",
  "Selected work": "Products and systems I've built, tap any to open the case study.",
  Achievements: "Hackathons, programmes and recognition.",
  Skills: "The languages, frameworks and tools I work with.",
  Education: "Where the foundations were laid.",
  Contact: "Have an idea? Let's build something meaningful.",
};

/** Centred section opener. A grid of marks lights up around the cursor. */
export const SectionHead = ({ n, label, title, sub }: { n: string; label: string; title: ReactNode; sub?: string }) => {
  const move = (e: React.MouseEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
  };
  return (
    <Reveal className="sh">
      <div className="sh-in" onMouseMove={move}>
        <span className="mono eb">{n} · {label}</span>
        <h2>{title}</h2>
        {(sub ?? SUBS[label]) && <p>{sub ?? SUBS[label]}</p>}
      </div>
    </Reveal>
  );
};
