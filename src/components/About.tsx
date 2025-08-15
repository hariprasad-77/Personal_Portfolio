import React from 'react';

const About = () => {
  return (
    <section id="about" className="py-20 px-6">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-12 text-center">
          About <span className="text-cyan-400">Me</span>
        </h2>
        
        <div className="glass-card p-8 md:p-12 rounded-2xl backdrop-blur-lg bg-white/8 border border-white/10 shadow-2xl hover:bg-white/12 transition-all duration-500 hover:scale-105 hover:shadow-cyan-400/20">
          <div className="relative">
            {/* Subtle glow effect */}
            <div className="absolute -inset-1 bg-gradient-to-r from-cyan-400/20 via-transparent to-cyan-400/20 rounded-2xl blur opacity-30"></div>
            
            <div className="relative">
              <p className="text-lg md:text-xl text-gray-200 leading-relaxed mb-6">
                Passionate <span className="text-cyan-400 font-semibold">Front-End Developer</span> and 
                <span className="text-cyan-400 font-semibold"> Java Programmer</span> with expertise in creating 
                responsive, functional web applications that deliver exceptional user experiences.
              </p>
              
              <p className="text-lg md:text-xl text-gray-200 leading-relaxed mb-6">
                I specialize in modern web technologies and have hands-on experience building scalable applications 
                with clean, maintainable code. My passion lies in transforming complex ideas into elegant, 
                user-friendly interfaces.
              </p>
              
              <p className="text-lg md:text-xl text-gray-200 leading-relaxed">
                Currently expanding my skills in the <span className="text-cyan-400 font-semibold">MERN stack</span> 
                and continuously learning emerging technologies to stay at the forefront of web development.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;