import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

interface BootSequenceProps {
  onComplete: () => void;
}

export const BootSequence = ({ onComplete }: BootSequenceProps) => {
  const [currentStep, setCurrentStep] = useState(0);

  useEffect(() => {
    const visited = sessionStorage.getItem('visited');
    if (visited === 'true') {
      onComplete();
      return;
    }
    sessionStorage.setItem('visited', 'true');
  }, [onComplete]);

  const bootSteps = [
    "INITIALIZING AI RESEARCH ENVIRONMENT v2.5...",
    "LOADING PROFILE: HARDIK SAHNI",
    "COMPILING COMPUTER VISION MODULES [||||      ] 40%",
    "COMPILING DEEP LEARNING PIPELINES [||||||    ] 60%", 
    "OPTIMIZING EDGE INFERENCE ENGINE  [||||||||  ] 80%",
    "VERIFYING NEURAL MODEL GRAPH      [||||||||||] 100%",
    "SYSTEM READY. LAUNCHING PORTFOLIO."
  ];

  useEffect(() => {
    if (currentStep < bootSteps.length) {
      const timer = setTimeout(() => {
        setCurrentStep(prev => prev + 1);
      }, currentStep === 0 ? 200 : 150);
      return () => clearTimeout(timer);
    } else {
      const completeTimer = setTimeout(() => {
        onComplete();
      }, 250);
      return () => clearTimeout(completeTimer);
    }
  }, [currentStep, bootSteps.length, onComplete]);

  useEffect(() => {
    function handler(e: KeyboardEvent) {
      if (e.key === 'Enter' || e.code === 'Space' || e.key === 'Escape') {
        onComplete();
      }
    }
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [onComplete]);

  return (
    <motion.div 
      className="fixed inset-0 bg-[#050816] flex items-center justify-center z-50 px-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <div className="max-w-xl w-full">
        {/* Clean Glass Modal */}
        <motion.div 
          className="border border-[#4F8CFF]/30 bg-[#0B1128]/80 backdrop-blur-xl rounded-2xl p-6 sm:p-8 shadow-[0_0_50px_rgba(79,140,255,0.15)]"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.4 }}
        >
          <div className="flex items-center gap-2 mb-6 pb-4 border-b border-white/10">
            <div className="w-2.5 h-2.5 rounded-full bg-[#4F8CFF] animate-pulse" />
            <span className="text-xs font-mono text-[#6EE7F9] tracking-wider">
              AI_RESEARCH_ENV // HARDIK_SAHNI
            </span>
          </div>
          
          <div className="min-h-[220px] font-mono text-xs sm:text-sm space-y-2">
            {bootSteps.slice(0, currentStep).map((step, index) => (
              <div 
                key={index}
                className="text-gray-200 flex items-center gap-2"
              >
                <span className="text-[#4F8CFF]">&gt;</span>
                <span>{step}</span>
              </div>
            ))}
          </div>

          {/* Progress bar */}
          <div className="mt-6 pt-4 border-t border-white/10">
            <div className="w-full h-1 bg-white/10 rounded-full overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-[#4F8CFF] via-[#7B61FF] to-[#6EE7F9] transition-all duration-300 ease-out"
                style={{ width: `${(currentStep / bootSteps.length) * 100}%` }}
              />
            </div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
};