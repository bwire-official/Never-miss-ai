'use client';

import { useState } from 'react';
import Image from 'next/image';

export default function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    { name: 'Features', href: '#features' },
    { name: 'How It Works', href: '#how-it-works' },
    { name: 'Pricing', href: '#pricing' },
    { name: 'FAQ', href: '#faq' },
  ];

  return (
    <nav className="w-full px-2 sm:px-4">
      <div className="glass-nav flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center">
          <Image
            src="/logo_main.png"
            alt="Never Miss AI"
            width={40}
            height={40}
            className="w-8 h-8 sm:w-10 sm:h-10"
          />
        </div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center space-x-6">
          {navItems.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className="text-gray-700 hover:text-gray-900 smooth-transition liquid-shine px-4 py-2 rounded-full hover:bg-gray-100 font-medium"
            >
              {item.name}
            </a>
          ))}
        </div>

        {/* CTA Button */}
        <div className="hidden md:block">
          <button className="bg-gray-800 hover:bg-gray-900 text-white px-4 py-2 sm:px-6 rounded-full font-medium transition-all duration-300 shadow-lg hover:shadow-xl text-sm sm:text-base" style={{ opacity: 1, display: 'block' }}>
            Start Free Trial
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-gray-700 p-2"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            {isMenuOpen ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden mt-4 glass-nav rounded-2xl p-6 space-y-4">
          {navItems.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className="block text-gray-700 hover:text-gray-900 smooth-transition py-2"
              onClick={() => setIsMenuOpen(false)}
            >
              {item.name}
            </a>
          ))}
          <button className="w-full bg-gray-800 hover:bg-gray-900 text-white px-6 py-3 rounded-full font-medium transition-all duration-300" style={{ opacity: 1, display: 'block' }}>
            Start Free Trial
          </button>
        </div>
      )}
    </nav>
  );
}
