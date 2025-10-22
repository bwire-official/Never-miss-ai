'use client';

import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Testimonials() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const marqueeRef = useRef<HTMLDivElement>(null);
  const backgroundRef = useRef<HTMLDivElement>(null);
  const particlesRef = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Set initial states for mind-blowing entrance
      gsap.set([headerRef.current, marqueeRef.current], {
        opacity: 0,
        y: 100,
        scale: 0.9,
        rotationX: 15
      });

      gsap.set(backgroundRef.current, {
        scale: 1.3,
        opacity: 0
      });

      // Create floating particles
      for (let i = 0; i < 20; i++) {
        const particle = document.createElement('div');
        particle.className = 'absolute w-2 h-2 bg-teal-400/20 rounded-full animate-float-particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 5 + 's';
        particle.style.animationDuration = (Math.random() * 3 + 2) + 's';
        backgroundRef.current?.appendChild(particle);
        particlesRef.current.push(particle);
      }

      // Master timeline for section entrance
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          end: "bottom 20%",
          toggleActions: "play none none reverse"
        }
      });

      // Background animation
      tl.to(backgroundRef.current, {
        scale: 1,
        opacity: 1,
        duration: 1.5,
        ease: "power3.out"
      }, 0);

      // Header animation
      tl.to(headerRef.current, {
        opacity: 1,
        y: 0,
        scale: 1,
        rotationX: 0,
        duration: 1.2,
        ease: "back.out(1.7)"
      }, 0.3);

      // Marquee animation
      tl.to(marqueeRef.current, {
        opacity: 1,
        y: 0,
        scale: 1,
        rotationX: 0,
        duration: 1.5,
        ease: "power3.out"
      }, 0.6);

      // Continuous floating animations
      gsap.to(particlesRef.current, {
        y: -30,
        x: 20,
        rotation: 360,
        duration: 8,
        ease: "none",
        repeat: -1,
        stagger: 0.2
      });

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const testimonials = [
    {
      name: "Mike Johnson",
      role: "Plumbing Contractor",
      company: "Johnson Plumbing",
      location: "Austin, TX",
      rating: 5,
      text: "Never Miss AI has been a game-changer. I've booked 40% more jobs since using it. The AI sounds so professional, customers can't tell it's not human.",
      avatar: "MJ"
    },
    {
      name: "Sarah Davis",
      role: "Electrical Contractor",
      company: "Davis Electric",
      location: "Phoenix, AZ",
      rating: 5,
      text: "Best investment I've made for my business. The AI captures all the details perfectly and my calendar is always full. ROI was immediate.",
      avatar: "SD"
    },
    {
      name: "Tom Wilson",
      role: "HVAC Technician",
      company: "Wilson HVAC",
      location: "Denver, CO",
      rating: 5,
      text: "I was skeptical at first, but this AI is incredible. It handles emergency calls at 3 AM and books them perfectly. My revenue is up 60%.",
      avatar: "TW"
    },
    {
      name: "Mike Rodriguez",
      role: "Plumbing Contractor",
      company: "Rodriguez Plumbing",
      location: "Austin, TX",
      rating: 5,
      text: "Never Miss AI has been a game-changer for my business. I used to miss 30% of calls while on jobs. Now I capture every lead and my revenue has increased by 40% in just 3 months.",
      avatar: "MR"
    },
    {
      name: "Sarah Chen",
      role: "HVAC Technician",
      company: "Chen Heating & Cooling",
      location: "Phoenix, AZ",
      rating: 5,
      text: "The AI handles my scheduling perfectly. It knows my availability, books appointments, and even handles emergency calls. My customers love the 24/7 availability.",
      avatar: "SC"
    },
    {
      name: "David Thompson",
      role: "Electrician",
      company: "Thompson Electric",
      location: "Denver, CO",
      rating: 5,
      text: "I was skeptical about AI answering my calls, but this system is incredible. It sounds so natural and professional. I've never had a customer complain about the experience.",
      avatar: "DT"
    }
  ];

  return (
    <section 
      ref={sectionRef}
      id="testimonials" 
      className="pt-24 pb-0 bg-linear-to-br from-slate-50 via-blue-50 to-teal-50 relative overflow-hidden border-0"
    >
      {/* Enhanced Background with Particles */}
      <div ref={backgroundRef} className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-400/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-teal-400/15 rounded-full blur-3xl"></div>
        {/* Animated gradient overlay */}
        <div className="absolute inset-0 bg-linear-to-br from-teal-500/5 via-cyan-500/5 to-blue-500/5 animate-gradient-shift"></div>
        {/* Floating geometric shapes */}
        <div className="absolute top-10 left-10 w-20 h-20 bg-teal-400/10 rounded-full animate-float-0"></div>
        <div className="absolute top-40 right-20 w-16 h-16 bg-cyan-400/10 rounded-full animate-float-1"></div>
        <div className="absolute bottom-20 left-1/4 w-12 h-12 bg-blue-400/10 rounded-full animate-float-2"></div>
        <div className="absolute bottom-40 right-1/3 w-24 h-24 bg-purple-400/10 rounded-full animate-float-large-0"></div>
      </div>
      
      {/* Section Header */}
      <div className="container mx-auto px-4 relative z-10">
        <div ref={headerRef} className="text-center mb-16 will-change-transform">
          <div className="inline-flex items-center space-x-2 text-xs font-semibold text-slate-600 uppercase tracking-widest mb-4">
            <div className="w-6 h-px bg-linear-to-r from-transparent to-teal-400"></div>
            <span>Customer Stories</span>
            <div className="w-6 h-px bg-linear-to-r from-teal-400 to-transparent"></div>
          </div>
          
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4 leading-tight">
            What Our Customers
            <span className="block text-teal-600">
              Say About Us
            </span>
          </h2>
          
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Real stories from tradespeople who&apos;ve transformed their businesses with Never Miss AI.
          </p>
        </div>
      </div>

      {/* Marquee Testimonials - Full Width */}
      <div ref={marqueeRef} className="relative overflow-hidden border-0 will-change-transform">
          {/* First Row - Moving Right */}
          <div className="flex animate-marquee-right">
            {[...testimonials, ...testimonials].map((testimonial, index) => (
              <div key={`right-${index}`} className="shrink-0 w-80 mx-4">
                <div className="bg-white/80 backdrop-blur-xl rounded-xl border border-white/60 shadow-lg overflow-hidden hover:bg-white/90 transition-all duration-300 p-6 h-full">
                  {/* Testimonial Text */}
                  <blockquote className="text-slate-700 text-sm leading-relaxed mb-3 italic">
                    &ldquo;{testimonial.text}&rdquo;
                  </blockquote>

                  {/* Customer Info */}
                  <div className="flex items-center space-x-3">
                    {/* Avatar */}
                    <div className="w-8 h-8 bg-linear-to-br from-teal-500 to-cyan-500 rounded-full flex items-center justify-center text-white font-bold text-xs">
                      {testimonial.avatar}
                    </div>
                    
                    {/* Customer Details */}
                    <div>
                      <h4 className="font-bold text-slate-900 text-sm">{testimonial.name}</h4>
                      <p className="text-slate-600 text-xs">{testimonial.role}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Second Row - Moving Left */}
          <div className="flex animate-marquee-left mt-8">
            {[...testimonials.slice().reverse(), ...testimonials.slice().reverse()].map((testimonial, index) => (
              <div key={`left-${index}`} className="shrink-0 w-80 mx-4">
                <div className="bg-white/80 backdrop-blur-xl rounded-xl border border-white/60 shadow-lg overflow-hidden hover:bg-white/90 transition-all duration-300 p-6 h-full">
                  {/* Testimonial Text */}
                  <blockquote className="text-slate-700 text-sm leading-relaxed mb-3 italic">
                    &ldquo;{testimonial.text}&rdquo;
                  </blockquote>

                  {/* Customer Info */}
                  <div className="flex items-center space-x-3">
                    {/* Avatar */}
                    <div className="w-8 h-8 bg-linear-to-br from-teal-500 to-cyan-500 rounded-full flex items-center justify-center text-white font-bold text-xs">
                      {testimonial.avatar}
                    </div>
                    
                    {/* Customer Details */}
                    <div>
                      <h4 className="font-bold text-slate-900 text-sm">{testimonial.name}</h4>
                      <p className="text-slate-600 text-xs">{testimonial.role}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
    </section>
  );
}
