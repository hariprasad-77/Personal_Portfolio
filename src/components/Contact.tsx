import React from 'react';
import { Mail, Github, Linkedin, Send } from 'lucide-react';

const Contact = () => {
  return (
    <section id="contact" className="py-20 px-6">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-12 text-center">
          Get In <span className="text-cyan-400">Touch</span>
        </h2>

        <div className="glass-card p-8 md:p-12 rounded-2xl backdrop-blur-lg bg-white/8 border border-white/10 shadow-2xl hover:bg-white/12 transition-all duration-500 hover:scale-105 hover:shadow-cyan-400/20">
          <div className="text-center mb-8">
            <p className="text-xl text-gray-200 leading-relaxed">
              Let's collaborate and build something amazing together. 
              Feel free to reach out for opportunities or just to connect!
            </p>
          </div>

          {/* Contact Options */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <a
              href="mailto:hariprasad@example.com"
              className="group flex flex-col items-center p-6 glass-card rounded-xl border border-white/10 hover:border-cyan-400/50 transition-all duration-300 hover:scale-105 hover:shadow-cyan-400/20"
            >
              <div className="w-12 h-12 bg-gradient-to-r from-cyan-500/20 to-blue-600/20 rounded-lg flex items-center justify-center mb-3 group-hover:from-cyan-400/30 group-hover:to-blue-500/30 transition-all duration-300">
                <Mail className="w-6 h-6 text-cyan-400 group-hover:text-cyan-300 transition-colors duration-300" />
              </div>
              <span className="text-white font-medium group-hover:text-cyan-300 transition-colors duration-300">Email</span>
              <span className="text-gray-400 text-sm mt-1">sudhaganihariprasad6@gmail.com</span>
            </a>

            <a
              href="https://github.com/hariprasad-77"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col items-center p-6 glass-card rounded-xl border border-white/10 hover:border-cyan-400/50 transition-all duration-300 hover:scale-105 hover:shadow-cyan-400/20"
            >
              <div className="w-12 h-12 bg-gradient-to-r from-cyan-500/20 to-blue-600/20 rounded-lg flex items-center justify-center mb-3 group-hover:from-cyan-400/30 group-hover:to-blue-500/30 transition-all duration-300">
                <Github className="w-6 h-6 text-cyan-400 group-hover:text-cyan-300 transition-colors duration-300" />
              </div>
              <span className="text-white font-medium group-hover:text-cyan-300 transition-colors duration-300">GitHub</span>
              <span className="text-gray-400 text-sm mt-1">@hariprasad-77</span>
            </a>

            <a
              href="https://www.linkedin.com/in/hari-prasad-sudhagani-b5170a282/ "
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col items-center p-6 glass-card rounded-xl border border-white/10 hover:border-cyan-400/50 transition-all duration-300 hover:scale-105 hover:shadow-cyan-400/20"
            >
              <div className="w-12 h-12 bg-gradient-to-r from-cyan-500/20 to-blue-600/20 rounded-lg flex items-center justify-center mb-3 group-hover:from-cyan-400/30 group-hover:to-blue-500/30 transition-all duration-300">
                <Linkedin className="w-6 h-6 text-cyan-400 group-hover:text-cyan-300 transition-colors duration-300" />
              </div>
              <span className="text-white font-medium group-hover:text-cyan-300 transition-colors duration-300">LinkedIn</span>
              <span className="text-gray-400 text-sm mt-1">@hari-prasad-sudhagani-b5170a282</span>
            </a>
          </div>

          {/* CTA Button */}
         <div className="text-center">
  <a
    href="mailto:sudhaganihariprasad6@gmail.com?subject=Let's Collaborate&body=Hi Hari Prasad,"
    className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-lg text-white font-medium text-lg hover:from-cyan-400 hover:to-blue-500 transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-cyan-400/30"
  >
    <Send className="w-5 h-5" />
    Start a Conversation
  </a>
</div>

        </div>
      </div>
    </section>
  );
};

export default Contact;