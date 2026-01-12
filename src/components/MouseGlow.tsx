import React, { useEffect, useState, useRef } from 'react';
export const MouseGlow = () => {
  const [position, setPosition] = useState({
    x: 0,
    y: 0
  });
  const [isVisible, setIsVisible] = useState(false);
  const [particles, setParticles] = useState<Array<{
    x: number;
    y: number;
    size: number;
    opacity: number;
    vx: number;
    vy: number;
    id: number;
  }>>([]);
  const particleIdRef = useRef(0);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number>();
  // Initialize canvas and particles
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      // Create initial particles spread across the screen
      const initialParticles = [];
      for (let i = 0; i < 100; i++) {
        initialParticles.push({
          x: Math.random() * window.innerWidth,
          y: Math.random() * window.innerHeight,
          size: Math.random() * 3 + 1,
          opacity: Math.random() * 0.5 + 0.1,
          vx: (Math.random() - 0.5) * 0.5,
          vy: (Math.random() - 0.5) * 0.5,
          id: particleIdRef.current++
        });
      }
      setParticles(initialParticles);
    };
    window.addEventListener('resize', handleResize);
    handleResize();
    return () => {
      window.removeEventListener('resize', handleResize);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, []);
  // Handle mouse movement
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setPosition({
        x: e.clientX,
        y: e.clientY
      });
      setIsVisible(true);
      // Add new particles near cursor
      if (Math.random() > 0.7) {
        const angle = Math.random() * Math.PI * 2;
        const distance = Math.random() * 40;
        setParticles(prev => [...prev, {
          x: e.clientX + Math.cos(angle) * distance,
          y: e.clientY + Math.sin(angle) * distance,
          size: Math.random() * 3 + 1,
          opacity: Math.random() * 0.5 + 0.3,
          vx: (Math.random() - 0.5) * 1,
          vy: (Math.random() - 0.5) * 1,
          id: particleIdRef.current++
        }]);
        // Keep particle count reasonable
        if (prev => prev.length > 150) {
          setParticles(prev => prev.slice(-150));
        }
      }
    };
    const handleMouseLeave = () => {
      setIsVisible(false);
    };
    window.addEventListener('mousemove', handleMouseMove);
    document.body.addEventListener('mouseleave', handleMouseLeave);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.body.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);
  // Animation loop for particles
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      // Calculate attraction to cursor for each particle
      const updatedParticles = particles.map(particle => {
        // Calculate distance to cursor
        const dx = position.x - particle.x;
        const dy = position.y - particle.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        let newVx = particle.vx;
        let newVy = particle.vy;
        let newOpacity = particle.opacity;
        if (isVisible) {
          // Apply attraction force toward cursor
          const force = Math.min(50 / (distance + 10), 0.5);
          newVx += dx / distance * force;
          newVy += dy / distance * force;
          // Dampen velocity for stability
          newVx *= 0.95;
          newVy *= 0.95;
          // Increase opacity when close to cursor
          if (distance < 200) {
            newOpacity = Math.min(particle.opacity + 0.01, 0.8);
          } else {
            newOpacity = Math.max(particle.opacity - 0.005, 0.1);
          }
        } else {
          // Random movement when cursor is not visible
          newVx += (Math.random() - 0.5) * 0.1;
          newVy += (Math.random() - 0.5) * 0.1;
          newVx *= 0.95;
          newVy *= 0.95;
          newOpacity = Math.max(particle.opacity - 0.005, 0.1);
        }
        // Update position
        const newX = particle.x + newVx;
        const newY = particle.y + newVy;
        // Keep particles on screen with bounce effect
        let finalX = newX;
        let finalY = newY;
        if (newX < 0) {
          finalX = 0;
          newVx *= -0.5;
        } else if (newX > canvas.width) {
          finalX = canvas.width;
          newVx *= -0.5;
        }
        if (newY < 0) {
          finalY = 0;
          newVy *= -0.5;
        } else if (newY > canvas.height) {
          finalY = canvas.height;
          newVy *= -0.5;
        }
        return {
          ...particle,
          x: finalX,
          y: finalY,
          vx: newVx,
          vy: newVy,
          opacity: newOpacity
        };
      });
      // Draw particles
      updatedParticles.forEach(particle => {
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
        // Create gradient for particles
        const gradient = ctx.createRadialGradient(particle.x, particle.y, 0, particle.x, particle.y, particle.size * 2);
        gradient.addColorStop(0, `rgba(138, 122, 255, ${particle.opacity})`);
        gradient.addColorStop(1, `rgba(255, 122, 170, ${particle.opacity * 0.5})`);
        ctx.fillStyle = gradient;
        ctx.fill();
      });
      // Draw connections between particles
      ctx.lineWidth = 0.5;
      updatedParticles.forEach((p1, i) => {
        // Only connect to nearby particles to improve performance
        for (let j = i + 1; j < updatedParticles.length; j++) {
          const p2 = updatedParticles[j];
          const dx = p1.x - p2.x;
          const dy = p1.y - p2.y;
          const distance = Math.sqrt(dx * dx + dy * dy);
          // Only draw connections for particles that are close enough
          if (distance < 100) {
            // Opacity based on distance
            const opacity = (1 - distance / 100) * Math.min(p1.opacity, p2.opacity) * 0.8;
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            // Create gradient for connections
            const gradient = ctx.createLinearGradient(p1.x, p1.y, p2.x, p2.y);
            gradient.addColorStop(0, `rgba(138, 122, 255, ${opacity})`);
            gradient.addColorStop(1, `rgba(255, 122, 170, ${opacity})`);
            ctx.strokeStyle = gradient;
            ctx.stroke();
          }
        }
      });
      // Cursor glow effect
      if (isVisible) {
        // Outer glow
        const glowGradient = ctx.createRadialGradient(position.x, position.y, 0, position.x, position.y, 100);
        glowGradient.addColorStop(0, 'rgba(138, 122, 255, 0.3)');
        glowGradient.addColorStop(0.5, 'rgba(255, 122, 170, 0.1)');
        glowGradient.addColorStop(1, 'rgba(138, 122, 255, 0)');
        ctx.beginPath();
        ctx.arc(position.x, position.y, 100, 0, Math.PI * 2);
        ctx.fillStyle = glowGradient;
        ctx.fill();
        // Inner cursor
        ctx.beginPath();
        ctx.arc(position.x, position.y, 5, 0, Math.PI * 2);
        const cursorGradient = ctx.createRadialGradient(position.x, position.y, 0, position.x, position.y, 5);
        cursorGradient.addColorStop(0, 'rgba(255, 255, 255, 0.9)');
        cursorGradient.addColorStop(1, 'rgba(138, 122, 255, 0.7)');
        ctx.fillStyle = cursorGradient;
        ctx.fill();
      }
      setParticles(updatedParticles);
      animationRef.current = requestAnimationFrame(animate);
    };
    animate();
    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [particles, position, isVisible]);
  return <canvas ref={canvasRef} className="fixed inset-0 pointer-events-none z-40" />;
};