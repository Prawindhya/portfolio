import React, { useEffect, useRef } from 'react';
import { GraduationCapIcon, CalendarIcon } from 'lucide-react';
export const Education = () => {
  const educationRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const educationItems = entry.target.querySelectorAll('.education-item');
          educationItems.forEach((item, index) => {
            setTimeout(() => {
              item.classList.add('animate-education');
            }, index * 300);
          });
        }
      });
    }, {
      threshold: 0.1
    });
    if (educationRef.current) {
      observer.observe(educationRef.current);
    }
    return () => {
      if (educationRef.current) {
        observer.unobserve(educationRef.current);
      }
    };
  }, []);
  const education = [{
    year: '2023 - Present',
    degree: 'BSc (Hons) IT Undergraduate',
    institution: 'SLIIT'
  }, {
    year: '2021',
    degree: 'GCE Advanced Level',
    institution: 'Bandarawela Central College'
  }, {
    year: '2018',
    degree: 'Diploma in Information Technology',
    institution: 'SIBA Campus (A higher education Institute of Sri Dalada Maligawa)'
  }, {
    year: '2018',
    degree: 'Diploma in English',
    institution: 'SIBA Campus (A higher education Institute of Sri Dalada Maligawa)'
  }, {
    year: '2017',
    degree: 'GCE Ordinary Level',
    details: 'With 8A and 1C',
    institution: 'Bandarawela Central College'
  }];
  return <section id="education" className="py-20">
      <div className="flex flex-col items-center mb-16">
        <h2 className="text-3xl sm:text-4xl font-bold">
          Education <span className="text-[#8a7aff]">Timeline</span>
        </h2>
        <div className="mt-2 w-20 h-1 bg-gradient-to-r from-[#8a7aff] to-[#ff7aaa] rounded-full"></div>
      </div>
      <div ref={educationRef} className="relative">
        {/* Timeline line */}
        <div className="absolute left-0 md:left-1/2 transform md:-translate-x-1/2 top-0 bottom-0 w-1 bg-[#8a7aff]/30"></div>
        {education.map((item, index) => <div key={index} className={`education-item relative flex flex-col md:flex-row ${index % 2 === 0 ? 'md:flex-row-reverse' : ''} mb-12 opacity-0 translate-y-10`}>
            <div className="flex-1 md:pr-12 md:pl-0 pl-12">
              <div className="bg-[#1a1a4a]/70 backdrop-blur-sm p-6 rounded-lg border border-[#8a7aff]/20 hover:border-[#8a7aff]/50 transition-all hover:-translate-y-1 duration-300">
                <div className="flex items-center mb-3">
                  <CalendarIcon size={18} className="text-[#8a7aff] mr-2" />
                  <span className="text-[#8a7aff]">{item.year}</span>
                </div>
                <h3 className="text-xl font-semibold mb-1">{item.degree}</h3>
                {item.details && <p className="text-gray-300 mb-2">{item.details}</p>}
                <p className="text-gray-400">{item.institution}</p>
              </div>
            </div>
            {/* Timeline dot with glow effect */}
            <div className="absolute left-0 md:left-1/2 transform md:-translate-x-1/2 w-8 h-8 bg-[#1a1a4a] border-2 border-[#8a7aff] rounded-full flex items-center justify-center timeline-node">
              <GraduationCapIcon size={16} className="text-[#8a7aff]" />
              <div className="absolute inset-0 rounded-full bg-[#8a7aff] opacity-30 animate-ping"></div>
            </div>
          </div>)}
      </div>
      <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes glowPulse {
          0%,
          100% {
            box-shadow: 0 0 5px 0 rgba(138, 122, 255, 0.5);
          }
          50% {
            box-shadow: 0 0 15px 0 rgba(138, 122, 255, 0.8);
          }
        }
        .animate-education {
          animation: fadeInUp 0.8s ease forwards;
        }
        .timeline-node {
          animation: glowPulse 2s infinite;
        }
      `}</style>
    </section>;
};