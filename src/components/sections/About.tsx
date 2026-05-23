import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { GraduationCap, MapPin, Star, Brain, Cpu, Globe, Code } from 'lucide-react';

const skills = [
  { icon: Brain, label: 'Machine Learning', color: '#00f5ff' },
  { icon: Cpu, label: 'Deep Learning', color: '#8b5cf6' },
  { icon: Globe, label: 'GeoAI', color: '#0ea5e9' },
  { icon: Brain, label: 'NLP', color: '#f0abfc' },
  { icon: Cpu, label: 'Computer Vision', color: '#00f5ff' },
  { icon: Globe, label: 'Multimodal AI', color: '#8b5cf6' },
  { icon: Code, label: 'Full Stack Development', color: '#34d399' },
];

const stats = [
  { value: '9.1', label: 'CGPA', suffix: '' },
  { value: '3', label: 'Internships', suffix: '+' },
  { value: '4', label: 'Projects', suffix: '+' },
  { value: '5', label: 'Certifications', suffix: '+' },
];

const About: React.FC = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="about" className="section-padding relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 grid-pattern opacity-20" />
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(139,92,246,0.08) 0%, transparent 70%)' }} />

      <div className="relative z-10 max-w-7xl mx-auto" ref={ref}>
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <span className="font-mono text-neon-cyan text-sm tracking-widest uppercase">01 / About</span>
          <h2 className="section-title mt-3">About Me</h2>
          <div className="w-20 h-0.5 mx-auto rounded-full mt-4" style={{ background: 'linear-gradient(90deg, #00f5ff, #8b5cf6)' }} />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left — Bio */}
          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="card-glass space-y-4">
              <p className="text-white/80 text-lg leading-relaxed font-display">
                AI & ML student passionate about{' '}
                <span className="text-neon-cyan font-semibold">Web Development</span>,{' '}
                <span className="text-neon-violet font-semibold">Machine Learning</span>,{' '}
                <span className="text-neon-cyan font-semibold">GeoAI</span>, and{' '}
                <span className="text-neon-violet font-semibold">multimodal AI systems</span>.
              </p>
              <p className="text-white/60 leading-relaxed">
                Currently pursuing B.Tech in Artificial Intelligence & Machine Learning at 
                Sri Ramachandra Institute of Higher Education and Research. Driven by the 
                intersection of AI and web technologies, I build 
                tools that make sense of our world through data and seamless user interfaces.
              </p>
            </div>

            {/* Academic Info */}
            <div className="grid grid-cols-1 gap-4">
              {[
                { icon: GraduationCap, label: 'Institution', value: 'Sri Ramachandra Institute of Higher Education and Research', color: '#00f5ff' },
                { icon: Star, label: 'CGPA', value: '9.1 / 10.0', color: '#8b5cf6' },
                { icon: Cpu, label: 'Specialization', value: 'AI & Machine Learning', color: '#0ea5e9' },
                { icon: MapPin, label: 'Location', value: 'Chennai, Tamil Nadu', color: '#f0abfc' },
              ].map((item, i) => (
                <motion.div
                  key={item.label}
                  className="flex items-center gap-4 glass rounded-xl px-5 py-3 neon-border-cyan hoverable"
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.4 + i * 0.1 }}
                  whileHover={{ x: 4, borderColor: item.color }}
                >
                  <div className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0"
                    style={{ background: `${item.color}18`, border: `1px solid ${item.color}40` }}>
                    <item.icon size={16} style={{ color: item.color }} />
                  </div>
                  <div>
                    <div className="text-white/40 text-xs font-mono">{item.label}</div>
                    <div className="text-white font-medium text-sm">{item.value}</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right — Stats + Skills */}
          <motion.div
            className="space-y-8"
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  className="card-glass text-center hoverable"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ delay: 0.5 + i * 0.1, type: 'spring', stiffness: 200 }}
                  whileHover={{ scale: 1.05 }}
                >
                  <div className="font-orbitron text-3xl font-bold gradient-text">
                    {stat.value}{stat.suffix}
                  </div>
                  <div className="text-white/50 text-xs font-mono mt-2">{stat.label}</div>
                </motion.div>
              ))}
            </div>

            {/* Skill Cards */}
            <div>
              <h3 className="font-display font-semibold text-white/60 text-sm mb-4 tracking-widest uppercase">Core Expertise</h3>
              <div className="grid grid-cols-2 gap-3">
                {skills.map((skill, i) => (
                  <motion.div
                    key={skill.label}
                    className="flex items-center gap-3 glass rounded-xl px-4 py-3 hoverable"
                    style={{ border: `1px solid ${skill.color}25` }}
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 0.6 + i * 0.08 }}
                    whileHover={{ scale: 1.04, borderColor: skill.color + '60' }}
                  >
                    <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                      style={{ background: `${skill.color}15` }}>
                      <skill.icon size={14} style={{ color: skill.color }} />
                    </div>
                    <span className="text-white/70 text-xs font-medium">{skill.label}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
