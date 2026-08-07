import React, { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { useSpring } from 'framer-motion';

interface NavLinkProps {
  href: string;
  children: React.ReactNode;
  onClick?: (e: React.MouseEvent) => void;
}

const NavLink = ({ href, children, onClick }: NavLinkProps) => {
  const [isHovered, setIsHovered] = useState(false);
  const scale = useSpring(1, { stiffness: 300, damping: 30 });
  
  return (
    <motion.a
      href={href}
      onClick={onClick}
      className="relative px-6 py-2 text-lg group"
      onHoverStart={() => {
        setIsHovered(true);
        scale.set(1.05);
      }}
      onHoverEnd={() => {
        setIsHovered(false);
        scale.set(1);
      }}
      style={{ scale }}
    >
      <span className="relative z-10 text-gray-300 group-hover:text-white font-mono transition-colors">
        {children}
      </span>
      
      {/* Soft Glow */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-[#4F8CFF]/20 via-[#7B61FF]/20 to-[#6EE7F9]/20 rounded-xl -z-10"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{
          opacity: isHovered ? 1 : 0,
          scale: isHovered ? 1 : 0.9,
        }}
        transition={{ duration: 0.2 }}
      />
    </motion.a>
  );
};

const MENU_ITEMS = [
  { 
    href: "#intro", 
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ), 
    label: "OVERVIEW" 
  },
  { 
    href: "#skills", 
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
      </svg>
    ), 
    label: "SKILLS" 
  },
  { 
    href: "#internship", 
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ), 
    label: "EXPERIENCE" 
  },
  { 
    href: "#projects", 
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
      </svg>
    ), 
    label: "PROJECTS" 
  },
  { 
    href: "#achievements", 
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
      </svg>
    ), 
    label: "MILESTONES" 
  },
  {
    href: "#contact",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
    label: "CONNECT"
  }
];

