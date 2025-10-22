'use client';

import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Image from 'next/image';

gsap.registerPlugin(ScrollTrigger);

export default function Solution() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const featuresRef = useRef<HTMLDivElement[]>([]);
  const iconsRef = useRef<HTMLDivElement[]>([]);
  const titlesRef = useRef<HTMLHeadingElement[]>([]);
  const descriptionsRef = useRef<HTMLParagraphElement[]>([]);
  const backgroundRef = useRef<HTMLDivElement>(null);
  const particlesRef = useRef<HTMLDivElement[]>([]);
  const wavesRef = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Set initial states for epic entrance
      gsap.set([headerRef.current, imageRef.current], {
        opacity: 0,
        y: 150,
        scale: 0.7,
        rotationY: 90,
        skewY: 45
      });

      // Set features to be visible initially but with entrance animation
      gsap.set([...featuresRef.current, ...iconsRef.current, ...titlesRef.current, ...descriptionsRef.current], {
        opacity: 1,
        y: 0,
        scale: 1,
        rotationY: 0,
        skewY: 0
      });

      gsap.set(backgroundRef.current, {
        scale: 1.5,
        opacity: 0,
        rotation: 45
      });

      // Create floating particles with different patterns
      for (let i = 0; i < 30; i++) {
        const particle = document.createElement('div');
        particle.className = 'absolute w-1 h-1 bg-teal-400/40 rounded-full';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 8 + 's';
        particle.style.animation = 'solution-particle 12s ease-in-out infinite';
        backgroundRef.current?.appendChild(particle);
        particlesRef.current.push(particle);
      }

      // Create wave elements
      for (let i = 0; i < 5; i++) {
        const wave = document.createElement('div');
        wave.className = 'absolute w-full h-1 bg-linear-to-r from-teal-400/20 to-cyan-400/20';
        wave.style.top = (20 + i * 15) + '%';
        wave.style.animationDelay = i * 0.5 + 's';
        wave.style.animation = 'solution-wave 8s ease-in-out infinite';
        backgroundRef.current?.appendChild(wave);
        wavesRef.current.push(wave);
      }

      // Master timeline for mind-blowing entrance
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          end: "bottom 20%",
          toggleActions: "play none none reverse"
        }
      });

      // Background with morphing and rotation
      tl.to(backgroundRef.current, {
        scale: 1,
        opacity: 1,
        rotation: 0,
        duration: 3,
        ease: "power3.out"
      }, 0);

      // Header with dramatic 3D flip
      tl.to(headerRef.current, {
        opacity: 1,
        y: 0,
        scale: 1,
        rotationY: 0,
        skewY: 0,
        duration: 2,
        ease: "back.out(2)"
      }, 0.5);

      // Image with slide and scale
      tl.to(imageRef.current, {
        opacity: 1,
        y: 0,
        scale: 1,
        rotationY: 0,
        skewY: 0,
        duration: 2.5,
        ease: "power3.out"
      }, 1);

      // Features with staggered entrance (they're already visible, just animate them in)
      featuresRef.current.forEach((feature, index) => {
        // Start with a subtle entrance animation
        gsap.fromTo(feature, {
          opacity: 0,
          y: 50,
          scale: 0.9
        }, {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 1.2,
          ease: "power3.out",
          delay: 1.5 + index * 0.3
        });

        // Icon animations with complex 3D rotation
        gsap.fromTo(iconsRef.current[index], {
          rotation: 0,
          scale: 0.8
        }, {
          rotation: 720,
          scale: 1.2,
          duration: 1.5,
          ease: "back.out(1.7)",
          delay: 1.8 + index * 0.3
        });

        gsap.to(iconsRef.current[index], {
          scale: 1,
          duration: 0.8,
          ease: "power2.out",
          delay: 3.3 + index * 0.3
        });

        // Title and description with fade in
        gsap.fromTo(titlesRef.current[index], {
          opacity: 0,
          y: 20
        }, {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power2.out",
          delay: 2.2 + index * 0.3
        });

        gsap.fromTo(descriptionsRef.current[index], {
          opacity: 0,
          y: 20
        }, {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power2.out",
          delay: 2.5 + index * 0.3
        });
      });

      // Continuous floating animations
      gsap.to(particlesRef.current, {
        y: -30,
        rotation: 180,
        scale: 1.5,
        duration: 12,
        ease: "power1.inOut",
        yoyo: true,
        repeat: -1,
        stagger: 0.3
      });

      // Wave animations
      gsap.to(wavesRef.current, {
        x: 100,
        scale: 1.2,
        duration: 8,
        ease: "power1.inOut",
        yoyo: true,
        repeat: -1,
        stagger: 0.2
      });


    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const features = [
    {
      title: "Answers Every Call",
      description: "Professional greeting with your business name and custom messaging",
      icon: (
        <svg className="w-8 h-8" fill="#3B82F6" stroke="#1E40AF" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
        </svg>
      ),
      gradient: "from-blue-500 to-blue-600",
      bgGradient: "from-blue-50 to-blue-100"
    },
    {
      title: "Captures Job Details",
      description: "Collects customer info, problem description, urgency, and availability",
      icon: (
        <svg className="w-8 h-8" fill="#14B8A6" stroke="#0F766E" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
      ),
      gradient: "from-teal-500 to-teal-600",
      bgGradient: "from-teal-50 to-teal-100"
    },
    {
      title: "Books Appointments",
      description: "Automatically schedules based on your availability and sends confirmations",
      icon: (
        <svg className="w-8 h-8" fill="#06B6D4" stroke="#0891B2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
      ),
      gradient: "from-cyan-500 to-cyan-600",
      bgGradient: "from-cyan-50 to-cyan-100"
    }
  ];

  return (
    <section 
      ref={sectionRef}
      id="solution" 
      className="py-24 bg-linear-to-b from-white via-gray-50/30 to-white relative overflow-hidden"
      style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23f3f4f6' fill-opacity='0.3'%3E%3Cpath d='M0 0h100v1H0V0zm0 2h100v1H0V2zm0 2h100v1H0V4zm0 2h100v1H0V6zm0 2h100v1H0V8zm0 2h100v1H0V10zm0 2h100v1H0V12zm0 2h100v1H0V14zm0 2h100v1H0V16zm0 2h100v1H0V18zm0 2h100v1H0V20zm0 2h100v1H0V22zm0 2h100v1H0V24zm0 2h100v1H0V26zm0 2h100v1H0V28zm0 2h100v1H0V30zm0 2h100v1H0V32zm0 2h100v1H0V34zm0 2h100v1H0V36zm0 2h100v1H0V38zm0 2h100v1H0V40zm0 2h100v1H0V42zm0 2h100v1H0V44zm0 2h100v1H0V46zm0 2h100v1H0V48zm0 2h100v1H0V50zm0 2h100v1H0V52zm0 2h100v1H0V54zm0 2h100v1H0V56zm0 2h100v1H0V58zm0 2h100v1H0V60zm0 2h100v1H0V62zm0 2h100v1H0V64zm0 2h100v1H0V66zm0 2h100v1H0V68zm0 2h100v1H0V70zm0 2h100v1H0V72zm0 2h100v1H0V74zm0 2h100v1H0V76zm0 2h100v1H0V78zm0 2h100v1H0V80zm0 2h100v1H0V82zm0 2h100v1H0V84zm0 2h100v1H0V86zm0 2h100v1H0V88zm0 2h100v1H0V90zm0 2h100v1H0V92zm0 2h100v1H0V94zm0 2h100v1H0V96zm0 2h100v1H0V98zm0 2h100v1H0V100z'/%3E%3C/g%3E%3Cg fill='%23e5e7eb' fill-opacity='0.5'%3E%3Cpath d='M0 0h4v100H0V0z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        backgroundSize: '100px 100px',
        backgroundPosition: '0 0',
        backgroundRepeat: 'repeat'
      }}
    >
        {/* Enhanced Background with Particles and Waves */}
        <div ref={backgroundRef} className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='80' height='80' viewBox='0 0 80 80' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='0.1'%3E%3Cpath d='M0 0h40v40H0V0zm40 40h40v40H40V40z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}></div>
        {/* Animated gradient overlay */}
        <div className="absolute inset-0 bg-linear-to-br from-teal-500/5 via-cyan-500/5 to-blue-500/5 animate-gradient-shift"></div>
        {/* Floating geometric shapes */}
        <div className="absolute top-10 left-10 w-16 h-16 bg-teal-400/10 rounded-full animate-float-0"></div>
        <div className="absolute top-32 right-16 w-12 h-12 bg-cyan-400/10 rounded-full animate-float-1"></div>
        <div className="absolute bottom-20 left-1/3 w-20 h-20 bg-blue-400/10 rounded-full animate-float-2"></div>
        <div className="absolute bottom-32 right-1/4 w-8 h-8 bg-purple-400/10 rounded-full animate-float-large-0"></div>
      </div>
      
      <div className="container mx-auto px-4 relative z-10">
        {/* Notebook Page Effect */}
        <div className="relative bg-white/90 backdrop-blur-sm rounded-lg shadow-lg border border-gray-200/50 p-8 md:p-12" style={{
          boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06), inset 0 1px 0 rgba(255, 255, 255, 0.1)'
        }}>
        {/* Section Header */}
        <div ref={headerRef} className="text-center mb-20 will-change-transform">
          <div className="inline-flex items-center space-x-2 text-sm font-semibold text-gray-500 uppercase tracking-wider mb-6">
            <div className="w-8 h-px bg-linear-to-r from-transparent to-teal-300"></div>
            <span>The Solution</span>
            <div className="w-8 h-px bg-linear-to-r from-teal-300 to-transparent"></div>
          </div>
          
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold text-gray-900 mb-8 leading-tight">
            Your AI Receptionist 
            <span className="block bg-linear-to-r from-teal-500 to-cyan-500 bg-clip-text text-transparent">
              That Never Sleeps
            </span>
          </h2>
          
          <p className="text-xl md:text-2xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
            Never Miss AI answers every call professionally, gathers all job details, and books appointments directly into your calendar - even at 2 AM.
          </p>
        </div>

        {/* Main Content - Two Column Layout */}
        <div className="grid lg:grid-cols-2 gap-12 max-w-7xl mx-auto mb-20 items-center">
          
          {/* Left Side - Dashboard Image */}
          <div ref={imageRef} className="will-change-transform">
            <Image
              src="/about ai main.png"
              alt="Never Miss AI Dashboard - AI phone answering interface"
              width={600}
              height={400}
              className="w-full h-auto"
              priority
            />
          </div>

          {/* Right Side - Features */}
          <div className="space-y-8">
            {features.map((feature, index) => (
              <div
                key={index}
                ref={el => { if (el) featuresRef.current[index] = el; }}
                className="group relative will-change-transform"
              >
                {/* Feature Card */}
                <div className="flex items-start space-x-4">
                  {/* Icon */}
                  <div 
                    ref={el => { if (el) iconsRef.current[index] = el; }}
                    className={`flex items-center justify-center w-14 h-14 rounded-full bg-linear-to-br ${feature.gradient} text-white shadow-lg shrink-0 will-change-transform`}
                  >
                    {feature.icon}
                  </div>

                  {/* Text Content */}
                  <div className="grow">
                    <h3 
                      ref={el => { if (el) titlesRef.current[index] = el; }}
                      className="text-xl font-bold text-gray-900 mb-2 will-change-transform"
                    >
                      {feature.title}
                    </h3>
                    
                    <p 
                      ref={el => { if (el) descriptionsRef.current[index] = el; }}
                      className="text-gray-600 leading-relaxed will-change-transform"
                    >
                      {feature.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        </div> {/* End of notebook page effect */}

      </div>
    </section>
  );
}
