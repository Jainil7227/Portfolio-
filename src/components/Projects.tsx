import { Smartphone, TrafficCone, ExternalLink } from 'lucide-react';

const Projects = () => {
  const projects = [
    {
      icon: Smartphone,
      title: 'Attendify',
      subtitle: 'Offline Attendance Management App',
      year: '2025',
      tech: 'Flutter',
      description:
        'Developed a 100% offline, user-friendly Android app to replace manual attendance entry and unreliable Wi-Fi ERP processes.',
      features: [
        'CSV import/export functionality',
        'Defaulter list generation',
        'Detailed dashboards',
        'Tamper-proof records',
        'Leveraged AI-assisted coding for rapid development',
      ],
      link: 'https://linkedin.com/in/jainil-kothari-8237b426b',
      color: 'blue',
    },
    {
      icon: TrafficCone,
      title: 'Smart Traffic Management System',
      subtitle: 'Arduino-based Traffic Control',
      year: '2025',
      tech: 'Arduino',
      description:
        'Designed an intelligent traffic control model with Arduino Uno, featuring emergency handling, LDR street lights, and alerts.',
      features: [
        'Priority-based signal system',
        'Emergency override functionality',
        'LDR-based street lighting',
        'Research paper approved for publication',
      ],
      link: 'https://linkedin.com/in/jainil-kothari-8237b426b',
      color: 'orange',
    },
  ];

  return (
    <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold mb-12 text-center gradient-text">
          Projects
        </h2>

        <div className="space-y-6">
          {projects.map((project, index) => {
            const Icon = project.icon;
            return (
              <div
                key={index}
                className="glass-effect hover-glow rounded-xl p-8"
              >
                <div className="flex flex-col md:flex-row gap-6">
                  <div className="flex-shrink-0">
                    <div className="w-16 h-16 rounded-xl flex items-center justify-center bg-gradient-to-br from-cyan-500 to-blue-600">
                      <Icon className="text-slate-950" size={32} />
                    </div>
                  </div>

                  <div className="flex-grow">
                    <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                      <div>
                        <h3 className="text-2xl font-bold text-cyan-300 mb-1">
                          {project.title}
                        </h3>
                        <p className="text-slate-400 mb-2">
                          {project.subtitle}
                        </p>
                        <div className="flex gap-3 text-sm">
                          <span className="bg-slate-700/50 px-3 py-1 rounded-full text-slate-300">
                            {project.tech}
                          </span>
                          <span className="bg-slate-700/50 px-3 py-1 rounded-full text-slate-300">
                            {project.year}
                          </span>
                        </div>
                      </div>
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-cyan-500 to-blue-600 text-slate-950 rounded-lg font-semibold hover-glow"
                      >
                        View Project
                        <ExternalLink size={16} />
                      </a>
                    </div>

                    <p className="text-slate-300 mb-4 leading-relaxed">
                      {project.description}
                    </p>

                    <div>
                      <h4 className="font-semibold text-cyan-300 mb-2">
                        Key Features:
                      </h4>
                      <ul className="grid md:grid-cols-2 gap-2">
                        {project.features.map((feature, featureIndex) => (
                          <li
                            key={featureIndex}
                            className="flex items-start gap-2 text-slate-400"
                          >
                            <span className="text-cyan-400 mt-1">•</span>
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Projects;
