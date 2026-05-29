/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Menu, X, MessageCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'Litters', href: '#litters' },
  { label: 'Why Us', href: '#why-us' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Contact', href: '#contact' },
];

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, label: string) => {
    e.preventDefault();
    const id = e.currentTarget.getAttribute('href')?.replace('#', '');
    if (id) {
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        setIsOpen(false);
      }
    }
  };

  const handleWhatsAppDirect = () => {
    const text = encodeURIComponent("Hello Godmark-Empaya! I am interested in inquiring about your premium dogs of Kumasi. Please guide me.");
    window.open(`https://wa.me/233549337392?text=${text}`, '_blank');
  };

  return (
    <header
      id="top-nav"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md py-3 shadow-md border-b border-primary/5'
          : 'bg-white/80 backdrop-blur-sm py-4 border-b border-primary/5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14">
          
          {/* Logo Brand Group */}
          <a
            href="#home"
            onClick={(e) => handleScrollTo(e, 'Home')}
            className="flex items-center gap-3 group focus:outline-none"
            id="brand-logo"
          >
            <div className="relative w-11 h-11 flex-shrink-0 bg-white rounded-lg p-0.5 overflow-hidden border border-primary/10 transition-transform group-hover:scale-105">
              <img
                alt="Godmark-Empaya Logo"
                className="w-full h-full object-contain"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCF1xf9125pZUVIl4mfcCkg6EAYJQFAlxrfbA0-M2A3aosimSqYwofrQpGGUJDrnwOM-eoJzgNw2IK2QsIjAM3qhayVReWm4Z0FNGHq4LYAHyUxBF4Vp8uzz60YzNaK7uZtwP5-gqScHr0tkGxoF006Epslegorf0hCYe75gW8n1gAmc2PkRHrCF4ou7b5DQavpH0RV-XuXWqB8D3TFNp1vZx08W8xNL-wpNVwpE_rvHjC9REWQTUI_ixiP3YnbXD9oFlGltcJ1rpA"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="flex flex-col">
              <span className="font-display font-bold text-xl sm:text-2xl tracking-tight text-primary transition-colors group-hover:text-primary-light leading-none">
                Godmark-Empaya
              </span>
              <span className="text-[10px] tracking-wider uppercase font-display font-semibold text-secondary mt-0.5">
                Enterprise
              </span>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center gap-6 lg:gap-8">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => handleScrollTo(e, link.label)}
                className="text-text-muted hover:text-primary font-display text-sm font-semibold tracking-wide transition-colors relative py-2 focus:outline-none focus:text-primary active-link-accent"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* CTA Button Group */}
          <div className="hidden md:flex items-center">
            <button
              onClick={handleWhatsAppDirect}
              className="bg-primary hover:bg-primary-light text-white font-display text-xs font-bold uppercase tracking-wider px-5 py-2.5 rounded-full flex items-center gap-2 shadow-md hover:shadow-lg transition-all transform hover:-translate-y-0.5 cursor-pointer"
              id="cta-whatsapp-nav"
            >
              Contact Us
              <MessageCircle className="w-4 h-4 text-secondary-light fill-secondary-light" />
            </button>
          </div>

          {/* Mobile hamburger menu */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-primary hover:text-primary-light p-2 focus:outline-none"
              aria-label="Toggle Menu"
              id="mobile-menu-btn"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="md:hidden bg-white border-t border-primary/5 shadow-inner overflow-hidden"
            id="mobile-drawer"
          >
            <div className="px-4 pt-4 pb-6 space-y-3">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => handleScrollTo(e, link.label)}
                  className="block text-text-muted hover:text-primary hover:bg-primary/5 px-4 py-2.5 rounded-xl font-display font-bold tracking-wide transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <div className="pt-2 border-t border-primary/5">
                <button
                  onClick={handleWhatsAppDirect}
                  className="w-full bg-primary text-white font-display text-sm font-bold uppercase tracking-wider py-3 rounded-xl flex items-center justify-center gap-2 shadow-sm"
                >
                  WhatsApp Us 🐾
                  <MessageCircle className="w-5 h-5 text-secondary-light fill-secondary-light" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
