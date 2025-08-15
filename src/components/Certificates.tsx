import React from 'react';
import { Award, CheckCircle } from 'lucide-react';

const Certificates = () => {
  const certificates = [
    {
      title: "Java Programming",
      description: "Core Java concepts, OOP principles, and application development"
    },
    {
      title: "Web Development",
      description: "Frontend technologies including HTML5, CSS3, JavaScript, and frameworks"
    },
    {
      title: "Networking & Cloud Computing",
      description: "Network protocols, cloud services, and distributed systems"
    },
    {
      title: "UI/UX Design",
      description: "User interface design principles and user experience optimization"
    },
        {
      title: "SQL(Intermediate)",
      description: "Proficient in SQL for intermediate-level database design, querying, and data manipulation."
    },
     {
      title: "Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate",
      description: "Validated foundational skills in AI and ML with practical application using Oracle Cloud services."
    }

  ];

  return (
    <section id="certificates" className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-12 text-center">
          <span className="text-cyan-400">Certificates</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {certificates.map((cert, index) => (
            <div
              key={index}
              className="glass-card p-6 md:p-8 rounded-2xl backdrop-blur-lg bg-white/8 border border-white/10 shadow-2xl hover:bg-white/12 transition-all duration-500 hover:scale-105 hover:shadow-cyan-400/20 group"
            >
              <div className="flex items-start space-x-4">
                {/* Certificate Icon */}
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center w-12 h-12 bg-gradient-to-r from-cyan-500/20 to-blue-600/20 rounded-lg group-hover:from-cyan-400/30 group-hover:to-blue-500/30 transition-all duration-300">
                    <Award className="w-6 h-6 text-cyan-400 group-hover:text-cyan-300 transition-colors duration-300" />
                  </div>
                </div>

                {/* Certificate Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center mb-2">
                    <h3 className="text-xl font-bold text-white">
                      {cert.title}
                    </h3>
                    <CheckCircle className="w-5 h-5 text-green-400 ml-2 flex-shrink-0" />
                  </div>
                  <p className="text-gray-300 leading-relaxed">
                    {cert.description}
                  </p>
                </div>
              </div>

              {/* Certificate verification indicator */}
              <div className="mt-4 pt-4 border-t border-white/10">
                <span className="inline-flex items-center px-3 py-1 bg-green-500/20 border border-green-500/30 rounded-full text-green-300 text-sm font-medium">
                  <CheckCircle className="w-3 h-3 mr-1" />
                  Verified
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certificates;