import React from 'react';
import { Briefcase, Calendar } from 'lucide-react';

const Experience = () => {
  return (
    <section id="experience" className="py-20 px-6">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-12 text-center">
          <span className="text-cyan-400">Experience</span>
        </h2>

        <div className="relative space-y-12">
          {/* Timeline line */}
          <div className="absolute left-8 top-0 bottom-0 w-px bg-gradient-to-b from-cyan-400/50 via-cyan-400/20 to-transparent hidden md:block"></div>

          {/* Web Development Internship */}
          <div className="glass-card p-8 md:p-12 rounded-2xl backdrop-blur-lg bg-white/8 border border-white/10 shadow-2xl hover:bg-white/12 transition-all duration-500 hover:scale-105 hover:shadow-cyan-400/20 relative">
            {/* Timeline dot */}
            <div className="absolute left-6 top-8 w-4 h-4 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full shadow-lg shadow-cyan-400/50 hidden md:block"></div>
            
            <div className="md:ml-8">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                <h3 className="text-2xl md:text-3xl font-bold text-white mb-2 md:mb-0">
                  Web Development Intern (Remote)
                </h3>
                <div className="flex items-center text-cyan-400 font-medium">
                  <Calendar className="w-4 h-4 mr-2" />
                  AICTE Program
                </div>
              </div>

              <div className="flex items-center text-gray-300 mb-6">
                <Briefcase className="w-5 h-5 mr-2 text-cyan-400" />
                <span className="font-medium">AICTE - NativSoftTech</span>
              </div>

              <div className="space-y-4">
                <p className="text-gray-200 leading-relaxed">
                  Gained hands-on experience in building responsive user interfaces and 
                  implementing modern web development practices during this intensive internship program.
                </p>

                <div className="grid gap-3">
                  <div className="flex items-start">
                    <div className="w-2 h-2 bg-cyan-400 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                    <span className="text-gray-300">
                      Developed responsive UI components using HTML5, CSS3, and JavaScript
                    </span>
                  </div>
                  <div className="flex items-start">
                    <div className="w-2 h-2 bg-cyan-400 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                    <span className="text-gray-300">
                      Collaborated with senior developers on real-world projects
                    </span>
                  </div>
                  <div className="flex items-start">
                    <div className="w-2 h-2 bg-cyan-400 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                    <span className="text-gray-300">
                      Enhanced skills in Bootstrap framework and responsive design principles
                    </span>
                  </div>
                  <div className="flex items-start">
                    <div className="w-2 h-2 bg-cyan-400 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                    <span className="text-gray-300">
                      Participated in code reviews and learned industry best practices
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Data Science Internship */}
          <div className="glass-card p-8 md:p-12 rounded-2xl backdrop-blur-lg bg-white/8 border border-white/10 shadow-2xl hover:bg-white/12 transition-all duration-500 hover:scale-105 hover:shadow-cyan-400/20 relative">
            {/* Timeline dot */}
            <div className="absolute left-6 top-8 w-4 h-4 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full shadow-lg shadow-cyan-400/50 hidden md:block"></div>
            
            <div className="md:ml-8">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                <h3 className="text-2xl md:text-3xl font-bold text-white mb-2 md:mb-0">
                  Data Science Intern (Remote)
                </h3>
                <div className="flex items-center text-cyan-400 font-medium">
                  <Calendar className="w-4 h-4 mr-2" />
                  Cognifyz Technologies
                </div>
              </div>

              <div className="flex items-center text-gray-300 mb-6">
                <Briefcase className="w-5 h-5 mr-2 text-cyan-400" />
                <span className="font-medium">Cognifyz Technologies</span>
              </div>

              <div className="space-y-4">
                <p className="text-gray-200 leading-relaxed">
                  Worked on data preprocessing, visualization, and machine learning model development 
                  as part of real-world business problem statements.
                </p>

                <div className="grid gap-3">
                  <div className="flex items-start">
                    <div className="w-2 h-2 bg-cyan-400 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                    <span className="text-gray-300">
                      Performed data cleaning and exploratory data analysis (EDA) using Python (Pandas, NumPy, Matplotlib)
                    </span>
                  </div>
                  <div className="flex items-start">
                    <div className="w-2 h-2 bg-cyan-400 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                    <span className="text-gray-300">
                      Built and evaluated machine learning models for classification and prediction tasks
                    </span>
                  </div>
                  <div className="flex items-start">
                    <div className="w-2 h-2 bg-cyan-400 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                    <span className="text-gray-300">
                      Gained exposure to real-world datasets and applied statistical analysis techniques
                    </span>
                  </div>
                  <div className="flex items-start">
                    <div className="w-2 h-2 bg-cyan-400 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                    <span className="text-gray-300">
                      Collaborated with mentors to document insights and improve project outcomes
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Experience;
