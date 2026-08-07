import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { HiBadgeCheck } from 'react-icons/hi';
import { ChevronDown, ExternalLink } from 'lucide-react';

interface ExpandableInternshipCardProps {
  title?: string;
  organization?: string;
  dateRange?: string;
  contributions?: string[];
  techStack?: string[];
  index?: number;
}

const DEFAULT_CONTRIBUTIONS = [
  'Built and experimented with AI/ML models for healthcare applications.',
  'Developed OCR pipeline using PaddleOCR and TrOCR for prescription digitization.',
  'Implemented RAG with SentenceTransformers for medical query responses.',
];

const DEFAULT_TECH_STACK = ['Python', 'React', 'TensorFlow', 'Flask', 'AI/ML'];

export const ExpandableInternshipCard: React.FC<ExpandableInternshipCardProps> = ({
  title = 'AI/Software Intern',
  organization = 'Niramaya Health',
  dateRange = '17/01/2025 – 14/09/2025',
  contributions = DEFAULT_CONTRIBUTIONS,
  techStack = DEFAULT_TECH_STACK,
  index = 0,
}) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const certLinks: Record<string, string> = {
    'Niramaya Health': 'https://drive.google.com/file/d/1XPd7dv-5HnnDJ-qxP92bBGHLL5ZcTnfL/view?usp=sharing',
    'Phoenix Global': 'https://drive.google.com/file/d/1Hc6r0Sx1ZfWPgFOHipjNEI4bJrFCzVge/view?usp=sharing',
    'Skill First Labs': 'https://drive.google.com/file/d/1y6_B9Bw6wZpb308hTeDko7KUvo0eI4P4/view?usp=sharing'
  };

  const certificateLink = certLinks[organization];

  // Alternating slide animation: Even -> Slide in from Left, Odd -> Slide in from Right
  const isEven = index % 2 === 0;

  return (
    <motion.div 
      className="max-w-3xl mx-auto w-full relative z-10"
      initial={{ opacity: 0, x: isEven ? -40 : 40 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6, delay: index * 0.15, ease: [0.16, 1, 0.3, 1] }}
      viewport={{ once: true }}
    >
      <div
        className={`relative rounded-2xl cursor-pointer overflow-hidden bg-[#0B1128]/70 backdrop-blur-xl border transition-all duration-300 group ${
          isExpanded ? 'border-[#4F8CFF]/60 shadow-[0_8px_32px_rgba(79,140,255,0.2)]' : 'border-white/12 hover:border-[#4F8CFF]/50 hover:shadow-[0_4px_20px_rgba(79,140,255,0.1)]'
        }`}
        onClick={() => setIsExpanded((s) => !s)}
        aria-expanded={isExpanded}
      >
        {/* Header */}
        <div className="relative p-6 sm:p-7 flex items-start justify-between gap-4">
          <div className="flex-1">
            <div className="flex flex-wrap items-center gap-2 mb-1">
              <h3 className="text-lg sm:text-xl font-bold text-white group-hover:text-[#6EE7F9] transition-colors">
                {title}
              </h3>
              <span className="text-gray-500 hidden sm:inline">•</span>
              <span className="text-[#4F8CFF] font-medium text-base">{organization}</span>
            </div>

            <div className="flex items-center gap-3 mt-2">
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#4F8CFF]/15 border border-[#4F8CFF]/30 text-[#6EE7F9] text-[11px] font-mono">
                Verified Experience
              </span>
              <span className="text-xs font-mono text-gray-400">{dateRange}</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {certificateLink && (
              <a
                href={certificateLink}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="group/cert inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#4F8CFF]/10 border border-[#4F8CFF]/30 text-[#6EE7F9] text-xs font-mono hover:bg-[#4F8CFF]/20 hover:border-[#4F8CFF]/60 transition-all"
              >
                <HiBadgeCheck className="w-4 h-4 text-[#4F8CFF]" />
                <span className="hidden sm:inline">Certificate</span>
                <ExternalLink className="w-3 h-3 text-gray-400 group-hover/cert:text-white" />
              </a>
            )}

            <div className="flex items-center gap-1.5 text-xs font-mono text-gray-400">
              <span className="hidden sm:inline">{isExpanded ? 'Collapse' : 'Details'}</span>
              <div className={`p-1.5 rounded-lg transition-transform duration-300 ${isExpanded ? 'rotate-180 bg-[#4F8CFF]/20 text-[#6EE7F9]' : 'text-[#4F8CFF]'}`}>
                <ChevronDown className="w-4 h-4" />
              </div>
            </div>
          </div>
        </div>

        {/* Expandable content */}
        <div
          className={`transition-[max-height,opacity,padding] duration-500 ease-out px-6 sm:px-7 ${
            isExpanded ? 'pb-7 pt-0 opacity-100' : 'pb-0 pt-0 opacity-0'
          }`}
          style={{ maxHeight: isExpanded ? 600 : 0 }}
        >
          <div className="border-t border-white/10 pt-4">
            <ul className="space-y-3">
              {contributions.map((c, i) => (
                <li key={i} className="flex items-start gap-2.5 text-sm text-gray-300 leading-relaxed">
                  <span className="text-[#4F8CFF] font-mono font-bold select-none mt-0.5">•</span>
                  <span>{c}</span>
                </li>
              ))}
            </ul>

            {techStack && techStack.length > 0 && (
              <div className="mt-5 pt-4 border-t border-white/5">
                <div className="flex flex-wrap gap-1.5">
                  {techStack.map((tech, i) => (
                    <span 
                      key={i}
                      className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-mono bg-white/5 border border-white/10 text-gray-300 hover:border-[#4F8CFF]/30 hover:text-white transition-colors"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
};
