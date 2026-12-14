import { useCallback, useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Terminal } from "xterm";
import { FitAddon } from "xterm-addon-fit";
import "xterm/css/xterm.css";
import { ArrowLeft } from "lucide-react";
import "./site.css";
import "./terminal.css";
import { education, journey, profile, projects, sections, stack, wins } from "./content";

/* 24-bit ANSI colours matching the site palette */
const A = "\x1b[38;2;255;200;61m"; // amber
const C = "\x1b[38;2;251;243;224m"; // cream
const D = "\x1b[38;2;143;152;184m"; // dim
const R = "\x1b[0m";
const PROMPT = `${A}hardik${R}${D}@portfolio${R} ${C}~${R} ${A}$${R} `;

const HELP: [string, string][] = [
  ["about", "who I am"],
  ["skills", "languages, frameworks, tools"],
  ["projects", "things I've built"],
  ["experience", "internships, research, leadership"],
  ["achievements", "hackathons and recognition"],
  ["education", "where I study"],
  ["contact", "ways to reach me"],
  ["open <section>", "jump to a section of the site"],
  ["github · linkedin · resume", "open my profiles"],
  ["clear", "clear the screen (or Ctrl+L)"],
  ["exit", "back to the portfolio"],
];
const COMMANDS = ["help", "about", "skills", "projects", "experience", "achievements", "education", "contact", "github", "linkedin", "leetcode", "resume", "open", "whoami", "date", "ls", "clear", "exit"];
const CHIPS = ["help", "about", "skills", "projects", "experience", "achievements", "contact"];

const pad = (s: string, n: number) => s + " ".repeat(Math.max(1, n - s.length));

