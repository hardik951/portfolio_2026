import React, { useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

interface HologramAvatarProps {
  src: string;
  alt?: string;
}

export const HologramAvatar: React.FC<HologramAvatarProps> = ({ src, alt = "Hardik Sahni" }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  // Subtle 3D Tilt Effect
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [6, -6]), { damping: 25, stiffness: 150 });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-6, 6]), { damping: 25, stiffness: 150 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
    setIsHovered(false);
  };

  return (
    <div className="relative w-full max-w-[340px] sm:max-w-[360px] mx-auto">
      {/* Soft Ambient Backdrop Glow */}
      <div 
        aria-hidden
        className="absolute inset-0 rounded-[2.5rem] pointer-events-none transition-all duration-700 blur-2xl"
        style={{
          background: isHovered 
            ? 'radial-gradient(circle, rgba(79, 140, 255, 0.25) 0%, rgba(123, 97, 255, 0.15) 50%, transparent 70%)'
            : 'radial-gradient(circle, rgba(79, 140, 255, 0.15) 0%, transparent 70%)',
        }}
      />

      {/* Single Minimal Orbit Ring */}
      <svg 
        className="absolute inset-[-14px] w-[calc(100%+28px)] h-[calc(100%+28px)] pointer-events-none animate-[orbit-rotate_40s_linear_infinite]"
        viewBox="0 0 100 100"
      >
        <circle
          cx="50"
          cy="50"
          r="48"
          fill="none"
          stroke="url(#minimalOrbitGradient)"
          strokeWidth="0.5"
          strokeDasharray="6 12"
        />
        <defs>
          <linearGradient id="minimalOrbitGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#4F8CFF" stopOpacity="0.6" />
            <stop offset="50%" stopColor="#7B61FF" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#6EE7F9" stopOpacity="0.6" />
          </linearGradient>
        </defs>
      </svg>

      {/* Clean 3D Card */}
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
        }}
        initial={{ opacity: 0, scale: 0.95, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="relative w-full aspect-[3/4] rounded-[2rem] overflow-hidden bg-[#070C1E] border border-white/10 shadow-2xl transition-all duration-500 hover:border-white/20"
      >
        <img 
          src={src} 
          alt={alt} 
          className="w-full h-full object-cover object-top transition-transform duration-700 filter contrast-[1.03] brightness-95 group-hover:scale-105" 
        />
        
        {/* Soft Vignette Gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#050816]/80 via-transparent to-transparent pointer-events-none" />
      </motion.div>
    </div>
  );
};
