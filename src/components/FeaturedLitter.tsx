/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Award, FileText, CheckCircle, Flame, Calendar, Sparkles, X, ChevronLeft, ChevronRight, Play, Heart, Users, ExternalLink } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { LITTERS_DATA } from '../data';
import { Litter, PuppyInfo } from '../types';

interface FeaturedLitterProps {
  onReservePuppy: (litterBreed: string, puppy: PuppyInfo) => void;
}

export default function FeaturedLitter({ onReservePuppy }: FeaturedLitterProps) {
  const [selectedLitterId, setSelectedLitterId] = useState<string>('cane-corso');
  const [isPedigreeModalOpen, setIsPedigreeModalOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const activeLitter = LITTERS_DATA.find((l) => l.id === selectedLitterId) || LITTERS_DATA[0];

  const galleryImages = [
    activeLitter.featuredImage,
    activeLitter.secondaryImage,
    activeLitter.detailImage,
  ];

  const handleNextPhoto = () => {
    if (lightboxIndex !== null) {
      setLightboxIndex((lightboxIndex + 1) % galleryImages.length);
    }
  };

  const handlePrevPhoto = () => {
    if (lightboxIndex !== null) {
      setLightboxIndex((lightboxIndex - 1 + galleryImages.length) % galleryImages.length);
    }
  };

  return (
    <section
      id="litters"
      className="py-24 px-4 sm:px-6 lg:px-8 bg-primary-dark text-white overflow-hidden relative"
    >
      {/* Absolute Ambient Background Highlights */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-primary-light/10 rounded-full filter blur-[120px] pointer-events-none" />
      <div className="absolute bottom-10 right-0 w-80 h-80 bg-secondary/15 rounded-full filter blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10 flex flex-col gap-10">
        
        {/* Litter Explorer Breed Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 border-b border-white/10 pb-6">
          {LITTERS_DATA.map((l) => (
            <button
              key={l.id}
              onClick={() => setSelectedLitterId(l.id)}
              className={`px-5 py-3 rounded-full text-xs font-display font-extrabold uppercase tracking-wider transition-all duration-300 flex items-center gap-2 cursor-pointer ${
                selectedLitterId === l.id
                  ? 'bg-secondary text-white shadow-md'
                  : 'bg-white/5 border border-white/15 text-white/70 hover:bg-white/10 hover:text-white'
              }`}
              id={`tab-${l.id}`}
            >
              <Users className="w-3.5 h-3.5 stroke-[2.5]" />
              {l.breed}
            </button>
          ))}
        </div>

        {/* Section Heading & Descriptive Panel */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-6">
          <div className="flex flex-col gap-3.5 max-w-2xl">
            <span className="inline-flex items-center gap-1.5 text-secondary-light font-display text-xs font-extrabold tracking-widest uppercase" id="litter-avail-label">
              <Flame className="w-4 h-4 fill-secondary-light animate-pulse text-secondary-light" />
              Currently Available
            </span>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight" id="litter-title">
              Featured Litter: {activeLitter.displayName}
            </h2>
            <p className="font-sans text-base text-gray-300 leading-relaxed" id="litter-desc">
              {activeLitter.ageWeeks}-week old pedigree puppies ready to join their new families soon in Kumasi. Raised on super premium food, dewormed, vaccinated, and socialized.
            </p>
          </div>

          <button
            onClick={() => setIsPedigreeModalOpen(true)}
            className="px-6 py-3.5 rounded-xl border border-secondary-light/60 text-secondary-light hover:bg-secondary hover:text-white hover:border-secondary transition-all font-display text-xs font-bold uppercase tracking-wider whitespace-nowrap inline-flex items-center gap-2 cursor-pointer"
            id="view-pedigree-docs-btn"
          >
            <FileText className="w-4 h-4" />
            View Pedigree Docs
          </button>
        </div>

        {/* Hero Bloodline and Photo Showcase Card Block */}
        <div className="bg-white/5 rounded-[2rem] p-6 sm:p-10 border border-white/10 backdrop-blur-sm flex flex-col lg:flex-row gap-8 lg:gap-12 items-stretch">
          
          {/* Royal Bloodline (Sire and Dam details) */}
          <div className="flex-1 flex flex-col justify-between gap-8 py-2">
            <div className="flex flex-col gap-6">
              <h3 className="font-display font-extrabold text-xl border-b border-white/10 pb-4 text-white flex items-center justify-between">
                <span>Royal Bloodline</span>
                <span className="text-[10px] tracking-widest uppercase text-secondary-light bg-secondary/20 px-3 py-1 rounded-full border border-secondary/35">
                  Champion Imprints
                </span>
              </h3>

              <div className="flex flex-col gap-8">
                {/* Sire / Father details */}
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center text-secondary-light font-bold text-lg border border-white/15 relative shrink-0">
                    ♂
                    <span className="absolute -bottom-1 -right-1 bg-secondary text-[8px] px-1 rounded font-extrabold">SIRE</span>
                  </div>
                  <div>
                    <p className="font-display text-[10px] text-secondary-light uppercase tracking-widest font-extrabold leading-none mb-1">Sire (Father)</p>
                    <p className="font-display font-extrabold text-lg text-white leading-tight">{activeLitter.sire.name}</p>
                    <p className="font-sans text-xs text-gray-400 mt-1.5 leading-relaxed italic">{activeLitter.sire.titles}</p>
                  </div>
                </div>

                {/* Dam / Mother details */}
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-pink-900/40 flex items-center justify-center text-pink-300 font-bold text-lg border border-white/15 relative shrink-0">
                    ♀
                    <span className="absolute -bottom-1 -right-1 bg-secondary text-[8px] px-1 rounded font-extrabold">DAM</span>
                  </div>
                  <div>
                    <p className="font-display text-[10px] text-secondary-light uppercase tracking-widest font-extrabold leading-none mb-1">Dam (Mother)</p>
                    <p className="font-display font-extrabold text-lg text-white leading-tight">{activeLitter.dam.name}</p>
                    <p className="font-sans text-xs text-gray-400 mt-1.5 leading-relaxed italic">{activeLitter.dam.titles}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row gap-4 text-sm text-gray-300">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-secondary-light stroke-[2.5]" />
                <span>Microchipped & Registered</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-secondary-light stroke-[2.5]" />
                <span>3-Generation Trace Verified</span>
              </div>
            </div>
          </div>

          {/* Right Hand: Photo Grid (Matches screenshot) */}
          <div className="flex-[1.5] grid grid-cols-2 md:grid-cols-3 gap-4" id="litter-photo-grid">
            {/* Large Main Photo */}
            <div
              onClick={() => setLightboxIndex(0)}
              className="col-span-2 row-span-2 rounded-2xl overflow-hidden group relative cursor-pointer aspect-[4/3] bg-primary-dark/50"
            >
              <img
                alt={`${activeLitter.breed} puppies main showcase`}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                src={activeLitter.featuredImage}
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary-dark/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                <span className="text-white font-display text-xs font-bold uppercase tracking-wider inline-flex items-center gap-1">
                  View Fullscreen Lightbox
                  <ExternalLink className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>

            {/* Top Right Photo */}
            <div
              onClick={() => setLightboxIndex(1)}
              className="rounded-2xl overflow-hidden group relative cursor-pointer aspect-square bg-primary-dark/50"
            >
              <img
                alt={`${activeLitter.breed} puppies family details`}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                src={activeLitter.secondaryImage}
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-x-0 bottom-0 bg-primary-dark/60 py-1.5 text-center">
                <span className="text-[10px] font-bold text-white tracking-widest uppercase">Inspect Parentage</span>
              </div>
            </div>

            {/* Bottom Right Photo */}
            <div
              onClick={() => setLightboxIndex(2)}
              className="rounded-2xl overflow-hidden group relative cursor-pointer aspect-square bg-primary-dark/50"
            >
              <img
                alt={`${activeLitter.breed} puppies close up detail`}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                src={activeLitter.detailImage}
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-x-0 bottom-0 bg-primary-dark/60 py-1.5 text-center">
                <span className="text-[10px] font-bold text-white tracking-widest uppercase">Zoom Profile</span>
              </div>
            </div>
          </div>

        </div>

        {/* Sub-item: Specific Puppy Catalog & Quick Reserve Panel */}
        <div className="flex flex-col gap-6" id="puppy-catalog">
          <div className="flex items-center gap-3 border-b border-white/10 pb-3 mt-4">
            <span className="px-3 py-1 bg-secondary text-white text-[10px] uppercase font-bold tracking-widest rounded-md">
              Catalog
            </span>
            <h3 className="font-display font-extrabold text-xl text-white">
              Choose your Puppy from this Litter
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6" id="puppy-grid">
            {activeLitter.puppies.map((pup) => {
              const isReserved = pup.status === 'Reserved';

              return (
                <div
                  key={pup.id}
                  className="bg-white/5 rounded-2xl p-4.5 border border-white/10 flex flex-col gap-4 hover:border-white/20 transition-all group"
                >
                  {/* Photo with status overlay */}
                  <div className="relative rounded-xl overflow-hidden aspect-square w-full bg-primary-dark/40">
                    <img
                      alt={pup.name}
                      src={pup.imageUrl}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <span
                      className={`absolute top-3 right-3 text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-md shadow-sm ${
                        isReserved
                          ? 'bg-red-600 text-white'
                          : 'bg-green-600 text-text-dark bg-[#aaf4b4]'
                      }`}
                    >
                      {pup.status}
                    </span>
                  </div>

                  {/* Metadata and reservation CTA */}
                  <div className="flex flex-col gap-1">
                    <span className="text-[10px] font-display font-extrabold uppercase text-secondary-light tracking-widest leading-none">
                      {pup.gender} • {pup.color}
                    </span>
                    <h4 className="font-display font-bold text-base text-white mt-1 leading-tight">
                      {pup.name}
                    </h4>
                    {pup.price && (
                      <p className="font-sans text-sm font-semibold text-gray-300 mt-1 bg-white/5 px-2 py-0.5 rounded inline-block w-max">
                        {pup.price}
                      </p>
                    )}
                  </div>

                  <button
                    disabled={isReserved}
                    onClick={() => onReservePuppy(activeLitter.breed, pup)}
                    className={`w-full py-2.5 rounded-xl text-xs font-display font-bold uppercase tracking-widest border transition-all cursor-pointer ${
                      isReserved
                        ? 'border-white/10 text-white/30 bg-transparent cursor-not-allowed'
                        : 'border-secondary text-secondary-light bg-secondary/10 hover:bg-secondary hover:text-white'
                    }`}
                  >
                    {isReserved ? 'Fully Reserved' : 'Secure Reserve Inquiring'}
                  </button>
                </div>
              );
            })}
          </div>
        </div>

      </div>

      {/* Lightbox photo carousel popup Overlay */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <div className="fixed inset-0 bg-black/95 z-50 flex flex-col items-center justify-center p-4">
            <button
              onClick={() => setLightboxIndex(null)}
              className="absolute top-6 right-6 p-2 bg-white/10 text-white rounded-full hover:bg-white/20 transition-all cursor-pointer"
            >
              <X className="w-6 h-6" />
            </button>

            <button
              onClick={handlePrevPhoto}
              className="absolute left-4 p-3 bg-white/10 text-white rounded-full hover:bg-white/20 transition-all cursor-pointer"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            <div className="max-w-4xl max-h-[80vh] flex items-center justify-center">
              <img
                src={galleryImages[lightboxIndex]}
                alt={`Pedigree photo ${lightboxIndex + 1}`}
                className="max-w-full max-h-[80vh] object-contain rounded-lg"
                referrerPolicy="no-referrer"
              />
            </div>

            <button
              onClick={handleNextPhoto}
              className="absolute right-4 p-3 bg-white/10 text-white rounded-full hover:bg-white/20 transition-all cursor-pointer"
            >
              <ChevronRight className="w-6 h-6" />
            </button>

            <div className="absolute bottom-6 font-display text-sm tracking-widest text-white/70">
              {lightboxIndex + 1} / {galleryImages.length} • {activeLitter.breed === 'Cane Corso' ? 'Elite Canes' : activeLitter.breed}
            </div>
          </div>
        )}
      </AnimatePresence>

      {/* Interactive Pedigree Mapping Certificate modal popup */}
      <AnimatePresence>
        {isPedigreeModalOpen && (
          <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white text-text-dark w-full max-w-4xl rounded-[2rem] shadow-2xl overflow-hidden p-6 sm:p-10 border border-primary/10"
            >
              {/* Header */}
              <div className="flex items-center justify-between border-b border-primary/10 pb-4 mb-6">
                <div className="flex items-center gap-3">
                  <Award className="w-8 h-8 text-secondary fill-secondary-light/30 stroke-[2.5]" />
                  <div>
                    <h3 className="font-display font-extrabold text-xl sm:text-2xl text-primary leading-tight">
                      Canine Pedigree Certifications
                    </h3>
                    <p className="font-sans text-xs text-text-muted">
                      Three-Generation Offspring Heritage & Health Verifications
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setIsPedigreeModalOpen(false)}
                  className="p-2.5 hover:bg-primary/5 rounded-full text-text-muted transition-colors cursor-pointer"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              {/* Pedigree Certificate flow map */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm">
                
                {/* Generation 1: Offspring */}
                <div className="bg-primary/5 p-5 rounded-2xl border border-primary/10 flex flex-col justify-center">
                  <span className="text-[9px] font-display font-extrabold tracking-widest uppercase text-primary leading-none mb-1">
                    GEN 1: OFFSPRING PUP
                  </span>
                  <p className="font-display font-bold text-base text-primary">
                    Godmark-Empaya Litter
                  </p>
                  <span className="text-xs bg-secondary/15 text-secondary px-2.5 py-0.5 rounded mt-2 font-display font-bold uppercase w-max">
                    {activeLitter.breed}
                  </span>
                  <div className="flex flex-col gap-1.5 mt-4 text-xs text-text-muted border-t border-primary/10 pt-3">
                    <div className="flex justify-between"><span>Registry ID:</span><span className="font-mono font-bold">GH-62{activeLitter.id.slice(0, 2).toUpperCase()}</span></div>
                    <div className="flex justify-between"><span>Vaccinations:</span><span className="font-semibold text-green-700">Cleared (3x)</span></div>
                    <div className="flex justify-between"><span>Bone density:</span><span className="font-semibold">Symmetrical</span></div>
                  </div>
                </div>

                {/* Generation 2: Parents */}
                <div className="flex flex-col gap-4">
                  {/* Father (Sire) */}
                  <div className="bg-secondary-light/10 p-4 rounded-xl border border-secondary-light/30">
                    <span className="text-[8px] font-display font-extrabold tracking-widest text-secondary uppercase leading-none">
                      Paternal (Sire)
                    </span>
                    <p className="font-display font-bold text-sm text-primary mt-0.5">
                      {activeLitter.sire.name}
                    </p>
                    <p className="font-sans text-[10px] text-text-muted mt-1 leading-normal italic">
                      {activeLitter.sire.titles}
                    </p>
                  </div>

                  {/* Mother (Dam) */}
                  <div className="bg-pink-50 p-4 rounded-xl border border-pink-100">
                    <span className="text-[8px] font-display font-extrabold tracking-widest text-pink-700 uppercase leading-none">
                      Maternal (Dam)
                    </span>
                    <p className="font-display font-bold text-sm text-primary mt-0.5">
                      {activeLitter.dam.name}
                    </p>
                    <p className="font-sans text-[10px] text-text-muted mt-1 leading-normal italic">
                      {activeLitter.dam.titles}
                    </p>
                  </div>
                </div>

                {/* Generation 3: Grandparents (Heritage records) */}
                <div className="flex flex-col justify-between gap-3 text-[11px] text-text-muted bg-neutral-50 p-4.5 rounded-2xl border border-neutral-100">
                  <div>
                    <p className="font-display text-[9px] font-bold text-primary uppercase tracking-wider mb-2">
                       Championship Ancestry (Sire Side):
                    </p>
                    <ul className="list-disc pl-4 space-y-1">
                      <li>Grandsire: CH. Kupriyanov Lord (Imp Russia)</li>
                      <li>Granddam: CH. Vittoriya Diamond Champion</li>
                    </ul>
                  </div>

                  <div className="border-t border-neutral-200 pt-3">
                    <p className="font-display text-[9px] font-bold text-pink-800 uppercase tracking-wider mb-2">
                      Championship Ancestry (Dam Side):
                    </p>
                    <ul className="list-disc pl-4 space-y-1">
                      <li>Grandsire: CH. Canavaro Red Red (Imp Italy)</li>
                      <li>Granddam: CH. Calypso Angelo Select</li>
                    </ul>
                  </div>
                </div>

              </div>

              {/* Verified Badge and Disclaimer */}
              <div className="bg-primary-dark/5 p-4.5 rounded-2xl border border-primary/5 flex flex-col sm:flex-row items-center gap-4 justify-between mt-8 text-xs text-text-muted">
                <p className="leading-relaxed">
                  🔒 Godmark-Empaya guarantees that pedigree lines are verified against birth databases. All lineage entries comply with Kennel Club structures. Genetic certificates are presented in ink upon final physical companion Handover.
                </p>
                <button
                  onClick={() => setIsPedigreeModalOpen(false)}
                  className="px-5 py-2.5 bg-primary text-white font-display text-xs font-bold uppercase tracking-wider rounded-xl hover:bg-primary-light transition-colors cursor-pointer whitespace-nowrap"
                >
                  Close Certificate Viewer
                </button>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
