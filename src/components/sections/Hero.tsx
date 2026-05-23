import React, { Suspense } from 'react';
import { motion } from 'framer-motion';
import { TypeAnimation } from 'react-type-animation';
import { ArrowDown, Mail, ChevronRight } from 'lucide-react';
import HologramGlobe from '../three/HologramGlobe';

const Hero: React.FC = () => {
  const scrollToProjects = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };
  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { y: 40, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number] } },
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background gradients */}
      <div className="absolute inset-0 hero-gradient" />
      <div className="absolute inset-0 grid-pattern opacity-40" />

      {/* Floating geometric shapes */}
      {[
        { size: 300, top: '10%', left: '5%', color: 'rgba(0,245,255,0.04)', delay: 0 },
        { size: 200, top: '60%', right: '5%', color: 'rgba(139,92,246,0.06)', delay: 1 },
        { size: 150, top: '30%', right: '15%', color: 'rgba(14,165,233,0.05)', delay: 2 },
      ].map((shape, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full pointer-events-none"
          style={{
            width: shape.size,
            height: shape.size,
            top: shape.top,
            left: (shape as any).left,
            right: (shape as any).right,
            background: `radial-gradient(circle, ${shape.color}, transparent)`,
          }}
          animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 6 + i, repeat: Infinity, delay: shape.delay }}
        />
      ))}

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 md:px-8 pt-24 pb-16">
        <div className="grid lg:grid-cols-2 gap-12 items-center min-h-[85vh]">

          {/* Left — Text content */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="flex flex-col gap-6"
          >
            {/* Badge */}
            <motion.div variants={itemVariants}>
              <span className="inline-flex items-center gap-2 glass neon-border-cyan px-4 py-2 rounded-full text-xs font-mono text-neon-cyan">
                <span className="w-2 h-2 rounded-full bg-neon-cyan animate-pulse" />
                AI/ML Engineer · Web Developer · Futuristic Builder
              </span>
            </motion.div>

            {/* Name */}
            <motion.div variants={itemVariants}>
              <h1 className="font-orbitron font-black leading-none">
                <span className="block text-5xl md:text-6xl lg:text-7xl xl:text-8xl text-white">
                  RIYA
                </span>
                <span className="block text-5xl md:text-6xl lg:text-7xl xl:text-8xl gradient-text">
                  VINOD
                </span>
              </h1>
            </motion.div>

            {/* Typing tagline */}
            <motion.div variants={itemVariants} className="font-display text-lg md:text-xl text-white/70 max-w-lg">
              <TypeAnimation
                sequence={[
                  'Building Intelligent Systems with AI',
                  1500,
                  'Full-Stack Web Development',
                  1500,
                  'Human-Centered Technology',
                  1500,
                  'Machine Learning & Deep Learning',
                  1500,
                  'Multimodal AI Systems',
                  1500,
                ]}
                repeat={Infinity}
                speed={60}
                deletionSpeed={80}
                wrapper="span"
                cursor
              />
            </motion.div>

            {/* Sub-tagline */}
            <motion.p variants={itemVariants} className="text-white/50 text-sm md:text-base max-w-md font-sans leading-relaxed">
              AI & ML undergraduate at Sri Ramachandra Institute of Higher Education and Research · CGPA 9.1 · Passionate about{' '}
              <span className="text-neon-cyan font-semibold">Web Development</span>,{' '}
              <span className="text-neon-violet font-semibold">Machine Learning</span>,{' '}
              <span className="text-neon-cyan font-semibold">GeoAI</span>, and multimodal AI systems.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div variants={itemVariants} className="flex flex-wrap gap-4 pt-2">
              <motion.button
                onClick={scrollToProjects}
                className="btn-primary text-white flex items-center gap-2"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                id="hero-view-projects"
              >
                View Projects
                <ChevronRight size={16} />
              </motion.button>



              <motion.button
                onClick={scrollToContact}
                className="btn-ghost flex items-center gap-2"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                style={{ borderColor: 'rgba(139,92,246,0.3)', color: '#8b5cf6' }}
                id="hero-contact"
              >
                <Mail size={16} />
                Contact Me
              </motion.button>
            </motion.div>

            {/* Stats */}
            <motion.div variants={itemVariants} className="flex gap-8 pt-4 border-t border-white/10">
              {[
                { value: '9.1', label: 'CGPA' },
                { value: '3+', label: 'Internships' },
                { value: '4+', label: 'Projects' },
              ].map((stat) => (
                <div key={stat.label}>
                  <div className="font-orbitron text-2xl font-bold gradient-text">{stat.value}</div>
                  <div className="text-white/40 text-xs font-mono mt-1">{stat.label}</div>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right — 3D Globe */}
          <motion.div
            className="hidden lg:flex items-center justify-center"
            initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1.2, delay: 0.5, ease: 'easeOut' }}
          >
            <div className="relative w-full max-w-lg aspect-square">
              <Suspense fallback={
                <div className="w-full h-full flex items-center justify-center">
                  <div className="w-40 h-40 rounded-full animate-pulse-glow glass neon-border-cyan" />
                </div>
              }>
                <HologramGlobe />
              </Suspense>
              {/* Glow halo beneath globe */}
              <div className="absolute inset-x-[15%] bottom-0 h-20 rounded-full blur-3xl"
                style={{ background: 'rgba(0,245,255,0.15)' }} />
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2, duration: 0.6 }}
        >
          <span className="font-mono text-xs text-white/30 tracking-widest">SCROLL</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            <ArrowDown size={16} className="text-neon-cyan" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
