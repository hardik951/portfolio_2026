import { HolographicCard } from './HolographicCard';
import { Sparkles, Compass, Lightbulb, Hammer, TrendingUp } from 'lucide-react';

const pillars = [
  {
    title: 'Curiosity',
    desc: 'Driven to understand how intelligent systems solve complex visual problems.',
    icon: Compass,
    color: '#4F8CFF',
  },
  {
    title: 'Experimentation',
    desc: 'Testing hypotheses through rapid prototyping, model iteration, and research.',
    icon: Lightbulb,
    color: '#7B61FF',
  },
  {
    title: 'Building',
    desc: 'Translating research models into reliable end-to-end edge and web applications.',
    icon: Hammer,
    color: '#6EE7F9',
  },
  {
    title: 'Growth',
    desc: 'Consistency across hackathons, research labs, and academic excellence.',
    icon: TrendingUp,
    color: '#4F8CFF',
  },
];

export const AboutDossier = () => {
  return (
    <section className="py-20 relative bg-[#050816]">
      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-14 px-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#4F8CFF]/10 border border-[#4F8CFF]/20 text-[#6EE7F9] text-xs font-mono mb-3">
            <Sparkles className="w-3 h-3 text-[#4F8CFF]" />
            <span>Story & Mindset</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight mb-4">
            Curiosity in <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#4F8CFF] to-[#6EE7F9]">Action</span>
          </h2>
          <p className="text-base sm:text-lg text-gray-400 max-w-xl mx-auto font-normal">
            Building intelligent technology with consistency, curiosity, and research.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Authentic Story Card */}
          <div className="lg:col-span-7">
            <HolographicCard className="p-8 sm:p-10 h-full flex flex-col justify-between bg-[#0B1128]/70 border-white/10 rounded-2xl">
              <div className="space-y-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#4F8CFF]/10 border border-[#4F8CFF]/30 flex items-center justify-center text-[#4F8CFF] font-bold text-lg">
                    H
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-white">Hardik Sahni</h3>
                    <p className="text-xs font-mono text-[#6EE7F9]">AI & Computer Vision Researcher</p>
                  </div>
                </div>

                <div className="space-y-4 text-gray-300 text-sm sm:text-base leading-relaxed">
                  <p>
                    I didn't start coding to memorize syntax—I started because I was deeply curious about how machines perceive the world.
                  </p>
                  <p>
                    From detecting micro-expressions to building real-time wildfire vision alerts under hackathon pressure, I view AI research as continuous experimentation.
                  </p>
                  <p>
                    For me, building intelligent systems isn't just an engineering task. It's about turning curiosity into technology that creates measurable impact.
                  </p>
                </div>
              </div>

              {/* Stat Pill */}
              <div className="mt-8 pt-6 border-t border-white/10 flex items-center justify-between">
                <div>
                  <span className="text-2xl sm:text-3xl font-bold text-white">9.79</span>
                  <span className="text-xs font-mono text-gray-400 ml-2">CGPA Consistency</span>
                </div>
                <div className="text-xs font-mono text-[#6EE7F9] bg-[#4F8CFF]/10 px-3 py-1.5 rounded-full border border-[#4F8CFF]/20">
                  Continuous Improvement
                </div>
              </div>
            </HolographicCard>
          </div>

          {/* Pillars Grid */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
            {pillars.map((pillar) => (
              <HolographicCard 
                key={pillar.title}
                className="p-6 bg-[#0B1128]/60 border-white/10 rounded-2xl flex items-start gap-4 hover:border-[#4F8CFF]/40 transition-all duration-300"
              >
                <div 
                  className="p-3 rounded-xl flex-shrink-0"
                  style={{
                    backgroundColor: `${pillar.color}15`,
                    border: `1px solid ${pillar.color}30`,
                  }}
                >
                  <pillar.icon style={{ color: pillar.color }} size={22} />
                </div>
                <div>
                  <h4 className="text-base font-semibold text-white mb-1">{pillar.title}</h4>
                  <p className="text-xs sm:text-sm text-gray-400 leading-snug">{pillar.desc}</p>
                </div>
              </HolographicCard>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};