/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Shield, MapPin, Instagram, Activity, Heart, ArrowDown } from 'lucide-react';
import { motion } from 'motion/react';

export default function Hero() {

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleWhatsApp = () => {
    const text = encodeURIComponent("Hello Godmark-Empaya! I want to discover my perfect companion dog in Kumasi.");
    window.open(`https://wa.me/233549337392?text=${text}`, '_blank');
  };

  return (
    <section
      id="home"
      className="relative pt-28 pb-20 sm:pb-24 lg:pt-36 lg:pb-32 px-4 sm:px-6 lg:px-8 overflow-hidden bg-paw-pattern"
    >
      {/* Absolute Ambient Background Glows */}
      <div className="absolute top-1/4 right-0 w-80 h-80 bg-secondary-light/10 rounded-full filter blur-3xl -z-10 pointer-events-none" />
      <div className="absolute bottom-1/4 left-10 w-72 h-72 bg-primary/5 rounded-full filter blur-2xl -z-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        
        {/* Left Copy Panel */}
        <div className="lg:col-span-7 flex flex-col items-start gap-6 sm:gap-8">
          
          {/* Location Chip */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4.5 py-1.5 rounded-full bg-primary/10 border border-primary/25 text-primary-light font-display text-xs font-bold uppercase tracking-wider"
            id="hero-location-chip"
          >
            <MapPin className="w-4 h-4 text-secondary stroke-[2.5]" />
            Kumasi, Ghana
          </motion.div>

          {/* Heading */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="flex flex-col gap-4"
          >
            <h1 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl tracking-tight leading-[1.1] text-primary" id="hero-title">
              Discover your <br className="hidden sm:inline" />
              perfect <span className="gradient-text">compadre</span>
            </h1>
            <p className="font-sans text-base sm:text-lg text-text-muted max-w-xl leading-relaxed mt-1" id="hero-body">
              Premium pets, retrofit and many more. Godmark-Empaya Enterprise brings you the finest companions with transparent breeding and unparalleled support. 🐾
            </p>
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.25 }}
            className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
            id="hero-buttons-container"
          >
            <button
              onClick={handleWhatsApp}
              className="px-8 py-4.5 bg-primary hover:bg-primary-light text-white font-display text-base font-bold uppercase tracking-wider rounded-xl shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-0.5 flex items-center justify-center gap-2 cursor-pointer w-full sm:w-auto"
              id="hero-cta-whatsapp"
            >
              WhatsApp Us 🐾
            </button>
            <button
              onClick={() => scrollToSection('litters')}
              className="px-8 py-4.5 border-2 border-primary text-primary hover:bg-primary/5 bg-transparent font-display text-base font-bold uppercase tracking-wider rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer w-full sm:w-auto"
              id="hero-cta-litters"
            >
              View Litters
              <ArrowDown className="w-4 h-4 animate-bounce" />
            </button>
          </motion.div>

          {/* Social Proof metrics */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-6 text-sm text-text-muted bg-white border border-primary/5 px-6 py-4.5 rounded-2xl w-full sm:w-auto shadow-sm"
            id="hero-social-proof"
          >
            <div className="flex items-center gap-2">
              <span className="font-display font-extrabold text-primary text-base">3,252+</span>
              <span className="font-semibold tracking-wide text-xs uppercase text-text-muted/80">Instagram</span>
            </div>
            <div className="hidden sm:block w-1.5 h-1.5 rounded-full bg-secondary/80" />
            <div className="flex items-center gap-2">
              <span className="font-display font-extrabold text-primary text-base">2,402+</span>
              <span className="font-semibold tracking-wide text-xs uppercase text-text-muted/80">TikTok</span>
            </div>
            <div className="hidden sm:block w-1.5 h-1.5 rounded-full bg-secondary/80" />
            <div className="flex items-center gap-2">
              <span className="font-display font-extrabold text-primary text-base">25.9K+</span>
              <span className="font-semibold tracking-wide text-xs uppercase text-text-muted/80">Likes</span>
            </div>
          </motion.div>

        </div>

        {/* Right Banner Representation */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="lg:col-span-5 relative flex justify-center"
          id="hero-media-wrapper"
        >
          <div className="absolute inset-0 bg-secondary-light/40 rounded-full blur-3xl -z-10 transform -translate-y-4 scale-95" />
          
          {/* Main Visual Image matching the screenshot EXACTLY */}
          <div className="relative shadow-xl rounded-3xl overflow-hidden max-w-sm sm:max-w-md w-full border-4 border-white transform rotate-1 hover:rotate-0 transition-all duration-500 hover:scale-[1.02]">
            <img
              alt="Godmark-Empaya Question of the Day & Contact details Banner"
              className="w-full h-auto object-cover aspect-[4/5] sm:aspect-square"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAGETFlUfYi55b1r8mftx1PlomBbZ1AhbwY6qwHKORDMy8dPFGnLY-oGlw1ODwj1rj42mJ5wAxj42sqVIcqc_vGA-TGXnLk2nTiRn--ZsNyuNLRMTTDqzOXqoEGgtY8U1X7LoNtDANPvT1xB7U3DDWHJEGKi3w1UDbZ_KBCg3B2JE2mUjAAVqG1kTCO3Yd9tt3vpx-SCyDBV4QlJ1Tl04mo7aZgy01AvDI1RNg5-kOnALez6sCqYRb5YNxJudARlO1-Ghe2N7c_qZs"
              referrerPolicy="no-referrer"
            />
          </div>

          {/* Premium Verification Floating Badge */}
          <div
            className="absolute -bottom-5 -left-4 sm:-bottom-6 sm:-left-6 bg-white p-4.5 rounded-2xl shadow-xl flex items-center gap-4.5 border border-primary/5 max-w-xs transform -rotate-1 hover:rotate-0 transition-transform"
            id="hero-floating-badge"
          >
            <div className="w-12 h-12 rounded-full bg-secondary-light flex items-center justify-center shadow-inner relative flex-shrink-0">
              <Shield className="w-6 h-6 text-secondary stroke-[2]" />
              <span className="absolute -top-1 -right-1 w-3 h-3 bg-primary rounded-full animate-ping" />
              <span className="absolute -top-1 -right-1 w-3 h-3 bg-primary rounded-full" />
            </div>
            <div className="flex flex-col">
              <p className="font-display text-sm font-extrabold text-primary leading-tight">
                Premium Lineage
              </p>
              <p className="font-sans text-xs font-medium text-text-muted mt-0.5 leading-none">
                Certified Breeders
              </p>
            </div>
          </div>

        </motion.div>

      </div>
    </section>
  );
}
