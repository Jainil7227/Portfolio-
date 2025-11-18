import { Linkedin, Mail, Phone, MapPin, ChevronDown, Code } from 'lucide-react';

const Hero = () => {
  const scrollToAbout = () => {
    const element = document.getElementById('about');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center pt-16 px-4 sm:px-6 lg:px-8 relative overflow-hidden"
    >
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 right-10 w-72 h-72 bg-cyan-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-10 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-4xl mx-auto text-center relative z-10">
        <div className="mb-8">
          <div className="w-32 h-32 mx-auto mb-6 rounded-full bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center text-slate-950 text-5xl font-bold glow-effect animate-float">
            <Code size={56} />
          </div>
        </div>

        <h1 className="text-6xl md:text-7xl font-bold mb-4 gradient-text">
          Jainil Kothari
        </h1>

        <p className="text-xl md:text-2xl text-slate-300 mb-6 font-light tracking-wide">
          BE Student in AI & Data Science
        </p>

        <p className="text-lg text-slate-400 max-w-2xl mx-auto mb-12 leading-relaxed">
          Motivated engineering student passionate about building innovative solutions.
          Proficient in programming, AI-assisted development, and problem-solving.
        </p>

        <div className="flex flex-wrap justify-center gap-4 mb-12">
          <a
            href="https://linkedin.com/in/jainil-kothari-8237b426b"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-600 text-slate-950 rounded-lg font-semibold hover-glow"
          >
            <Linkedin size={20} />
            LinkedIn
          </a>
          <a
            href="mailto:jainil.kothari07@gmail.com"
            className="flex items-center gap-2 px-6 py-3 glass-effect text-cyan-400 rounded-lg font-semibold hover-glow border-cyan-500/50"
          >
            <Mail size={20} />
            Email
          </a>
        </div>

        <div className="flex flex-wrap justify-center gap-6 text-slate-400 mb-16">
          <div className="flex items-center gap-2">
            <MapPin size={18} className="text-cyan-400" />
            <span>Pune, Maharashtra</span>
          </div>
          <div className="flex items-center gap-2">
            <Phone size={18} className="text-cyan-400" />
            <span>+91 7014372459</span>
          </div>
        </div>

        <button
          onClick={scrollToAbout}
          className="animate-bounce text-cyan-400 hover:text-cyan-300 transition-colors"
          aria-label="Scroll to about section"
        >
          <ChevronDown size={32} />
        </button>
      </div>
    </section>
  );
};

export default Hero;
