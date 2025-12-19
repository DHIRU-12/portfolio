import { useEffect, useRef, useState } from 'react';
import { Trophy, Award, Star, Medal } from 'lucide-react';

const Achievements = () => {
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

  const achievements = [
    {
      icon: Trophy,
      title: 'Akash Talent Hunt Exam',
      description: 'All Bihar Rank 32',
      color: 'from-yellow-400 to-orange-500',
    },
    {
      icon: Medal,
      title: 'Bihar Free Coaching (JEE)',
      description: 'All Bihar Rank 29, 5th Division Rank',
      color: 'from-cyan-400 to-blue-500',
    },
    {
      icon: Star,
      title: 'Bihar Polytechnic Entrance',
      description: 'All Bihar Rank 12',
      color: 'from-blue-400 to-cyan-500',
    },
    {
      icon: Award,
      title: 'School Excellence',
      description: '3rd Rank - Class 10th School Topper',
      color: 'from-cyan-500 to-blue-600',
    },
    {
      icon: Trophy,
      title: 'Dainik Jagran Award',
      description: 'Pratibha Samman Award Recipient',
      color: 'from-blue-500 to-cyan-600',
    },
    {
      icon: Award,
      title: 'Hindustan Award',
      description: 'Pratibha Samman Award Recipient',
      color: 'from-cyan-600 to-blue-400',
    },
    {
      icon: Star,
      title: 'Vidyadhan Scholarship',
      description: 'Recipient since Class 11',
      color: 'from-blue-600 to-cyan-400',
    },
    {
      icon: Medal,
      title: 'Active Participation',
      description: 'Academic programs, workshops & college activities',
      color: 'from-cyan-400 to-blue-600',
    },
  ];

  return (
    <section id="achievements" className="py-20 relative" ref={sectionRef}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className={`text-center mb-16 transform transition-all duration-1000 ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
          }`}
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            Achievements & Recognition
          </h2>
          <div className="h-1 w-20 bg-gradient-to-r from-cyan-400 to-blue-500 mx-auto rounded-full"></div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {achievements.map((achievement, index) => (
            <div
              key={index}
              className={`bg-slate-800/50 backdrop-blur-sm p-6 rounded-xl border border-slate-700 hover:border-cyan-500/50 transition-all duration-500 transform ${
                isVisible
                  ? 'translate-y-0 opacity-100'
                  : 'translate-y-10 opacity-0'
              } hover:scale-105 hover:shadow-lg hover:shadow-cyan-500/20 group`}
              style={{ transitionDelay: `${index * 75}ms` }}
            >
              <div
                className={`bg-gradient-to-r ${achievement.color} w-14 h-14 rounded-lg flex items-center justify-center mb-4 group-hover:rotate-12 transition-transform duration-300`}
              >
                <achievement.icon className="text-white" size={28} />
              </div>

              <h3 className="text-lg font-bold text-white mb-2 group-hover:text-cyan-400 transition-colors duration-300">
                {achievement.title}
              </h3>

              <p className="text-gray-400 text-sm leading-relaxed">
                {achievement.description}
              </p>
            </div>
          ))}
        </div>

        <div
          className={`mt-12 text-center transform transition-all duration-1000 delay-700 ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
          }`}
        >
          <div className="bg-slate-800/50 backdrop-blur-sm p-8 rounded-xl border border-slate-700 inline-block">
            <p className="text-xl text-cyan-400 font-semibold mb-2">
              Committed to Excellence
            </p>
            <p className="text-gray-300">
              Continuously striving for academic and personal growth
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Achievements;
