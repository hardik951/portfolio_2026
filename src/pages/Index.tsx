import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { MainHero } from "../components/MainHero";
import { ProjectShowcase } from "../components/ProjectShowcase";
import { AchievementShowcase } from "../components/AchievementShowcase";
import { SkillMatrix } from "../components/SkillMatrix";
import { BootSequence } from "../components/BootSequence";
import { CyberGrid } from "../components/CyberGrid";
import { InternshipShowcase } from "../components/InternshipShowcase";
import { HolographicNav } from "../components/HolographicNav";
import { NeuralBridge } from "../components/NeuralBridge";
import RevealOnScroll from "../components/animations/RevealOnScroll";
import { Terminal as TerminalIcon } from "lucide-react";

const IndexPage = () => {
  const [isBooted, setIsBooted] = useState(false);
  const [isTerminalHovered, setIsTerminalHovered] = useState(false);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!isBooted) {
    return <BootSequence onComplete={() => setIsBooted(true)} />;
  }

  return (
    <div className="bg-[#050816] min-h-screen relative text-white">
      <HolographicNav />
      <CyberGrid />
      <div className="relative z-10 pt-16 md:pt-0 pb-20 md:pb-0 w-full md:pr-64 px-4 md:px-0">
        {/* Section 1 */}
        <motion.div
          id="intro"
          data-stacked-section
          className="min-h-screen relative"
          style={{
            y: scrollY * 0.15,
            opacity: Math.max(0, 1 - scrollY / 2000),
          }}
        >
          <MainHero />
        </motion.div>

        <div className="h-20" />

        {/* Section 2 */}
        <RevealOnScroll>
          <motion.div id="skills" data-stacked-section className="relative">
            <SkillMatrix />
          </motion.div>
        </RevealOnScroll>

        <div className="h-20" />

        {/* Section 3 */}
        <RevealOnScroll>
          <motion.div id="internship" data-stacked-section className="relative">
            <InternshipShowcase />
          </motion.div>
        </RevealOnScroll>

        <div className="h-20" />

        {/* Section 4 */}
        <RevealOnScroll>
          <motion.div id="projects" data-stacked-section className="relative">
            <ProjectShowcase />
          </motion.div>
        </RevealOnScroll>

        <div className="h-20" />

        {/* Section 5 */}
        <RevealOnScroll>
          <motion.div id="achievements" data-stacked-section className="relative">
            <AchievementShowcase />
          </motion.div>
        </RevealOnScroll>

        <div className="h-20" />

        {/* Section 6 */}
        <RevealOnScroll>
          <motion.div id="contact" data-stacked-section className="relative">
            <NeuralBridge />
          </motion.div>
        </RevealOnScroll>
      </div>

      {/* Terminal Toggle Button - Top Left */}
      <div className="fixed top-8 left-8 z-50 pointer-events-auto hidden md:block">
        <Link to="/terminal/launch">
          <motion.div
            className="relative"
            onHoverStart={() => setIsTerminalHovered(true)}
            onHoverEnd={() => setIsTerminalHovered(false)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <AnimatePresence>
              {isTerminalHovered && (
                <motion.div
                  className="absolute left-full ml-3 top-1/2 -translate-y-1/2 whitespace-nowrap px-3 py-1.5 bg-[#0B1128]/90 border border-[#4F8CFF]/50 text-[#6EE7F9] text-xs font-mono pointer-events-none rounded-lg shadow-lg"
                  initial={{ x: -10, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  exit={{ x: -10, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  Launch Interactive Terminal
                </motion.div>
              )}
            </AnimatePresence>
            
            <button 
              className={`w-11 h-11 bg-[#0B1128]/80 backdrop-blur-md border rounded-xl flex items-center justify-center transition-all duration-300 ${
                isTerminalHovered 
                  ? 'bg-[#4F8CFF] text-white border-[#4F8CFF] shadow-[0_0_20px_rgba(79,140,255,0.5)]' 
                  : 'border-white/15 text-[#4F8CFF]'
              }`}
              aria-label="Launch Terminal"
            >
              <TerminalIcon className="w-5 h-5" />
            </button>
          </motion.div>
        </Link>
      </div>

      {/* Mobile Terminal Toggle Button */}
      <div className="fixed top-4 right-16 z-50 pointer-events-auto md:hidden">
        <Link to="/terminal/launch">
          <motion.button
            className="w-9 h-9 bg-[#0B1128]/80 backdrop-blur-md border border-[#4F8CFF]/40 text-[#4F8CFF] rounded-lg flex items-center justify-center"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            aria-label="Launch Terminal"
          >
            <TerminalIcon className="w-4 h-4" />
          </motion.button>
        </Link>
      </div>
    </div>
  );
};

export default IndexPage;

