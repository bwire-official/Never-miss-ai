'use client';

import { useEffect, useRef, useState } from 'react';

export default function PerspectiveGrid() {
  const gridRef = useRef<HTMLDivElement>(null);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  useEffect(() => {
    if (!isClient) return;

    const handleMouseMove = (e: MouseEvent) => {
      if (gridRef.current) {
        const rect = gridRef.current.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = (y - centerY) / 20;
        const rotateY = (centerX - x) / 20;
        
        gridRef.current.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
      }
    };

    const handleMouseLeave = () => {
      if (gridRef.current) {
        gridRef.current.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg)';
      }
    };

    const grid = gridRef.current;
    if (grid) {
      grid.addEventListener('mousemove', handleMouseMove);
      grid.addEventListener('mouseleave', handleMouseLeave);
    }

    return () => {
      if (grid) {
        grid.removeEventListener('mousemove', handleMouseMove);
        grid.removeEventListener('mouseleave', handleMouseLeave);
      }
    };
  }, [isClient]);

  // Pre-calculate static values to avoid hydration issues
  const gridData = {
    horizontal: Array.from({ length: 12 }, (_, i) => ({
      top: (i * 100) / 11,
      translateZ: Math.sin(i * 0.5) * 20
    })),
    vertical: Array.from({ length: 16 }, (_, i) => ({
      left: (i * 100) / 15,
      translateZ: Math.cos(i * 0.3) * 15
    })),
    dots: Array.from({ length: 8 }, (_, i) => ({
      left: 20 + (i * 10),
      top: 30 + (i * 8),
      translateZ: Math.sin(i) * 30,
      delay: i * 0.5
    })),
    squares: Array.from({ length: 4 }, (_, i) => ({
      left: 15 + (i * 20),
      top: 20 + (i * 15),
      translateZ: Math.cos(i) * 25,
      rotate: i * 45,
      delay: i * 0.8
    }))
  };

  if (!isClient) {
    return null; // Prevent hydration mismatch
  }

  return (
    <div 
      ref={gridRef}
      className="absolute inset-0 w-full h-full transition-transform duration-300 ease-out pointer-events-none"
      style={{ transformStyle: 'preserve-3d' }}
    >
      {/* Grid Lines */}
      <div className="absolute inset-0 opacity-20">
        {/* Horizontal Lines */}
        {gridData.horizontal.map((line, i) => (
          <div
            key={`h-${i}`}
            className="absolute w-full h-px bg-linear-to-r from-transparent via-teal-400 to-transparent"
            style={{
              top: `${line.top}%`,
              transform: `translateZ(${line.translateZ}px)`,
            }}
          />
        ))}
        
        {/* Vertical Lines */}
        {gridData.vertical.map((line, i) => (
          <div
            key={`v-${i}`}
            className="absolute h-full w-px bg-linear-to-b from-transparent via-cyan-400 to-transparent"
            style={{
              left: `${line.left}%`,
              transform: `translateZ(${line.translateZ}px)`,
            }}
          />
        ))}
      </div>

      {/* Floating Elements */}
      <div className="absolute inset-0">
        {/* Floating dots */}
        {gridData.dots.map((dot, i) => (
          <div
            key={`dot-${i}`}
            className="absolute w-2 h-2 bg-teal-400 rounded-full opacity-60 animate-pulse"
            style={{
              left: `${dot.left}%`,
              top: `${dot.top}%`,
              transform: `translateZ(${dot.translateZ}px)`,
              animationDelay: `${dot.delay}s`,
            }}
          />
        ))}
        
        {/* Floating squares */}
        {gridData.squares.map((square, i) => (
          <div
            key={`square-${i}`}
            className="absolute w-4 h-4 border border-cyan-400 opacity-40"
            style={{
              left: `${square.left}%`,
              top: `${square.top}%`,
              transform: `translateZ(${square.translateZ}px) rotate(${square.rotate}deg)`,
              animationDelay: `${square.delay}s`,
            }}
          />
        ))}
        
        {/* Moving particles */}
        {Array.from({ length: 6 }, (_, i) => (
          <div
            key={`particle-${i}`}
            className="absolute w-1 h-1 bg-teal-300 rounded-full opacity-70"
            style={{
              left: `${10 + (i * 15)}%`,
              top: `${20 + (i * 12)}%`,
              transform: `translateZ(${Math.sin(i * 0.8) * 40}px)`,
              animation: `float-${i % 3} ${3 + (i * 0.5)}s ease-in-out infinite`,
              animationDelay: `${i * 0.3}s`,
            }}
          />
        ))}
        
        {/* Larger moving particles */}
        {Array.from({ length: 4 }, (_, i) => (
          <div
            key={`large-particle-${i}`}
            className="absolute w-2 h-2 bg-cyan-300 rounded-full opacity-50"
            style={{
              left: `${25 + (i * 20)}%`,
              top: `${15 + (i * 20)}%`,
              transform: `translateZ(${Math.cos(i * 1.2) * 35}px)`,
              animation: `float-large-${i % 2} ${4 + (i * 0.7)}s ease-in-out infinite`,
              animationDelay: `${i * 0.5}s`,
            }}
          />
        ))}
      </div>

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-linear-to-t from-white via-transparent to-white pointer-events-none" />
    </div>
  );
}
