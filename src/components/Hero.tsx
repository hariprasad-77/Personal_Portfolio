import React from 'react';
import { ChevronDown } from 'lucide-react';

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Glowing blue particles and lines */}
      <div className="absolute top-20 left-20 w-32 h-32 bg-gradient-to-r from-cyan-400/15 to-blue-600/15 rounded-full blur-xl animate-pulse"></div>
      <div className="absolute bottom-32 right-32 w-48 h-48 bg-gradient-to-l from-cyan-500/8 to-blue-500/8 rounded-full blur-2xl animate-pulse delay-1000"></div>
      <div className="absolute top-1/2 left-1/4 w-24 h-24 bg-cyan-400/8 rounded-full blur-lg animate-bounce delay-2000"></div>
      
      {/* Subtle glowing lines */}
      <div className="absolute top-1/3 right-1/4 w-px h-32 bg-gradient-to-b from-transparent via-cyan-400/30 to-transparent animate-pulse delay-500"></div>
      <div className="absolute bottom-1/3 left-1/3 w-px h-24 bg-gradient-to-b from-transparent via-cyan-400/20 to-transparent animate-pulse delay-1500"></div>

      {/* Corner glows */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-cyan-400/3 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-cyan-400/3 rounded-full blur-3xl"></div>

      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        <div className="mb-8 animate-fade-in">
          <h1 className="text-6xl md:text-8xl font-bold text-white mb-4 tracking-tight">
            <span className="bg-gradient-to-r from-white via-cyan-100 to-cyan-400 bg-clip-text text-transparent">
              S. Hari Prasad
            </span>
          </h1>
          <div className="h-1 w-32 bg-gradient-to-r from-transparent via-cyan-400 to-transparent mx-auto mb-6"></div>
          <p className="text-xl md:text-2xl text-gray-300 font-medium">
            Front-End Developer <span className="text-cyan-400">|</span> Java Programmer
          </p>
        </div>

        {/* Animated wave pattern */}
        <div className="relative my-12">
          <div className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 w-px h-20 bg-gradient-to-b from-transparent via-cyan-400/60 to-transparent animate-pulse"></div>
          <div className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 w-16 h-px bg-gradient-to-r from-transparent via-cyan-400/40 to-transparent animate-pulse delay-300"></div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <ChevronDown className="text-cyan-400 w-8 h-8" />
        </div>
      </div>
    </section>
  );
};

export default Hero;