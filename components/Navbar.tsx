import React, { useState } from 'react';
import { Menu, X, Anchor, Phone } from 'lucide-react';
import { BUSINESS_INFO } from '../constants';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Menu', href: '#menu' },
    { name: 'Reviews', href: '#reviews' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className="bg-ocean-900 text-white sticky top-0 z-50 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center space-x-2">
            <Anchor className="h-8 w-8 text-orange-500" />
            <div className="flex flex-col">
              <span className="font-serif font-bold text-xl leading-none">Captain Pattie's</span>
              <span className="text-xs text-ocean-100 uppercase tracking-widest">Fish House</span>
            </div>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="hover:bg-ocean-800 hover:text-white px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200"
                >
                  {link.name}
                </a>
              ))}
              <a href={`tel:${BUSINESS_INFO.phone}`} className="bg-orange-600 hover:bg-orange-700 text-white px-4 py-2 rounded-full text-sm font-bold flex items-center gap-2 transition-colors">
                <Phone className="w-4 h-4" />
                {BUSINESS_INFO.phone}
              </a>
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="-mr-2 flex md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-ocean-100 hover:text-white hover:bg-ocean-800 focus:outline-none"
            >
              <span className="sr-only">Open main menu</span>
              {isOpen ? <X className="block h-6 w-6" /> : <Menu className="block h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-ocean-800">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="text-ocean-100 hover:text-white block px-3 py-2 rounded-md text-base font-medium"
              >
                {link.name}
              </a>
            ))}
             <a href={`tel:${BUSINESS_INFO.phone}`} className="text-white block px-3 py-2 rounded-md text-base font-medium bg-orange-600 mt-4">
                Call Now
              </a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;