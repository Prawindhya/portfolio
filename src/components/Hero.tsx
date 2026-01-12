import React, { useEffect, useRef } from 'react';
import { ChevronDownIcon, CodeIcon, RocketIcon, DownloadIcon } from 'lucide-react';
export const Hero = () => {
  const greetingRef = useRef<HTMLDivElement>(null);
  const nameRef = useRef<HTMLHeadingElement>(null);
  const taglineRef = useRef<HTMLParagraphElement>(null);
  const bioRef = useRef<HTMLParagraphElement>(null);
  const rocketRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const typingEffect = (element: HTMLElement, text: string, delay: number = 100) => {
      let i = 0;
      element.textContent = '';
      const typing = setInterval(() => {
        if (i < text.length) {
          element.textContent += text.charAt(i);
          i++;
        } else {
          clearInterval(typing);
        }
      }, delay);
    };
    // Reset and start animations in sequence
    setTimeout(() => {
      if (greetingRef.current) {
        typingEffect(greetingRef.current, 'Hi there! ', 80);
      }
    }, 300);
    setTimeout(() => {
      if (nameRef.current) {
        typingEffect(nameRef.current, 'Prawindhya Chathumini', 80);
      }
    }, 1500);
    setTimeout(() => {
      if (taglineRef.current) {
        typingEffect(taglineRef.current, "Shaping tomorrow's tech through creativity & code", 50);
      }
    }, 3500);
    setTimeout(() => {
      if (bioRef.current) {
        bioRef.current.classList.add('animate-fade-in');
      }
    }, 5500);
    // Animate rocket
    setTimeout(() => {
      if (rocketRef.current) {
        rocketRef.current.classList.add('rocket-animate');
      }
    }, 5000);
  }, []);
  return <section id="home" className="min-h-screen flex flex-col justify-center pt-20">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="order-2 lg:order-1">
          {/* Greeting */}
          <div ref={greetingRef} className="text-xl text-[#ff7aaa] mb-2 font-medium empty-content"></div>
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-tight">
            <span ref={nameRef} className="animated-text bg-gradient-to-r from-[#8a7aff] to-[#ff7aaa] text-transparent bg-clip-text empty-content"></span>
          </h1>
          <div className="mt-6 flex items-center">
            <p ref={taglineRef} className="text-xl text-gray-300 max-w-lg empty-content bg-gradient-to-r from-[#8a7aff] to-[#ff7aaa] text-transparent bg-clip-text font-semibold"></p>
            <div ref={rocketRef} className="relative ml-3 inline-block opacity-0">
              <div className="rocket-container">
                <RocketIcon className="text-[#ff7aaa] rocket-icon" size={28} />
                <div className="rocket-flames"></div>
              </div>
            </div>
          </div>
          <p ref={bioRef} className="mt-4 text-gray-400 max-w-lg opacity-0">
            BSc (Hons) IT Undergraduate at SLIIT passionate about AI, Mobile App
            Development, UI/UX, and Space Tech.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <a href="#projects" className="px-6 py-3 bg-gradient-to-r from-[#8a7aff] to-[#ff7aaa] rounded-lg text-white font-medium hover:opacity-90 transition-opacity flex items-center animate-pulse-subtle">
              <CodeIcon size={18} className="mr-2" />
              View Projects
            </a>
            <a href="#about" className="px-6 py-3 bg-[#1a1a4a] border border-[#8a7aff]/30 rounded-lg text-white font-medium hover:bg-[#2a2a5a] transition-colors">
              About Me
            </a>
            <a href="#" className="px-6 py-3 bg-[#1a1a4a] border border-[#8a7aff]/30 rounded-lg text-white font-medium hover:bg-[#2a2a5a] transition-colors flex items-center">
              <DownloadIcon size={18} className="mr-2" />
              Download CV
            </a>
          </div>
          <div className="mt-12 grid grid-cols-3 gap-4">
            <div className="bg-[#1a1a4a]/50 backdrop-blur-sm p-4 rounded-lg border border-[#8a7aff]/20 hover:border-[#8a7aff]/50 transition-all hover:-translate-y-1 duration-300">
              <h3 className="text-3xl font-bold text-[#8a7aff] counter" data-target="2">
                2
              </h3>
              <p className="text-sm text-gray-400 mt-1">Years Experience</p>
            </div>
            <div className="bg-[#1a1a4a]/50 backdrop-blur-sm p-4 rounded-lg border border-[#8a7aff]/20 hover:border-[#8a7aff]/50 transition-all hover:-translate-y-1 duration-300">
              <h3 className="text-3xl font-bold text-[#8a7aff] counter" data-target="5">
                4+
              </h3>
              <p className="text-sm text-gray-400 mt-1">Projects Completed</p>
            </div>
            <div className="bg-[#1a1a4a]/50 backdrop-blur-sm p-4 rounded-lg border border-[#8a7aff]/20 hover:border-[#8a7aff]/50 transition-all hover:-translate-y-1 duration-300">
              <h3 className="text-3xl font-bold text-[#8a7aff] counter" data-target="8">
                9+
              </h3>
              <p className="text-sm text-gray-400 mt-1">Technologies</p>
            </div>
          </div>
        </div>
        <div className="order-1 lg:order-2 flex justify-center">
          <div className="relative">
            <div className="w-64 h-64 sm:w-80 sm:h-80 rounded-full overflow-hidden border-4 border-[#8a7aff]/30 glow-effect">
              <img src="/IMG_6625.jpg" alt="Profile" className="w-full h-full object-cover" />
            </div>
            <div className="absolute -inset-0.5 rounded-full bg-gradient-to-r from-[#8a7aff] to-[#ff7aaa] opacity-30 blur-md -z-10 animate-pulse"></div>
            {/* Animated particles around profile */}
            <div className="absolute inset-0 -z-10">
              {[...Array(8)].map((_, i) => <div key={i} className="absolute rounded-full bg-[#8a7aff]" style={{
              width: `${Math.random() * 6 + 2}px`,
              height: `${Math.random() * 6 + 2}px`,
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              animation: `float-particle ${Math.random() * 5 + 3}s infinite ${Math.random() * 5}s`,
              opacity: Math.random() * 0.5 + 0.3
            }}></div>)}
            </div>
          </div>
        </div>
      </div>
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
        <a href="#about" className="text-[#8a7aff] hover:text-white transition-colors">
          <ChevronDownIcon size={32} />
        </a>
      </div>
      <style jsx>{`
        .glow-effect {
          box-shadow: 0 0 25px 5px rgba(138, 122, 255, 0.3);
        }
        .animated-text {
          border-right: 2px solid #8a7aff;
          white-space: nowrap;
          overflow: hidden;
          display: inline-block;
        }
        .empty-content {
          min-height: 1.5em;
        }
        @keyframes float {
          0% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-10px);
          }
          100% {
            transform: translateY(0px);
          }
        }
        @keyframes float-particle {
          0%,
          100% {
            transform: translate(0, 0);
          }
          25% {
            transform: translate(20px, -20px);
          }
          50% {
            transform: translate(40px, 0);
          }
          75% {
            transform: translate(20px, 20px);
          }
        }
        @keyframes pulse-subtle {
          0%,
          100% {
            opacity: 1;
          }
          50% {
            opacity: 0.8;
          }
        }
        @keyframes slide-right {
          0% {
            transform: translateX(-30px);
            opacity: 0;
          }
          100% {
            transform: translateX(0);
            opacity: 1;
          }
        }
        @keyframes fade-in {
          0% {
            opacity: 0;
          }
          100% {
            opacity: 1;
          }
        }
        @keyframes rocket-fly {
          0% {
            transform: translateY(0) rotate(0deg);
            opacity: 0;
          }
          10% {
            opacity: 1;
          }
          25% {
            transform: translateY(-15px) rotate(-5deg);
          }
          50% {
            transform: translateY(-5px) rotate(5deg);
          }
          75% {
            transform: translateY(-20px) rotate(-3deg);
          }
          100% {
            transform: translateY(0) rotate(0deg);
          }
        }
        @keyframes flame-flicker {
          0%,
          100% {
            transform: scaleY(1);
            opacity: 0.7;
          }
          50% {
            transform: scaleY(1.2);
            opacity: 0.9;
          }
        }
        .rocket-animate {
          animation: rocket-fly 4s ease-in-out infinite;
          opacity: 1 !important;
        }
        .rocket-container {
          position: relative;
        }
        .rocket-flames {
          position: absolute;
          bottom: -8px;
          left: 50%;
          transform: translateX(-50%);
          width: 10px;
          height: 15px;
          background: linear-gradient(to bottom, #ff7aaa, #ff9d7a);
          border-radius: 50% 50% 0 0;
          animation: flame-flicker 0.3s ease-in-out infinite;
        }
        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
        .animate-pulse-subtle {
          animation: pulse-subtle 2s ease-in-out infinite;
        }
        .animate-slide-right {
          animation: slide-right 1s forwards ease-out;
        }
        .animate-fade-in {
          animation: fade-in 1s forwards;
        }
      `}</style>
      <script dangerouslySetInnerHTML={{
      __html: `
          // Counter animation
          document.addEventListener('DOMContentLoaded', () => {
            const counters = document.querySelectorAll('.counter');
            const speed = 200;
            counters.forEach(counter => {
              const target = parseInt(counter.getAttribute('data-target') || '0');
              const increment = target / speed;
              let current = 0;
              const updateCount = () => {
                if (current < target) {
                  current += increment;
                  counter.textContent = Math.ceil(current).toString();
                  setTimeout(updateCount, 30);
                } else {
                  counter.textContent = target.toString() + '+';
                }
              };
              updateCount();
            });
          });
        `
    }} />
    </section>;
};