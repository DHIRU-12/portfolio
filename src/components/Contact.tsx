import { useEffect, useRef, useState } from 'react';
import { Mail, Phone, Github, Linkedin, Instagram, Send } from 'lucide-react';

const Contact = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
          }
        });
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const contactInfo = [
    {
      icon: Mail,
      label: 'Email',
      value: 'dhirukry@gmail.com',
      link: 'mailto:dhirukry@gmail.com',
      color: 'from-cyan-500 to-blue-600',
    },
    {
      icon: Phone,
      label: 'Phone',
      value: '+91 6202117412',
      link: 'tel:+916202117412',
      color: 'from-blue-500 to-cyan-600',
    },
    {
      icon: Github,
      label: 'GitHub',
      value: 'DHIRU-12',
      link: 'https://github.com/DHIRU-12',
      color: 'from-cyan-600 to-blue-500',
    },
    {
      icon: Linkedin,
      label: 'LinkedIn',
      value: 'dhiru-kumar',
      link: 'https://www.linkedin.com/in/dhiru-kumar-93986a37a/',
      color: 'from-blue-600 to-cyan-500',
    },
  ];

  return (
    <section id="contact" className="py-20 relative" ref={sectionRef}>
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl -bottom-48 -left-48 animate-pulse"></div>
        <div className="absolute w-96 h-96 bg-blue-500/20 rounded-full blur-3xl -top-48 -right-48 animate-pulse"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div
          className={`text-center mb-16 transform transition-all duration-1000 ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
          }`}
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            Get In Touch
          </h2>
          <div className="h-1 w-20 bg-gradient-to-r from-cyan-400 to-blue-500 mx-auto rounded-full mb-6"></div>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            Feel free to reach out for collaborations, opportunities, or just a friendly conversation about engineering and technology.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {contactInfo.map((info, index) => (
            <a
              key={index}
              href={info.link}
              target={info.link.startsWith('http') ? '_blank' : undefined}
              rel={info.link.startsWith('http') ? 'noopener noreferrer' : undefined}
              className={`bg-slate-800/50 backdrop-blur-sm p-6 rounded-xl border border-slate-700 hover:border-cyan-500/50 transition-all duration-500 transform ${
                isVisible
                  ? 'translate-y-0 opacity-100'
                  : 'translate-y-10 opacity-0'
              } hover:scale-105 hover:shadow-lg hover:shadow-cyan-500/20 group`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div
                className={`bg-gradient-to-r ${info.color} w-14 h-14 rounded-lg flex items-center justify-center mb-4 group-hover:rotate-12 transition-transform duration-300`}
              >
                <info.icon className="text-white" size={28} />
              </div>

              <h3 className="text-lg font-bold text-white mb-2">
                {info.label}
              </h3>

              <p className="text-gray-400 text-sm break-words group-hover:text-cyan-400 transition-colors duration-300">
                {info.value}
              </p>
            </a>
          ))}
        </div>

        <div
          className={`bg-slate-800/50 backdrop-blur-sm p-8 rounded-xl border border-slate-700 transform transition-all duration-1000 delay-500 ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
          }`}
        >
          <div className="text-center mb-8">
            <Send className="w-12 h-12 text-cyan-400 mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-white mb-2">
              Let's Connect
            </h3>
            <p className="text-gray-400">
              Open to opportunities, collaborations, and conversations
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="https://github.com/DHIRU-12"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 bg-slate-700 hover:bg-slate-600 text-white rounded-lg transition-all duration-300 transform hover:scale-105 flex items-center gap-2"
            >
              <Github size={20} />
              <span>GitHub</span>
            </a>
            <a
              href="https://www.linkedin.com/in/dhiru-kumar-93986a37a/"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 bg-slate-700 hover:bg-slate-600 text-white rounded-lg transition-all duration-300 transform hover:scale-105 flex items-center gap-2"
            >
              <Linkedin size={20} />
              <span>LinkedIn</span>
            </a>
            <a
              href="https://www.instagram.com/dhiru_kr/"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 bg-slate-700 hover:bg-slate-600 text-white rounded-lg transition-all duration-300 transform hover:scale-105 flex items-center gap-2"
            >
              <Instagram size={20} />
              <span>Instagram</span>
            </a>
            <a
              href="mailto:dhirukry@gmail.com"
              className="px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-lg hover:from-cyan-600 hover:to-blue-700 transition-all duration-300 transform hover:scale-105 flex items-center gap-2"
            >
              <Mail size={20} />
              <span>Send Email</span>
            </a>
          </div>
        </div>

        <div
          className={`text-center mt-12 transform transition-all duration-1000 delay-700 ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
          }`}
        >
          <p className="text-gray-400">
            Built with passion by Dhiru Kumar
          </p>
          <p className="text-gray-500 text-sm mt-2">
            NIT Patna | Mechanical Engineering
          </p>
        </div>
      </div>
    </section>
  );
};

export default Contact;
