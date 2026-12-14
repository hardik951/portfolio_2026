import { FormEvent, useLayoutEffect, useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { ArrowUp } from "lucide-react";
import { Magnetic, Reveal, SectionHead, gsap, prefersReducedMotion, scrollToId } from "./lib";
import { profile } from "./content";

// EmailJS public keys are meant to live in the browser; they are not secrets.
const EMAILJS_SERVICE_ID = "service_156j42k";
const EMAILJS_TEMPLATE_ID = "template_3rkmzx5";
const EMAILJS_PUBLIC_KEY = "_2qo6cBz_CLwqC_-f";

export default function Contact() {
  const [v, setV] = useState({ name: "", email: "", subject: "", message: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState<{ ok: boolean; text: string } | null>(null);
  const foot = useRef<HTMLElement>(null);
  const set = (k: keyof typeof v) => (e: { target: { value: string } }) => setV({ ...v, [k]: e.target.value });

  // giant wordmark rises into place as the footer enters
  useLayoutEffect(() => {
    if (prefersReducedMotion() || !foot.current) return;
    const ctx = gsap.context(() => {
      gsap.from(".ft-word .c", {
        yPercent: 100,
        stagger: 0.04,
        ease: "expo.out",
        duration: 1.4,
        scrollTrigger: { trigger: foot.current, start: "top 85%", once: true },
      });
    }, foot);
    return () => ctx.revert();
  }, []);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    const er: Record<string, string> = {};
    if (!v.name.trim()) er.name = "Name is required.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email.trim())) er.email = "A valid email is required.";
    if (!v.message.trim()) er.message = "Message is required.";
    setErrors(er);
    if (Object.keys(er).length) return;
    setBusy(true);
    setStatus(null);
    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        { from_name: v.name.trim(), from_email: v.email.trim(), subject: v.subject.trim(), message: v.message.trim() },
        EMAILJS_PUBLIC_KEY
      );
      setStatus({ ok: true, text: "Message sent. I'll reply soon." });
      setV({ name: "", email: "", subject: "", message: "" });
    } catch {
      setStatus({ ok: false, text: `Couldn't send. Email me directly at ${profile.email}.` });
    } finally {
      setBusy(false);
    }
  };

  return (
    <>
      <section className="sec" id="contact">
        <div className="wrap">
          <SectionHead n="07" label="Contact" title={<>Have an idea?<br />Let's build something <em>meaningful.</em></>} />
          <Reveal>
            <a className="big" href={`mailto:${profile.email}`} data-cursor="Email">{profile.email}</a>
          </Reveal>
          <div className="cgrid">
            <Reveal className="links">
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" data-cursor="">LinkedIn <span>↗</span></a>
              <a href={profile.github} target="_blank" rel="noopener noreferrer" data-cursor="">GitHub <span>↗</span></a>
              <a href={profile.leetcode} target="_blank" rel="noopener noreferrer" data-cursor="">LeetCode <span>↗</span></a>
              <a href={profile.resume} target="_blank" rel="noopener noreferrer" data-cursor="">Resume <span>↗</span></a>
            </Reveal>
            <Reveal delay={100}>
              <form onSubmit={submit} noValidate>
                <div className="row2">
                  <div className="f"><label htmlFor="n">Name</label><input id="n" value={v.name} onChange={set("name")} autoComplete="name" aria-invalid={!!errors.name} />{errors.name && <span className="err">{errors.name}</span>}</div>
                  <div className="f"><label htmlFor="e">Email</label><input id="e" type="email" value={v.email} onChange={set("email")} autoComplete="email" aria-invalid={!!errors.email} />{errors.email && <span className="err">{errors.email}</span>}</div>
                </div>
                <div className="f"><label htmlFor="s">Subject</label><input id="s" value={v.subject} onChange={set("subject")} /></div>
                <div className="f"><label htmlFor="m">Message</label><textarea id="m" rows={4} value={v.message} onChange={set("message")} aria-invalid={!!errors.message} />{errors.message && <span className="err">{errors.message}</span>}</div>
                <Magnetic>
                  <button className="btn pri" disabled={busy}>{busy ? "Sending…" : "Send message →"}</button>
                </Magnetic>
                {status && <p className={`status ${status.ok ? "ok" : "bad"}`} role="status">{status.text}</p>}
              </form>
            </Reveal>
          </div>
        </div>
      </section>

      <footer className="ft" ref={foot}>
        <div className="wrap">
          <div className="ft-word" aria-hidden="true">
            {"HARDIK SAHNI".split("").map((ch, i) => (
              <span className="sc" key={i}><span className="c">{ch === " " ? " " : ch}</span></span>
            ))}
          </div>
          <div className="ft-bar mono">
            <span>© {new Date().getFullYear()} {profile.name}</span>
            <a href="/terminal">Open terminal ›_</a>
            <button onClick={() => scrollToId("intro")} data-cursor="">Back to top <ArrowUp size={12} /></button>
          </div>
        </div>
      </footer>
    </>
  );
}
