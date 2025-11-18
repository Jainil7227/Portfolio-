import { GraduationCap, Calendar, Award } from 'lucide-react';

const Education = () => {
  const education = [
    {
      degree: 'BE in Artificial Intelligence and Data Science',
      institution: 'Ajeenkya DY Patil School of Engineering',
      university: 'Savitribai Phule Pune University',
      period: 'Expected Graduation: 2028',
      grade: 'CGPA: 8.86',
      highlight: 'Top Performer',
      color: 'blue',
    },
    {
      degree: 'HSC (12th Grade)',
      institution: 'St. Anthony\'s Sr. Sec. School',
      board: 'CBSE Board',
      period: '2024',
      grade: 'Percentage: 88.2%',
      highlight: 'Consistent Performer',
      color: 'green',
    },
    {
      degree: 'SSC (10th Grade)',
      institution: 'St. Anthony\'s Sr. Sec. School',
      board: 'CBSE Board',
      period: '2022',
      grade: 'Percentage: 96.4%',
      highlight: 'Top Scorer',
      color: 'orange',
    },
  ];

  return (
    <section id="education" className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-900/50">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold mb-12 text-center gradient-text">
          Education
        </h2>

        <div className="space-y-6">
          {education.map((edu, index) => (
            <div
              key={index}
              className="glass-effect hover-glow rounded-xl p-6 md:p-8"
            >
              <div className="flex flex-col md:flex-row gap-6">
                <div className="flex-shrink-0">
                  <div className="w-16 h-16 rounded-xl flex items-center justify-center bg-gradient-to-br from-cyan-500 to-blue-600">
                    <GraduationCap className="text-slate-950" size={32} />
                  </div>
                </div>

                <div className="flex-grow">
                  <div className="flex flex-wrap items-start justify-between gap-4 mb-3">
                    <div>
                      <h3 className="text-2xl font-bold text-cyan-300 mb-1">
                        {edu.degree}
                      </h3>
                      <p className="text-lg text-slate-300 font-medium">
                        {edu.institution}
                      </p>
                      {edu.university && (
                        <p className="text-slate-400">{edu.university}</p>
                      )}
                      {edu.board && <p className="text-slate-400">{edu.board}</p>}
                    </div>

                    <div className="text-right">
                      <div className="flex items-center gap-2 text-slate-400 mb-2">
                        <Calendar size={18} />
                        <span>{edu.period}</span>
                      </div>
                      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-slate-950 text-sm font-semibold bg-gradient-to-r from-cyan-500 to-blue-600">
                        <Award size={16} />
                        {edu.highlight}
                      </div>
                    </div>
                  </div>

                  <div className="bg-slate-700/50 rounded-lg p-4 inline-block">
                    <p className="text-xl font-bold text-cyan-300">{edu.grade}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