export const HolographicNav = () => {
  const [activeSection, setActiveSection] = useState("intro");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { scrollY } = useScroll();
  const navOpacity = useTransform(scrollY, [0, 100], [0.8, 1]);
  const navBlur = useTransform(scrollY, [0, 100], [8, 16]);
  const navListRef = useRef<HTMLDivElement | null>(null);

  const scrollToSection = (sectionId: string) => {
    const element = document.querySelector(sectionId);
    if (element) {
      window.scrollTo({
        top: element.getBoundingClientRect().top + window.scrollY,
        behavior: 'smooth'
      });
    }
  };

  useEffect(() => {
    const options = {
      rootMargin: '-35% 0px -35% 0px',
      threshold: Array.from({ length: 100 }, (_, i) => i / 100)
    };

    const handleIntersect = (entries: IntersectionObserverEntry[]) => {
      const intersectingEntries = entries.filter(entry => entry.isIntersecting);
      
      if (intersectingEntries.length > 0) {
        const mostVisible = intersectingEntries.reduce((prev, current) => {
          const prevRect = prev.boundingClientRect;
          const currentRect = current.boundingClientRect;
          
          const viewportCenter = window.innerHeight / 2;
          const prevDistanceToCenter = Math.abs((prevRect.top + prevRect.bottom) / 2 - viewportCenter);
          const currentDistanceToCenter = Math.abs((currentRect.top + currentRect.bottom) / 2 - viewportCenter);
          
          const prevScore = prev.intersectionRatio * (1 - prevDistanceToCenter / window.innerHeight);
          const currentScore = current.intersectionRatio * (1 - currentDistanceToCenter / window.innerHeight);
          
          return currentScore > prevScore ? current : prev;
        });

        setActiveSection(mostVisible.target.id);
      }
    };

    const observer = new IntersectionObserver(handleIntersect, options);
    
    MENU_ITEMS.forEach(item => {
      const sectionId = item.href.replace('#', '');
      const element = document.getElementById(sectionId);
      if (element) {
        observer.observe(element);
      }
    });

    return () => observer.disconnect();
  }, []);

  return (
    <>
      {/* Mobile Top Navbar */}
      <motion.nav
        className="fixed top-0 left-0 right-0 md:hidden bg-[#050816]/90 backdrop-blur-md border-b border-white/10 z-50 px-4 py-3 flex items-center justify-between"
      >
        <div className="text-lg font-bold bg-gradient-to-r from-[#4F8CFF] to-[#6EE7F9] bg-clip-text text-transparent">
          Hardik Sahni
        </div>
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="p-2 text-[#4F8CFF] hover:text-[#6EE7F9] transition-colors"
          aria-label="Toggle menu"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {isMobileMenuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </motion.nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-40 md:hidden bg-[#050816] px-6 py-20 overflow-y-auto"
          >
            <div className="space-y-4">
              {MENU_ITEMS.map((item) => {
                const isActive = activeSection === item.href.replace('#', '');
                return (
                  <motion.a
                    key={item.href}
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(item.href);
                      setIsMobileMenuOpen(false);
                    }}
                    className={`block p-4 rounded-xl border transition-all ${
                      isActive
                        ? 'bg-[#4F8CFF]/15 border-[#4F8CFF]/50 text-white'
                        : 'border-white/10 text-gray-400 hover:border-[#4F8CFF]/30 hover:text-white'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className={isActive ? 'text-[#4F8CFF]' : 'text-gray-500'}>
                        {item.icon}
                      </span>
                      <span className="font-mono text-base tracking-wide">{item.label}</span>
                    </div>
                  </motion.a>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Desktop Sidebar */}
      <motion.nav
        className="hidden md:flex fixed right-0 top-0 bottom-0 w-64 bg-[#0B1128]/60 backdrop-blur-xl border-l border-white/10 z-50 flex-col overflow-auto"
      >
        <div className="p-6 border-b border-white/10">
          <div className="text-xl font-bold bg-gradient-to-r from-[#4F8CFF] via-[#7B61FF] to-[#6EE7F9] bg-clip-text text-transparent">
            Hardik Sahni
          </div>
        </div>

        <div className="flex-1 py-8 overflow-auto min-h-0">
          <div ref={navListRef} className="flex flex-col px-4 space-y-2">
            {MENU_ITEMS.map((item) => {
              const isActive = activeSection === item.href.replace('#', '');
              return (
                <motion.div
                  key={item.href}
                  data-section={item.href.replace('#', '')}
                  className="relative"
                  whileHover={{ x: 4 }}
                  transition={{ duration: 0.2 }}
                >
                  <NavLink
                    href={item.href}
                    onClick={(e: React.MouseEvent) => {
                      e.preventDefault();
                      scrollToSection(item.href);
                    }}
                  >
                    <div className={`
                      flex items-center gap-3 p-3 rounded-xl transition-all duration-300
                      ${isActive 
                        ? 'bg-[#4F8CFF]/15 border border-[#4F8CFF]/40 text-white shadow-[0_0_20px_rgba(79,140,255,0.2)]' 
                        : 'text-gray-400 hover:text-white hover:bg-white/5 border border-transparent'
                      }
                    `}>
                      <span className={isActive ? 'text-[#4F8CFF]' : 'text-gray-500'}>
                        {item.icon}
                      </span>
                      <span className="font-mono text-xs tracking-wider">
                        {item.label}
                      </span>
                    </div>
                  </NavLink>

                  {isActive && (
                    <motion.div
                      className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 rounded-r-full bg-[#4F8CFF]"
                      layoutId="activeSection"
                      style={{
                        boxShadow: '0 0 12px #4F8CFF'
                      }}
                    />
                  )}
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Footer Links */}
        <div className="p-6 border-t border-white/10">
          <div className="flex items-center justify-around">
            <a href="https://github.com/hardik951" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-[#4F8CFF] transition-colors text-xs font-mono">
              GitHub
            </a>
            <span className="text-gray-600">•</span>
            <a href="https://linkedin.com/in/hardik--sahni" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-[#7B61FF] transition-colors text-xs font-mono">
              LinkedIn
            </a>
          </div>
        </div>
      </motion.nav>
    </>
  );
};