export default function TerminalPage() {
  const host = useRef<HTMLDivElement>(null);
  const runRef = useRef<(cmd: string) => void>(() => {});
  const navigate = useNavigate();
  const [booting, setBooting] = useState(() => {
    try {
      return sessionStorage.getItem("term-booted") !== "1";
    } catch {
      return true;
    }
  });

  const endBoot = useCallback(() => {
    try {
      sessionStorage.setItem("term-booted", "1");
    } catch {
      /* ignore */
    }
    setBooting(false);
  }, []);

  // boot overlay: auto-dismiss, or skip with any key / click
  useEffect(() => {
    if (!booting) return;
    const t = window.setTimeout(endBoot, 2100);
    window.addEventListener("keydown", endBoot);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener("keydown", endBoot);
    };
  }, [booting, endBoot]);

  useEffect(() => {
    document.body.style.background = "#060b1f";
    const el = host.current;
    if (!el) return;

    const term = new Terminal({
      cursorBlink: true,
      cursorStyle: "bar",
      fontSize: 14,
      lineHeight: 1.45,
      fontFamily: "'JetBrains Mono', ui-monospace, Menlo, monospace",
      scrollback: 1000,
      theme: {
        background: "#050a1a",
        foreground: "#fbf3e0",
        cursor: "#ffc83d",
        cursorAccent: "#050a1a",
        selectionBackground: "rgba(255, 200, 61, 0.28)",
        black: "#0d1533",
        brightBlack: "#8f98b8",
        red: "#ff7a6b",
        green: "#9be28a",
        yellow: "#ffc83d",
        blue: "#7aa2ff",
        magenta: "#d6a3ff",
        cyan: "#7fe0e8",
        white: "#fbf3e0",
        brightWhite: "#ffffff",
      },
    });
    const fit = new FitAddon();
    term.loadAddon(fit as never);
    term.open(el);
    const doFit = () => {
      try {
        fit.fit();
      } catch {
        /* element not measurable yet */
      }
    };
    doFit();
    document.fonts?.ready.then(doFit);
    const ro = new ResizeObserver(doFit);
    ro.observe(el);

    const history: string[] = [];
    let hIdx = -1;
    let buffer = "";
    const prompt = () => term.write(`\r\n${PROMPT}`);
    const w = (line = "") => term.writeln(line);
    const head = (s: string) => w(`${A}${s}${R}`);

    const out: Record<string, () => void> = {
      help: () => {
        head("Commands");
        HELP.forEach(([c, d]) => w(`  ${C}${pad(c, 28)}${R}${D}${d}${R}`));
      },
      about: () => {
        head("About");
        w(`${C}${profile.name}${R} ${D}— ${profile.headline}${R}`);
        w(profile.intro);
      },
      skills: () => {
        head("Skills");
        stack.forEach((g) => w(`  ${C}${pad(g.k, 20)}${R}${D}${g.items.join(" · ")}${R}`));
      },
      projects: () => {
        head("Projects");
        projects.forEach((p, i) => {
          w(`  ${D}0${i + 1}${R}  ${C}${p.name}${R} ${D}— ${p.tagline}${R}`);
          w(`      ${D}${p.status}${R}`);
        });
        w("");
        w(`${D}Tip: run ${R}${A}open work${R}${D} to see the full case studies.${R}`);
      },
      experience: () => {
        head("Experience & leadership");
        journey.forEach((j) => w(`  ${D}${pad(j.period, 20)}${R}${C}${j.org}${R} ${D}— ${j.role}${R}`));
      },
      achievements: () => {
        head("Achievements");
        wins.forEach((x) => w(`  ${D}${x.year}${R}  ${C}${x.title}${R} ${A}${x.tag}${R}`));
      },
      education: () => {
        head("Education");
        w(`  ${C}${education.school}${R}`);
        w(`  ${D}${education.degree} · ${education.period}${R}`);
        w(`  ${D}CGPA ${education.cgpa}/10${R}`);
      },
      contact: () => {
        head("Contact");
        w(`  ${D}Email     ${R}${C}${profile.email}${R}`);
        w(`  ${D}LinkedIn  ${R}${C}${profile.linkedin.replace("https://", "")}${R}`);
        w(`  ${D}GitHub    ${R}${C}${profile.github.replace("https://", "")}${R}`);
      },
      whoami: () => w(`${C}${profile.name}${R} ${D}— developer · AI/ML · computer vision${R}`),
      date: () => w(new Date().toString()),
      ls: () => w(`${A}about.txt${R}  ${A}skills.json${R}  ${A}projects/${R}  ${A}experience/${R}  ${A}contact.md${R}`),
    };

    const openUrl = (label: string, url: string) => {
      w(`${D}Opening ${label}…${R}`);
      window.open(url, "_blank", "noopener");
    };

    function exec(raw: string) {
      const cmd = raw.trim();
      term.write("\r\n");
      if (cmd) {
        history.push(cmd);
        const [name, ...args] = cmd.split(/\s+/);
        const key = name.toLowerCase();
        if (out[key]) out[key]();
        else if (key === "github") openUrl("GitHub", profile.github);
        else if (key === "linkedin") openUrl("LinkedIn", profile.linkedin);
        else if (key === "leetcode") openUrl("LeetCode", profile.leetcode);
        else if (key === "resume") openUrl("resume", profile.resume);
        else if (key === "clear") {
          term.clear();
          term.write("\x1b[2J\x1b[H");
          hIdx = -1;
          term.write(PROMPT);
          return;
        } else if (key === "exit") {
          w(`${D}Heading back to the portfolio…${R}`);
          window.setTimeout(() => navigate("/"), 350);
        } else if (key === "open") {
          const id = args[0]?.toLowerCase();
          const hit = sections.find((s) => s.id === id || s.label.toLowerCase() === id);
          if (hit) {
            w(`${D}Opening ${hit.label}…${R}`);
            window.setTimeout(() => navigate(`/#${hit.id}`), 350);
          } else {
            w(`Usage: open <${sections.map((s) => s.id).join("|")}>`);
          }
        } else if (key === "sudo" && /hire/i.test(args.join(" "))) {
          w(`${A}✓ permission granted.${R} ${C}Excellent decision.${R}`);
          w(`${D}Email ${profile.email} to get started.${R}`);
        } else {
          w(`${D}command not found:${R} ${name}${D}. Try ${R}${A}help${R}${D}.${R}`);
        }
      }
      hIdx = -1;
      prompt();
    }

    const setLine = (text: string) => {
      term.write(`\r\x1b[2K${PROMPT}${text}`);
      buffer = text;
    };

    term.onData((data) => {
      if (data === "\x1b[A") {
        if (!history.length) return;
        hIdx = hIdx < 0 ? history.length - 1 : Math.max(0, hIdx - 1);
        return setLine(history[hIdx]);
      }
      if (data === "\x1b[B") {
        if (hIdx < 0) return;
        hIdx = hIdx + 1 >= history.length ? -1 : hIdx + 1;
        return setLine(hIdx < 0 ? "" : history[hIdx]);
      }
      if (data.startsWith("\x1b")) return; // ignore other escape sequences
      for (const ch of data) {
        if (ch === "\r") {
          const line = buffer;
          buffer = "";
          exec(line);
        } else if (ch === "\x7f") {
          if (buffer) {
            buffer = buffer.slice(0, -1);
            term.write("\b \b");
          }
        } else if (ch === "\x03") {
          term.write("^C");
          buffer = "";
          prompt();
        } else if (ch === "\x0c") {
          term.write("\x1b[2J\x1b[H");
          buffer = "";
          term.write(PROMPT);
        } else if (ch === "\t") {
          const hits = COMMANDS.filter((c) => c.startsWith(buffer.trim()));
          if (hits.length === 1) setLine(hits[0] + " ");
          else if (hits.length > 1 && buffer.trim()) {
            term.write(`\r\n${D}${hits.join("  ")}${R}\r\n${PROMPT}${buffer}`);
          }
        } else if (ch >= " ") {
          buffer += ch;
          term.write(ch);
        }
      }
    });

    // welcome banner
    w(`${A}Hardik Sahni${R} ${D}· terminal${R}`);
    w(`${D}Type ${R}${A}help${R}${D} or tap a shortcut.${R}`);
    term.write(`\r\n${PROMPT}`);

    runRef.current = (cmd: string) => {
      term.focus();
      if (buffer) setLine("");
      term.write(cmd);
      buffer = "";
      exec(cmd);
    };
    if (!booting) term.focus();

    return () => {
      ro.disconnect();
      term.dispose();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [navigate]);

  useEffect(() => {
    if (!booting) host.current?.querySelector<HTMLTextAreaElement>("textarea")?.focus();
  }, [booting]);

  return (
    <div className="site tp" onClick={() => host.current?.querySelector<HTMLTextAreaElement>("textarea")?.focus()}>
      <div className="tp-top">
        <button className="btn" onClick={() => navigate("/")} aria-label="Back to portfolio">
          <ArrowLeft size={14} /> Portfolio
        </button>
        <span className="mono">/terminal</span>
      </div>

      <div className="tp-win">
        <div className="tp-bar">
          <i /><i /><i />
          <span className="mono">hardik@portfolio — zsh</span>
        </div>
        <div className="tp-term" ref={host} />
      </div>

      <div className="tp-chips" role="group" aria-label="Command shortcuts">
        {CHIPS.map((c) => (
          <button key={c} onClick={(e) => { e.stopPropagation(); runRef.current(c); }}>{c}</button>
        ))}
      </div>
      <p className="tp-hint mono">Tab completes · ↑ ↓ history · Ctrl+L clears · try “sudo hire hardik”</p>

      {booting && (
        <div className="tp-boot" onClick={endBoot} role="status" aria-label="Starting terminal">
          <svg viewBox="0 0 200 100" width="130" height="65" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path className="tp-p" pathLength={1} d="M28 18 V82" />
            <path className="tp-p" pathLength={1} d="M28 50 H66" />
            <path className="tp-p" pathLength={1} d="M66 18 V82" />
            <path className="tp-p" pathLength={1} d="M170 26 C156 12 128 22 133 40 C138 56 172 50 172 67 C172 84 142 88 126 73" />
          </svg>
          <div className="mono tp-bl">
            <span>› starting session</span>
            <span>› loading profile</span>
            <span>› ready</span>
          </div>
          <span className="mono tp-skip">press any key to skip</span>
        </div>
      )}
    </div>
  );
}
