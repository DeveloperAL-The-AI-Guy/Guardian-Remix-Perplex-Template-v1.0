import React, { useState, useEffect } from 'react';
import { PillButton } from './Components';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const Navigation: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const links = [
    { name: 'System', href: '#system' },
    { name: 'Metrics', href: '#metrics' },
    { name: 'Offer', href: '#offer' },
  ];

  const scrollTo = (id: string) => {
    const el = document.querySelector(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
      setMobileMenuOpen(false);
    }
  };

  return (
    <nav className={`fixed top-6 left-0 right-0 z-50 flex justify-center transition-all duration-300 px-4`}>
      <div 
        className={`
          flex items-center justify-between 
          bg-guardian-black/80 backdrop-blur-xl border border-white/10 
          rounded-full p-2 pl-6 pr-2
          transition-all duration-300
          ${isScrolled ? 'w-full max-w-4xl shadow-2xl' : 'w-full max-w-5xl shadow-lg'}
        `}
      >
        {/* Brand */}
        <a href="#" className="text-xl font-bold tracking-tight text-white mr-8">
          Guardian<span className="text-guardian-blue">.</span>
        </a>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <button 
              key={link.name}
              onClick={() => scrollTo(link.href)}
              className="text-sm font-medium text-guardian-white/70 hover:text-guardian-white transition-colors relative group"
            >
              {link.name}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-guardian-green transition-all group-hover:w-full" />
            </button>
          ))}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-4">
          <div className="hidden md:block">
            <PillButton onClick={() => scrollTo('#contact')} className="!py-2 !px-5 text-sm">
              Request a Build
            </PillButton>
          </div>
          
          {/* Mobile Toggle */}
          <button 
            className="md:hidden p-2 text-white/80 hover:text-white"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            className="absolute top-20 left-4 right-4 bg-guardian-gray-dark border border-white/10 rounded-2xl p-6 shadow-2xl md:hidden flex flex-col gap-4"
          >
            {links.map((link) => (
              <button 
                key={link.name}
                onClick={() => scrollTo(link.href)}
                className="text-left text-lg font-medium text-white/90 py-2 border-b border-white/5"
              >
                {link.name}
              </button>
            ))}
             <button 
                onClick={() => scrollTo('#contact')}
                className="text-left text-lg font-medium text-guardian-blue py-2"
              >
                Request a Build
              </button>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};
