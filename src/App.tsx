import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ThemeProvider } from './context/ThemeContext';
import LoadingScreen from './components/ui/LoadingScreen';
import CustomCursor from './components/ui/CustomCursor';
import ScrollProgress from './components/ui/ScrollProgress';
import ParticleBackground from './components/ui/ParticleBackground';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Hero from './components/sections/Hero';
import About from './components/sections/About';
import Experience from './components/sections/Experience';
import Projects from './components/sections/Projects';
import TechStack from './components/sections/TechStack';
import Achievements from './components/sections/Achievements';
import Contact from './components/sections/Contact';

const App: React.FC = () => {
  const [loaded, setLoaded] = useState(false);

  return (
    <ThemeProvider>
      <div className="relative min-h-screen">
        {/* Custom cursor */}
        <CustomCursor />

        {/* Loading screen */}
        <AnimatePresence mode="wait">
          {!loaded && <LoadingScreen onComplete={() => setLoaded(true)} />}
        </AnimatePresence>

        {/* Main content */}
        <AnimatePresence>
          {loaded && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6 }}
            >
              {/* Scroll progress */}
              <ScrollProgress />

              {/* Particle background */}
              <ParticleBackground />

              {/* Navigation */}
              <Navbar />

              {/* Sections */}
              <main className="relative z-10">
                <Hero />
                <About />
                <Experience />
                <Projects />
                <TechStack />
                <Achievements />
                <Contact />
              </main>

              {/* Footer */}
              <Footer />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </ThemeProvider>
  );
};

export default App;
