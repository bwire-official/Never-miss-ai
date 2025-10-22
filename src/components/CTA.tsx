'use client';

import { useEffect, useRef, useState } from 'react';
import ScrollFloat from './ScrollFloat';

export default function CTA() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section 
      ref={sectionRef}
      className="py-16 bg-slate-900 relative overflow-hidden"
    >
      <div className="container mx-auto px-4 relative z-10">
        <div className={`transition-all duration-1000 transform ${
          isVisible 
            ? 'translate-y-0 opacity-100' 
            : 'translate-y-12 opacity-0'
        }`}>
          <div className="text-center max-w-3xl mx-auto">
            {/* Main Headline */}
            <ScrollFloat 
              containerClassName="text-center"
              textClassName="text-3xl md:text-4xl font-bold text-white mb-4 leading-tight"
              animationDuration={1.2}
              stagger={0.03}
            >
              Ready to Never Miss Another Call?
            </ScrollFloat>
            
            {/* Subheadline */}
            <p className="text-lg text-slate-300 mb-8 leading-relaxed">
              Transform your business with AI that never sleeps. Capture every lead, book more appointments, and grow your revenue with intelligent call management designed for tradespeople.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
              <button className="bg-teal-500 hover:bg-teal-600 text-white font-bold py-3 px-6 rounded-full text-lg transition-all duration-300">
                Start 14-Day Free Trial
              </button>
              <button className="bg-white/10 border border-white/30 text-white hover:bg-white/20 font-semibold py-3 px-6 rounded-full text-lg transition-all duration-300">
                Schedule Demo
              </button>
            </div>

            {/* Trust Indicators */}
            <div className="flex flex-wrap justify-center items-center gap-6 text-slate-400 text-sm">
              <div className="flex items-center space-x-2">
                <svg className="w-4 h-4 text-green-400" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
                </svg>
                <span>No credit card required</span>
              </div>
              <div className="flex items-center space-x-2">
                <svg className="w-4 h-4 text-green-400" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
                </svg>
                <span>Cancel anytime</span>
              </div>
              <div className="flex items-center space-x-2">
                <svg className="w-4 h-4 text-green-400" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
                </svg>
                <span>Setup in 15 minutes</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
