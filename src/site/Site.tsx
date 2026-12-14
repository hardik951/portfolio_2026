import { useEffect, useState } from "react";
import "./site.css";
import { Cursor, Nav, Preloader } from "./Chrome";
import Hero from "./Hero";
import { About, Journey } from "./Story";
import Work from "./Work";
import { Education, Stack, Wins } from "./Proof";
import Contact from "./Contact";
import { ScrollTrigger, scrollToId, startSmoothScroll } from "./lib";

export default function Site() {
  // arriving with a #section link (e.g. from the terminal) skips the intro and lands on that section
  const target = typeof window !== "undefined" ? window.location.hash.slice(1) : "";
  const [ready, setReady] = useState(!!target);

  useEffect(() => {
    if (!target) return;
    const t = window.setTimeout(() => scrollToId(target), 350);
    return () => window.clearTimeout(t);
  }, [target]);

  useEffect(() => {
    document.body.style.background = "#060b1f";
    const stop = startSmoothScroll();

    // in-page anchors go through Lenis so they glide
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest?.('a[href^="#"]') as HTMLAnchorElement | null;
      if (!a) return;
      const id = a.getAttribute("href")!.slice(1);
      if (!id || !document.getElementById(id)) return;
      e.preventDefault();
      scrollToId(id);
    };
    document.addEventListener("click", onClick);
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);
    return () => {
      stop();
      document.removeEventListener("click", onClick);
      window.removeEventListener("load", refresh);
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  return (
    <div className="site">
      {!ready && <Preloader onDone={() => setReady(true)} />}
      <Cursor />
      <Nav />
      <Hero ready={ready} />
      <main>
        <About />
        <Journey />
        <Work />
        <Wins />
        <Stack />
        <Education />
        <Contact />
      </main>
    </div>
  );
}
