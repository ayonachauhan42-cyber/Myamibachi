import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { NavItem } from '../types';

const navItems: NavItem[] = [
  { label: 'About', href: '#about' },
  { label: 'Signatures', href: '#signatures' },
  { label: 'Menu', href: '#menu' },
  { label: 'Contact', href: '#contact' },
];

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsOpen(false);
    
    if (href === '#') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 border-b ${
        isScrolled || isOpen
          ? 'bg-navy-900/90 backdrop-blur-lg border-white/10 shadow-neon-blue'
          : 'bg-transparent border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex-shrink-0 flex flex-col group cursor-pointer">
            <a 
              href="#" 
              onClick={(e) => handleNavClick(e, '#')}
              className="font-display text-4xl font-bold tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-neon-pink to-neon-blue group-hover:text-neon-pink transition-colors leading-none"
            >
              MYAMIBACHI
            </a>
            <span className="font-display text-sm text-neon-blue tracking-[0.3em] group-hover:text-white transition-colors mt-0.5">
              EST. 2024 • MIAMI, FL
            </span>
          </div>
          
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              {navItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className="font-display text-xl text-gray-300 hover:text-neon-blue transition-all duration-300 hover:tracking-widest uppercase cursor-pointer"
                >
                  {item.label}
                </a>
              ))}
              <a
                href="https://www.ubereats.com"
                target="_blank"
                rel="noopener noreferrer"
                className="font-display text-xl px-6 py-2 rounded-full border border-neon-pink text-neon-pink hover:bg-neon-pink hover:text-white transition-all duration-300 shadow-[0_0_15px_rgba(255,45,149,0.3)] hover:shadow-neon-pink"
              >
                ORDER NOW
              </a>
            </div>
          </div>

          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-white hover:text-neon-blue transition-colors"
            >
              {isOpen ? <X size={32} /> : <Menu size={32} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <div className={`md:hidden absolute w-full bg-navy-900/95 backdrop-blur-xl border-b border-white/10 transition-all duration-300 overflow-hidden ${isOpen ? 'max-h-96' : 'max-h-0'}`}>
        <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={(e) => handleNavClick(e, item.href)}
              className="font-display text-2xl text-gray-300 hover:text-neon-blue block px-3 py-4 rounded-md text-center border-b border-white/5 last:border-0 cursor-pointer"
            >
              {item.label}
            </a>
          ))}
          <div className="p-4">
             <a
                href="https://www.ubereats.com"
                target="_blank"
                rel="noopener noreferrer"
                className="font-display text-2xl block w-full text-center px-6 py-3 rounded-full bg-neon-pink text-white shadow-neon-pink"
              >
                ORDER NOW
              </a>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;