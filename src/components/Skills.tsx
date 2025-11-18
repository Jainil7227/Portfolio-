import { Code, Cpu, Lightbulb, Keyboard } from 'lucide-react';

const Skills = () => {
  const skillCategories = [
    {
      icon: Code,
      title: 'Programming Languages',
      color: 'blue',
      skills: [
        { name: 'C++', level: 'Proficient' },
        { name: 'C', level: 'Intermediate' },
        { name: 'Python', level: 'Intermediate' },
      ],
    },
    {
      icon: Cpu,
      title: 'AI & Prompt Engineering',
      color: 'green',
      skills: [
        { name: 'Claude AI', level: 'Proficient' },
        { name: 'ChatGPT', level: 'Proficient' },
        { name: 'GitHub Copilot', level: 'Proficient' },
      ],
    },
    {
      icon: Lightbulb,
      title: 'Core Strengths',
      color: 'orange',
      skills: [
        { name: 'Problem Solving', level: 'Strong' },
        { name: 'Logic Building', level: 'Strong' },
        { name: 'Basic Algorithms', level: 'Good' },
      ],
    },
    {
      icon: Keyboard,
      title: 'Other Skills',
      color: 'slate',
      skills: [
        { name: 'Touch Typing', level: 'High-speed, accurate' },
        { name: 'English', level: 'Fluent' },
        { name: 'Hindi', level: 'Fluent' },
      ],
    },
  ];

  const updatedCategories = skillCategories.map((category) => ({
    ...category,
    skills: category.skills.map((skill) => ({
      ...skill,
      width:
        skill.level === 'Proficient' || skill.level === 'Strong' || skill.level === 'Expert'
          ? '90%'
          : skill.level === 'Intermediate' || skill.level === 'Good'
          ? '70%'
          : '85%',
    })),
  }));

  return (
    <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold mb-12 text-center gradient-text">
          Technical Skills
        </h2>

        <div className="grid md:grid-cols-2 gap-6">
          {updatedCategories.map((category, index) => {
            const Icon = category.icon;
            return (
              <div key={index} className="glass-effect hover-glow rounded-xl p-6">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-lg flex items-center justify-center">
                    <Icon className="text-slate-950" size={24} />
                  </div>
                  <h3 className="text-xl font-semibold text-cyan-300">
                    {category.title}
                  </h3>
                </div>

                <div className="space-y-4">
                  {category.skills.map((skill, skillIndex) => (
                    <div key={skillIndex}>
                      <div className="flex justify-between mb-2">
                        <span className="text-slate-300 font-medium">
                          {skill.name}
                        </span>
                        <span className="text-slate-500 text-sm">
                          {skill.level}
                        </span>
                      </div>
                      <div className="w-full bg-slate-700/50 rounded-full h-2 overflow-hidden">
                        <div
                          className="bg-gradient-to-r from-cyan-500 to-blue-600 h-2 rounded-full transition-all duration-500"
                          style={{ width: skill.width }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Skills;
