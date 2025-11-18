import { Target, Award, Briefcase } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-900/50">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold mb-12 text-center gradient-text">
          About Me
        </h2>

        <div className="grid md:grid-cols-3 gap-6 mb-12">
          <div className="glass-effect hover-glow rounded-xl p-6">
            <div className="w-12 h-12 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-lg flex items-center justify-center mb-4">
              <Target className="text-slate-950" size={24} />
            </div>
            <h3 className="text-xl font-semibold text-cyan-300 mb-2">
              Problem Solver
            </h3>
            <p className="text-slate-400">
              Passionate about tackling technical challenges with innovative solutions and strong logic building.
            </p>
          </div>

          <div className="glass-effect hover-glow rounded-xl p-6">
            <div className="w-12 h-12 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-lg flex items-center justify-center mb-4">
              <Award className="text-slate-950" size={24} />
            </div>
            <h3 className="text-xl font-semibold text-cyan-300 mb-2">
              Award Winner
            </h3>
            <p className="text-slate-400">
              Multiple awards including 3rd position at I.D.E.A Bootcamp and top academic performer.
            </p>
          </div>

          <div className="glass-effect hover-glow rounded-xl p-6">
            <div className="w-12 h-12 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-lg flex items-center justify-center mb-4">
              <Briefcase className="text-slate-950" size={24} />
            </div>
            <h3 className="text-xl font-semibold text-cyan-300 mb-2">
              Project Developer
            </h3>
            <p className="text-slate-400">
              Built innovative projects like Attendify app and Smart Traffic Management System.
            </p>
          </div>
        </div>

        <div className="glass-effect rounded-xl p-8">
          <p className="text-lg text-slate-300 leading-relaxed">
            I'm a motivated BE student in <span className="font-semibold gradient-text">Artificial Intelligence and Data Science</span> at Ajeenkya DY Patil School of Engineering, eager to tackle technical challenges and apply problem-solving skills in practical environments. With proficiency in programming languages like C++, C, and Python, I focus on innovative solutions and have a strong foundation in AI-assisted development using tools like Claude AI, ChatGPT, and GitHub Copilot.
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;
