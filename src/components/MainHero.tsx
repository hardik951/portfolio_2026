import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight, ChevronDown } from 'lucide-react';

export const MainHero = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { scrollY } = useScroll();

  // Subtle Parallax scale on scroll
  const scale = useTransform(scrollY, [0, 800], [1, 1.02]);

  // Three.js Neural Network Canvas Background
  useEffect(() => {
    if (!canvasRef.current) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({
      canvas: canvasRef.current,
      antialias: true,
      alpha: true
    });
    
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    const count = 130;
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);

    const c1 = new THREE.Color('#4F8CFF');
    const c2 = new THREE.Color('#7B61FF');
    const c3 = new THREE.Color('#6EE7F9');

    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 10;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 10;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 6;

      const rand = Math.random();
      const col = rand < 0.5 ? c1 : rand < 0.85 ? c2 : c3;
      colors[i * 3] = col.r;
      colors[i * 3 + 1] = col.g;
      colors[i * 3 + 2] = col.b;
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const material = new THREE.PointsMaterial({
      size: 0.04,
      vertexColors: true,
      transparent: true,
      opacity: 0.55,
    });

    const particles = new THREE.Points(geometry, material);
    scene.add(particles);

    // Neural mesh connection lines
    const lineMat = new THREE.LineBasicMaterial({
      color: 0x4F8CFF,
      transparent: true,
      opacity: 0.09,
    });

    const lineGeo = new THREE.BufferGeometry();
    const linePositions: number[] = [];

    for (let i = 0; i < count; i++) {
      for (let j = i + 1; j < count; j++) {
        const dx = positions[i * 3] - positions[j * 3];
        const dy = positions[i * 3 + 1] - positions[j * 3 + 1];
        const dz = positions[i * 3 + 2] - positions[j * 3 + 2];
        const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);

        if (dist < 1.7) {
          linePositions.push(
            positions[i * 3], positions[i * 3 + 1], positions[i * 3 + 2],
            positions[j * 3], positions[j * 3 + 1], positions[j * 3 + 2]
          );
        }
      }
    }

    lineGeo.setAttribute('position', new THREE.Float32BufferAttribute(linePositions, 3));
    const lines = new THREE.LineSegments(lineGeo, lineMat);
    scene.add(lines);

    camera.position.z = 3.6;

    let animId: number;
    let clock = new THREE.Clock();

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const elapsedTime = clock.getElapsedTime();

      particles.rotation.y = elapsedTime * 0.025;
      particles.rotation.x = Math.sin(elapsedTime * 0.015) * 0.04;
      lines.rotation.y = elapsedTime * 0.025;
      lines.rotation.x = Math.sin(elapsedTime * 0.015) * 0.04;

      renderer.render(scene, camera);
    };

    animate();

    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
      scene.remove(particles);
      scene.remove(lines);
      geometry.dispose();
      material.dispose();
      lineGeo.dispose();
      lineMat.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div 
      ref={containerRef} 
      className="relative min-h-screen bg-[#050816] overflow-hidden flex flex-col justify-between pt-24 md:pt-32 pb-16 px-6 lg:px-16"
    >
      {/* Background Neural Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none z-0 opacity-80" />

      {/* Main Content Area - Refined Typography & Balanced Hierarchy */}
      <motion.div 
        className="relative z-10 my-auto max-w-3xl w-full text-left"
        style={{ scale }}
      >
        {/* Name (Refined proportionally by ~25%) */}
        <motion.h1
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white mb-4 leading-[1.08]"
        >
          Hardik{' '}
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#4F8CFF] via-[#7B61FF] to-[#6EE7F9]">
            Sahni
          </span>
        </motion.h1>

        {/* Headline */}
        <motion.h2
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="text-base sm:text-lg md:text-xl text-[#6EE7F9] font-mono tracking-tight mb-5 font-medium"
        >
          Software Engineer • AI Builder • Lifelong Learner
        </motion.h2>

        {/* Short Introduction */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25 }}
          className="text-gray-300 text-base sm:text-lg max-w-xl leading-relaxed font-normal mb-8"
        >
          Building software and intelligent systems with curiosity, consistency, and purpose.
        </motion.p>

        {/* Primary CTAs */}
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.35 }}
          className="flex flex-col sm:flex-row items-center sm:items-start gap-3.5"
        >
          {/* View Resume */}
          <a
            href="https://drive.google.com/file/d/1S0SXVHHDmbBWeSTXlK5NMDEG6L2s-sbD/view?usp=sharing"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto px-7 py-3 rounded-xl font-medium text-sm text-white bg-[#4F8CFF] hover:bg-[#3B7BFF] border border-[#4F8CFF] flex items-center justify-center gap-2 transition-all duration-200 shadow-md hover:shadow-[0_0_25px_rgba(79,140,255,0.4)] active:scale-[0.98] group"
          >
            <span>View Resume</span>
            <ArrowUpRight className="w-4 h-4 text-white transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>

          {/* View Projects */}
          <a
            href="#projects"
            className="w-full sm:w-auto px-7 py-3 rounded-xl font-medium text-sm text-gray-200 hover:text-white bg-white/5 hover:bg-white/10 border border-white/15 hover:border-white/30 backdrop-blur-sm flex items-center justify-center gap-2 transition-all duration-200 active:scale-[0.98]"
          >
            <span>View Projects</span>
          </a>
        </motion.div>
      </motion.div>

      {/* Subtle Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.5 }}
        className="relative z-10 text-left mt-8"
      >
        <a 
          href="#skills" 
          className="inline-flex items-center gap-2 text-xs font-mono text-gray-400 hover:text-white transition-colors group"
        >
          <span className="tracking-widest uppercase text-[10px]">Scroll to Explore</span>
          <ChevronDown className="w-4 h-4 text-gray-500 group-hover:text-white animate-bounce transition-colors" />
        </a>
      </motion.div>
    </div>
  );
};
