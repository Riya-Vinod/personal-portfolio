import React, { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const LoadingScreen: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer = setTimeout(onComplete, 2800);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-dark-bg overflow-hidden"
        initial={{ opacity: 1 }}
        exit={{ opacity: 0, scale: 1.05 }}
        transition={{ duration: 0.6, ease: 'easeInOut' }}
      >
        {/* Animated background circles */}
        <div className="absolute inset-0 overflow-hidden">
          <motion.div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full"
            style={{ background: 'radial-gradient(circle, rgba(139,92,246,0.2) 0%, transparent 70%)' }}
            animate={{ scale: [1, 1.5, 1], opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
          <motion.div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 rounded-full"
            style={{ background: 'radial-gradient(circle, rgba(0,245,255,0.15) 0%, transparent 70%)' }}
            animate={{ scale: [1.5, 1, 1.5], opacity: [1, 0.5, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </div>

        {/* Hex grid pattern */}
        <div className="absolute inset-0 grid-pattern opacity-30" />

        {/* Main content */}
        <div className="relative z-10 flex flex-col items-center gap-8">
          {/* Logo/Icon */}
          <motion.div
            className="relative"
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: 'spring', stiffness: 200, damping: 15, delay: 0.2 }}
          >
            <div className="w-20 h-20 rounded-2xl flex items-center justify-center relative"
              style={{
                background: 'linear-gradient(135deg, rgba(0,245,255,0.2), rgba(139,92,246,0.2))',
                border: '1px solid rgba(0,245,255,0.4)',
                boxShadow: '0 0 40px rgba(0,245,255,0.3), 0 0 80px rgba(139,92,246,0.2)',
              }}>
              <span className="font-orbitron font-bold text-3xl gradient-text">R</span>
            </div>
            {/* Orbiting dot */}
            <motion.div
              className="absolute top-1/2 left-1/2 w-3 h-3 rounded-full bg-neon-cyan"
              style={{ originX: '50%', originY: '50%' }}
              animate={{ rotate: 360 }}
              transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
            >
              <div className="absolute -top-10 -left-1.5 w-3 h-3 rounded-full bg-neon-cyan shadow-neon-cyan" />
            </motion.div>
          </motion.div>

          {/* Name */}
          <div className="text-center overflow-hidden">
            <motion.h1
              className="font-orbitron text-4xl md:text-5xl font-bold gradient-text tracking-widest"
              initial={{ y: 60, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.8, ease: 'easeOut' }}
            >
              RIYA VINOD
            </motion.h1>
            <motion.p
              className="font-mono text-sm text-neon-cyan mt-2 tracking-[0.3em] uppercase"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.9, duration: 0.6 }}
            >
              AI Engineer · GeoAI Researcher
            </motion.p>
          </div>

          {/* Progress bar */}
          <motion.div
            className="w-64 h-0.5 rounded-full overflow-hidden"
            style={{ background: 'rgba(255,255,255,0.1)' }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2 }}
          >
            <motion.div
              className="h-full rounded-full"
              style={{ background: 'linear-gradient(90deg, #00f5ff, #8b5cf6)' }}
              initial={{ width: '0%' }}
              animate={{ width: '100%' }}
              transition={{ delay: 1.2, duration: 1.4, ease: 'easeInOut' }}
            />
          </motion.div>

          {/* Status text */}
          <motion.p
            className="font-mono text-xs text-white/30 tracking-widest"
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 1, 0] }}
            transition={{ delay: 1.4, duration: 1.2, repeat: 1 }}
          >
            INITIALIZING PORTFOLIO...
          </motion.p>
        </div>

        {/* Corner decorations */}
        {[
          'top-4 left-4 border-t-2 border-l-2',
          'top-4 right-4 border-t-2 border-r-2',
          'bottom-4 left-4 border-b-2 border-l-2',
          'bottom-4 right-4 border-b-2 border-r-2',
        ].map((pos, i) => (
          <motion.div
            key={i}
            className={`absolute ${pos} w-8 h-8 border-neon-cyan`}
            style={{ borderColor: '#00f5ff' }}
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 + i * 0.1 }}
          />
        ))}
      </motion.div>
    </AnimatePresence>
  );
};

export default LoadingScreen;
