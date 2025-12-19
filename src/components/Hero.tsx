import { Github, Linkedin, Instagram, Mail, ChevronDown } from 'lucide-react';
import { useEffect, useState } from 'react';

const Hero = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const scrollToAbout = () => {
    const aboutSection = document.getElementById('about');
    if (aboutSection) {
      aboutSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center relative overflow-hidden pt-16"
    >
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl -top-48 -left-48 animate-pulse"></div>
        <div className="absolute w-96 h-96 bg-blue-500/20 rounded-full blur-3xl -bottom-48 -right-48 animate-pulse"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div
            className={`text-left space-y-6 transform transition-all duration-1000 ${
              isVisible ? 'translate-x-0 opacity-100' : '-translate-x-20 opacity-0'
            }`}
          >
            <div className="space-y-2">
              <p className="text-cyan-400 text-lg font-medium tracking-wide">Hello, I'm</p>
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white">
                Dhiru Kumar
              </h1>
              <div className="h-1 w-24 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full"></div>
            </div>

            <p className="text-xl sm:text-2xl text-gray-300 leading-relaxed">
              Aspiring Mechanical Engineer
            </p>

            <p className="text-lg text-gray-400 leading-relaxed max-w-xl">
              B.Tech Student at NIT Patna | Passionate about Design, Manufacturing & Emerging Technologies
            </p>

            <div className="flex flex-wrap gap-4 pt-4">
              <a
                href="https://github.com/DHIRU-12"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-slate-800 hover:bg-slate-700 rounded-lg transition-all duration-300 hover:scale-110 hover:shadow-lg hover:shadow-cyan-500/50"
              >
                <Github className="text-gray-300" size={24} />
              </a>
              <a
                href="https://www.linkedin.com/in/dhiru-kumar-93986a37a/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-slate-800 hover:bg-slate-700 rounded-lg transition-all duration-300 hover:scale-110 hover:shadow-lg hover:shadow-cyan-500/50"
              >
                <Linkedin className="text-gray-300" size={24} />
              </a>
              <a
                href="https://www.instagram.com/dhiru_kr/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-slate-800 hover:bg-slate-700 rounded-lg transition-all duration-300 hover:scale-110 hover:shadow-lg hover:shadow-cyan-500/50"
              >
                <Instagram className="text-gray-300" size={24} />
              </a>
              <a
                href="mailto:dhirukry@gmail.com"
                className="p-3 bg-slate-800 hover:bg-slate-700 rounded-lg transition-all duration-300 hover:scale-110 hover:shadow-lg hover:shadow-cyan-500/50"
              >
                <Mail className="text-gray-300" size={24} />
              </a>
            </div>

            <div className="pt-6">
              <a
                href="#contact"
                className="inline-block px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold rounded-lg hover:from-cyan-600 hover:to-blue-700 transition-all duration-300 transform hover:scale-105 hover:shadow-lg hover:shadow-cyan-500/50"
              >
                Get In Touch
              </a>
            </div>
          </div>

          <div
            className={`relative transform transition-all duration-1000 delay-300 ${
              isVisible ? 'translate-x-0 opacity-100' : 'translate-x-20 opacity-0'
            }`}
          >
            <div className="relative w-full max-w-md mx-auto">
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full blur-2xl opacity-30 animate-pulse"></div>
              <div className="relative aspect-square rounded-full overflow-hidden border-4 border-cyan-400/30 shadow-2xl shadow-cyan-500/20">
                <img
                  src="/bhiya_pic.jpeg"
                  alt="Dhiru Kumar"
                  className="w-full h-full object-cover transform hover:scale-110 transition-transform duration-700"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <button
        onClick={scrollToAbout}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce text-gray-400 hover:text-cyan-400 transition-colors duration-300"
      >
        <ChevronDown size={40} />
      </button>
    </section>
  );
};

export default Hero;
