'use client';

import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import ScrollFloat from './ScrollFloat';

gsap.registerPlugin(ScrollTrigger);

export default function Stats() {
  const [animatedNumbers, setAnimatedNumbers] = useState([0, 0, 0]);
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement[]>([]);
  const iconsRef = useRef<HTMLDivElement[]>([]);
  const numbersRef = useRef<HTMLDivElement[]>([]);
  const labelsRef = useRef<HTMLDivElement[]>([]);
  const descriptionsRef = useRef<HTMLDivElement[]>([]);
  const backgroundRef = useRef<HTMLDivElement>(null);
  const particlesRef = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Set initial states for mind-blowing entrance
      gsap.set([headerRef.current, ...cardsRef.current, ...labelsRef.current, ...descriptionsRef.current], {
        opacity: 0,
        y: 100,
        scale: 0.8,
        rotationX: 45
      });

      // Keep numbers and icons visible initially
      gsap.set([...numbersRef.current, ...iconsRef.current], {
        opacity: 1,
        y: 0,
        scale: 1
      });

      gsap.set(backgroundRef.current, {
        scale: 1.2,
        opacity: 0
      });

      // Create floating particles
      for (let i = 0; i < 20; i++) {
        const particle = document.createElement('div');
        particle.className = 'absolute w-2 h-2 bg-teal-400/30 rounded-full';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 5 + 's';
        particle.style.animation = 'float-particle 8s ease-in-out infinite';
        backgroundRef.current?.appendChild(particle);
        particlesRef.current.push(particle);
      }

      // Master timeline for epic entrance
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          end: "bottom 20%",
          toggleActions: "play none none reverse"
        }
      });

      // Background entrance with morphing
      tl.to(backgroundRef.current, {
        scale: 1,
        opacity: 1,
        duration: 2,
        ease: "power3.out"
      }, 0);

      // Header with dramatic reveal
      tl.to(headerRef.current, {
        opacity: 1,
        y: 0,
        scale: 1,
        rotationX: 0,
        duration: 1.5,
        ease: "back.out(1.7)"
      }, 0.5);

      // Cards with staggered 3D entrance
      cardsRef.current.forEach((card, index) => {
        tl.to(card, {
          opacity: 1,
          y: 0,
          scale: 1,
          rotationX: 0,
          duration: 1.2,
          ease: "power3.out"
        }, 1 + index * 0.3);

        // Icon animations with rotation and glow
        tl.to(iconsRef.current[index], {
          rotation: 360,
          scale: 1.2,
          duration: 1,
          ease: "back.out(1.7)"
        }, 1.2 + index * 0.3);

        tl.to(iconsRef.current[index], {
          scale: 1,
          duration: 0.5,
          ease: "power2.out"
        }, 2.2 + index * 0.3);

        // Simple number count-up without GSAP interference
        setTimeout(() => {
          const targets = [73, 4200, 68];
          const duration = 2000;
          const steps = 60;
          const stepDuration = duration / steps;
          
          let currentStep = 0;
          const timer = setInterval(() => {
            currentStep++;
            const progress = currentStep / steps;
            const easeOut = 1 - Math.pow(1 - progress, 3);
            
            setAnimatedNumbers([
              Math.round(targets[0] * easeOut),
              Math.round(targets[1] * easeOut),
              Math.round(targets[2] * easeOut)
            ]);
            
            if (currentStep >= steps) {
              clearInterval(timer);
              setAnimatedNumbers(targets);
            }
          }, stepDuration);
        }, 1500 + index * 300);

        // Label and description with typewriter effect
        tl.to(labelsRef.current[index], {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power2.out"
        }, 2 + index * 0.3);

        tl.to(descriptionsRef.current[index], {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power2.out"
        }, 2.2 + index * 0.3);
      });

      // Continuous floating animations
      gsap.to(particlesRef.current, {
        y: -20,
        rotation: 360,
        duration: 8,
        ease: "power1.inOut",
        yoyo: true,
        repeat: -1,
        stagger: 0.2
      });

      // Hover effects for cards
      cardsRef.current.forEach((card, index) => {
        card.addEventListener('mouseenter', () => {
          gsap.to(card, {
            y: -10,
            scale: 1.05,
            rotationY: 5,
            duration: 0.3,
            ease: "power2.out"
          });
          gsap.to(iconsRef.current[index], {
            scale: 1.3,
            rotation: 15,
            duration: 0.3,
            ease: "power2.out"
          });
        });

        card.addEventListener('mouseleave', () => {
          gsap.to(card, {
            y: 0,
            scale: 1,
            rotationY: 0,
            duration: 0.3,
            ease: "power2.out"
          });
          gsap.to(iconsRef.current[index], {
            scale: 1,
            rotation: 0,
            duration: 0.3,
            ease: "power2.out"
          });
        });
      });

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const stats = [
    {
      number: animatedNumbers[0] || 73,
      suffix: "%",
      label: "of calls go unanswered when you're on a job",
      description: "While you're focused on the current job, potential customers are calling and hanging up",
      gradient: "from-red-500 to-red-600",
      bgGradient: "from-red-50 to-red-100",
      icon: (
        <svg className="w-12 h-12" fill="#EF4444" stroke="#DC2626" viewBox="0 0 24 24">
          <path d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
          <path d="M6 18L18 6M6 6l12 12" stroke="#DC2626" strokeWidth="2" strokeLinecap="round" />
        </svg>
      )
    },
    {
      number: animatedNumbers[1] || 4200,
      suffix: "",
      prefix: "$",
      label: "average monthly revenue lost per contractor",
      description: "Based on 15 missed calls per month at $280 average job value",
      gradient: "from-orange-500 to-orange-600",
      bgGradient: "from-orange-50 to-orange-100",
      icon: (
        <svg className="w-12 h-12" fill="#F59E0B" stroke="#D97706" viewBox="0 0 24 24">
          <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
        </svg>
      )
    },
    {
      number: animatedNumbers[2] || 68,
      suffix: "%",
      label: "of customers call your competitor next",
      description: "When you don't answer, they immediately look for someone else",
      gradient: "from-purple-500 to-purple-600",
      bgGradient: "from-purple-50 to-purple-100",
      icon: (
        <svg className="w-12 h-12" fill="#8B5CF6" stroke="#7C3AED" viewBox="0 0 24 24">
          <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
          <circle cx="8.5" cy="7" r="4"/>
          <path d="M20 8v6m0 0l-3-3m3 3l3-3" stroke="#7C3AED" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      )
    }
  ];


  return (
    <section 
      ref={sectionRef}
      id="stats" 
      className="py-24 bg-linear-to-b from-white via-gray-50/50 to-white relative overflow-hidden"
    >
      {/* Enhanced Background with Particles */}
      <div ref={backgroundRef} className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}></div>
        {/* Animated gradient overlay */}
        <div className="absolute inset-0 bg-linear-to-br from-teal-500/5 via-cyan-500/5 to-blue-500/5 animate-gradient-shift"></div>
        {/* Floating geometric shapes */}
        <div className="absolute top-20 left-10 w-20 h-20 bg-teal-400/10 rounded-full animate-float-0"></div>
        <div className="absolute top-40 right-20 w-16 h-16 bg-cyan-400/10 rounded-full animate-float-1"></div>
        <div className="absolute bottom-20 left-1/4 w-12 h-12 bg-blue-400/10 rounded-full animate-float-2"></div>
        <div className="absolute bottom-40 right-1/3 w-24 h-24 bg-purple-400/10 rounded-full animate-float-large-0"></div>
        {/* Floating particles */}
        <div className="absolute top-10 left-1/4 w-2 h-2 bg-teal-400/30 rounded-full animate-float-0"></div>
        <div className="absolute top-32 right-1/3 w-1 h-1 bg-cyan-400/40 rounded-full animate-float-1"></div>
        <div className="absolute bottom-32 left-1/3 w-1.5 h-1.5 bg-blue-400/30 rounded-full animate-float-2"></div>
        <div className="absolute top-1/2 right-10 w-2 h-2 bg-purple-400/20 rounded-full animate-float-large-0"></div>
        <div className="absolute bottom-10 right-1/4 w-1 h-1 bg-teal-400/50 rounded-full animate-float-1"></div>
        <div className="absolute top-1/3 left-10 w-1.5 h-1.5 bg-cyan-400/30 rounded-full animate-float-0"></div>
      </div>
      
      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div ref={headerRef} className="text-center mb-20">
          <div className="inline-flex items-center space-x-2 text-sm font-semibold text-gray-500 uppercase tracking-wider mb-6">
            <div className="w-8 h-px bg-linear-to-r from-transparent to-gray-300"></div>
            <span>The Problem</span>
            <div className="w-8 h-px bg-linear-to-r from-gray-300 to-transparent"></div>
          </div>
          
          <ScrollFloat 
            containerClassName="text-center"
            textClassName="text-3xl md:text-4xl font-bold text-gray-900 mb-8 leading-tight"
            animationDuration={1.5}
            stagger={0.05}
          >
            Missing Calls = Missing Money
          </ScrollFloat>
          
          <p className="text-xl md:text-2xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
            Every missed call is a lost opportunity. Blue-collar professionals lose thousands in revenue monthly due to unanswered calls.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid lg:grid-cols-3 gap-8 max-w-7xl mx-auto mb-20">
          {stats.map((stat, index) => (
            <div
              key={index}
              ref={el => { if (el) cardsRef.current[index] = el; }}
              className="group relative will-change-transform"
            >
              {/* Card */}
              <div className="relative bg-white/80 backdrop-blur-xl rounded-xl p-8 shadow-lg border border-white/60 h-full flex flex-col will-change-transform">
                {/* Content */}
                <div className="relative z-10 flex flex-col h-full text-center">

                  {/* Icon */}
                  <div className="flex justify-center mb-6">
                    <div className="w-20 h-20 flex items-center justify-center">
                      {stat.icon}
                    </div>
                  </div>

                  {/* Number */}
                  <div ref={el => { if (el) numbersRef.current[index] = el; }} className="mb-6">
                    <div className="text-5xl md:text-6xl font-bold leading-none text-gray-900 will-change-transform" style={{ opacity: 1, display: 'block' }}>
                      {stat.prefix}{stat.number.toLocaleString()}{stat.suffix}
                    </div>
                  </div>

                  {/* Label */}
                  <h3 ref={el => { if (el) labelsRef.current[index] = el; }} className="text-xl font-bold text-gray-900 mb-4 leading-tight" style={{ opacity: 1, display: 'block' }}>
                    {stat.label}
                  </h3>
                  
                  {/* Description */}
                  <p ref={el => { if (el) descriptionsRef.current[index] = el; }} className="text-gray-700 leading-relaxed text-sm flex-1" style={{ opacity: 1, display: 'block' }}>
                    {stat.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
