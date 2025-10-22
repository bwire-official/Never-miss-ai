"use client";

import Image from 'next/image';
import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import PerspectiveGrid from './PerspectiveGrid';

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const subheadlineRef = useRef<HTMLParagraphElement>(null);
  const buttonsRef = useRef<HTMLDivElement>(null);
  const trustBadgesRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const gradientRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Set initial states
      gsap.set([logoRef.current, headlineRef.current, subheadlineRef.current, buttonsRef.current, trustBadgesRef.current, imageRef.current], {
        opacity: 0,
        y: 60
      });

      gsap.set(gradientRef.current, {
        scale: 0.8,
        opacity: 0
      });

      // Create master timeline
      const tl = gsap.timeline({ delay: 0.5 });

      // Animate gradient background first
      tl.to(gradientRef.current, {
        scale: 1,
        opacity: 1,
        duration: 1.2,
        ease: "power2.out"
      });

      // Animate logo with bounce
      tl.to(logoRef.current, {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: "back.out(1.7)",
        scale: 1
      }, "-=0.8");

      // Animate headline with split text effect
      tl.to(headlineRef.current, {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: "power3.out"
      }, "-=0.6");

      // Animate subheadline
      tl.to(subheadlineRef.current, {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: "power2.out"
      }, "-=0.4");

      // Animate buttons with stagger
      tl.to(buttonsRef.current, {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: "power2.out"
      }, "-=0.2");

      // Animate trust badges
      tl.to(trustBadgesRef.current, {
        opacity: 1,
        y: 0,
        duration: 0.6,
        ease: "power2.out"
      }, "-=0.1");

      // Animate hero image with floating effect
      tl.to(imageRef.current, {
        opacity: 1,
        y: 0,
        duration: 1.2,
        ease: "power3.out"
      }, "-=0.8");

      // Add floating animation to image
      gsap.to(imageRef.current, {
        y: -20,
        duration: 3,
        ease: "power1.inOut",
        yoyo: true,
        repeat: -1
      });

      // Add subtle rotation to logo
      gsap.to(logoRef.current, {
        rotation: 5,
        duration: 4,
        ease: "power1.inOut",
        yoyo: true,
        repeat: -1
      });

      // Parallax effect for gradient
      ScrollTrigger.create({
        trigger: heroRef.current,
        start: "top top",
        end: "bottom top",
        scrub: 1,
        onUpdate: (self) => {
          gsap.to(gradientRef.current, {
            y: self.progress * 100,
            scale: 1 + self.progress * 0.1,
            duration: 0.3
          });
        }
      });

    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={heroRef} className="relative min-h-screen bg-white flex items-center justify-center overflow-hidden">
      {/* Perspective Grid Background */}
      <PerspectiveGrid />
      
      {/* Teal gradient (mix of blue and green) flowing from bottom right */}
      <div 
        ref={gradientRef}
        className="absolute bottom-0 left-0 right-0 top-1/3 hero-gradient-shift will-change-transform"
        style={{
          background: 'linear-gradient(to top, rgba(20, 184, 166, 0.06) 0%, rgba(6, 182, 212, 0.01) 50%, transparent 100%)'
        }}
      ></div>
      <div 
        className="absolute bottom-0 right-0 w-3/4 h-3/4"
        style={{
          background: 'radial-gradient(ellipse at bottom right, rgba(20, 184, 166, 0.12) 0%, rgba(6, 182, 212, 0.07) 40%, transparent 70%)'
        }}
      ></div>
      
      {/* Main content */}
      <div className="container mx-auto px-4 py-20 relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            
            {/* Left side - Content */}
            <div className="text-center lg:text-left">
              {/* Logo */}
              <div ref={logoRef} className="flex justify-center lg:justify-start mb-8">
                <Image
                  src="/logo_main.png"
                  alt="Never Miss AI"
                  width={100}
                  height={100}
                  className="w-24 h-24 object-contain hero-float hero-glow will-change-transform"
                  priority
                  loading="eager"
                />
              </div>
              
              {/* Headline */}
              <h1 ref={headlineRef} className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight hero-shimmer will-change-opacity">
                Never Miss Another Customer Call Again
              </h1>
              
              {/* Subheadline */}
              <p ref={subheadlineRef} className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                24/7 AI receptionist for plumbers, electricians & HVAC pros. Automatically answers calls, books appointments, and captures every lead while you&apos;re on the job.
              </p>
              
              {/* CTAs */}
              <div ref={buttonsRef} className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-8">
                <button className="bg-gray-800 hover:bg-gray-900 text-white px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 shadow-lg hover:shadow-xl will-change-transform" style={{ opacity: 1, display: 'block' }}>
                  Start 14-Day Free Trial
                </button>
                <button className="border-2 border-gray-300 text-gray-700 hover:border-gray-400 hover:bg-gray-50 px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 will-change-transform" style={{ opacity: 1, display: 'block' }}>
                  Watch Demo
                </button>
              </div>
              
              {/* Trust badges */}
              <div ref={trustBadgesRef} className="flex flex-wrap justify-center lg:justify-start gap-6 text-sm text-gray-500">
                <span className="flex items-center">
                  <svg className="w-4 h-4 text-green-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  No setup fees
                </span>
                <span className="flex items-center">
                  <svg className="w-4 h-4 text-green-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  Cancel anytime
                </span>
                <span className="flex items-center">
                  <svg className="w-4 h-4 text-green-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  24/7 support
                </span>
              </div>
            </div>
            
            {/* Right side - Hero image */}
            <div ref={imageRef} className="flex justify-center lg:justify-end">
              <Image
                src="/call_hero_ai.png"
                alt="AI answering phone calls for tradespeople"
                width={600}
                height={500}
                className="w-full max-w-lg h-auto hero-float hero-glow will-change-transform"
                priority
                loading="eager"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
