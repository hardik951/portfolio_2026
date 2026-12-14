import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { gsap, hasFinePointer, prefersReducedMotion, resumeScroll, scrollToId, stopScroll } from "./lib";
import { profile, sections } from "./content";

/* a hand-drawn "HS" monogram strokes itself in, then the curtain lifts */
export function Preloader({ onDone }: { onDone: () => void }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) {
      onDone();
      return;
    }
    stopScroll();
    document.body.style.overflow = "hidden";
    let finished = false;
    const finish = () => {
      if (finished) return;
      finished = true;
      document.body.style.overflow = "";
      resumeScroll();
      onDone();
    };
    const tl = gsap.timeline({ onComplete: finish });
    tl.fromTo(".pl-p", { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.7, ease: "power2.inOut", stagger: 0.28 })
      .from(".pl-t", { opacity: 0, y: 8, duration: 0.5 }, "-=0.3")
      .to(".pl-in", { opacity: 0, scale: 0.94, duration: 0.45 }, "+=0.35")
      .to(root.current, { yPercent: -100, duration: 0.85, ease: "expo.inOut" }, "-=0.15");
    // safety net: if animation frames are throttled (background tab, low-power mode) never trap the visitor
    const safety = window.setTimeout(finish, 4500);
    return () => {
      window.clearTimeout(safety);
      tl.kill();
      document.body.style.overflow = "";
    };
  }, []);

  return (
    <div className="pl" ref={root} aria-hidden="true">
      <div className="pl-in">
        <svg viewBox="0 0 200 100" width="200" height="100" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round">
          <path className="pl-p" pathLength={1} d="M28 18 V82" />
          <path className="pl-p" pathLength={1} d="M28 50 H66" />
          <path className="pl-p" pathLength={1} d="M66 18 V82" />
          <path className="pl-p" pathLength={1} d="M170 26 C156 12 128 22 133 40 C138 56 172 50 172 67 C172 84 142 88 126 73" />
        </svg>
        <span className="mono pl-t">Hardik Sahni</span>
      </div>
    </div>
  );
}

/* ring that trails the pointer; grows and labels itself over [data-cursor] targets */
export function Cursor() {
  const ring = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!hasFinePointer() || prefersReducedMotion() || !ring.current) return;
    const el = ring.current;
    const x = gsap.quickTo(el, "x", { duration: 0.35, ease: "power3.out" });
    const y = gsap.quickTo(el, "y", { duration: 0.35, ease: "power3.out" });
    const move = (e: MouseEvent) => {
      el.classList.add("show");
      x(e.clientX);
      y(e.clientY);
    };
    const over = (e: MouseEvent) => {
      const t = (e.target as HTMLElement).closest?.("[data-cursor], a, button") as HTMLElement | null;
      if (!t) return el.classList.remove("big", "lbl");
      const txt = t.getAttribute("data-cursor");
      el.classList.add("big");
      el.classList.toggle("lbl", !!txt);
      if (label.current) label.current.textContent = txt || "";
    };
    const leave = () => el.classList.remove("show");
    window.addEventListener("mousemove", move);
    window.addEventListener("mouseover", over);
    document.documentElement.addEventListener("mouseleave", leave);
    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseover", over);
      document.documentElement.removeEventListener("mouseleave", leave);
    };
  }, []);

  return (
    <div className="cur" ref={ring} aria-hidden="true">
      <span ref={label} />
    </div>
  );
}

/* logo, floating pill navigation with active section, scroll progress, and a mobile menu */
export function Nav() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const fill = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.min(1, window.scrollY / max) : 0;
      if (fill.current) fill.current.style.transform = `scaleX(${p})`;
      const mid = window.innerHeight * 0.4;
      let idx = 0;
      sections.forEach((s, i) => {
        const el = document.getElementById(s.id);
        if (el && el.getBoundingClientRect().top <= mid) idx = i;
      });
      if (p > 0.995) idx = sections.length - 1;
      setActive(idx);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    stopScroll();
    document.body.style.overflow = "hidden";
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", esc);
    return () => {
      resumeScroll();
      document.body.style.overflow = "";
      window.removeEventListener("keydown", esc);
    };
  }, [open]);

  const go = (id: string) => {
    setOpen(false);
    setTimeout(() => scrollToId(id), 60);
  };

  return (
    <>
      <div className="prog" aria-hidden="true"><div ref={fill} /></div>
      <div className="top">
        <a href="#intro" className="logo" aria-label="Hardik Sahni, back to top">HS<span>.</span></a>
        <nav className="pill" aria-label="Sections">
          {sections.map((s, i) => (
            <a key={s.id} href={`#${s.id}`} className={i === active ? "on" : ""} aria-current={i === active ? "true" : undefined}>
              {s.label}
            </a>
          ))}
        </nav>
        <button className="menu-btn" onClick={() => setOpen(true)} aria-label="Open menu" aria-expanded={open}>
          {sections[active].label} <Menu size={14} />
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div
            className="ov"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
          >
            <button className="ov-x" onClick={() => setOpen(false)} aria-label="Close menu">Close <X size={14} /></button>
            <ul>
              {sections.map((s, i) => (
                <motion.li key={s.id} initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.25 + i * 0.05, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}>
                  <button onClick={() => go(s.id)} className={i === active ? "on" : ""}><span className="mono">0{i}</span>{s.label}</button>
                </motion.li>
              ))}
            </ul>
            <div className="ov-f mono">
              <a href={profile.github} target="_blank" rel="noopener noreferrer">GitHub</a>
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
              <a href={profile.resume} target="_blank" rel="noopener noreferrer">Resume</a>
              <a href={`mailto:${profile.email}`}>Email</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
