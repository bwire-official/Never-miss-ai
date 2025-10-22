"use client";

import dynamic from 'next/dynamic';
import LazySection from '@/components/LazySection';
import ScrollReveal from '@/components/ScrollReveal';

// Lazy load all sections for better performance
const Stats = dynamic(() => import('@/components/Stats'), {
  ssr: false
});

const Solution = dynamic(() => import('@/components/Solution'), {
  ssr: false
});

const HowItWorks = dynamic(() => import('@/components/HowItWorks'), {
  ssr: false
});

const Features = dynamic(() => import('@/components/Features'), {
  ssr: false
});

const Pricing = dynamic(() => import('@/components/Pricing'), {
  ssr: false
});

const Testimonials = dynamic(() => import('@/components/Testimonials'), {
  ssr: false
});

const FAQ = dynamic(() => import('@/components/FAQ'), {
  ssr: false
});

const CTA = dynamic(() => import('@/components/CTA'), {
  ssr: false
});

const Footer = dynamic(() => import('@/components/Footer'), {
  ssr: false
});

export default function LazyPageContent() {
  return (
    <div className="space-y-0">
      {/* Stats/Problem Section */}
      <LazySection threshold={0.1} rootMargin="200px">
        <ScrollReveal 
          direction="up" 
          duration={1.2} 
          distance={80} 
          stagger={0.15}
          ease="power3.out"
          start="top 85%"
        >
          <Stats />
        </ScrollReveal>
      </LazySection>
      
      {/* Solution Section */}
      <LazySection threshold={0.1} rootMargin="200px">
        <ScrollReveal 
          direction="up" 
          duration={1.4} 
          distance={100} 
          stagger={0.2}
          ease="power3.out"
          start="top 85%"
        >
          <Solution />
        </ScrollReveal>
      </LazySection>
      
      {/* How It Works Section */}
      <LazySection threshold={0.1} rootMargin="200px">
        <ScrollReveal 
          direction="up" 
          duration={1.3} 
          distance={90} 
          stagger={0.18}
          ease="power3.out"
          start="top 85%"
        >
          <HowItWorks />
        </ScrollReveal>
      </LazySection>
      
      {/* Features Section */}
      <LazySection threshold={0.1} rootMargin="200px">
        <ScrollReveal 
          direction="up" 
          duration={1.5} 
          distance={120} 
          stagger={0.25}
          ease="power3.out"
          start="top 85%"
        >
          <Features />
        </ScrollReveal>
      </LazySection>
      
      {/* Pricing Section */}
      <LazySection threshold={0.1} rootMargin="200px">
        <ScrollReveal 
          direction="up" 
          duration={1.6} 
          distance={150} 
          stagger={0.3}
          ease="power3.out"
          start="top 85%"
        >
          <Pricing />
        </ScrollReveal>
      </LazySection>
      
      {/* Testimonials Section */}
      <LazySection threshold={0.1} rootMargin="200px">
        <ScrollReveal 
          direction="up" 
          duration={1.4} 
          distance={100} 
          stagger={0.2}
          ease="power3.out"
          start="top 85%"
        >
          <Testimonials />
        </ScrollReveal>
      </LazySection>
      
      {/* FAQ Section */}
      <LazySection threshold={0.1} rootMargin="200px">
        <ScrollReveal 
          direction="up" 
          duration={1.3} 
          distance={90} 
          stagger={0.18}
          ease="power3.out"
          start="top 85%"
        >
          <FAQ />
        </ScrollReveal>
      </LazySection>
      
      {/* CTA Section */}
      <LazySection threshold={0.1} rootMargin="200px">
        <ScrollReveal 
          direction="up" 
          duration={1.5} 
          distance={120} 
          stagger={0.25}
          ease="power3.out"
          start="top 85%"
        >
          <CTA />
        </ScrollReveal>
      </LazySection>
      
      {/* Footer */}
      <LazySection threshold={0.1} rootMargin="100px">
        <ScrollReveal 
          direction="up" 
          duration={1.2} 
          distance={80} 
          stagger={0.15}
          ease="power3.out"
          start="top 90%"
        >
          <Footer />
        </ScrollReveal>
      </LazySection>
    </div>
  );
}
