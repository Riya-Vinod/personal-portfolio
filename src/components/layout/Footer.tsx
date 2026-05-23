import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Heart } from 'lucide-react';
import { FaLinkedin, FaGithub } from 'react-icons/fa';

const Footer: React.FC = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-white/5 py-12 px-4 md:px-8 overflow-hidden">
      <div className="absolute inset-0 grid-pattern opacity-10" />
      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo + Name */}
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center glass neon-border-cyan">
              <span className="font-orbitron font-bold gradient-text text-sm">RV</span>
            </div>
            <div>
              <div className="font-display font-semibold text-white">Riya Vinod</div>
              <div className="font-mono text-xs text-white/40">AI/ML Engineer · Web Developer</div>
            </div>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-3">
            {[
              { icon: FaGithub, href: 'https://github.com/Riya-Vinod', label: 'GitHub', color: '#8b5cf6' },
              { icon: FaLinkedin, href: 'https://www.linkedin.com/in/riya-vinod-440598289', label: 'LinkedIn', color: '#0a66c2' },
              { icon: Mail, href: 'mailto:riyavinod2005@gmail.com', label: 'Email', color: '#00f5ff' },
            ].map((link) => (
              <motion.a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={link.label}
                className="w-9 h-9 rounded-lg glass flex items-center justify-center hoverable"
                style={{ border: `1px solid ${link.color}30` }}
                whileHover={{ scale: 1.1, borderColor: link.color + '70', boxShadow: `0 0 15px ${link.color}30` }}
                whileTap={{ scale: 0.9 }}
              >
                <link.icon size={15} style={{ color: link.color }} />
              </motion.a>
            ))}
          </div>

          {/* Copyright */}
          <div className="flex items-center gap-1.5 text-white/30 text-xs font-mono">
            <span>© {year} Riya Vinod · Built with</span>
            <Heart size={10} className="text-neon-violet fill-current" />
            <span>& React</span>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-8 pt-6 border-t border-white/5 flex flex-wrap justify-center gap-6">
          {['About', 'Experience', 'Projects', 'Skills', 'Achievements', 'Contact'].map((item) => (
            <button
              key={item}
              onClick={() => document.getElementById(item.toLowerCase())?.scrollIntoView({ behavior: 'smooth' })}
              className="text-white/30 hover:text-neon-cyan text-xs font-mono transition-colors hoverable"
            >
              {item}
            </button>
          ))}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
