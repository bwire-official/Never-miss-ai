"use client";

import { useEffect, useRef, ReactNode } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface ScrollRevealProps {
  children: ReactNode;
  className?: string;
  direction?: 'up' | 'down' | 'left' | 'right';
  duration?: number;
  delay?: number;
  stagger?: number;
  distance?: number;
  ease?: string;
  trigger?: string;
  start?: string;
  end?: string;
  scrub?: boolean;
  once?: boolean;
}

const ScrollReveal: React.FC<ScrollRevealProps> = ({
  children,
  className = '',
  direction = 'up',
  duration = 1,
  delay = 0,
  stagger = 0.1,
  distance = 100,
  ease = 'power2.out',
  trigger,
  start = 'top 80%',
  end = 'bottom 20%',
  scrub = false,
  once = true
}) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Get all direct children or specific elements
    const elements = trigger 
      ? container.querySelectorAll(trigger)
      : Array.from(container.children) as HTMLElement[];

    if (elements.length === 0) return;

    // Set initial positions based on direction
    const getInitialTransform = (dir: string) => {
      switch (dir) {
        case 'up':
          return { y: distance, opacity: 0 };
        case 'down':
          return { y: -distance, opacity: 0 };
        case 'left':
          return { x: distance, opacity: 0 };
        case 'right':
          return { x: -distance, opacity: 0 };
        default:
          return { y: distance, opacity: 0 };
      }
    };

    const getFinalTransform = (dir: string) => {
      switch (dir) {
        case 'up':
        case 'down':
          return { y: 0, opacity: 1 };
        case 'left':
        case 'right':
          return { x: 0, opacity: 1 };
        default:
          return { y: 0, opacity: 1 };
      }
    };

    // Set initial state
    gsap.set(elements, {
      ...getInitialTransform(direction),
      willChange: 'transform, opacity'
    });

    // Create animation
    const animation = gsap.to(elements, {
      ...getFinalTransform(direction),
      duration: scrub ? 1 : duration,
      delay: delay,
      stagger: stagger,
      ease: ease,
      scrollTrigger: {
        trigger: container,
        start: start,
        end: end,
        scrub: scrub,
        once: once,
        onEnter: () => {
          if (!scrub) {
            gsap.to(elements, {
              ...getFinalTransform(direction),
              duration: duration,
              delay: delay,
              stagger: stagger,
              ease: ease
            });
          }
        }
      }
    });

    return () => {
      animation.kill();
      ScrollTrigger.getAll().forEach(trigger => {
        if (trigger.trigger === container) {
          trigger.kill();
        }
      });
    };
  }, [direction, duration, delay, stagger, distance, ease, trigger, start, end, scrub, once]);

  return (
    <div ref={containerRef} className={className}>
      {children}
    </div>
  );
};

export default ScrollReveal;
