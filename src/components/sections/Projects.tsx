import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { ExternalLink, Zap } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';

const projects = [
  {
    id: 1,
    title: 'AURA',
    subtitle: 'AI Mental Health Platform',
    description: 'A multimodal AI mental health assistant leveraging LLMs, NLP, and real-time facial emotion detection to provide empathetic, personalized support.',
    color: '#00f5ff',
    tech: ['LLMs', 'NLP', 'FastAPI', 'React', 'Emotion AI', 'Python'],
    github: 'https://github.com/Riya-Vinod/Aura-Mental-Health-Assistant',
    demo: 'http://localhost:5173',
    featured: true,
    icon: '🧠',
  },
  {
    id: 2,
    title: 'Localoop',
    subtitle: 'AI Hyperlocal Lending Platform',
    description: 'An AI-powered hyperlocal lending platform connecting communities through smart location-aware loan matching and credit scoring algorithms.',
    color: '#8b5cf6',
    tech: ['AI/ML', 'React', 'Node.js', 'MongoDB', 'GeoAI'],
    github: 'https://github.com/Riya-Vinod/localloop-frontend',
    demo: 'https://localloop-frontend-xgsu.onrender.com',
    featured: true,
    icon: '🔄',
  },
  {
    id: 3,
    title: 'AI Voice Assistant',
    subtitle: 'Speech Recognition Assistant',
    description: 'A sophisticated speech recognition-based AI assistant with natural language understanding and multi-command support.',
    color: '#0ea5e9',
    tech: ['Python', 'Speech Recognition', 'NLP', 'TTS', 'AI'],
    github: '',
    demo: '',
    featured: false,
    icon: '🎙️',
  },
  {
    id: 4,
    title: "Driver's License OCR",
    subtitle: 'AWS-Powered Text Extraction',
    description: 'An intelligent OCR pipeline using AWS Textract and Rekognition to extract and validate structured data from license documents.',
    color: '#f0abfc',
    tech: ['AWS Textract', 'Rekognition', 'Python', 'OCR', 'FastAPI'],
    github: '',
    demo: '',
    featured: false,
    icon: '📋',
  },
];

const ProjectCard: React.FC<{ project: typeof projects[0]; index: number; isInView: boolean }> = ({ project, index, isInView }) => (
  <motion.div
    className="relative group card-glass overflow-hidden hoverable"
    style={{ border: `1px solid ${project.color}20` }}
    initial={{ opacity: 0, y: 60 }}
    animate={isInView ? { opacity: 1, y: 0 } : {}}
    transition={{ duration: 0.7, delay: index * 0.15 }}
    whileHover={{ y: -8, borderColor: project.color + '60', boxShadow: `0 20px 60px ${project.color}20` }}
  >
    <div className="absolute top-0 left-0 right-0 h-0.5 scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"
      style={{ background: `linear-gradient(90deg, transparent, ${project.color}, transparent)` }} />

    <div className="flex items-start justify-between mb-4">
      <div className="flex items-center gap-3">
        <div className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl"
          style={{ background: `${project.color}15`, border: `1px solid ${project.color}30` }}>
          {project.icon}
        </div>
        <div>
          <h3 className="font-display font-bold text-white text-xl">{project.title}</h3>
          <p className="text-sm" style={{ color: project.color }}>{project.subtitle}</p>
        </div>
      </div>
      {project.featured && (
        <span className="flex items-center gap-1 text-xs font-mono px-2.5 py-1 rounded-full"
          style={{ background: `${project.color}15`, color: project.color, border: `1px solid ${project.color}30` }}>
          <Zap size={10} /> Featured
        </span>
      )}
    </div>

    <p className="text-white/60 text-sm leading-relaxed mb-5">{project.description}</p>

    <div className="flex flex-wrap gap-2 mb-6">
      {project.tech.map((t) => (
        <span key={t} className="px-2.5 py-1 rounded-full text-xs font-mono glass"
          style={{ border: `1px solid ${project.color}25`, color: project.color }}>{t}</span>
      ))}
    </div>

    <div className="flex gap-3">
      {project.github && (
        <motion.a href={project.github} target="_blank" rel="noopener noreferrer"
          className="flex items-center gap-2 px-4 py-2 rounded-lg glass text-sm font-medium text-white/70 hover:text-white"
          style={{ border: '1px solid rgba(255,255,255,0.1)' }}
          whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
          id={`project-github-${project.id}`}>
          <FaGithub size={14} /> GitHub
        </motion.a>
      )}
      {project.demo && (
        <motion.a href={project.demo} target="_blank" rel="noopener noreferrer"
          className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold text-white"
          style={{ background: `linear-gradient(135deg, ${project.color}80, ${project.color}40)`, border: `1px solid ${project.color}40` }}
          whileHover={{ scale: 1.05, boxShadow: `0 0 20px ${project.color}40` }} whileTap={{ scale: 0.95 }}
          id={`project-demo-${project.id}`}>
          <ExternalLink size={14} /> Live Demo
        </motion.a>
      )}
    </div>
  </motion.div>
);

const Projects: React.FC = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="projects" className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 grid-pattern opacity-20" />
      <div className="relative z-10 max-w-7xl mx-auto" ref={ref}>
        <motion.div className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.7 }}>
          <span className="font-mono text-neon-cyan text-sm tracking-widest uppercase">03 / Projects</span>
          <h2 className="section-title mt-3">Featured Work</h2>
          <div className="w-20 h-0.5 mx-auto rounded-full mt-4" style={{ background: 'linear-gradient(90deg, #00f5ff, #8b5cf6)' }} />
          <p className="text-white/50 mt-4 max-w-lg mx-auto text-sm">
            AI systems, geospatial research, and full-stack applications built to solve real problems.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((p, i) => <ProjectCard key={p.id} project={p} index={i} isInView={isInView} />)}
        </div>

        <motion.div className="text-center mt-12"
          initial={{ opacity: 0 }} animate={isInView ? { opacity: 1 } : {}} transition={{ delay: 0.8 }}>
          <motion.a href="https://github.com/Riya-Vinod" target="_blank" rel="noopener noreferrer"
            className="btn-ghost inline-flex items-center gap-2" whileHover={{ scale: 1.05 }} id="view-all-github">
            <FaGithub size={16} /> View All on GitHub
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
