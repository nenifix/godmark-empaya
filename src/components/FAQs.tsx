/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { ChevronDown, HelpCircle, Search, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { FAQS_DATA } from '../data';

export default function FAQs() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const categories = ['All', 'Breeding', 'Ownership', 'Services', 'Visits'];

  const filteredFaqs = FAQS_DATA.filter((faq) => {
    const matchesSearch =
      faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || faq.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleToggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faqs" className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-white relative">
      <div className="max-w-4xl mx-auto flex flex-col gap-10">
        
        {/* Header Title */}
        <div className="text-center flex flex-col gap-2 items-center">
          <span className="inline-flex items-center gap-1 text-secondary font-display text-xs font-bold uppercase tracking-widest">
            <Sparkles className="w-4 h-4 fill-secondary" />
            Support Center
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-primary" id="faq-section-title">
            Frequently Asked Queries
          </h2>
          <p className="font-sans text-sm sm:text-base text-text-muted max-w-xl">
            Explore detailed information on pedigree structures (Sire / Dam), kennel health regimens, customization processes, and visitation guidelines.
          </p>
        </div>

        {/* Search and Categories Toolbar */}
        <div className="flex flex-col sm:flex-row gap-4 items-center justify-between border-b border-primary/5 pb-6">
          {/* Categories Tab slider */}
          <div className="flex flex-wrap gap-1.5 justify-center sm:justify-start w-full sm:w-auto">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setSelectedCategory(cat);
                  setOpenIndex(null);
                }}
                className={`px-4 py-2 text-xs font-display font-bold uppercase tracking-wider rounded-lg transition-all ${
                  selectedCategory === cat
                    ? 'bg-primary text-white shadow-sm'
                    : 'bg-primary/5 text-primary hover:bg-primary/10'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search bar inputs */}
          <div className="relative w-full sm:w-72 flex-shrink-0">
            <Search className="absolute left-3.5 top-1/2 transform -translate-y-1/2 text-text-muted/60 w-4 h-4" />
            <input
              type="text"
              placeholder="Search breeding questions..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-neutral-50 border border-primary/10 rounded-xl focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary text-xs font-sans placeholder-text-muted/40"
            />
          </div>
        </div>

        {/* Collapsible Accordion items list */}
        <div className="flex flex-col gap-3" id="accordion-container">
          {filteredFaqs.length > 0 ? (
            filteredFaqs.map((faq, index) => {
              const isOpen = openIndex === index;

              return (
                <div
                  key={index}
                  className={`border rounded-2xl transition-all ${
                    isOpen ? 'border-primary bg-primary/5 shadow-inner' : 'border-primary/5 bg-white hover:border-primary/10 hover:bg-neutral-50/50'
                  }`}
                >
                  <button
                    onClick={() => handleToggle(index)}
                    className="w-full flex items-center justify-between px-6 py-4.5 text-left font-display font-bold text-sm sm:text-base text-primary/95 focus:outline-none group"
                  >
                    <span className="flex items-center gap-3">
                      <HelpCircle className="w-5.5 h-5.5 text-secondary shrink-0" />
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-secondary transition-transform shrink-0 stroke-[2.5] ${
                        isOpen ? 'transform rotate-180' : ''
                      }`}
                    />
                  </button>

                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden"
                      >
                        <div className="px-6 pb-5 font-sans text-xs sm:text-sm text-text-muted leading-relaxed border-t border-primary/5 pt-3">
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })
          ) : (
            <div className="text-center py-12 text-sm text-text-muted/60 border border-dashed rounded-2xl bg-neutral-50">
              No matching answers found. Please try searching something else or contact us directly.
            </div>
          )}
        </div>

      </div>
    </section>
  );
}
