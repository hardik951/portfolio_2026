import { useEffect, useLayoutEffect, useRef } from "react";
import { ArrowDown, Github, Linkedin } from "lucide-react";
import { Magnetic, SplitChars, gsap, hasFinePointer, prefersReducedMotion } from "./lib";
import { profile } from "./content";

export default function Hero({ ready }: { ready: boolean }) {
  const root = useRef<HTMLElement>(null);
  const tl = useRef<gsap.core.Timeline | null>(null);

  // entrance timeline is built paused and plays once the intro curtain has lifted
  useLayoutEffect(() => {
    if (prefersReducedMotion() || !root.current) return;
    const ctx = gsap.context(() => {
      const t = gsap.timeline({ paused: true, defaults: { ease: "expo.out" } });
      t.from(".h-name .c", { yPercent: 115, duration: 1.2, stagger: 0.05 }, 0)
        .from(".h-fade", { y: 26, opacity: 0, duration: 1, stagger: 0.1 }, 0.35)
        .from(".h-card", { y: 50, opacity: 0, rotateX: 14, duration: 1.3 }, 0.7)
        .from(".h-line-n", { opacity: 0, x: -10, duration: 0.5, stagger: 0.12 }, 1.4)
        .from(".h-box", { opacity: 0, scale: 1.1, duration: 0.6 }, 1.6);
      tl.current = t;
      gsap.to(".h-name", {
        yPercent: -22,
        opacity: 0.2,
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (ready) tl.current?.play();
  }, [ready]);

  // the card tilts in 3D toward the cursor
  useEffect(() => {
    const el = root.current?.querySelector<HTMLElement>(".h-tilt");
    if (!el || !hasFinePointer() || prefersReducedMotion()) return;
    const ry = gsap.quickTo(el, "rotationY", { duration: 0.8, ease: "power3.out" });
    const rx = gsap.quickTo(el, "rotationX", { duration: 0.8, ease: "power3.out" });
    const move = (e: MouseEvent) => {
      ry((e.clientX / window.innerWidth - 0.5) * 10);
      rx((0.5 - e.clientY / window.innerHeight) * 8);
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  return (
    <header className="hero" id="intro" ref={root}>
      <div className="wrap hero-c">
        <span className="mono h-fade">Developer · Researcher · Leader</span>
        <h1 className="h-name" aria-label={profile.name}>
          <SplitChars text="Hardik Sahni" />
        </h1>
        <p className="h-sub h-fade">
          Computer Science <i>/</i> AI &amp; ML <i>/</i> Computer Vision
        </p>

        <div className="h-card">
          <div className="h-tilt">
            <figure className="h-photo" data-cursor="">
              <img src="/hardik.jpg" alt="Portrait of Hardik Sahni" {...{ fetchpriority: "high" }} />
              <div className="h-box"><i>face 0.98</i></div>
            </figure>
            <div className="h-win" aria-label="Profile summary">
              <div className="h-bar"><i /><i /><i /><span className="mono">profile.ts</span></div>
              <pre>
                <code>
                  <span className="h-line-n"><b>const</b> hardik = {"{"}</span>
                  <span className="h-line-n">  role: <em>"developer · ai/ml"</em>,</span>
                  <span className="h-line-n">  school: <em>"SRM IST · CSE '28"</em>,</span>
                  <span className="h-line-n">  focus: [<em>"vision"</em>, <em>"nlp"</em>, <em>"full-stack"</em>],</span>
                  <span className="h-line-n">  status: <em>"open to ideas"</em>,</span>
                  <span className="h-line-n">{"}"};<u /></span>
                </code>
              </pre>
            </div>
          </div>
        </div>

        <div className="cta h-fade">
          <Magnetic>
            <a className="btn pri" href="#work" data-cursor="">
              See the work <ArrowDown size={14} />
            </a>
          </Magnetic>
          <Magnetic>
            <a className="btn" href="#contact" data-cursor="">Get in touch</a>
          </Magnetic>
          <span className="h-soc">
            <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" data-cursor=""><Github size={18} /></a>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" data-cursor=""><Linkedin size={18} /></a>
          </span>
        </div>
      </div>
    </header>
  );
}
