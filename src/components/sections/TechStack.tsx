import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const techGroups = [
  {
    category: 'Languages',
    color: '#00f5ff',
    items: [
      { name: 'Python', icon: '🐍' },
      { name: 'Java', icon: '☕' },
      { name: 'C++', icon: '⚡' },
      { name: 'JavaScript', icon: '🟨' },
    ],
  },
  {
    category: 'Web',
    color: '#8b5cf6',
    items: [
      { name: 'React', icon: '⚛️' },
      { name: 'Node.js', icon: '🟢' },
      { name: 'Express', icon: '🚀' },
      { name: 'Bootstrap', icon: '🅱️' },
      { name: 'HTML/CSS', icon: '🌐' },
    ],
  },
  {
    category: 'Databases',
    color: '#0ea5e9',
    items: [
      { name: 'MongoDB', icon: '🍃' },
      { name: 'MySQL', icon: '🐬' },
    ],
  },
  {
    category: 'AI / ML',
    color: '#f0abfc',
    items: [
      { name: 'Machine Learning', icon: '🤖' },
      { name: 'Deep Learning', icon: '🧠' },
      { name: 'NLP', icon: '💬' },
      { name: 'Computer Vision', icon: '👁️' },
    ],
  },
  {
    category: 'GeoAI',
    color: '#34d399',
    items: [
      { name: 'GeoAI', icon: '🌍' },
      { name: 'Remote Sensing', icon: '🛰️' },
      { name: 'LiDAR', icon: '📡' },
      { name: 'QGIS', icon: '🗺️' },
    ],
  },
  {
    category: 'Tools',
    color: '#fb923c',
    items: [
      { name: 'Linux/Ubuntu', icon: '🐧' },
      { name: 'Git', icon: '📦' },
      { name: 'Docker', icon: '🐳' },
      { name: 'AWS', icon: '☁️' },
    ],
  },
];

const TechStack: React.FC = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="skills" className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 grid-pattern opacity-20" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(0,245,255,0.04) 0%, transparent 70%)' }} />

      <div className="relative z-10 max-w-7xl mx-auto" ref={ref}>
        <motion.div className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.7 }}>
          <span className="font-mono text-neon-cyan text-sm tracking-widest uppercase">04 / Tech Stack</span>
          <h2 className="section-title mt-3">Technologies</h2>
          <div className="w-20 h-0.5 mx-auto rounded-full mt-4" style={{ background: 'linear-gradient(90deg, #00f5ff, #8b5cf6)' }} />
          <p className="text-white/50 mt-4 max-w-lg mx-auto text-sm">
            A curated set of tools and technologies I use to build intelligent, scalable systems.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {techGroups.map((group, gi) => (
            <motion.div
              key={group.category}
              className="card-glass hoverable"
              style={{ border: `1px solid ${group.color}20` }}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: gi * 0.1 }}
              whileHover={{ borderColor: group.color + '50', boxShadow: `0 0 30px ${group.color}15` }}
            >
              {/* Category Header */}
              <div className="flex items-center gap-3 mb-5">
                <div className="w-2 h-8 rounded-full" style={{ background: `linear-gradient(180deg, ${group.color}, ${group.color}40)` }} />
                <h3 className="font-display font-semibold text-white">{group.category}</h3>
              </div>

              {/* Tech Items */}
              <div className="flex flex-wrap gap-3">
                {group.items.map((item, ii) => (
                  <motion.div
                    key={item.name}
                    className="flex items-center gap-2 glass px-3 py-2 rounded-xl text-sm hoverable"
                    style={{ border: `1px solid ${group.color}20` }}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ delay: gi * 0.1 + ii * 0.05, type: 'spring', stiffness: 200 }}
                    whileHover={{ scale: 1.08, borderColor: group.color + '60', y: -2 }}
                  >
                    <span className="text-base">{item.icon}</span>
                    <span className="text-white/70 font-medium text-xs">{item.name}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechStack;
