/**
 * All site copy lives here. Facts come from the resume (07_12_2026.pdf) and from
 * details given directly by Hardik. Anything marked `placeholder: true` is NOT
 * verified and is shown in a muted "to be added" style, so edit it before sharing.
 */

export const profile = {
  name: "Hardik Sahni",
  headline: "Building ideas into intelligent experiences.",
  intro:
    "I'm Hardik Sahni — a Computer Science student, developer and technology enthusiast working at the intersection of software engineering, AI and research. I turn complex ideas into practical products.",
  status: "Open to ideas & collaborations",
  location: "India",
  timeZone: "Asia/Kolkata",
  email: "hardiksahni09@gmail.com",
  resume:
    "https://drive.google.com/file/d/1S0SXVHHDmbBWeSTXlK5NMDEG6L2s-sbD/view?usp=sharing",
  github: "https://github.com/hardik951",
  linkedin: "https://linkedin.com/in/hardik--sahni",
  leetcode: "https://leetcode.com/u/Hardik97/",
};

export const sections = [
  { id: "intro", label: "Home" },
  { id: "about", label: "About" },
  { id: "journey", label: "Journey" },
  { id: "work", label: "Work" },
  { id: "wins", label: "Wins" },
  { id: "stack", label: "Skills" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];

export const aboutStatement =
  "I'm a Computer Science student at SRM Institute of Science and Technology, and I start with the problem rather than the tool. Depending on the question, the answer has been a React front end, a FastAPI service, a computer vision model or an NLP pipeline, and most of my projects cross those lines. I've built full-stack products, worked on deep learning and research problems, and competed in hackathons where an idea is judged within hours. Interning at Ericsson put my work inside a real engineering team, where review and shared ownership matter. Serving as Secretary at PLACFV and as an Associate at SRMKZILLA taught me the other half of the job: getting people to move in the same direction.";

export const aboutChapters = [
  { k: "Study", to: "education", t: "B.Tech in Computer Science at SRM IST, 2024–2028, with a foundation in algorithms, operating systems, databases and OOP." },
  { k: "Build", to: "work", t: "Full-stack apps with React and FastAPI, deployed for real users, plus computer vision and NLP systems that start as research questions." },
  { k: "Lead", to: "journey", t: "Secretary of PLACFV, former Committee Head at the Directorate of Student Affairs, and a regular at national hackathons and MUNs." },
];

export type JourneyItem = {
  id: string;
  period: string;
  org: string;
  role: string;
  place?: string;
  kind: string;
  points: string[];
  placeholder?: boolean;
};

export const journey: JourneyItem[] = [
  {
    id: "placfv",
    period: "Nov 2026 — Present",
    org: "PLACFV",
    role: "Secretary, SRM Placement Student Team",
    place: "SRM IST, Chennai",
    kind: "Leadership",
    points: [
      "Lead a 500+ member team, spearheading corporate relations, recruitment operations and placement initiatives.",
      "Coordinate recruitment processes: communication with HR teams and faculty, and on-ground placement operations.",
      "Earlier served as a corporate volunteer and placement process SPOC, involved in roughly 90 placement processes.",
    ],
  },
  {
    id: "ericsson",
    period: "Aug — Oct 2026",
    org: "Ericsson",
    role: "SDE Intern, Monetization domain",
    place: "Gurugram",
    kind: "Industry",
    points: [
      "Contributed to AI-driven software development and automated code-review solutions.",
      "Built an AI-powered GitLab Code Review Agent with Python, FastAPI, LLMs, Semgrep and GitLab webhooks to catch bugs, security vulnerabilities and code-quality issues.",
      "Designed a review framework across 5 dimensions, with 15–20 automated checks and 30–60 second feedback, targeting a 20–30% cut in repetitive manual review effort.",
    ],
  },
  {
    id: "sic",
    period: "Jul 2026 — Present",
    org: "Samsung Innovation Campus",
    role: "Trainee",
    place: "Chennai",
    kind: "Programme",
    points: [
      "Architected ASGUARD, an AI-powered smart home energy platform with 5+ capabilities across monitoring, predictive analytics and optimisation.",
      "Selected as 1 of 3 SRM teams for SIC capstone representation, ranking in the top 40 of 2,500+ students.",
    ],
  },
  {
    id: "nitk",
    period: "May 2026 — Present",
    org: "NIT Kurukshetra",
    role: "Research Project Intern",
    place: "Kurukshetra · Hybrid",
    kind: "Research",
    points: ["Contributing to an ongoing research project under faculty guidance, through technical implementation, experimentation and research analysis."],
  },
  {
    id: "freelance",
    period: "Apr 2025 — Present",
    org: "Freelance",
    role: "Developer",
    place: "India",
    kind: "Independent",
    points: ["Building web products for clients as a freelance developer."],
  },
  {
    id: "dosa",
    period: "Oct 2024 — Nov 2026",
    org: "Directorate of Student Affairs",
    role: "Discipline Member, later Committee Head",
    place: "SRM IST, Chennai",
    kind: "Leadership",
    points: ["Led a 30-member team organising the Milan, Melam and Rendezvous cultural fests for 10,000+ students.", "Work built around teamwork, collaboration and event management."],
  },
  {
    id: "kzilla",
    period: "Nov 2024 — Aug 2026",
    org: "SRMKZILLA",
    role: "Technical Team Member, promoted to Associate",
    place: "SRM IST",
    kind: "Community",
    points: [
      "Promoted from Technical Team Member to Associate in Aug 2025, with greater responsibility in technical development and recruitment initiatives.",
      "Helped build the SRMKZILLA 2025 recruitment website in React: frontend improvements, UI/UX and application form handling.",
      "Worked with React, Canva and Figma alongside fellow members on website initiatives.",
    ],
  },
  {
    id: "snet",
    period: "Oct — Dec 2025",
    org: "SNet Solution",
    role: "Research Intern",
    place: "Puducherry · Hybrid",
    kind: "Research",
    points: [
      "Developed a deep learning framework for micro-expression analysis and deception detection from facial video, using Python, PyTorch and OpenCV.",
      "Built an end-to-end video pipeline: frame extraction, onset–apex detection, facial alignment, ROI extraction, RAFT optical flow and Reynolds map generation.",
      "Designed a bilinear deep CNN (ResNet-18 with CBAM and Inception extensions), reaching 95.80% overall accuracy.",
    ],
  },
  {
    id: "dexter",
    period: "Jun — Jul 2025",
    org: "Dexter Ventures",
    role: "Intern, Web Interface & Graphics",
    place: "Remote",
    kind: "Industry",
    points: ["Designed and developed user-friendly web interfaces and graphic assets, collaborating with the team using HTML/CSS, UI/UX design and Canva."],
  },
];

export type Project = {
  id: string;
  name: string;
  tagline: string;
  status: string;
  year?: string;
  problem: string;
  built: string;
  features: string[];
  contribution?: string;
  tech: string[];
  highlight?: string;
  links?: { label: string; href: string }[];
};

export const projects: Project[] = [
  {
    id: "calmana",
    name: "Calmana",
    tagline: "A mental wellness platform",
    status: "Built",
    problem: "Stress and mood shifts are hard to track objectively, and support is scattered across tools.",
    built: "A wellness platform that brings mood tracking, an AI assistant, professional support and community into one place.",
    features: ["Mood tracking", "AI-powered assistant", "Mental health support", "Doctor discovery", "Community features"],
    tech: ["React Native", "Python", "TensorFlow", "MongoDB"],
    highlight: "Validated with 30+ participants",
    links: [{ label: "Web · GitHub", href: "https://github.com/hardik951/Calmana" }, { label: "Mobile · GitHub", href: "https://github.com/hardik951/Calmana-APP" }],
  },
  {
    id: "asguard",
    name: "ASGUARD",
    tagline: "AI Smart Guardian for home energy",
    status: "SIC capstone · concept",
    problem: "Households rarely know which appliances drive their electricity use, or how to cut it.",
    built: "A smart-home energy management concept, developed in the Samsung Innovation Campus programme, built around a digital twin of the home.",
    features: ["Digital twin of a home", "Appliance energy monitoring", "Historical energy analysis", "Consumption predictions", "AI energy-saving recommendations"],
    contribution: "Architected the platform.",
    tech: ["AI / ML", "Digital twin", "Predictive analytics"],
    highlight: "1 of 3 SRM teams selected · top 40 of 2,500+ students",
  },
  {
    id: "grainsight",
    name: "GrainSight",
    tagline: "Rice identification & quality assessment",
    status: "Deployed",
    problem: "Judging rice quality and grain type by eye is slow and inconsistent.",
    built: "Two separate CNN models behind one upload: one for rice quality, one for identifying grains, including full and broken grains.",
    features: ["Rice quality classification", "Grain identification (full vs broken)", "Single-photo upload", "Models served via FastAPI"],
    contribution: "Trained both CNN models and shipped the FastAPI + React app.",
    tech: ["Python", "CNN", "FastAPI", "React", "Vite"],
    highlight: "Deployed on Render and Vercel",
    links: [{ label: "Live demo", href: "https://grainsight.vercel.app" }, { label: "GitHub", href: "https://github.com/hardik951/unit8_SIC" }],
  },
  {
    id: "visionai",
    name: "VisionAI",
    tagline: "Interview cheating detection",
    status: "Built",
    problem: "Remote interviews are hard to monitor fairly at scale.",
    built: "A cheating-detection agent that monitors candidates in remote interviews, with a Zoom-compatible assistant giving interviewers live guidance.",
    features: ["Face and gaze monitoring", "Zoom-compatible assistant", "Live interviewer guidance"],
    contribution: "Created the detection agent and assistant integration.",
    tech: ["Python", "OpenCV", "MediaPipe", "FastAPI"],
    links: [{ label: "GitHub", href: "https://github.com/hardiknanda1/AI-Interview-Assistant-and-Cheating-Detector" }],
  },
  {
    id: "roadsense",
    name: "RoadSense",
    tagline: "Traffic density analysis with DETR",
    status: "Built · deployed",
    problem: "Gauging how congested a road is usually means manual counting or dedicated sensors.",
    built: "A traffic density analyzer: a FastAPI backend runs the DETR object-detection model on road imagery, and a React frontend presents the results.",
    features: ["DETR-based object detection", "Traffic density analysis", "FastAPI inference backend", "React (Vite) frontend", "Deployed on Render and Vercel"],
    tech: ["DETR", "PyTorch", "Transformers", "FastAPI", "React"],
    links: [{ label: "Live demo", href: "https://roadsense-two.vercel.app" }, { label: "GitHub", href: "https://github.com/hardik951/road-sense" }],
  },
  {
    id: "nlp",
    name: "Movie Review NLP API",
    tagline: "Topic and sentiment analysis on reviews",
    status: "Built",
    problem: "Thousands of movie reviews hide the themes and sentiment that matter.",
    built: "An NLP pipeline that collects reviews through the TMDB API, preprocesses text and surfaces topics and sentiment.",
    features: ["TMDB API integration", "Review collection", "Text preprocessing", "LDA topic modelling", "LSI analysis", "Sentiment and topic analysis"],
    tech: ["Python", "NLP", "LDA", "LSI", "TMDB API"],
    links: [{ label: "Live demo", href: "https://moviereview-puce.vercel.app" }, { label: "GitHub", href: "https://github.com/hardik951/Movie-Review-NLP-System" }],
  },
  {
    id: "gitlab",
    name: "GitLab Code Review Agent",
    tagline: "AI-assisted code review",
    status: "Built · Ericsson internship",
    problem: "Manual code review is slow and routinely misses bugs, security vulnerabilities and code-quality issues.",
    built: "An AI-powered review agent that listens to GitLab webhooks, combines LLM analysis with Semgrep static analysis, and returns structured, actionable findings on merge requests.",
    features: ["GitLab webhook integration", "Semgrep static program analysis", "LLM-based code analysis", "5 review dimensions, 15–20 automated checks", "30–60 second feedback"],
    contribution: "Built it during my SDE internship at Ericsson (Monetization domain).",
    tech: ["Python", "FastAPI", "LLMs", "Semgrep", "GitLab webhooks"],
    highlight: "Targeting a 20–30% cut in repetitive review effort",
  },
];

export const counters = [
  { to: 2, ord: "nd", label: "Place", sub: "Code Kalari national hackathon, IIIT Kottayam" },
  { to: 6, ord: "th", label: "Place", sub: "IIT Guwahati hackathon, among 2,581 teams" },
  { to: 20, prefix: "Top ", label: "Selection", sub: "Techniche, IIT Guwahati" },
  { to: 50000, prefix: "₹", label: "Prize money", sub: "Won at Code Kalari" },
];

export const wins = [
  { year: "2026", title: "Samsung Innovation Campus capstone", tag: "1 of 3 SRM teams", text: "Ranked in the top 40 of 2,500+ students with ASGUARD." },
  { year: "2026", title: "Global Digital Health Summit hackathon, Mumbai", tag: "Finalist", text: "International hackathon finalist." },
  { year: "2025", title: "Code Kalari, IIIT Kottayam", tag: "2nd place · ₹50,000", text: "National-level hackathon." },
  { year: "2025", title: "Techniche, IIT Guwahati (STPI)", tag: "6th place · Top 20", text: "Placed 6th of 2,581 teams after a top-20 selection." },
  { year: "2025", title: "Model United Nations", tag: "Deputy Moderator", text: "Deputy Moderator at WCCMUN'25; delegate at SRMUN, VITMUN and more." },
];

export const stack = [
  { k: "Frontend", items: ["HTML", "CSS", "JavaScript", "TypeScript", "React", "Next.js", "Tailwind CSS"] },
  { k: "Backend", items: ["Node.js", "Express.js", "FastAPI"] },
  { k: "Programming", items: ["Python", "C++", "Java", "C", "SQL"] },
  { k: "AI / ML", items: ["Machine Learning", "Deep Learning", "NLP", "Computer Vision", "PyTorch", "OpenCV", "MediaPipe"] },
  { k: "Tools & Platforms", items: ["Git", "GitHub", "MongoDB", "Firebase", "VS Code", "Vercel"] },
];

export const education = {
  school: "SRM Institute of Science and Technology",
  short: "SRMIST",
  degree: "B.Tech, Computer Science and Engineering",
  period: "2024 — 2028",
  place: "Chennai, India",
  // Resume dated 07/12/2026 lists 9.79. Update here if it has changed.
  cgpa: "9.79",
  coursework: ["Data Structures & Algorithms", "Object-Oriented Programming", "DBMS", "Operating Systems", "Design & Analysis of Algorithms"],
  certifications: ["NPTEL — Programming in Java", "NPTEL — Database Management System"],
};
