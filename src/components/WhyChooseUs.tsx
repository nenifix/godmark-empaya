/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Globe, Eye, ShieldCheck, Users, Sparkles, Award, Star, Activity } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const reasons = [
  {
    id: 'ghana',
    title: 'Ghana-Based Expertise',
    shortDesc: 'Deep understanding of local climate needs and premium care standards right here in Kumasi.',
    expandedDesc: 'Ghana has high ambient temperatures and humidity. Our dogs undergo customized breeding cycles and acclimatization regimes. We prepare puppies specifically for tropical health resiliency.',
    icon: Globe,
    colorClass: 'text-primary bg-primary/10 border-primary/20',
  },
  {
    id: 'transparent',
    title: 'Transparent Breeding',
    shortDesc: 'Full lineage documentation and health records provided for every single compadre.',
    expandedDesc: 'We supply certified DNA profiling traces, certified sire/dam hip dysplasia certificate scores, and verified veterinary inspection stamps with every handover transaction.',
    icon: Eye,
    colorClass: 'text-secondary bg-secondary-light/10 border-secondary-light/30',
  },
  {
    id: 'support',
    title: 'Premium After-Sale Support',
    shortDesc: "We don't just sell; we guide you through the lifecycle of your pet with expert advice.",
    expandedDesc: 'Every Godmark-Empaya companion is backed by lifetime consultant help. This covers expert training guides, behavioral correction, and customizable premium feeding recipes.',
    icon: ShieldCheck,
    colorClass: 'text-primary bg-primary/10 border-primary/20',
  },
  {
    id: 'community',
    title: 'Active Community',
    shortDesc: 'Join thousands of happy pet parents in our growing network across Ghana.',
    expandedDesc: 'Connect with hundreds of noble estates. Get invited to exclusive regional socializing run-days, masterclasses, and benefit from discounted trading agreements.',
    icon: Users,
    colorClass: 'text-secondary bg-secondary-light/10 border-secondary-light/30',
  },
];

const counters = [
  { label: 'DELIVERED PUPS', count: '480+', icon: Award },
  { label: 'GENETIC ACCURACY', count: '100%', icon: ShieldCheck },
  { label: 'KUMASI RATING', count: '4.9★', icon: Star },
  { label: 'VACCINE CLEARANCE', count: '100%', icon: Activity },
];

export default function WhyChooseUs() {
  const [activeReason, setActiveReason] = useState<string | null>(null);

  const toggleReason = (id: string) => {
    setActiveReason(activeReason === id ? null : id);
  };

  return (
    <section id="why-us" className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-white relative">
      {/* Background Decorative Element */}
      <div className="absolute right-1/3 top-10 w-96 h-96 bg-primary/5 rounded-full filter blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto flex flex-col gap-16 lg:gap-24">
        
        {/* Main Grid: Info list and Image Banner layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Reasons List */}
          <div className="lg:col-span-7 flex flex-col gap-8 order-2 lg:order-1">
            <div className="flex flex-col gap-3">
              <span className="inline-flex items-center gap-1 text-secondary font-display text-xs font-bold uppercase tracking-widest">
                <Sparkles className="w-4 h-4 fill-secondary" />
                The Gold Standard
              </span>
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-primary tracking-tight" id="why-us-title">
                Why Choose Godmark-Empaya?
              </h2>
              <p className="font-sans text-sm sm:text-base text-text-muted mt-1 leading-relaxed">
                We bridge the gap between world-class veterinary breeding protocols and elite security demands, raising royal companions that stand the test of time.
              </p>
            </div>

            {/* List */}
            <div className="flex flex-col gap-4" id="why-us-reasons-list">
              {reasons.map((item) => {
                const IconComponent = item.icon;
                const isActive = activeReason === item.id;

                return (
                  <div
                    key={item.id}
                    onClick={() => toggleReason(item.id)}
                    className={`p-5 rounded-2xl border transition-all cursor-pointer ${
                      isActive
                        ? 'border-primary bg-primary/5 shadow-inner'
                        : 'border-primary/5 hover:border-primary/10 hover:bg-primary-dark/5'
                    }`}
                  >
                    <div className="flex gap-4 items-start">
                      <div className={`w-12 h-12 rounded-full border flex-shrink-0 flex items-center justify-center ${item.colorClass}`}>
                        <IconComponent className="w-5.5 h-5.5 stroke-[2]" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <h4 className="font-display font-bold text-base sm:text-lg text-primary">
                            {item.title}
                          </h4>
                          <span className="font-display text-xs font-bold uppercase tracking-wide text-secondary shrink-0">
                            {isActive ? 'Hide' : 'Expand Details'}
                          </span>
                        </div>
                        <p className="font-sans text-sm text-text-muted mt-1 leading-relaxed">
                          {item.shortDesc}
                        </p>
                        
                        <AnimatePresence>
                          {isActive && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              className="overflow-hidden mt-3 pt-3 border-t border-primary/10 text-xs sm:text-sm text-text-muted leading-relaxed"
                            >
                              {item.expandedDesc}
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Empire Dogs Consult business card (Matching screenshot) */}
          <div className="lg:col-span-5 order-1 lg:order-2 flex justify-center relative" id="why-us-media-wrapper">
            <div className="absolute inset-x-4 inset-y-12 bg-secondary-light/35 rounded-full filter blur-[70px] -z-10" />
            
            <div className="relative shadow-2xl rounded-3xl overflow-hidden max-w-sm sm:max-w-md w-full border-4 border-white transform -rotate-1 hover:rotate-0 transition-transform duration-500 hover:scale-[1.01]">
              <img
                alt="Empire Dogs Consult brand brochure and contact showcase card"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuD_tHQP5PP-ZCE9JR9Bt5GrXwU7hAiYzZzIeSimNBhlO1Lrl4Ef2z0z0jFf7mpQ7JHf639mW-1LS-4DPFS5wZ6_8AXZOxL_tNK3i1PWGUvyHQwqNhy2R3ZOghYl5m9GPBV7Ct3KE5INcegvYZO-cYsZW8z0phNyhWXMxUZjuBBG0SItCwQAvUGK6PL6hMJuUhfnjuZnSogcvV7FfnhrjzmPba9axiAbqAUeG_emP7RShrSWHuTl2ALmaDCMjVZeEFBFvSK1UICcTSA"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

        </div>

        {/* Counter Stickers Panel (Corporate Professional Addition) */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 bg-primary-dark text-white p-8 sm:p-10 rounded-[2rem] border border-white/5 shadow-md justify-between" id="quality-metrics-panel">
          {counters.map((c, i) => {
            const Icon = c.icon;
            return (
              <div key={i} className="flex flex-col items-center text-center gap-2">
                <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-secondary-light">
                  <Icon className="w-5 h-5 stroke-[2]" />
                </div>
                <span className="font-display font-extrabold text-2xl sm:text-3xl text-secondary-light">
                  {c.count}
                </span>
                <span className="font-sans text-[10px] font-bold uppercase tracking-widest text-gray-400">
                  {c.label}
                </span>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
