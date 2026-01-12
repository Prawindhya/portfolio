import React, { lazy } from 'react';
import { MailIcon, PhoneIcon, MapPinIcon, LinkedinIcon, GithubIcon } from 'lucide-react';
export const Contact = () => {
  return <section id="contact" className="py-20 relative">
      {/* Background AI particles */}
      <div className="absolute inset-0 overflow-hidden opacity-10 pointer-events-none">
        <div className="ai-particles">
          {Array.from({
          length: 40
        }).map((_, i) => <div key={i} className="ai-particle" style={{
          left: `${Math.random() * 100}%`,
          top: `${Math.random() * 100}%`,
          width: `${Math.random() * 6 + 2}px`,
          height: `${Math.random() * 6 + 2}px`,
          backgroundColor: Math.random() > 0.5 ? '#8a7aff' : '#ff7aaa',
          animationDuration: `${Math.random() * 20 + 10}s`,
          animationDelay: `${Math.random() * 5}s`
        }}></div>)}
        </div>
      </div>
      <div className="flex flex-col items-center mb-16">
        <h2 className="text-3xl sm:text-4xl font-bold">
          Get In <span className="text-[#8a7aff]">Touch</span>
        </h2>
        <div className="mt-2 w-20 h-1 bg-gradient-to-r from-[#8a7aff] to-[#ff7aaa] rounded-full"></div>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <h3 className="text-2xl font-semibold mb-4">Contact Information</h3>
          <p className="text-gray-300 mb-8">
            Feel free to reach out to me for any inquiries or collaboration
            opportunities. I'm always open to discussing new projects, creative
            ideas or opportunities to be part of your vision.
          </p>
          <div className="space-y-4">
            <div className="flex items-center contact-item">
              <div className="p-3 bg-[#1a1a4a] rounded-lg mr-4">
                <MailIcon size={20} className="text-[#8a7aff]" />
              </div>
              <div>
                <h4 className="text-gray-400 text-sm">Email</h4>
                <a href="mailto:prawindhya7@gmail.com" className="hover:text-[#8a7aff] transition-colors">
                  prawindhya7@gmail.com
                </a>
              </div>
            </div>
            <div className="flex items-center contact-item">
              <div className="p-3 bg-[#1a1a4a] rounded-lg mr-4">
                <PhoneIcon size={20} className="text-[#8a7aff]" />
              </div>
              <div>
                <h4 className="text-gray-400 text-sm">Phone</h4>
                <a href="tel:+94758632467" className="hover:text-[#8a7aff] transition-colors">
                  +94 758 632 467
                </a>
              </div>
            </div>
            <div className="flex items-center contact-item">
              <div className="p-3 bg-[#1a1a4a] rounded-lg mr-4">
                <MapPinIcon size={20} className="text-[#8a7aff]" />
              </div>
              <div>
                <h4 className="text-gray-400 text-sm">Location</h4>
                <p>Colombo, Sri Lanka</p>
              </div>
            </div>
          </div>
          <div className="flex space-x-4 mt-8">
            <a href="https://www.linkedin.com/in/prawindhya7" target="_blank" rel="noopener noreferrer" className="p-3 bg-[#1a1a4a] rounded-lg hover:bg-[#2a2a5a] transition-colors">
              <LinkedinIcon size={20} className="text-[#8a7aff]" />
            </a>
            <a href="https://github.com/prawindhya" target="_blank" rel="noopener noreferrer" className="p-3 bg-[#1a1a4a] rounded-lg hover:bg-[#2a2a5a] transition-colors">
              <GithubIcon size={20} className="text-[#8a7aff]" />
            </a>
          </div>
          {/* Map - Updated to show Colombo */}
          <div className="mt-8 h-64 rounded-lg overflow-hidden border border-[#8a7aff]/30 relative">
            <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d126743.58585959027!2d79.7861641363515!3d6.922003946380123!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ae253d10f7a7003%3A0x320b2e4d32d3838d!2sColombo%2C%20Sri%20Lanka!5e0!3m2!1sen!2sus!4v1650450513660!5m2!1sen!2sus" width="100%" height="100%" style={{
            border: 0
          }} allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade" title="Colombo, Sri Lanka Map" className="filter brightness-75 contrast-125"></iframe>
            <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a2a]/30 to-transparent pointer-events-none"></div>
            <div className="absolute bottom-4 right-4 bg-[#1a1a4a]/80 backdrop-blur-sm p-2 rounded-lg text-xs">
              Colombo, Sri Lanka
            </div>
          </div>
        </div>
        <div className="lg:col-span-3 bg-[#1a1a4a]/50 backdrop-blur-sm rounded-lg p-8 border border-[#8a7aff]/20">
          <form>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium mb-2">
                  Your Name
                </label>
                <input type="text" id="name" className="w-full bg-[#0a0a2a] border border-[#8a7aff]/30 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#8a7aff] focus:ring-2 focus:ring-[#8a7aff]/20 transition-all" placeholder="John Doe" />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium mb-2">
                  Your Email
                </label>
                <input type="email" id="email" className="w-full bg-[#0a0a2a] border border-[#8a7aff]/30 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#8a7aff] focus:ring-2 focus:ring-[#8a7aff]/20 transition-all" placeholder="john@example.com" />
              </div>
            </div>
            <div className="mb-6">
              <label htmlFor="subject" className="block text-sm font-medium mb-2">
                Subject
              </label>
              <input type="text" id="subject" className="w-full bg-[#0a0a2a] border border-[#8a7aff]/30 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#8a7aff] focus:ring-2 focus:ring-[#8a7aff]/20 transition-all" placeholder="How can I help you?" />
            </div>
            <div className="mb-6">
              <label htmlFor="message" className="block text-sm font-medium mb-2">
                Message
              </label>
              <textarea id="message" rows={5} className="w-full bg-[#0a0a2a] border border-[#8a7aff]/30 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#8a7aff] focus:ring-2 focus:ring-[#8a7aff]/20 transition-all" placeholder="Your message here..."></textarea>
            </div>
            <button type="submit" className="w-full px-6 py-3 bg-gradient-to-r from-[#8a7aff] to-[#ff7aaa] rounded-lg text-white font-medium hover:opacity-90 transition-all relative overflow-hidden group">
              <span className="relative z-10">Send Message</span>
              <span className="absolute inset-0 bg-white/10 transform scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300"></span>
            </button>
          </form>
        </div>
      </div>
      <style jsx>{`
        @keyframes float-slow {
          0%,
          100% {
            transform: translateY(0) translateX(0);
          }
          25% {
            transform: translateY(-20px) translateX(10px);
          }
          50% {
            transform: translateY(-10px) translateX(-15px);
          }
          75% {
            transform: translateY(-25px) translateX(-5px);
          }
        }
        .ai-particle {
          position: absolute;
          border-radius: 50%;
          animation: float-slow infinite linear;
        }
        .contact-item:hover div:first-child {
          transform: scale(1.1);
          transition: transform 0.3s ease;
        }
      `}</style>
    </section>;
};