import { Mail, Phone, MapPin, Linkedin, Send } from 'lucide-react';

const Contact = () => {
  return (
    <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl font-bold mb-12 text-center gradient-text">
          Get In Touch
        </h2>

        <div className="glass-effect rounded-xl p-8">
          <div className="text-center mb-8">
            <p className="text-lg text-slate-300 leading-relaxed">
              I'm always open to discussing new opportunities, innovative projects, or potential collaborations. Feel free to reach out!
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <a
              href="mailto:jainil.kothari07@gmail.com"
              className="flex items-center gap-4 p-4 glass-effect rounded-lg hover-glow group"
            >
              <div className="w-12 h-12 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                <Mail className="text-slate-950" size={24} />
              </div>
              <div>
                <p className="text-sm text-slate-400 font-medium">Email</p>
                <p className="text-cyan-300 font-semibold">jainil.kothari07@gmail.com</p>
              </div>
            </a>

            <a
              href="tel:+917014372459"
              className="flex items-center gap-4 p-4 glass-effect rounded-lg hover-glow group"
            >
              <div className="w-12 h-12 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                <Phone className="text-slate-950" size={24} />
              </div>
              <div>
                <p className="text-sm text-slate-400 font-medium">Phone</p>
                <p className="text-cyan-300 font-semibold">+91 7014372459</p>
              </div>
            </a>

            <a
              href="https://linkedin.com/in/jainil-kothari-8237b426b"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 p-4 glass-effect rounded-lg hover-glow group"
            >
              <div className="w-12 h-12 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                <Linkedin className="text-slate-950" size={24} />
              </div>
              <div>
                <p className="text-sm text-slate-400 font-medium">LinkedIn</p>
                <p className="text-cyan-300 font-semibold">Connect with me</p>
              </div>
            </a>

            <div className="flex items-center gap-4 p-4 glass-effect rounded-lg">
              <div className="w-12 h-12 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-lg flex items-center justify-center">
                <MapPin className="text-slate-950" size={24} />
              </div>
              <div>
                <p className="text-sm text-slate-400 font-medium">Location</p>
                <p className="text-cyan-300 font-semibold">Pune, Maharashtra</p>
              </div>
            </div>
          </div>

          <div className="text-center">
            <a
              href="mailto:jainil.kothari07@gmail.com"
              className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 text-slate-950 rounded-lg font-semibold hover-glow"
            >
              <Send size={20} />
              Send me an email
            </a>
          </div>
        </div>

        <div className="mt-12 text-center text-slate-400">
          <p className="mb-2">Designed & Built by Jainil Kothari</p>
          <p className="text-sm">Made with React, TypeScript & Tailwind CSS</p>
        </div>
      </div>
    </section>
  );
};

export default Contact;
