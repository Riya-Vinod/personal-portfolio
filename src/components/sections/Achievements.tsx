import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Award } from 'lucide-react';

const achievements = [
  {
    title: 'AWS ML Foundations',
    issuer: 'Amazon Web Services',
    year: '2024',
    color: '#ff9900',
    icon: '☁️',
    description: 'Machine Learning foundations certification covering core AWS AI/ML services.',
  },
  {
    title: 'MongoDB University',
    issuer: 'MongoDB',
    year: '2024',
    color: '#00ed64',
    icon: '🍃',
    description: 'Database design and development certification from MongoDB University.',
  },
  {
    title: 'IBM Z-Day 2025',
    issuer: 'IBM',
    year: '2025',
    color: '#0f62fe',
    icon: '💻',
    description: 'Participated and certified at IBM Z-Day 2025 enterprise technology summit.',
  },
  {
    title: 'AI & Python Fundamentals',
    issuer: 'Infosys Springboard',
    year: '2024',
    color: '#007cc3',
    icon: '🤖',
    description: 'Comprehensive AI and Python programming foundations from Infosys Springboard.',
  },
  {
    title: 'Azure ML Fundamentals',
    issuer: 'Microsoft Azure',
    year: '2024',
    color: '#0078d4',
    icon: '⚡',
    description: 'Microsoft Azure Machine Learning fundamentals and cloud AI services.',
  },
];

const Achievements: React.FC = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="achievements" className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 grid-pattern opacity-20" />
      <div className="absolute bottom-0 right-0 w-96 h-96 rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(139,92,246,0.08) 0%, transparent 70%)' }} />

      <div className="relative z-10 max-w-7xl mx-auto" ref={ref}>
        <motion.div className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.7 }}>
          <span className="font-mono text-neon-cyan text-sm tracking-widest uppercase">05 / Achievements</span>
          <h2 className="section-title mt-3">Certifications</h2>
          <div className="w-20 h-0.5 mx-auto rounded-full mt-4" style={{ background: 'linear-gradient(90deg, #00f5ff, #8b5cf6)' }} />
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {achievements.map((cert, i) => (
            <motion.div
              key={cert.title}
              className="relative group card-glass overflow-hidden hoverable perspective-1000"
              style={{ border: `1px solid ${cert.color}25` }}
              initial={{ opacity: 0, y: 50, rotateX: 15 }}
              animate={isInView ? { opacity: 1, y: 0, rotateX: 0 } : {}}
              transition={{ duration: 0.7, delay: i * 0.12 }}
              whileHover={{
                y: -6,
                borderColor: cert.color + '60',
                boxShadow: `0 20px 40px ${cert.color}20, 0 0 60px ${cert.color}10`,
              }}
            >
              {/* Holographic shimmer overlay */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{
                  background: `linear-gradient(135deg, ${cert.color}08 0%, transparent 50%, ${cert.color}05 100%)`,
                }} />

              {/* Top accent line */}
              <div className="absolute top-0 left-0 right-0 h-0.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{ background: `linear-gradient(90deg, transparent, ${cert.color}, transparent)` }} />

              {/* Corner dots */}
              <div className="absolute top-3 right-3 w-1.5 h-1.5 rounded-full opacity-40"
                style={{ background: cert.color }} />
              <div className="absolute top-3 right-6 w-1 h-1 rounded-full opacity-20"
                style={{ background: cert.color }} />

              <div className="flex items-start gap-4">
                {/* Icon */}
                <motion.div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl flex-shrink-0"
                  style={{ background: `${cert.color}15`, border: `1px solid ${cert.color}30` }}
                  whileHover={{ rotate: [0, -5, 5, 0] }}
                  transition={{ duration: 0.5 }}
                >
                  {cert.icon}
                </motion.div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <Award size={10} style={{ color: cert.color }} />
                    <span className="font-mono text-xs" style={{ color: cert.color }}>{cert.year}</span>
                  </div>
                  <h3 className="font-display font-bold text-white text-sm leading-tight mb-1">{cert.title}</h3>
                  <p className="text-white/40 text-xs font-mono">{cert.issuer}</p>
                </div>
              </div>

              <p className="text-white/50 text-xs leading-relaxed mt-4">{cert.description}</p>

              {/* Verified badge */}
              <div className="mt-4 flex items-center gap-1.5">
                <div className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: cert.color }} />
                <span className="font-mono text-xs text-white/30">Verified Certification</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Achievements;
