import React from 'react';
import { BrainIcon, CodeIcon, LayoutIcon, RocketIcon } from 'lucide-react';
export const About = () => {
  return <section id="about" className="py-20">
      <div className="flex flex-col items-center mb-16">
        <h2 className="text-3xl sm:text-4xl font-bold">
          About <span className="text-[#8a7aff]">Me</span>
        </h2>
        <div className="mt-2 w-20 h-1 bg-gradient-to-r from-[#8a7aff] to-[#ff7aaa] rounded-full"></div>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="relative flex justify-center">
          {/* Circular frame with profile picture - same as home page */}
          <div className="w-64 h-64 sm:w-80 sm:h-80 rounded-full overflow-hidden border-4 border-[#8a7aff]/30 relative glow-profile">
            <img src="/IMG_6625.jpg" alt="About Me" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a2a]/70 to-transparent"></div>
          </div>
          {/* Glow effect behind profile */}
          <div className="absolute -inset-4 rounded-full bg-gradient-to-r from-[#8a7aff] to-[#ff7aaa] opacity-20 blur-xl -z-10 animate-pulse"></div>
          {/* Decorative orbiting circles */}
          <div className="absolute w-full h-full">
            <div className="absolute top-0 left-0 w-full h-full border-2 border-[#8a7aff]/20 rounded-full animate-spin-slow"></div>
            <div className="absolute top-4 left-4 right-4 bottom-4 border border-[#ff7aaa]/20 rounded-full animate-spin-slow-reverse"></div>
          </div>
          {/* AI aura animation */}
          <div className="absolute inset-0 -z-20">
            {[...Array(8)].map((_, i) => <div key={i} className="absolute w-full h-full rounded-full border border-[#8a7aff]/10" style={{
            animation: `pulse-out 4s infinite ${i * 0.5}s`,
            transform: `scale(${1 + i * 0.1})`
          }}></div>)}
          </div>
        </div>
        <div>
          {/* Animated caption */}
          <div className="overflow-hidden mb-4">
            <p className="text-xl text-[#8a7aff] italic animate-slide-in">
              "Curious mind, creative soul, and coder of tomorrow's solutions."
            </p>
          </div>
          <h3 className="text-2xl font-bold text-[#8a7aff] mb-4">My Journey</h3>
          <p className="text-gray-300 mb-6">
            I am a passionate IT undergraduate with a strong interest in
            emerging technologies. With 2 years of experience and 5+ completed
            projects, my academic journey has equipped me with a solid
            foundation in software development, with a particular focus on
            mobile application development and user interface design. I believe
            in creating technology that is not only functional but also
            intuitive and accessible to all users.
          </p>
          <p className="text-gray-300 mb-8">
            My interests span across various tech domains including Artificial
            Intelligence, Mobile App Development, UI/UX Design, and Space
            Technology. I am constantly exploring new technologies and
            methodologies to enhance my skills and create innovative solutions
            to real-world problems.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="flex items-start group hover:-translate-y-1 transition-transform duration-300">
              <div className="p-3 bg-[#1a1a4a] rounded-lg mr-4 group-hover:bg-[#2a2a5a] transition-colors">
                <BrainIcon size={24} className="text-[#8a7aff] group-hover:text-[#ff7aaa] transition-colors" />
              </div>
              <div>
                <h4 className="font-semibold mb-1">AI Enthusiast</h4>
                <p className="text-sm text-gray-400">
                  Passionate about machine learning and AI applications
                </p>
              </div>
            </div>
            <div className="flex items-start group hover:-translate-y-1 transition-transform duration-300">
              <div className="p-3 bg-[#1a1a4a] rounded-lg mr-4 group-hover:bg-[#2a2a5a] transition-colors">
                <CodeIcon size={24} className="text-[#8a7aff] group-hover:text-[#ff7aaa] transition-colors" />
              </div>
              <div>
                <h4 className="font-semibold mb-1">App Developer</h4>
                <p className="text-sm text-gray-400">
                  Creating innovative mobile solutions
                </p>
              </div>
            </div>
            <div className="flex items-start group hover:-translate-y-1 transition-transform duration-300">
              <div className="p-3 bg-[#1a1a4a] rounded-lg mr-4 group-hover:bg-[#2a2a5a] transition-colors">
                <LayoutIcon size={24} className="text-[#8a7aff] group-hover:text-[#ff7aaa] transition-colors" />
              </div>
              <div>
                <h4 className="font-semibold mb-1">UI/UX Designer</h4>
                <p className="text-sm text-gray-400">
                  Crafting intuitive user experiences
                </p>
              </div>
            </div>
            <div className="flex items-start group hover:-translate-y-1 transition-transform duration-300">
              <div className="p-3 bg-[#1a1a4a] rounded-lg mr-4 group-hover:bg-[#2a2a5a] transition-colors">
                <RocketIcon size={24} className="text-[#8a7aff] group-hover:text-[#ff7aaa] transition-colors" />
              </div>
              <div>
                <h4 className="font-semibold mb-1">Space Tech</h4>
                <p className="text-sm text-gray-400">
                  Exploring the future of space technology
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <style jsx>{`
        .glow-profile {
          box-shadow: 0 0 30px 5px rgba(138, 122, 255, 0.3);
        }
        @keyframes spin-slow {
          0% {
            transform: rotate(0deg);
          }
          100% {
            transform: rotate(360deg);
          }
        }
        @keyframes spin-slow-reverse {
          0% {
            transform: rotate(360deg);
          }
          100% {
            transform: rotate(0deg);
          }
        }
        @keyframes pulse-out {
          0% {
            transform: scale(1);
            opacity: 0.5;
          }
          100% {
            transform: scale(2);
            opacity: 0;
          }
        }
        @keyframes slide-in {
          0% {
            transform: translateX(-100%);
          }
          100% {
            transform: translateX(0);
          }
        }
        .animate-spin-slow {
          animation: spin-slow 20s linear infinite;
        }
        .animate-spin-slow-reverse {
          animation: spin-slow-reverse 15s linear infinite;
        }
        .animate-slide-in {
          animation: slide-in 1s ease-out forwards;
        }
      `}</style>
    </section>;
};