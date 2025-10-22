'use client';

import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import ScrollFloat from './ScrollFloat';

gsap.registerPlugin(ScrollTrigger);

export default function Pricing() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement[]>([]);
  const pricesRef = useRef<HTMLDivElement[]>([]);
  const featuresRef = useRef<HTMLDivElement[]>([]);
  const buttonsRef = useRef<HTMLButtonElement[]>([]);
  const backgroundRef = useRef<HTMLDivElement>(null);
  const particlesRef = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Set initial states for mind-blowing entrance
      gsap.set([headerRef.current, ...cardsRef.current], {
        opacity: 0,
        y: 120,
        scale: 0.9,
        rotationY: 15
      });

      // Keep prices, features, and buttons visible initially - don't animate them
      gsap.set([...pricesRef.current, ...featuresRef.current, ...buttonsRef.current], {
        opacity: 1,
        y: 0,
        scale: 1,
        rotationY: 0,
        display: 'block'
      });

      gsap.set(backgroundRef.current, {
        scale: 1.4,
        opacity: 0
      });

      // Create floating particles
      for (let i = 0; i < 30; i++) {
        const particle = document.createElement('div');
        particle.className = 'absolute w-2 h-2 bg-teal-400/30 rounded-full';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 10 + 's';
        particle.style.animation = 'float-particle 15s ease-in-out infinite';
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
        duration: 3,
        ease: "power3.out"
      }, 0);

      // Header with dramatic reveal
      tl.to(headerRef.current, {
        opacity: 1,
        y: 0,
        scale: 1,
        rotationY: 0,
        duration: 2,
        ease: "back.out(1.7)"
      }, 0.5);

      // Cards with staggered 3D entrance
      cardsRef.current.forEach((card, index) => {
        tl.to(card, {
          opacity: 1,
          y: 0,
          scale: 1,
          rotationY: 0,
          duration: 1.8,
          ease: "power3.out"
        }, 1 + index * 0.4);

        // Keep prices, features, and buttons visible - no animations
        // They are already visible with inline styles
      });

      // Continuous floating animations
      gsap.to(particlesRef.current, {
        y: -40,
        rotation: 360,
        duration: 15,
        ease: "power1.inOut",
        yoyo: true,
        repeat: -1,
        stagger: 0.4
      });

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const features = [
    "24/7 AI call answering",
    "Unlimited call volume",
    "Calendar integration",
    "SMS notifications",
    "Trade-specific AI training",
    "Analytics dashboard"
  ];

  return (
    <section 
      ref={sectionRef}
      id="pricing" 
      className="py-24 bg-linear-to-br from-slate-50 via-blue-50 to-teal-50 relative overflow-hidden"
    >
      {/* Enhanced Background with Particles */}
      <div ref={backgroundRef} className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-400/30 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-teal-400/20 rounded-full blur-3xl"></div>
        {/* Animated gradient overlay */}
        <div className="absolute inset-0 bg-linear-to-br from-teal-500/5 via-cyan-500/5 to-blue-500/5 animate-gradient-shift"></div>
        {/* Floating geometric shapes */}
        <div className="absolute top-10 left-10 w-20 h-20 bg-teal-400/10 rounded-full animate-float-0"></div>
        <div className="absolute top-40 right-20 w-16 h-16 bg-cyan-400/10 rounded-full animate-float-1"></div>
        <div className="absolute bottom-20 left-1/4 w-12 h-12 bg-blue-400/10 rounded-full animate-float-2"></div>
        <div className="absolute bottom-40 right-1/3 w-24 h-24 bg-purple-400/10 rounded-full animate-float-large-0"></div>
      </div>
      
      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div ref={headerRef} className="text-center mb-20 will-change-transform">
          <div className="inline-flex items-center space-x-2 text-xs font-semibold text-slate-600 uppercase tracking-widest mb-4">
            <div className="w-6 h-px bg-linear-to-r from-transparent to-teal-400"></div>
            <span>Simple Pricing</span>
            <div className="w-6 h-px bg-linear-to-r from-teal-400 to-transparent"></div>
          </div>
          
          <ScrollFloat 
            containerClassName="text-center"
            textClassName="text-3xl md:text-4xl font-bold text-slate-900 mb-4 leading-tight"
            animationDuration={1.5}
            stagger={0.05}
          >
            One Plan, All Features
          </ScrollFloat>
          
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto mb-12">
          {/* Most Popular Plan - Monthly */}
          <div 
            ref={el => { if (el) cardsRef.current[0] = el; }}
            className="group relative will-change-transform"
          >
            <div className="relative">
              <div className="bg-gray-900 rounded-3xl border border-gray-600/30 shadow-2xl overflow-hidden h-full flex flex-col hover:border-gray-500/50 transition-all duration-300 relative">
                {/* Removed shine overlay for better visibility */}
                {/* Header */}
                <div className="p-8 text-center border-b border-gray-600/40 relative z-10">
                  <div className="inline-flex items-center space-x-2 bg-teal-500 text-white px-4 py-2 rounded-full text-xs font-bold shadow-lg mb-4">
                    <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                    </svg>
                    <span>MOST POPULAR</span>
              </div>
              
                  <h3 className="text-xl font-bold text-white mb-6">Monthly Plan</h3>
                
                {/* Pricing */}
                  <div 
                    ref={el => { if (el) pricesRef.current[0] = el; }}
                    className="flex items-baseline justify-center space-x-2 mb-3 will-change-transform"
                    style={{ opacity: 1, display: 'flex' }}
                  >
                    <span className="text-5xl font-bold text-white">$499</span>
                    <span className="text-lg text-gray-300">/month</span>
                </div>
                
                  <div className="text-sm text-gray-300">
                  Unlimited calls included
                </div>
              </div>

              {/* Features List */}
                <div 
                  ref={el => { if (el) featuresRef.current[0] = el; }}
                  className="p-8 flex-1 flex flex-col relative z-10 will-change-transform"
                >
                  <div className="space-y-4 flex-1 mb-8">
                  {features.slice(0, 6).map((feature, index) => (
                    <div 
                      key={index}
                        className="flex items-start space-x-3"
                    >
                        <div className="shrink-0 mt-0.5">
                          <svg className="w-5 h-5 text-teal-400" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
                        </svg>
                      </div>
                        <span className="text-gray-200 text-sm leading-relaxed">{feature}</span>
                    </div>
                  ))}
                </div>

                {/* CTA Button */}
                  <button 
                    ref={el => { if (el) buttonsRef.current[0] = el; }}
                    className="w-full bg-teal-600 hover:bg-teal-700 text-white font-bold py-4 px-6 rounded-full shadow-lg hover:shadow-teal-500/50 transition-all duration-300 will-change-transform"
                    style={{ opacity: 1, display: 'block' }}
                  >
                    Get Started
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Standard Plan - Pay-Per-Minute */}
          <div 
            ref={el => { if (el) cardsRef.current[1] = el; }}
            className="group relative will-change-transform"
          >
            <div className="relative">
              <div className="bg-white rounded-3xl border border-gray-200 shadow-xl overflow-hidden h-full flex flex-col hover:shadow-2xl transition-all duration-300">
              {/* Header */}
                <div className="p-8 text-center border-b border-gray-200">
                  <h3 className="text-xl font-bold text-slate-800 mb-6">Pay-Per-Minute</h3>
                
                {/* Pricing */}
                  <div 
                    ref={el => { if (el) pricesRef.current[1] = el; }}
                    className="flex items-baseline justify-center space-x-2 mb-3 will-change-transform"
                    style={{ opacity: 1, display: 'flex' }}
                  >
                    <span className="text-5xl font-bold text-slate-900">$0.15</span>
                    <span className="text-lg text-slate-600">/minute</span>
                </div>
                
                  <div className="text-sm text-slate-600">
                  Only pay for what you use
                </div>
              </div>

                {/* Features List */}
                <div 
                  ref={el => { if (el) featuresRef.current[1] = el; }}
                  className="p-8 flex-1 flex flex-col will-change-transform"
                >
                  <div className="space-y-4 flex-1 mb-8">
                    {features.slice(0, 6).map((feature, index) => (
                      <div 
                        key={index}
                        className="flex items-start space-x-3"
                      >
                        <div className="shrink-0 mt-0.5">
                          <svg className="w-5 h-5 text-teal-500" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
                          </svg>
                        </div>
                        <span className="text-slate-700 text-sm leading-relaxed">{feature}</span>
                      </div>
                    ))}
                  </div>

                  {/* CTA Button */}
                  <button 
                    ref={el => { if (el) buttonsRef.current[1] = el; }}
                    className="w-full bg-gray-700 hover:bg-gray-800 text-white font-semibold py-4 px-6 rounded-full shadow-lg hover:shadow-gray-500/50 transition-all duration-300 will-change-transform"
                    style={{ opacity: 1, display: 'block' }}
                  >
                    Get Started
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Value Proposition */}
        <div className="mt-12 text-center">
          <div className="text-slate-600 text-sm mb-3">
            Both plans include 6 months of technical support. Need more?
          </div>
          <button className="text-teal-600 font-semibold text-sm hover:text-teal-700 transition-colors">
            Contact us
          </button>
        </div>
      </div>
    </section>
  );
}
