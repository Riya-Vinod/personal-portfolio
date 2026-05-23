import React, { useEffect, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';

const ScrollProgress: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });
  const [scrollPct, setScrollPct] = useState(0);

  useEffect(() => {
    return scrollYProgress.onChange((v) => setScrollPct(Math.round(v * 100)));
  }, [scrollYProgress]);

  return (
    <>
      {/* Top progress bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 z-[100] h-0.5 origin-left"
        style={{
          scaleX,
          background: 'linear-gradient(90deg, #00f5ff, #8b5cf6, #0ea5e9)',
          boxShadow: '0 0 10px rgba(0,245,255,0.6)',
        }}
      />

      {/* Percentage indicator */}
      <motion.div
        className="fixed bottom-8 right-8 z-50 w-12 h-12 hidden md:flex items-center justify-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: scrollPct > 5 ? 1 : 0 }}
        transition={{ duration: 0.3 }}
      >
        <svg className="absolute inset-0 -rotate-90" viewBox="0 0 36 36">
          <circle
            cx="18" cy="18" r="15.9"
            fill="none"
            stroke="rgba(255,255,255,0.05)"
            strokeWidth="2"
          />
          <motion.circle
            cx="18" cy="18" r="15.9"
            fill="none"
            stroke="url(#progressGrad)"
            strokeWidth="2"
            strokeLinecap="round"
            strokeDasharray="100"
            strokeDashoffset={100 - scrollPct}
            style={{ transition: 'stroke-dashoffset 0.1s' }}
          />
          <defs>
            <linearGradient id="progressGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#00f5ff" />
              <stop offset="100%" stopColor="#8b5cf6" />
            </linearGradient>
          </defs>
        </svg>
        <span className="font-mono text-[10px] text-white/60">{scrollPct}%</span>
      </motion.div>
    </>
  );
};

export default ScrollProgress;
