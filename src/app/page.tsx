import Navigation from '@/components/Navigation';
import Hero from '@/components/Hero';
import LazyPageContent from '@/components/LazyPageContent';

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      {/* Floating Glassmorphism Navigation */}
      <Navigation />
      
      {/* Hero Section - Load immediately */}
      <Hero />
      
      {/* Lazy loaded sections with intersection observer */}
      <LazyPageContent />
    </div>
  );
}
