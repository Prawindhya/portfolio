import React from 'react';
import { ArrowUpIcon, LinkedinIcon, GithubIcon, MailIcon } from 'lucide-react';
export const Footer = () => {
  return <footer className="relative py-10 border-t border-[#8a7aff]/30 bg-[#0a0a3a]/70 backdrop-blur-md overflow-hidden">
      {/* Futuristic elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-[#8a7aff] to-transparent"></div>
        <div className="absolute bottom-0 left-1/4 w-1 h-12 bg-[#8a7aff] animate-pulse"></div>
        <div className="absolute bottom-0 left-2/4 w-1 h-8 bg-[#ff7aaa] animate-pulse delay-300"></div>
        <div className="absolute bottom-0 left-3/4 w-1 h-16 bg-[#8a7aff] animate-pulse delay-700"></div>
        {/* Circuit lines */}
        <div className="hidden lg:block absolute bottom-10 left-0 right-0 h-0.5 bg-[#8a7aff]/30"></div>
        <div className="hidden lg:block absolute bottom-10 left-1/3 h-16 w-0.5 bg-[#8a7aff]/30"></div>
        <div className="hidden lg:block absolute bottom-10 left-2/3 h-16 w-0.5 bg-[#8a7aff]/30"></div>
        <div className="hidden lg:block absolute bottom-26 left-1/3 right-0 h-0.5 bg-[#8a7aff]/30"></div>
        <div className="hidden lg:block absolute bottom-26 right-1/3 h-16 w-0.5 bg-[#8a7aff]/30"></div>
      </div>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="mb-6 md:mb-0">
            <h3 className="text-2xl font-bold text-[#8a7aff]">Prawindhya</h3>
            <p className="text-gray-300 mt-1">
              Shaping tomorrow's tech through creativity & code
            </p>
          </div>
          <div className="flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-8">
            <a href="#home" className="p-3 bg-[#1a1a4a] rounded-full hover:bg-[#2a2a5a] transition-colors">
              <ArrowUpIcon size={20} className="text-[#8a7aff]" />
            </a>
            <div className="flex space-x-4">
              {['Home', 'About', 'Projects', 'Contact'].map(item => <a key={item} href={`#${item.toLowerCase()}`} className="text-gray-300 hover:text-[#8a7aff] transition-colors">
                  {item}
                </a>)}
            </div>
          </div>
        </div>
        {/* Social Links */}
        <div className="flex justify-center mt-8 space-x-6">
          <a href="https://www.linkedin.com/in/prawindhya7" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-[#8a7aff] transition-colors transform hover:-translate-y-1 duration-300">
            <LinkedinIcon size={24} />
          </a>
          <a href="https://github.com/prawindhya" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-[#8a7aff] transition-colors transform hover:-translate-y-1 duration-300">
            <GithubIcon size={24} />
          </a>
          <a href="mailto:prawindhya7@gmail.com" className="text-gray-400 hover:text-[#8a7aff] transition-colors transform hover:-translate-y-1 duration-300">
            <MailIcon size={24} />
          </a>
        </div>
        <div className="mt-8 pt-8 border-t border-[#8a7aff]/20 flex flex-col sm:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm mb-4 sm:mb-0">
            &copy; {new Date().getFullYear()} Prawindhya Chathumini. All rights
            reserved.
          </p>
          <p className="text-gray-400 text-sm flex items-center">
            Designed with <span className="text-white mx-1">❤</span> for the
            future
            <span className="ml-2 inline-block animate-typing-cursor">|</span>
          </p>
        </div>
      </div>
      <style jsx>{`
        @keyframes typing-cursor {
          0%,
          100% {
            opacity: 1;
          }
          50% {
            opacity: 0;
          }
        }
        .animate-typing-cursor {
          animation: typing-cursor 1s step-end infinite;
        }
      `}</style>
    </footer>;
};