import React, { useEffect, useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Education } from './components/Education';
import { Projects } from './components/Projects';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { RobotAnimation } from './components/RobotAnimation';
import { ParticleBackground } from './components/ParticleBackground';
import { MouseGlow } from './components/MouseGlow';
import { AILoadingEffect } from './components/AILoadingEffect';
export function App() {
  const [isLoading, setIsLoading] = useState(true);
  useEffect(() => {
    // Simulate loading time for AI effect
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 5000);
    return () => clearTimeout(timer);
  }, []);
  return <div className="relative w-full min-h-screen bg-[#0a0a2a] text-white overflow-hidden">
      {isLoading ? <AILoadingEffect /> : <>
          <ParticleBackground />
          <MouseGlow />
          <div className="relative z-10">
            <Header />
            <main className="container mx-auto px-4 sm:px-6 lg:px-8">
              <Hero />
              <About />
              <Skills />
              <Education />
              <Projects />
              <Contact />
              <RobotAnimation />
            </main>
            <Footer />
          </div>
        </>}
    </div>;
}