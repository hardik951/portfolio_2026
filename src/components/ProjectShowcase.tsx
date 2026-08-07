import React, { useState } from 'react';
import { motion, useMotionTemplate, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Parallax } from 'react-scroll-parallax';
import { 
  ExternalLink, 
  Github, 
  ArrowUpRight,
  Flame,
  Brain,
  Sparkles
} from 'lucide-react';

interface Project {
  title: string;
  problem: string;
  idea: string;
  impact: string;
  learning: string;
  techStack: string[];
  link?: string;
  github?: string;
}

const ProjectCard = ({ project, index }: { project: Project; index: number }) => {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // 3D Parallax Tilt
  const rotateX = useSpring(useTransform(mouseY, [0, 400], [4, -4]), { damping: 20, stiffness: 150 });
  const rotateY = useSpring(useTransform(mouseX, [0, 600], [-4, 4]), { damping: 20, stiffness: 150 });

  function handleMouseMove({ currentTarget, clientX, clientY }: React.MouseEvent) {
    const { left, top } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  }

  function handleMouseLeave() {
    mouseX.set(300);
    mouseY.set(200);
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.15, ease: [0.16, 1, 0.3, 1] }}
      viewport={{ once: true }}
      whileHover={{ y: -6, scale: 1.025 }}
      style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
      className="group relative border border-white/12 bg-[#0B1128]/70 backdrop-blur-xl overflow-hidden rounded-2xl transition-all duration-300 hover:border-[#4F8CFF]/60 hover:shadow-[0_15px_35px_rgba(79,140,255,0.2)]"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {/* Soft Ambient Spotlight Glow */}
      <motion.div
        className="pointer-events-none absolute -inset-px opacity-0 transition duration-300 group-hover:opacity-100"
        style={{
          background: useMotionTemplate`
            radial-gradient(
              550px circle at ${mouseX}px ${mouseY}px,
              rgba(79, 140, 255, 0.18),
              transparent 80%
            )
          `,
        }}
      />
      
      <div className="relative flex flex-col h-full p-6 sm:p-8">
        {/* Header */}
        <div className="flex justify-between items-start mb-6">
          <div className="p-3 bg-[#4F8CFF]/10 rounded-xl border border-[#4F8CFF]/20 text-[#6EE7F9] group-hover:bg-[#4F8CFF]/20 transition-colors">
            {index === 0 ? <Flame className="w-5 h-5 text-[#4F8CFF]" /> : <Brain className="w-5 h-5 text-[#7B61FF]" />}
          </div>
          <div className="flex gap-2">
            {project.link && project.link !== '#' && (
              <a href={project.link} target="_blank" rel="noopener noreferrer" className="p-2 text-gray-400 hover:text-white transition-colors" aria-label="Live Demo">
                <ExternalLink size={18} />
              </a>
            )}
            <a href={project.github || '#'} target="_blank" rel="noopener noreferrer" className="p-2 text-gray-400 hover:text-white transition-colors" aria-label="Github Repo">
              <Github size={18} />
            </a>
          </div>
        </div>

        {/* Title */}
        <h3 className="text-xl sm:text-2xl font-bold text-white mb-4 group-hover:text-[#6EE7F9] transition-colors leading-snug">
          {project.title}
        </h3>

        {/* Key Info Breakdown */}
        <div className="space-y-3 mb-6 text-sm">
          <div>
            <span className="text-[#4F8CFF] font-semibold font-mono text-xs uppercase tracking-wider block mb-0.5">Problem</span>
            <p className="text-gray-300 leading-relaxed">{project.problem}</p>
          </div>

          <div>
            <span className="text-[#7B61FF] font-semibold font-mono text-xs uppercase tracking-wider block mb-0.5">Idea</span>
            <p className="text-gray-300 leading-relaxed">{project.idea}</p>
          </div>

          <div className="p-3 bg-white/5 rounded-xl border border-white/5 group-hover:border-white/10 transition-colors">
            <span className="text-[#6EE7F9] font-semibold font-mono text-xs uppercase tracking-wider block mb-0.5">Impact & Outcome</span>
            <p className="text-gray-200 font-medium">{project.impact}</p>
          </div>

          <div>
            <span className="text-gray-400 font-semibold font-mono text-xs uppercase tracking-wider block mb-0.5">Key Learning</span>
            <p className="text-gray-400 text-xs italic">{project.learning}</p>
          </div>
        </div>

        {/* Footer: Tech Badges */}
        <div className="mt-auto pt-6 border-t border-white/10 flex flex-col gap-4">
          <div className="flex flex-wrap gap-2">
            {project.techStack.map((tech, i) => (
              <span 
                key={i} 
                className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-mono bg-[#4F8CFF]/10 text-[#6EE7F9] border border-[#4F8CFF]/20 group-hover:border-[#4F8CFF]/40 transition-colors"
              >
                {tech}
              </span>
            ))}
          </div>

          {project.github && (
            <a 
              href={project.github} 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 w-full py-2.5 bg-white/5 hover:bg-[#4F8CFF]/20 text-white text-xs font-mono rounded-xl border border-white/10 hover:border-[#4F8CFF]/50 transition-all group-hover:translate-x-0.5"
            >
              <span>Explore Implementation</span>
              <ArrowUpRight size={14} />
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export const ProjectShowcase = () => {
  const projects: Project[] = [
    {
      title: "AgniShakti — AI Wildfire Detection System",
      problem: "Early-stage wildfires spread undetected in remote areas within seconds, overwhelming manual surveillance.",
      idea: "Real-time edge vision system utilizing custom YOLOv11x models to detect fire & smoke snapshots instantaneously.",
      impact: "Won 2nd Place at Code Kalari (IIIT Kottayam, ₹50,000) with mAP ≥ 0.85 accuracy and sub-5s automated alert dispatch.",
      learning: "Mastered real-time edge AI inference, custom dataset annotation, and low-latency alert pipelines under 24h hackathon pressure.",
      techStack: ["AI", "YOLOv11x", "Computer Vision", "OpenCV", "Deep Learning", "Python"],
      github: "https://github.com/hardik951"
    },
    {
      title: "Calmana — AI Behavioral Wellness Platform",
      problem: "Fluctuating stress and mood shifts are hard to quantify and track objectively over time.",
      idea: "Behavioral wellness platform using machine learning to predict stress patterns and provide real-time emotional tracking.",
      impact: "Validated product-market fit across 30+ participants and deployed cross-platform React tracking interface.",
      learning: "Gained hands-on experience in behavioral data modeling, user validation surveys, and scalable REST architectures.",
      techStack: ["Artificial Intelligence", "Machine Learning", "TensorFlow", "React Native", "MongoDB", "Python"],
      github: "https://github.com/hardik951"
    }
  ];

  return (
    <section className="relative min-h-screen bg-[#050816] py-24 px-4 sm:px-6 overflow-hidden">
      <div className="relative max-w-7xl mx-auto z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <Parallax speed={-3}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#4F8CFF]/10 border border-[#4F8CFF]/20 text-[#6EE7F9] text-xs font-mono mb-4">
                <Sparkles className="w-3.5 h-3.5 text-[#4F8CFF]" />
                <span>Selected Systems</span>
              </div>
              <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-4 text-white tracking-tight">
                Featured <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#4F8CFF] to-[#6EE7F9]">Projects</span>
              </h2>
              <p className="text-gray-400 text-base sm:text-lg max-w-xl mx-auto font-normal">
                Applying artificial intelligence and computer vision to real-world challenges.
              </p>
            </motion.div>
          </Parallax>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {projects.map((project, index) => (
            <ProjectCard key={index} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};