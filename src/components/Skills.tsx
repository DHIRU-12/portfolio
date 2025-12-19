import { useEffect, useRef, useState } from 'react';
import {
  Wrench,
  Cpu,
  Code,
  Shield,
  Users,
  PenTool,
} from 'lucide-react';

const Skills = () => {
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

  const skillCategories = [
    {
      icon: Wrench,
      title: 'Core Mechanical Skills',
      color: 'from-cyan-500 to-blue-600',
      skills: [
        'Engineering Mechanics',
        'Thermodynamics',
        'Strength of Materials',
        'Manufacturing Processes',
        'Machine Design',
        'Engineering Drawing & Design',
        'Electrical & Electronics Basics',
      ],
    },
    {
      icon: PenTool,
      title: 'Design & Tools',
      color: 'from-blue-500 to-cyan-600',
      skills: [
        'AutoCAD',
        'Engineering Drawing',
        'Technical Visualization',
      ],
    },
    {
      icon: Code,
      title: 'Technical Skills',
      color: 'from-cyan-600 to-blue-500',
      skills: [
        'C Programming',
        'Microsoft Office Suite',
        'Problem Solving',
        'Analytical Thinking',
      ],
    },
    {
      icon: Cpu,
      title: 'Emerging Technologies',
      color: 'from-blue-600 to-cyan-500',
      skills: [
        'Artificial Intelligence',
        'Machine Learning',
        'Cybersecurity',
      ],
    },
    {
      icon: Users,
      title: 'Soft Skills',
      color: 'from-cyan-500 to-blue-600',
      skills: [
        'Teamwork & Collaboration',
        'Communication',
        'Leadership',
        'Time Management',
      ],
    },
  ];

  return (
    <section id="skills" className="py-20 relative" ref={sectionRef}>
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl top-1/4 left-1/4 animate-pulse"></div>
        <div className="absolute w-96 h-96 bg-blue-500/10 rounded-full blur-3xl bottom-1/4 right-1/4 animate-pulse"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div
          className={`text-center mb-16 transform transition-all duration-1000 ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
          }`}
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            Skills & Expertise
          </h2>
          <div className="h-1 w-20 bg-gradient-to-r from-cyan-400 to-blue-500 mx-auto rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, index) => (
            <div
              key={index}
              className={`bg-slate-800/50 backdrop-blur-sm p-8 rounded-xl border border-slate-700 hover:border-cyan-500/50 transition-all duration-500 transform ${
                isVisible
                  ? 'translate-y-0 opacity-100'
                  : 'translate-y-10 opacity-0'
              } hover:scale-105 hover:shadow-lg hover:shadow-cyan-500/20`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div
                className={`bg-gradient-to-r ${category.color} w-16 h-16 rounded-lg flex items-center justify-center mb-6`}
              >
                <category.icon className="text-white" size={32} />
              </div>

              <h3 className="text-xl font-bold text-white mb-6">
                {category.title}
              </h3>

              <ul className="space-y-3">
                {category.skills.map((skill, skillIndex) => (
                  <li
                    key={skillIndex}
                    className="flex items-center text-gray-300 group"
                  >
                    <span className="w-2 h-2 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full mr-3 group-hover:scale-150 transition-transform duration-300"></span>
                    <span className="group-hover:text-white transition-colors duration-300">
                      {skill}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
