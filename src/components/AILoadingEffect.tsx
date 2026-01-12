import React, { useEffect, useState } from 'react';
export const AILoadingEffect = () => {
  const [progress, setProgress] = useState(0);
  const [loadingText, setLoadingText] = useState('Initializing AI systems');
  useEffect(() => {
    const messages = ['Initializing AI systems', 'Loading neural networks', 'Configuring quantum processors', 'Analyzing space-time continuum', 'Establishing neural links', 'Activating holographic interfaces', 'Synchronizing with future tech'];
    let messageIndex = 0;
    // Change loading message every 1.5 seconds
    const messageInterval = setInterval(() => {
      messageIndex = (messageIndex + 1) % messages.length;
      setLoadingText(messages[messageIndex]);
    }, 700);
    // Increment progress
    const progressInterval = setInterval(() => {
      setProgress(prev => {
        const newProgress = prev + Math.random() * 5;
        return newProgress >= 100 ? 100 : newProgress;
      });
    }, 150);
    return () => {
      clearInterval(messageInterval);
      clearInterval(progressInterval);
    };
  }, []);
  return <div className="fixed inset-0 bg-[#0a0a2a] z-[100] flex flex-col items-center justify-center">
      <div className="w-24 h-24 mb-8 relative">
        <div className="absolute inset-0 rounded-full border-4 border-[#8a7aff]/30"></div>
        <div className="absolute inset-0 rounded-full border-4 border-[#8a7aff] border-t-transparent animate-spin"></div>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-12 h-12 rounded-full bg-gradient-to-r from-[#8a7aff] to-[#ff7aaa] opacity-70 animate-pulse"></div>
        </div>
      </div>
      <h2 className="text-2xl text-[#8a7aff] font-bold mb-2 animate-pulse">
        {loadingText}
      </h2>
      <div className="w-64 h-2 bg-[#1a1a4a] rounded-full overflow-hidden mt-4">
        <div className="h-full bg-gradient-to-r from-[#8a7aff] to-[#ff7aaa] transition-all duration-300" style={{
        width: `${progress}%`
      }}></div>
      </div>
      <p className="mt-2 text-gray-400">{Math.floor(progress)}%</p>
      {/* Binary code effect */}
      <div className="absolute inset-0 overflow-hidden opacity-10 pointer-events-none">
        <div className="binary-rain">
          {Array.from({
          length: 20
        }).map((_, i) => <div key={i} className="binary-column" style={{
          left: `${i * 5}%`,
          animationDelay: `${Math.random() * 5}s`,
          animationDuration: `${Math.random() * 10 + 10}s`
        }}>
              {Array.from({
            length: 30
          }).map((_, j) => <span key={j} style={{
            opacity: Math.random() * 0.8 + 0.2,
            animationDelay: `${Math.random() * 5}s`
          }}>
                  {Math.random() > 0.5 ? '1' : '0'}
                </span>)}
            </div>)}
        </div>
      </div>
      {/* Robot booting animation */}
      <div className="absolute bottom-10 right-10 opacity-50">
        <div className="w-32 h-32 relative">
          <div className="w-10 h-10 absolute top-2 left-1/2 transform -translate-x-1/2 border-2 border-[#8a7aff] rounded-md animate-pulse"></div>
          <div className="w-20 h-16 absolute top-12 left-1/2 transform -translate-x-1/2 border-2 border-[#8a7aff] rounded-md"></div>
          <div className="w-6 h-6 absolute top-6 left-1/3 transform -translate-x-1/2 bg-[#ff7aaa] rounded-full animate-ping"></div>
          <div className="w-6 h-6 absolute top-6 right-1/3 transform translate-x-1/2 bg-[#ff7aaa] rounded-full animate-ping" style={{
          animationDelay: '0.5s'
        }}></div>
          <div className="w-8 h-14 absolute top-28 left-1/3 transform -translate-x-1/2 border-2 border-[#8a7aff] rounded-md"></div>
          <div className="w-8 h-14 absolute top-28 right-1/3 transform translate-x-1/2 border-2 border-[#8a7aff] rounded-md"></div>
        </div>
      </div>
      <style jsx>{`
        @keyframes binary-fall {
          0% {
            transform: translateY(-100%);
          }
          100% {
            transform: translateY(100vh);
          }
        }
        .binary-column {
          position: absolute;
          display: flex;
          flex-direction: column;
          animation: binary-fall linear infinite;
          color: #8a7aff;
          font-family: monospace;
          font-size: 14px;
          letter-spacing: 2px;
        }
        .binary-column span {
          margin: 2px 0;
        }
      `}</style>
    </div>;
};