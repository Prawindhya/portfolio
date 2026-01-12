import React, { useEffect, useRef } from 'react';
export const Skills = () => {
  const skillsRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const skillBars = entry.target.querySelectorAll('.skill-bar-fill');
          skillBars.forEach((bar, index) => {
            if (bar instanceof HTMLElement) {
              setTimeout(() => {
                bar.style.width = bar.dataset.width || '0%';
                bar.style.opacity = '1';
              }, index * 100);
            }
          });
        }
      });
    }, {
      threshold: 0.1
    });
    if (skillsRef.current) {
      observer.observe(skillsRef.current);
    }
    return () => {
      if (skillsRef.current) {
        observer.unobserve(skillsRef.current);
      }
    };
  }, []);
  const skills = [{
    name: 'Figma',
    percentage: 98,
    description: 'Expert in UI/UX design and prototyping'
  }, {
    name: 'HTML/CSS',
    percentage: 90,
    description: 'Creating responsive and beautiful web layouts'
  }, {
    name: 'Kotlin',
    percentage: 85,
    description: 'Building native Android applications'
  }, {
    name: 'React',
    percentage: 80,
    description: 'Developing interactive web applications'
  }, {
    name: 'Java',
    percentage: 90,
    description: 'Object-oriented programming and Android development'
  }, {
    name: 'JavaScript',
    percentage: 85,
    description: 'Frontend and backend web development'
  }, {
    name: 'C++',
    percentage: 82,
    description: 'System programming and algorithm implementation'
  }, {
    name: 'Android Studio',
    percentage: 80,
    description: 'Mobile app development environment'
  }, {
    name: 'Python',
    percentage: 75,
    description: 'Data analysis and machine learning'
  }, {
    name: 'C',
    percentage: 95,
    description: 'Low-level programming and system development'
  }];
  return <section id="skills" className="py-20 relative">
      {/* Particle background */}
      <div className="absolute inset-0 overflow-hidden opacity-10 pointer-events-none">
        <div className="particles">
          {Array.from({
          length: 30
        }).map((_, i) => <div key={i} className="particle" style={{
          left: `${Math.random() * 100}%`,
          top: `${Math.random() * 100}%`,
          width: `${Math.random() * 8 + 2}px`,
          height: `${Math.random() * 8 + 2}px`,
          backgroundColor: Math.random() > 0.5 ? '#8a7aff' : '#ff7aaa',
          animationDuration: `${Math.random() * 10 + 5}s`
        }}></div>)}
        </div>
      </div>
      <div className="flex flex-col items-center mb-16">
        <h2 className="text-3xl sm:text-4xl font-bold">
          Skills & <span className="text-[#8a7aff]">Expertise</span>
        </h2>
        <div className="mt-2 w-20 h-1 bg-gradient-to-r from-[#8a7aff] to-[#ff7aaa] rounded-full"></div>
      </div>
      <div ref={skillsRef} className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8">
        {skills.map((skill, index) => <div key={index} className="relative group">
            <div className="flex justify-between mb-2">
              <h3 className="font-medium">{skill.name}</h3>
              <span className="text-[#8a7aff] font-mono">
                {skill.percentage}%
              </span>
            </div>
            <div className="h-2 bg-[#1a1a4a] rounded-full overflow-hidden border border-[#8a7aff]/20 group-hover:border-[#8a7aff]/50 transition-colors">
              <div className="skill-bar-fill h-full bg-gradient-to-r from-[#8a7aff] to-[#ff7aaa] rounded-full opacity-0 transition-all duration-1000 ease-out" style={{
            width: '0%'
          }} data-width={`${skill.percentage}%`}></div>
            </div>
            {/* Tooltip */}
            <div className="absolute -bottom-10 left-0 right-0 bg-[#1a1a4a] text-white text-xs py-2 px-3 rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10">
              {skill.description}
            </div>
          </div>)}
      </div>
      <div className="mt-20 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-6">
        {[{
        name: 'React',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg'
      }, {
        name: 'JavaScript',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg'
      }, {
        name: 'Python',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg'
      }, {
        name: 'Firebase',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-plain.svg'
      }, {
        name: 'Figma',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg'
      }, {
        name: 'Kotlin',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kotlin/kotlin-original.svg'
      }].map((tech, index) => <div key={index} className="flex flex-col items-center p-4 bg-[#1a1a4a]/50 backdrop-blur-sm rounded-lg border border-[#8a7aff]/20 hover:border-[#8a7aff]/50 transition-all hover:-translate-y-1">
            <img src={tech.icon} alt={tech.name} className="w-12 h-12" />
            <h4 className="mt-3 text-sm text-center">{tech.name}</h4>
          </div>)}
      </div>
      <style jsx>{`
        @keyframes float {
          0%,
          100% {
            transform: translateY(0) translateX(0);
          }
          25% {
            transform: translateY(-10px) translateX(10px);
          }
          50% {
            transform: translateY(5px) translateX(-5px);
          }
          75% {
            transform: translateY(-5px) translateX(-10px);
          }
        }
        .particles {
          width: 100%;
          height: 100%;
          position: absolute;
        }
        .particle {
          position: absolute;
          border-radius: 50%;
          animation: float infinite linear;
        }
      `}</style>
    </section>;
};