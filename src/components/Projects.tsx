import React, { useState } from 'react';
import { ExternalLinkIcon, GithubIcon, SmartphoneIcon, GlobeIcon } from 'lucide-react';
export const Projects = () => {
  const [activeTab, setActiveTab] = useState('all');
  const projects = [{
    title: 'Clothing App',
    description: 'A mobile application for fashion enthusiasts with personalized recommendations',
    image: 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80',
    technologies: ['Android Studio', 'Kotlin', 'Figma'],
    category: 'mobile',
    link: '#'
  }, {
    title: 'Financial Tracker App',
    description: 'Track your expenses and manage your finances with this intuitive mobile app',
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1472&q=80',
    technologies: ['Android Studio', 'Kotlin', 'Figma'],
    category: 'mobile',
    link: '#'
  }, {
    title: 'FitJourney App',
    description: 'A fitness tracking application to help users achieve their health goals',
    image: 'https://images.unsplash.com/photo-1579126038374-6064e9370f0f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1374&q=80',
    technologies: ['Android Studio', 'Kotlin', 'Figma'],
    category: 'mobile',
    link: '#'
  }, {
    title: 'Movie Booking System',
    description: 'A comprehensive system for booking movie tickets online',
    image: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1425&q=80',
    technologies: ['C++', 'HTML', 'CSS'],
    category: 'web',
    link: '#'
  }, {
    title: 'Pet Care Website',
    description: "A full-stack web application for pet owners to manage their pets' healthcare",
    image: 'https://images.unsplash.com/photo-1544568100-847a948585b9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1374&q=80',
    technologies: ['MongoDB', 'Express', 'React', 'Node.js'],
    category: 'web',
    link: '#'
  }];
  const filteredProjects = activeTab === 'all' ? projects : projects.filter(project => project.category === activeTab);
  return <section id="projects" className="py-20">
      <div className="flex flex-col items-center mb-16">
        <h2 className="text-3xl sm:text-4xl font-bold">
          My <span className="text-[#8a7aff]">Projects</span>
        </h2>
        <div className="mt-2 w-20 h-1 bg-gradient-to-r from-[#8a7aff] to-[#ff7aaa] rounded-full"></div>
      </div>
      <div className="flex justify-center mb-12">
        <div className="flex space-x-2 p-1 bg-[#1a1a4a]/50 rounded-lg">
          {['all', 'web', 'mobile'].map(tab => <button key={tab} className={`px-6 py-2 rounded-md transition-all ${activeTab === tab ? 'bg-[#8a7aff] text-white' : 'text-gray-300 hover:text-white'}`} onClick={() => setActiveTab(tab)}>
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>)}
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredProjects.map((project, index) => <div key={index} className="bg-[#1a1a4a]/50 backdrop-blur-sm rounded-lg overflow-hidden border border-[#8a7aff]/20 hover:border-[#8a7aff]/50 transition-all group">
            <div className="relative overflow-hidden h-48">
              <img src={project.image} alt={project.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a2a] to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-center p-4">
                <div className="flex space-x-4">
                  <a href={project.link} className="p-2 bg-[#8a7aff] rounded-full hover:bg-[#7a6aee] transition-colors" target="_blank" rel="noopener noreferrer">
                    {project.category === 'web' ? <GlobeIcon size={18} className="text-white" /> : <SmartphoneIcon size={18} className="text-white" />}
                  </a>
                  <a href="#" className="p-2 bg-[#1a1a4a] rounded-full hover:bg-[#2a2a5a] transition-colors">
                    <GithubIcon size={18} className="text-white" />
                  </a>
                </div>
              </div>
            </div>
            <div className="p-6">
              <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
              <p className="text-gray-400 mb-4">{project.description}</p>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech, i) => <span key={i} className="px-3 py-1 bg-[#0a0a2a] text-xs rounded-full border border-[#8a7aff]/30">
                    {tech}
                  </span>)}
              </div>
            </div>
          </div>)}
      </div>
    </section>;
};