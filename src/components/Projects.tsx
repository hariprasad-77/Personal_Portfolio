import React from 'react';
import { ExternalLink, Github } from 'lucide-react';
import resumeBuilderImg from '../resume-builder.png';
import Spotify from '../spotify.png';

const Projects = () => {
  const projects = [
    {
      title: "AI Resume Builder",
      description: "An intelligent resume builder with AI integration for content generation. Responsive design with multiple templates and export functionality.",
      image: resumeBuilderImg,
      tech: ["React.js", "HTML5", "CSS3", "JavaScript", "AI Integration"],
      featured: true,
      hasLiveDemo: true,
      liveDemoLink: "https://hariprasad-77.github.io/AI-Resume-Builder/",
      sourceCodeLink: "https://github.com/hariprasad-77/AI-Resume-Builder"
    },
    {
      title: "Spotify Clone",
      description:
        "A fully responsive music streaming interface built with modern web technologies. Features include playlist management, music controls, and a sleek dark theme design.",
      image: Spotify,
      tech: ["Bootstrap", "HTML5", "CSS3", "JavaScript"],
      featured: false,
      hasLiveDemo: false
      // No sourceCodeLink here
    }
  ];

  return (
    <section id="projects" className="py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-12 text-center">
          Featured <span className="text-cyan-400">Projects</span>
        </h2>

        <div className="grid gap-8 md:gap-12">
          {projects.map((project, index) => (
            <div
              key={index}
              className={`glass-card rounded-2xl backdrop-blur-lg bg-white/8 border border-white/10 shadow-2xl hover:bg-white/12 transition-all duration-500 hover:scale-105 hover:shadow-cyan-400/20 overflow-hidden ${
                project.featured ? 'md:grid md:grid-cols-2 md:gap-8' : ''
              }`}
            >
              {/* Project Image */}
              <div className="relative overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-64 md:h-80 object-cover hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"></div>
              </div>

              {/* Project Content */}
              <div className="p-8 md:p-12 flex flex-col justify-center">
                <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
                  {project.title}
                </h3>
                <p className="text-gray-300 text-lg leading-relaxed mb-6">
                  {project.description}
                </p>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2 mb-8">
                  {project.tech.map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="px-3 py-1 bg-cyan-400/20 border border-cyan-400/30 rounded-full text-cyan-300 text-sm font-medium hover:bg-cyan-400/30 transition-colors duration-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Action Buttons */}
                <div className="flex gap-4">
                  {project.hasLiveDemo && (
                    <a
                      href={project.liveDemoLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-lg text-white font-medium hover:from-cyan-400 hover:to-blue-500 transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-cyan-400/30"
                    >
                      <ExternalLink className="w-4 h-4" />
                      Live Demo
                    </a>
                  )}
                  {project.sourceCodeLink && (
                    <a
                      href={project.sourceCodeLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-6 py-3 glass-card border border-white/20 rounded-lg text-white font-medium hover:bg-white/10 transition-all duration-300 hover:scale-105"
                    >
                      <Github className="w-4 h-4" />
                      Source Code
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
