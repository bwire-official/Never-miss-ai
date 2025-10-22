"use client";

import { ReactNode } from 'react';
import useLazyLoad from '@/hooks/useLazyLoad';

interface LazySectionProps {
  children: ReactNode;
  fallback?: ReactNode;
  className?: string;
  threshold?: number;
  rootMargin?: string;
}

const LazySection: React.FC<LazySectionProps> = ({
  children,
  fallback,
  className = '',
  threshold = 0.1,
  rootMargin = '100px'
}) => {
  const { ref, isVisible } = useLazyLoad({
    threshold,
    rootMargin,
    triggerOnce: true
  });

  const defaultFallback = (
    <div className={`h-96 bg-linear-to-br from-gray-50 to-gray-100 animate-pulse rounded-lg ${className}`}>
      <div className="flex items-center justify-center h-full">
        <div className="text-center">
          <div className="w-16 h-16 bg-gray-200 rounded-full mx-auto mb-4 animate-pulse"></div>
          <div className="h-4 bg-gray-200 rounded w-48 mx-auto mb-2 animate-pulse"></div>
          <div className="h-3 bg-gray-200 rounded w-32 mx-auto animate-pulse"></div>
        </div>
      </div>
    </div>
  );

  return (
    <div ref={ref} className={className}>
      {isVisible ? children : (fallback || defaultFallback)}
    </div>
  );
};

export default LazySection;
