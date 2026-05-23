import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Briefcase, Calendar, MapPin, ChevronRight } from 'lucide-react';

const experiences = [
  {
    id: 1,
    company: 'Hexamap Solutions Pvt Ltd',
    role: 'Geo AI Intern',
    period: '2024',
    location: 'Remote',
    color: '#00f5ff',
    description: 'Worked on cutting-edge geospatial AI applications leveraging LiDAR and thermal imaging technologies.',
    highlights: [
      'LiDAR pole detection using point cloud segmentation',
      'Thermal anomaly detection with deep learning models',
      'Geospatial data processing and visualization pipelines',
    ],
    tech: ['Python', 'LiDAR', 'Deep Learning', 'GeoAI', 'OpenCV'],
  },
  {
    id: 2,
    company: 'M. S. Swaminathan Research Foundation',
    role: 'Research Intern',
    period: '2024',
    location: 'Chennai',
    color: '#8b5cf6',
    description: 'Conducted research on coastal ecosystem monitoring using satellite imagery and ML-powered geospatial analysis.',
    highlights: [
      'Coastal seagrass mapping with satellite imagery',
      'Applied ML & DL for geospatial classification',
      'Contributed to biodiversity conservation research',
    ],
    tech: ['Python', 'Remote Sensing', 'ML', 'Deep Learning', 'QGIS'],
  },
  {
    id: 3,
    company: 'Geotech Geospatial',
    role: 'Web Development Intern',
    period: '2023',
    location: 'Chennai',
    color: '#0ea5e9',
    description: 'Developed full-stack web applications for geospatial data management and e-commerce solutions.',
    highlights: [
      'E-commerce website development from scratch',
      'Backend systems with MySQL & PHP',
      'Responsive UI design and implementation',
    ],
    tech: ['PHP', 'MySQL', 'HTML/CSS', 'JavaScript', 'Bootstrap'],
  },
];

const Experience: React.FC = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="experience" className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 grid-pattern opacity-20" />
      <div className="absolute bottom-0 left-0 w-96 h-96 rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(0,245,255,0.06) 0%, transparent 70%)' }} />

      <div className="relative z-10 max-w-5xl mx-auto" ref={ref}>
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <span className="font-mono text-neon-cyan text-sm tracking-widest uppercase">02 / Experience</span>
          <h2 className="section-title mt-3">Internships</h2>
          <div className="w-20 h-0.5 mx-auto rounded-full mt-4"
            style={{ background: 'linear-gradient(90deg, #00f5ff, #8b5cf6)' }} />
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <motion.div
            className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px -translate-x-1/2"
            style={{ background: 'linear-gradient(180deg, #00f5ff, #8b5cf6, #0ea5e9)' }}
            initial={{ scaleY: 0, originY: 0 }}
            animate={isInView ? { scaleY: 1 } : {}}
            transition={{ duration: 1.2, delay: 0.3 }}
          />

          {experiences.map((exp, i) => {
            const isRight = i % 2 === 0;
            return (
              <motion.div
                key={exp.id}
                className={`relative flex items-start gap-8 mb-12 ${
                  isRight ? 'md:flex-row' : 'md:flex-row-reverse'
                } flex-row pl-12 md:pl-0`}
                initial={{ opacity: 0, x: isRight ? -60 : 60 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.7, delay: 0.4 + i * 0.2 }}
              >
                {/* Timeline dot */}
                <div className="absolute left-4 md:left-1/2 -translate-x-1/2 flex items-center justify-center z-10">
                  <motion.div
                    className="w-4 h-4 rounded-full border-2"
                    style={{ borderColor: exp.color, background: '#030712' }}
                    animate={{ boxShadow: [`0 0 8px ${exp.color}`, `0 0 20px ${exp.color}`, `0 0 8px ${exp.color}`] }}
                    transition={{ duration: 2, repeat: Infinity, delay: i * 0.4 }}
                  />
                </div>

                {/* Card */}
                <div className={`w-full md:w-[calc(50%-2rem)] ${isRight ? 'md:pr-8' : 'md:pl-8'}`}>
                  <motion.div
                    className="card-glass hoverable"
                    style={{ border: `1px solid ${exp.color}25` }}
                    whileHover={{
                      scale: 1.02,
                      borderColor: exp.color + '60',
                      boxShadow: `0 0 30px ${exp.color}20`,
                    }}
                  >
                    {/* Card Header */}
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <div className="w-2 h-2 rounded-full" style={{ background: exp.color }} />
                          <span className="font-mono text-xs" style={{ color: exp.color }}>{exp.period}</span>
                        </div>
                        <h3 className="font-display font-bold text-white text-lg leading-tight">{exp.company}</h3>
                        <div className="flex items-center gap-4 mt-1">
                          <span className="flex items-center gap-1 text-white/60 text-sm">
                            <Briefcase size={12} />
                            {exp.role}
                          </span>
                          <span className="flex items-center gap-1 text-white/40 text-xs">
                            <MapPin size={10} />
                            {exp.location}
                          </span>
                        </div>
                      </div>
                    </div>

                    <p className="text-white/50 text-sm leading-relaxed mb-4">{exp.description}</p>

                    {/* Highlights */}
                    <ul className="space-y-2 mb-4">
                      {exp.highlights.map((h, j) => (
                        <li key={j} className="flex items-start gap-2 text-sm text-white/70">
                          <ChevronRight size={14} className="mt-0.5 flex-shrink-0" style={{ color: exp.color }} />
                          {h}
                        </li>
                      ))}
                    </ul>

                    {/* Tech badges */}
                    <div className="flex flex-wrap gap-2">
                      {exp.tech.map((t) => (
                        <span
                          key={t}
                          className="px-2.5 py-1 rounded-full text-xs font-mono glass"
                          style={{
                            border: `1px solid ${exp.color}30`,
                            color: exp.color,
                          }}
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                </div>

                {/* Spacer for alternating layout */}
                <div className="hidden md:block md:w-[calc(50%-2rem)]" />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Experience;
