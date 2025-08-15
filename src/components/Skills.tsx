import React from 'react';
import { Code2, Database, Globe, Cpu } from 'lucide-react';

const Skills = () => {
  const skillCategories = [
    {
      title: "Languages",
      icon: <Code2 className="w-8 h-8" />,
      skills: ["C", "Java","Python"]
    },
    {
      title: "Frontend",
      icon: <Globe className="w-8 h-8" />,
      skills: ["HTML5", "CSS3", "JavaScript", "Bootstrap", "React.js Basics","SQL"]
    },
    {
      title: "Technologies",
      icon: <Cpu className="w-8 h-8" />,
      skills: ["MERN Stack Basics", "Responsive Design", "UI/UX Design"]
    },
    {
      title: "Tools & Others",
      icon: <Database className="w-8 h-8" />,
      skills: ["Git", "VS Code", "Networking", "Cloud Computing"]
    }
  ];

  return (
    <section id="skills" className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-12 text-center">
          Technical <span className="text-cyan-400">Skills</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {skillCategories.map((category, index) => (
            <div
              key={index}
              className="glass-card p-6 rounded-2xl backdrop-blur-lg bg-white/8 border border-white/10 shadow-2xl hover:bg-white/12 transition-all duration-500 hover:scale-105 hover:shadow-cyan-400/20 group"
            >
              {/* Category Icon */}
              <div className="flex items-center justify-center w-16 h-16 bg-gradient-to-r from-cyan-500/10 to-blue-600/10 rounded-lg mb-4 mx-auto group-hover:from-cyan-400/20 group-hover:to-blue-500/20 transition-all duration-300">
                <div className="text-cyan-400 group-hover:text-cyan-300 transition-colors duration-300">
                  {category.icon}
                </div>
              </div>

              {/* Category Title */}
              <h3 className="text-xl font-bold text-white mb-4 text-center">
                {category.title}
              </h3>

              {/* Skills List */}
              <div className="space-y-2">
                {category.skills.map((skill, skillIndex) => (
                  <div
                    key={skillIndex}
                    className="flex items-center justify-center mb-2"
                  >
                    <span className="text-gray-200 text-sm font-medium px-3 py-1 bg-white/5 rounded-lg border border-white/10 hover:bg-white/10 hover:text-cyan-300 hover:border-cyan-400/30 transition-all duration-300">
                      {skill}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;