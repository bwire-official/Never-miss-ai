'use client';

import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import ScrollFloat from './ScrollFloat';

gsap.registerPlugin(ScrollTrigger);

export default function Features() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const featuresRef = useRef<HTMLDivElement[]>([]);
  const iconsRef = useRef<HTMLDivElement[]>([]);
  const titlesRef = useRef<HTMLHeadingElement[]>([]);
  const descriptionsRef = useRef<HTMLParagraphElement[]>([]);
  const imageRef = useRef<HTMLDivElement>(null);
  const backgroundRef = useRef<HTMLDivElement>(null);
  const particlesRef = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Set initial states for mind-blowing entrance
      gsap.set([headerRef.current, ...featuresRef.current, ...titlesRef.current, ...descriptionsRef.current, imageRef.current], {
        opacity: 0,
        y: 100,
        scale: 0.8,
        rotationX: 45
      });

      // Keep icons, titles, and descriptions visible initially
      gsap.set([...iconsRef.current, ...titlesRef.current, ...descriptionsRef.current], {
        opacity: 1,
        y: 0,
        scale: 1,
        display: 'block'
      });

      gsap.set(backgroundRef.current, {
        scale: 1.2,
        opacity: 0
      });

      // Create floating particles
      for (let i = 0; i < 20; i++) {
        const particle = document.createElement('div');
        particle.className = 'absolute w-1.5 h-1.5 bg-teal-400/40 rounded-full';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 8 + 's';
        particle.style.animation = 'float-particle 12s ease-in-out infinite';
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

      // Features with staggered 3D entrance
      featuresRef.current.forEach((feature, index) => {
        tl.to(feature, {
          opacity: 1,
          y: 0,
          scale: 1,
          rotationX: 0,
          duration: 1.2,
          ease: "power3.out"
        }, 1 + index * 0.2);

        // Icon animations with complex rotation
        tl.to(iconsRef.current[index], {
          rotation: 360,
          scale: 1.2,
          duration: 1,
          ease: "back.out(1.7)"
        }, 1.2 + index * 0.2);

        tl.to(iconsRef.current[index], {
          scale: 1,
          duration: 0.6,
          ease: "power2.out"
        }, 2.2 + index * 0.2);

        // Title and description with typewriter effect
        tl.to(titlesRef.current[index], {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power2.out"
        }, 1.5 + index * 0.2);

        tl.to(descriptionsRef.current[index], {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power2.out"
        }, 1.8 + index * 0.2);
      });

      // Image with slide and scale
      tl.to(imageRef.current, {
        opacity: 1,
        y: 0,
        scale: 1,
        rotationX: 0,
        duration: 2,
        ease: "power3.out"
      }, 1.5);

      // Continuous floating animations
      gsap.to(particlesRef.current, {
        y: -30,
        rotation: 180,
        duration: 12,
        ease: "power1.inOut",
        yoyo: true,
        repeat: -1,
        stagger: 0.3
      });

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const features = [
    {
      title: "24/7 Availability",
      description: "Never miss emergency calls or after-hours opportunities",
      icon: (
        <svg className="w-8 h-8" fill="#3B82F6" stroke="#1E40AF" viewBox="0 0 24 24">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
        </svg>
      )
    },
    {
      title: "Calendar Integration",
      description: "Syncs with Google Calendar, Outlook, and more",
      icon: (
        <svg className="w-8 h-8" fill="#14B8A6" stroke="#0F766E" viewBox="0 0 24 24">
          <path d="M19 3h-1V1h-2v2H8V1H6v2H5c-1.11 0-1.99.9-1.99 2L3 19c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V8h14v11zM7 10h5v5H7z"/>
        </svg>
      )
    },
    {
      title: "SMS Notifications",
      description: "Instant alerts for new bookings and urgent calls",
      icon: (
        <svg className="w-8 h-8" fill="#06B6D4" stroke="#0891B2" viewBox="0 0 24 24">
          <path d="M20 2H4c-1.1 0-1.99.9-1.99 2L2 22l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-2 12H6v-2h12v2zm0-3H6V9h12v2zm0-3H6V6h12v2z"/>
        </svg>
      )
    },
    {
      title: "Trade-Specific",
      description: "Understands plumbing, electrical, and HVAC terminology",
      icon: (
        <svg className="w-8 h-8" fill="#8B5CF6" stroke="#7C3AED" viewBox="0 0 24 24">
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
        </svg>
      )
    },
    {
      title: "Analytics",
      description: "Track call volume, conversion rates, and revenue",
      icon: (
        <svg className="w-8 h-8" fill="#F59E0B" stroke="#D97706" viewBox="0 0 24 24">
          <path d="M16 6l2.29 2.29-4.88 4.88-4-4L2 16.59 3.41 18l6-6 4 4 6.3-6.29L22 12V6z"/>
        </svg>
      )
    },
    {
      title: "HIPAA Compliant",
      description: "Secure and compliant data handling",
      icon: (
        <svg className="w-8 h-8" fill="#EF4444" stroke="#DC2626" viewBox="0 0 24 24">
          <path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2z"/>
        </svg>
      )
    }
  ];

  return (
    <section 
      ref={sectionRef}
      id="features" 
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
            <span>Everything You Need</span>
            <div className="w-8 h-px bg-linear-to-r from-teal-300 to-transparent"></div>
          </div>
          
          <ScrollFloat 
            containerClassName="text-center"
            textClassName="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-8 leading-tight"
            animationDuration={1.5}
            stagger={0.05}
          >
            Built Specifically for Blue-Collar Businesses
          </ScrollFloat>
          
          <p className="text-xl md:text-2xl text-gray-700 max-w-4xl mx-auto leading-relaxed" style={{ opacity: 1, display: 'block' }}>
            Comprehensive features designed for tradespeople who need reliable, professional call management.
          </p>
        </div>

        {/* Two Column Layout */}
        <div className="grid lg:grid-cols-2 gap-16 items-center max-w-7xl mx-auto">
          {/* Features List */}
          <div className="space-y-8">
            {features.map((feature, index) => (
              <div
                key={index}
                ref={el => { if (el) featuresRef.current[index] = el; }}
                className="group relative will-change-transform"
              >
                {/* Feature Item */}
                <div className="flex items-start space-x-4">
                  {/* Icon */}
                  <div className="shrink-0">
                    <div 
                      ref={el => { if (el) iconsRef.current[index] = el; }}
                      className="inline-flex items-center justify-center w-12 h-12 will-change-transform"
                      style={{ opacity: 1, display: 'flex' }}
                    >
                      {feature.icon}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex-1">
                    <h3 
                      ref={el => { if (el) titlesRef.current[index] = el; }}
                      className="text-xl font-bold text-gray-900 mb-2 will-change-transform"
                      style={{ opacity: 1, display: 'block' }}
                    >
                      {feature.title}
                    </h3>
                    <p 
                      ref={el => { if (el) descriptionsRef.current[index] = el; }}
                      className="text-gray-700 leading-relaxed will-change-transform"
                      style={{ opacity: 1, display: 'block' }}
                    >
                      {feature.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Image Side */}
          <div 
            ref={imageRef}
            className="will-change-transform"
          >
            <div className="relative">
              {/* Placeholder for image - you can replace with actual image */}
              <div className="aspect-square bg-linear-to-br from-teal-50 to-cyan-50 rounded-2xl shadow-2xl flex items-center justify-center">
                <div className="text-center">
                  <div className="w-24 h-24 bg-linear-to-br from-teal-500 to-cyan-500 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-12 h-12 text-white" fill="#10B981" stroke="#047857" viewBox="0 0 24 24">
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                    </svg>
                  </div>
                  <p className="text-gray-600 font-medium">Dashboard Preview</p>
                </div>
              </div>
              
              {/* Floating elements */}
              <div className="absolute -top-4 -right-4 w-8 h-8 bg-linear-to-br from-teal-400 to-cyan-400 rounded-full animate-pulse"></div>
              <div className="absolute -bottom-4 -left-4 w-6 h-6 bg-linear-to-br from-cyan-400 to-teal-400 rounded-full animate-pulse" style={{animationDelay: '1s'}}></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
