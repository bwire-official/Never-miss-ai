'use client';

import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function HowItWorks() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const stepsRef = useRef<HTMLDivElement[]>([]);
  const iconsRef = useRef<HTMLDivElement[]>([]);
  const titlesRef = useRef<HTMLHeadingElement[]>([]);
  const descriptionsRef = useRef<HTMLParagraphElement[]>([]);
  const backgroundRef = useRef<HTMLDivElement>(null);
  const particlesRef = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Set initial states for mind-blowing entrance
      gsap.set([headerRef.current, ...stepsRef.current, ...titlesRef.current, ...descriptionsRef.current], {
        opacity: 0,
        y: 100,
        scale: 1,
        rotationX: 0
      });

      // Keep icons visible initially
      gsap.set([...iconsRef.current], {
        opacity: 1,
        y: 0,
        scale: 1
      });

      gsap.set(backgroundRef.current, {
        scale: 1.3,
        opacity: 0
      });

      // Create floating particles
      for (let i = 0; i < 25; i++) {
        const particle = document.createElement('div');
        particle.className = 'absolute w-1.5 h-1.5 bg-teal-400/40 rounded-full';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 6 + 's';
        particle.style.animation = 'float-particle 10s ease-in-out infinite';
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

      // Background entrance
      tl.to(backgroundRef.current, {
        scale: 1,
        opacity: 1,
        duration: 2.5,
        ease: "power3.out"
      }, 0);

      // Header with dramatic reveal
      tl.to(headerRef.current, {
        opacity: 1,
        y: 0,
        scale: 1,
        rotationX: 0,
        duration: 1.8,
        ease: "back.out(1.7)"
      }, 0.5);

      // Steps with staggered 3D entrance
      stepsRef.current.forEach((step, index) => {
        tl.to(step, {
          opacity: 1,
          y: 0,
          scale: 1,
          rotationX: 0,
          duration: 1.5,
          ease: "power3.out"
        }, 1 + index * 0.4);

        // Icon animations with complex rotation
        tl.to(iconsRef.current[index], {
          rotation: 360,
          scale: 1.3,
          duration: 1.2,
          ease: "back.out(1.7)"
        }, 1.2 + index * 0.4);

        tl.to(iconsRef.current[index], {
          scale: 1,
          duration: 0.8,
          ease: "power2.out"
        }, 2.4 + index * 0.4);

        // Title and description with typewriter effect
        tl.to(titlesRef.current[index], {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: "power2.out"
        }, 1.8 + index * 0.4);

        tl.to(descriptionsRef.current[index], {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: "power2.out"
        }, 2.2 + index * 0.4);
      });

      // Continuous floating animations
      gsap.to(particlesRef.current, {
        y: -25,
        rotation: 180,
        duration: 10,
        ease: "power1.inOut",
        yoyo: true,
        repeat: -1,
        stagger: 0.2
      });


    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const steps = [
    {
      title: "Sign Up",
      description: "Create your account and choose your plan",
      icon: (
        <svg className="w-8 h-8" fill="#3B82F6" stroke="#1E40AF" viewBox="0 0 24 24">
          <path d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
        </svg>
      )
    },
    {
      title: "Setup",
      description: "Configure your business info and calendar integration",
      icon: (
        <svg className="w-8 h-8" fill="#14B8A6" stroke="#0F766E" viewBox="0 0 24 24">
          <path d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
          <path d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      )
    },
    {
      title: "Forward Calls", 
      description: "Route your business calls to your AI number",
      icon: (
        <svg className="w-8 h-8" fill="#06B6D4" stroke="#0891B2" viewBox="0 0 24 24">
          <path d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
        </svg>
      )
    },
    {
      title: "Done!",
      description: "Start capturing every lead automatically",
      icon: (
        <svg className="w-8 h-8" fill="#10B981" stroke="#047857" viewBox="0 0 24 24">
          <path d="M20.285 2l-11.285 11.567-5.286-5.011-3.714 3.716 9 8.728 15-15.285z"/>
        </svg>
      )
    }
  ];

  return (
    <section 
      ref={sectionRef}
      id="how-it-works" 
      className="py-24 bg-linear-to-b from-white via-gray-50/30 to-white relative overflow-hidden"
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
      </div>
      
      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div ref={headerRef} className="text-center mb-20 will-change-transform">
          <div className="inline-flex items-center space-x-2 text-sm font-semibold text-gray-500 uppercase tracking-wider mb-6">
            <div className="w-8 h-px bg-linear-to-r from-transparent to-teal-300"></div>
            <span>How It Works</span>
            <div className="w-8 h-px bg-linear-to-r from-teal-300 to-transparent"></div>
          </div>
          
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold text-gray-900 mb-8 leading-tight">
            Get Started in Minutes
          </h2>
          
          <p className="text-xl md:text-2xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
            Simple 4-step process to transform your business with AI call management.
          </p>
        </div>

        {/* Steps Grid */}
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
            {steps.map((step, index) => (
              <div
                key={index}
                ref={el => { if (el) stepsRef.current[index] = el; }}
                className="group relative will-change-transform"
              >
                {/* Step Card */}
                <div className="text-center">
                  {/* Icon */}
                  <div 
                    ref={el => { if (el) iconsRef.current[index] = el; }}
                    className={`inline-flex items-center justify-center w-16 h-16 rounded-full ${
                      index === 3 ? 'bg-linear-to-br from-green-500 to-green-600' : 'bg-linear-to-br from-teal-500 to-cyan-500'
                    } text-white shadow-lg mx-auto mb-6 will-change-transform`}
                  >
                    {step.icon}
                  </div>

                  {/* Title */}
                  <h3 
                    ref={el => { if (el) titlesRef.current[index] = el; }}
                    className="text-xl font-bold text-gray-900 mb-2 will-change-transform"
                  >
                    {step.title}
                  </h3>
                  
                  {/* Description */}
                  <p 
                    ref={el => { if (el) descriptionsRef.current[index] = el; }}
                    className="text-gray-600 leading-relaxed will-change-transform"
                  >
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
