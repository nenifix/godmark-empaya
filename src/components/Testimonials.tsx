/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Star, MessageCircle, Quote, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';
import { TESTIMONIALS_DATA } from '../data';

export default function Testimonials() {
  return (
    <section id="reviews" className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-surface-container-low relative">
      {/* Decorative ambient gradients */}
      <div className="absolute left-10 bottom-10 w-80 h-80 bg-secondary/5 rounded-full filter blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto flex flex-col gap-12 sm:gap-16">
        
        {/* Title */}
        <div className="text-center flex flex-col gap-2 items-center">
          <span className="inline-flex items-center gap-1 text-secondary font-display text-xs font-bold uppercase tracking-widest">
            <Sparkles className="w-4 h-4 fill-secondary" />
            Client Endorsements
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-primary" id="testimonials-title">
            What Our Families Say
          </h2>
          <p className="font-sans text-sm sm:text-base text-text-muted max-w-xl">
             Discover verified experiences from premium buyers and custom transport client owners in Kumasi and beyond.
          </p>
        </div>

        {/* Bento grid representation of reviews */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8" id="testimonials-container">
          {TESTIMONIALS_DATA.map((rev, index) => {
            return (
              <motion.div
                key={rev.id}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15, duration: 0.5 }}
                className="bg-white p-6.5 sm:p-8 rounded-3xl border border-primary/5 shadow-sm hover:shadow-md transition-shadow flex flex-col gap-6 relative"
                id={`review-card-${rev.id}`}
              >
                {/* Floating quote watermark decoration */}
                <div className="absolute right-6 top-6 text-primary/5 select-none pointer-events-none">
                  <Quote className="w-12 h-12 fill-primary/5" />
                </div>

                {/* Rating Stars row */}
                <div className="flex items-center gap-1" id={`stars-container-${rev.id}`}>
                  {[...Array(rev.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-secondary-light text-secondary stroke-[2]" />
                  ))}
                </div>

                {/* Body Quote */}
                <p className="font-sans text-sm sm:text-base text-text-muted leading-relaxed italic relative z-10 flex-1">
                  "{rev.quote}"
                </p>

                {/* Author Info block */}
                <div className="flex items-center gap-3.5 border-t border-primary/5 pt-4.5 mt-2">
                  <div className="w-11 h-11 rounded-full overflow-hidden border border-primary/10 bg-surface shrink-0">
                    <img
                      src={rev.avatarUrl}
                      alt={rev.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex flex-col text-left">
                    <h4 className="font-display font-bold text-sm sm:text-base text-primary leading-tight">
                      {rev.name}
                    </h4>
                    <span className="font-sans text-[10px] sm:text-xs text-text-muted leading-none mt-1">
                      {rev.location} • <span className="font-semibold text-secondary-light bg-secondary/15 px-1.5 py-0.5 rounded text-[9px] uppercase tracking-wide">{rev.breedOwned}</span>
                    </span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Floating Call-to-Action panel */}
        <div className="bg-primary p-8 sm:p-12 rounded-[2.5rem] border border-white/10 text-white flex flex-col md:flex-row items-center gap-8 justify-between mt-4 shadow-xl text-center md:text-left relative overflow-hidden">
          {/* Subtle decor logo */}
          <div className="absolute -right-16 -bottom-16 opacity-5 pointer-events-none select-none">
            <MessageCircle className="w-64 h-64 text-white" />
          </div>

          <div className="flex flex-col gap-2 relative z-10 max-w-lg">
            <h3 className="font-display font-extrabold text-2xl text-white">
              Join Our Premium Pack
            </h3>
            <p className="font-sans text-sm text-gray-300 leading-relaxed">
              Become a verified companion family in Ghana. Get first access to future litters and custom cages.
            </p>
          </div>

          <button
            onClick={() => {
              const el = document.getElementById('contact');
              if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }}
            className="px-6.5 py-3.5 bg-secondary text-white font-display text-xs font-bold uppercase tracking-wider rounded-xl hover:bg-secondary-dark shadow-md transition-all cursor-pointer relative z-10 whitespace-nowrap"
          >
             Request Consultation Today
          </button>
        </div>

      </div>
    </section>
  );
}
