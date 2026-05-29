/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Bone, ShoppingBag, Wrench, RefreshCw, Layers, Sparkles, Check, HelpCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { SERVICES_DATA } from '../data';

export default function Services() {
  const [selectedService, setSelectedService] = useState<string | null>(null);
  
  // Quiz state
  const [quizActive, setQuizActive] = useState(false);
  const [quizAnswers, setQuizAnswers] = useState({
    experience: 'novice',
    activity: 'medium',
    space: 'apartment',
  });
  const [quizResult, setQuizResult] = useState<{
    breedName: string;
    description: string;
    matchPct: number;
    traits: string[];
    bgGradient: string;
  } | null>(null);

  const keyIcons: Record<string, any> = {
    pets: Bone,
    shopping_bag: ShoppingBag,
    build: Wrench,
    swap_horiz: RefreshCw,
  };

  const calculateCompatibility = () => {
    let breed = 'French Bulldog';
    let match = 85;
    let desc = '';
    let traits: string[] = [];
    let bg = 'from-amber-50 to-amber-100 border-amber-250';

    const { experience, activity, space } = quizAnswers;

    if (experience === 'expert' && activity === 'high' && space === 'estate') {
      breed = 'Elite Cane Corso Italiano';
      match = 98;
      desc = 'You meet all key requirements for a Cane Corso! This massive, intelligent guardian demands strong leadership, active space, and values high exercise routines.';
      traits = ['Elite Protector', 'Intact Guarding', 'Massive Bone Structure'];
      bg = 'from-emerald-50 to-emerald-100 border-emerald-200';
    } else if (activity === 'high' || experience === 'experienced') {
      breed = 'Working Line German Shepherd';
      match = 94;
      desc = 'A perfect match. GSDs are exceptionally loyal, athletic, and need mental jobs. Your active lifestyle aligns perfectly with their training capabilities.';
      traits = ['High Intelligence', 'Poised & Ready', 'Outstanding Agility'];
      bg = 'from-blue-50 to-blue-100 border-blue-200';
    } else {
      breed = 'Royal French Bulldog';
      match = 92;
      desc = 'An ideal lapdog option! Perfect for comfortable suburban spacing, tranquil walks, and loving social companionship without intensive exercise needs.';
      traits = ['Ultra-Social', 'Compact Frame', 'Extremely Affectionate'];
    }

    setQuizResult({
      breedName: breed,
      description: desc,
      matchPct: match,
      traits,
      bgGradient: bg,
    });
  };

  const resetQuiz = () => {
    setQuizResult(null);
    setQuizActive(false);
    setQuizAnswers({
      experience: 'novice',
      activity: 'medium',
      space: 'apartment',
    });
  };

  return (
    <section id="services" className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-surface-container-low relative">
      <div className="max-w-7xl mx-auto flex flex-col gap-12 sm:gap-16">
        
        {/* Title Block */}
        <div className="text-center flex flex-col gap-4 items-center">
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display font-extrabold text-3xl sm:text-4xl text-primary"
            id="services-title"
          >
            Our Premium Services
          </motion.h2>
          <p className="font-sans text-base sm:text-lg text-text-muted max-w-2xl" id="services-subtitle">
            Elevating the standard of pet companionship in Kumasi and beyond with certified specialists, premium supplies, and custom retrofits.
          </p>
        </div>

        {/* 4-Column Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6" id="services-grid">
          {SERVICES_DATA.map((service, idx) => {
            const IconComponent = keyIcons[service.iconName] || Bone;
            const isSelected = selectedService === service.id;

            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                onClick={() => setSelectedService(isSelected ? null : service.id)}
                className={`group bg-white p-8 rounded-2xl shadow-sm border border-primary/5 hover:border-primary/20 transition-all duration-300 flex flex-col gap-5 cursor-pointer relative overflow-hidden h-full ${
                  isSelected ? 'ring-2 ring-primary bg-primary/5' : 'hover:shadow-md'
                }`}
                id={`service-card-${service.id}`}
              >
                {/* Background decorative path illustration */}
                <div className="absolute right-0 bottom-0 opacity-5 group-hover:scale-110 transition-transform duration-300">
                  <IconComponent className="w-24 h-24 text-primary" />
                </div>

                {/* Service Tag */}
                {service.tag && (
                  <span className="absolute top-4 right-4 bg-secondary text-white text-[10px] uppercase font-bold tracking-widest px-2.5 py-1 rounded-full">
                    {service.tag}
                  </span>
                )}

                {/* Icon Wrapper */}
                <div className="w-14 h-14 rounded-xl bg-primary/10 group-hover:bg-primary text-primary group-hover:text-white flex items-center justify-center transition-colors duration-300">
                  <IconComponent className="w-7 h-7 stroke-[2]" />
                </div>

                {/* Content */}
                <div className="flex flex-col gap-2 relative z-10">
                  <h3 className="font-display font-extrabold text-lg sm:text-xl text-primary group-hover:text-primary leading-tight">
                    {service.title}
                  </h3>
                  <p className="font-sans text-sm text-text-muted leading-relaxed">
                    {service.description}
                  </p>
                </div>

                {/* Embedded dynamic details */}
                <div className="mt-auto pt-4 border-t border-primary/5 flex items-center justify-between">
                  <span className="font-display text-xs font-bold uppercase tracking-wider text-secondary group-hover:text-secondary-dark">
                    {isSelected ? 'Hide details ✕' : 'View benefits ➔'}
                  </span>
                </div>

                {/* Collapsible itemised checklist details */}
                <AnimatePresence>
                  {isSelected && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden mt-2 pt-2 flex flex-col gap-2 border-t border-primary/10"
                    >
                      {service.additionalDetails.map((detail, index) => (
                        <div key={index} className="flex items-start gap-2 text-xs text-text-muted">
                          <Check className="w-4.5 h-4.5 text-secondary shrink-0 mt-0.5 stroke-[3]" />
                          <span>{detail}</span>
                        </div>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>

        {/* Breed Selector / Interactive Matchmaker Segment */}
        <div className="mt-6 bg-white rounded-3xl p-6 sm:p-10 border border-primary/5 shadow-sm max-w-4xl mx-auto w-full" id="breed-matchmaker">
          {!quizActive && !quizResult ? (
            <div className="flex flex-col md:flex-row items-center gap-8 justify-between">
              <div className="flex flex-col gap-2 max-w-lg">
                <div className="inline-flex items-center gap-2 text-secondary font-display text-xs font-bold uppercase tracking-widest">
                  <Sparkles className="w-4 h-4 fill-secondary" />
                  Compadre Matchmaker
                </div>
                <h3 className="font-display font-extrabold text-2xl text-primary mt-1">
                  Which breed fits your lifestyle in Ghana?
                </h3>
                <p className="font-sans text-sm text-text-muted leading-relaxed">
                  Avoid guessing. Our customized canine breed assessor calculates your space, activity preferences, and training background to discover your optimal guard companion.
                </p>
              </div>
              <button
                onClick={() => setQuizActive(true)}
                className="px-6 py-3.5 bg-secondary hover:bg-secondary/90 text-white font-display text-sm font-bold uppercase tracking-wider rounded-xl shadow-lg hover:shadow-xl transition-all cursor-pointer whitespace-nowrap"
                id="start-matchmaker-quiz"
              >
                Inquire Breed Compatibility
              </button>
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex flex-col gap-6"
            >
              <div className="flex items-center justify-between border-b border-primary/5 pb-4">
                <h4 className="font-display font-bold text-lg text-primary flex items-center gap-2">
                  <HelpCircle className="w-5 h-5 text-secondary" />
                  Let's assess your companion lifestyle:
                </h4>
                <button
                  onClick={resetQuiz}
                  className="text-text-muted hover:text-primary font-display font-bold text-xs uppercase"
                >
                  Cancel
                </button>
              </div>

              {!quizResult ? (
                /* Quiz Form Questions */
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {/* Q1: Experience Level */}
                  <div className="flex flex-col gap-3">
                    <label className="font-display text-xs font-bold uppercase tracking-wider text-primary">
                      1. Guard Dog Experience:
                    </label>
                    <div className="flex flex-col gap-2">
                      {[
                        { val: 'novice', label: 'First-time dog owner' },
                        { val: 'experienced', label: 'Owned medium breeds before' },
                        { val: 'expert', label: 'Experienced handling heavy mastiffs' },
                      ].map((item) => (
                        <button
                          key={item.val}
                          type="button"
                          onClick={() => setQuizAnswers({ ...quizAnswers, experience: item.val })}
                          className={`px-4 py-3 rounded-lg text-left text-xs font-semibold border transition-all ${
                            quizAnswers.experience === item.val
                              ? 'border-primary bg-primary/10 text-primary'
                              : 'border-primary/10 bg-surface hover:bg-primary/5 text-text-muted'
                          }`}
                        >
                          {item.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Q2: Activity Schedules */}
                  <div className="flex flex-col gap-3">
                    <label className="font-display text-xs font-bold uppercase tracking-wider text-primary">
                      2. Exercise Commitment:
                    </label>
                    <div className="flex flex-col gap-2">
                      {[
                        { val: 'low', label: 'Light walks (20 mins/day)' },
                        { val: 'medium', label: 'Standard walks & play (1 hr/day)' },
                        { val: 'high', label: 'Ample running & agility (2+ hrs/day)' },
                      ].map((item) => (
                        <button
                          key={item.val}
                          type="button"
                          onClick={() => setQuizAnswers({ ...quizAnswers, activity: item.val })}
                          className={`px-4 py-3 rounded-lg text-left text-xs font-semibold border transition-all ${
                            quizAnswers.activity === item.val
                              ? 'border-primary bg-primary/10 text-primary'
                              : 'border-primary/10 bg-surface hover:bg-primary/5 text-text-muted'
                          }`}
                        >
                          {item.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Q3: Space Availability */}
                  <div className="flex flex-col gap-3">
                    <label className="font-display text-xs font-bold uppercase tracking-wider text-primary">
                      3. Home Space:
                    </label>
                    <div className="flex flex-col gap-2">
                      {[
                        { val: 'apartment', label: 'Apartment / Secure flat' },
                        { val: 'suburb', label: 'Standard yard / fenced bungalow' },
                        { val: 'estate', label: 'Heavy acreage / closed estate' },
                      ].map((item) => (
                        <button
                          key={item.val}
                          type="button"
                          onClick={() => setQuizAnswers({ ...quizAnswers, space: item.val })}
                          className={`px-4 py-3 rounded-lg text-left text-xs font-semibold border transition-all ${
                            quizAnswers.space === item.val
                              ? 'border-primary bg-primary/10 text-primary'
                              : 'border-primary/10 bg-surface hover:bg-primary/5 text-text-muted'
                          }`}
                        >
                          {item.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                /* Results display */
                <motion.div
                  initial={{ scale: 0.95 }}
                  animate={{ scale: 1 }}
                  className={`p-6 sm:p-8 rounded-2xl border ${quizResult.bgGradient} flex flex-col md:flex-row gap-6 justify-between items-center`}
                  id="quiz-result-card"
                >
                  <div className="flex flex-col gap-2">
                    <div className="flex items-center gap-3">
                      <span className="font-display font-extrabold text-3xl text-primary">
                        {quizResult.breedName}
                      </span>
                      <span className="bg-primary hover:bg-primary text-white text-xs font-bold px-3 py-1 rounded-full">
                        {quizResult.matchPct}% Match Calc
                      </span>
                    </div>

                    <p className="font-sans text-sm text-text-muted leading-relaxed mt-2 max-w-xl">
                      {quizResult.description}
                    </p>

                    <div className="flex flex-wrap gap-2 mt-3">
                      {quizResult.traits.map((trait) => (
                        <span key={trait} className="bg-white/80 border border-primary/10 text-[10px] uppercase font-bold tracking-wider text-primary px-3 py-1 rounded-md">
                          {trait}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto shrink-0 mt-4 md:mt-0">
                    <button
                      onClick={() => {
                        const targetEmail = encodeURIComponent("godwintext@gmail.com");
                        const text = encodeURIComponent(`Hi Godmark-Empaya! I completed my Companion Matchmaker Quiz and got matches for the "${quizResult.breedName}" at ${quizResult.matchPct}%. I'd like to check current litters.`);
                        window.open(`https://wa.me/233549337392?text=${text}`, '_blank');
                      }}
                      className="px-5 py-3 bg-primary text-white text-xs font-bold uppercase tracking-wider rounded-xl shadow-md hover:bg-primary-light transition-colors whitespace-nowrap text-center cursor-pointer"
                    >
                      Discuss match via WhatsApp
                    </button>
                    <button
                      onClick={resetQuiz}
                      className="px-5 py-3 bg-white text-primary text-xs font-bold uppercase tracking-wider rounded-xl border border-primary-light hover:bg-primary/5 transition-colors text-center cursor-pointer"
                    >
                      Redo Quiz
                    </button>
                  </div>
                </motion.div>
              )}

              {!quizResult && (
                <div className="flex justify-end pt-2">
                  <button
                    onClick={calculateCompatibility}
                    className="px-6 py-3 bg-primary hover:bg-primary-light text-white font-display text-xs font-bold uppercase tracking-wider rounded-xl shadow-sm cursor-pointer ml-auto"
                    id="submit-quiz-answers"
                  >
                    View Recommendation ➔
                  </button>
                </div>
              )}
            </motion.div>
          )}
        </div>

      </div>
    </section>
  );
}
