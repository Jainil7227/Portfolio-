import { Trophy, Medal, Star, ExternalLink } from 'lucide-react';

const Awards = () => {
  const awards = [
    {
      icon: Trophy,
      position: '3rd Position',
      title: 'Innovation, Design and Entrepreneurship Advancement (I.D.E.A) Bootcamp & Pitch Fest 2025',
      organization: 'ADYPSOE',
      project: 'Gram Connect',
      description:
        'Platform empowering rural India through location-based jobs, rentals, and farmer-to-buyer connections.',
      link: 'https://linkedin.com/in/jainil-kothari-8237b426b',
      color: 'orange',
    },
    {
      icon: Medal,
      position: '2nd Prize',
      title: 'Smart Traffic Management System',
      organization: 'Design Thinking and Innovation Lab exhibition, ADYPSOE',
      year: '2025',
      color: 'blue',
    },
    {
      icon: Star,
      position: 'Top Academic Performer',
      title: 'CGPA 8.86',
      organization: 'Ajeenkya DY Patil School of Engineering',
      color: 'green',
    },
  ];

  const academicAchievements = [
    { title: '96.4% in Class 10', subtitle: 'Top Scorer, St. Anthony\'s Sr. Sec. School' },
    { title: '88.2% in Class 12', subtitle: 'Consistent Performer' },
  ];

  return (
    <section id="awards" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold mb-12 text-center gradient-text">
          Awards & Achievements
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {awards.map((award, index) => {
            const Icon = award.icon;
            return (
              <div
                key={index}
                className="glass-effect hover-glow rounded-xl p-6"
              >
                <div className="w-16 h-16 rounded-xl flex items-center justify-center mb-4 bg-gradient-to-br from-cyan-500 to-blue-600">
                  <Icon className="text-slate-950" size={28} />
                </div>

                <div className="mb-2">
                  <span className="inline-block px-3 py-1 rounded-full text-sm font-semibold text-slate-950 mb-3 bg-gradient-to-r from-cyan-500 to-blue-600">
                    {award.position}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-cyan-300 mb-2">
                  {award.title}
                </h3>
                <p className="text-slate-400 text-sm mb-3">
                  {award.organization}
                </p>

                {award.project && (
                  <div className="mb-3">
                    <p className="font-semibold text-cyan-400 text-sm mb-1">
                      Project: {award.project}
                    </p>
                    <p className="text-slate-400 text-sm">{award.description}</p>
                  </div>
                )}

                {award.link && (
                  <a
                    href={award.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-cyan-400 hover:text-cyan-300 text-sm font-medium mt-2"
                  >
                    View Details
                    <ExternalLink size={14} />
                  </a>
                )}
              </div>
            );
          })}
        </div>

        <div className="glass-effect rounded-xl p-8">
          <h3 className="text-2xl font-bold gradient-text mb-6 text-center">
            Academic Excellence
          </h3>
          <div className="grid md:grid-cols-2 gap-6">
            {academicAchievements.map((achievement, index) => (
              <div key={index} className="bg-slate-700/30 rounded-lg p-6">
                <h4 className="text-xl font-bold text-cyan-300 mb-2">
                  {achievement.title}
                </h4>
                <p className="text-slate-400">{achievement.subtitle}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Awards;
