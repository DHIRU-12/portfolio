import { useEffect, useRef, useState } from 'react';
import { GraduationCap, Target, Lightbulb } from 'lucide-react';

const About = () => {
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

  return (
    <section id="about" className="py-20 relative" ref={sectionRef}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className={`text-center mb-16 transform transition-all duration-1000 ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
          }`}
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            About Me
          </h2>
          <div className="h-1 w-20 bg-gradient-to-r from-cyan-400 to-blue-500 mx-auto rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {[
            {
              icon: GraduationCap,
              title: 'Education',
              description: 'First-year B.Tech student at National Institute of Technology, Patna',
              delay: 'delay-100',
            },
            {
              icon: Target,
              title: 'Focus Areas',
              description: 'Core mechanical engineering with emerging technologies like AI, ML, and Cybersecurity',
              delay: 'delay-300',
            },
            {
              icon: Lightbulb,
              title: 'Vision',
              description: 'Integrating mechanical knowledge with intelligent technologies for future engineering',
              delay: 'delay-500',
            },
          ].map((item, index) => (
            <div
              key={index}
              className={`bg-slate-800/50 backdrop-blur-sm p-8 rounded-xl border border-slate-700 hover:border-cyan-500/50 transition-all duration-500 transform ${
                isVisible
                  ? 'translate-y-0 opacity-100'
                  : 'translate-y-10 opacity-0'
              } ${item.delay} hover:scale-105 hover:shadow-lg hover:shadow-cyan-500/20`}
            >
              <div className="bg-gradient-to-r from-cyan-500 to-blue-600 w-16 h-16 rounded-lg flex items-center justify-center mb-6 mx-auto">
                <item.icon className="text-white" size={32} />
              </div>
              <h3 className="text-xl font-bold text-white mb-3 text-center">
                {item.title}
              </h3>
              <p className="text-gray-400 text-center leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        <div
          className={`bg-slate-800/50 backdrop-blur-sm p-8 rounded-xl border border-slate-700 transform transition-all duration-1000 delay-700 ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
          }`}
        >
          <p className="text-gray-300 text-lg leading-relaxed mb-6">
            As a first-year undergraduate at NIT Patna, I am focused on building a solid foundation in engineering mechanics, thermodynamics, strength of materials, manufacturing processes, and engineering design. Simultaneously, I'm exploring how intelligent technologies can enhance automation, optimization, and system security in engineering applications.
          </p>
          <p className="text-gray-300 text-lg leading-relaxed mb-6">
            I am motivated by continuous learning and actively participate in academic programs, workshops, and technical activities. I aim to develop practical skills through hands-on learning, collaborative projects, and exposure to real-world engineering challenges.
          </p>
          <p className="text-gray-300 text-lg leading-relaxed">
            Beyond academics, I am committed to self-improvement, teamwork, and leadership. I am enthusiastic about learning new tools, contributing to technical communities, and growing as an engineer who can adapt to evolving industry demands.
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;
