/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Mail, Phone, MapPin, Calendar, Clock, MessageSquare, CheckCircle, Sparkles, Send, AtSign, User } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { PuppyInfo } from '../types';

interface BookingFormProps {
  selectedPuppy: { breed: string; puppy: PuppyInfo } | null;
  onClearSelectedPuppy: () => void;
}

export default function BookingForm({ selectedPuppy, onClearSelectedPuppy }: BookingFormProps) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: 'godwintext@gmail.com', // Prefilling with User's email from metadata for premium customization
    inquiryType: 'general',
    breedInterest: 'Cane Corso',
    puppyId: '',
    puppyName: '',
    visitDate: '',
    visitTime: '10:00',
    notes: '',
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [refNumber, setRefNumber] = useState('');

  // Sync selected puppy prop into form data
  useEffect(() => {
    if (selectedPuppy) {
      setFormData((prev) => ({
        ...prev,
        inquiryType: 'reserve',
        breedInterest: selectedPuppy.breed,
        puppyId: selectedPuppy.puppy.id,
        puppyName: selectedPuppy.puppy.name,
        notes: `Inquiry reserving beautiful ${selectedPuppy.puppy.name} (${selectedPuppy.puppy.color}, ${selectedPuppy.puppy.gender}). Ready to secure allocation stake!`,
      }));
    }
  }, [selectedPuppy]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) {
      alert('Please fill out your Name and Phone details.');
      return;
    }

    const randomId = 'GE-' + Math.floor(100000 + Math.random() * 900000);
    setRefNumber(randomId);
    setIsSubmitted(true);
  };

  const handleSendWhatsApp = () => {
    let text = `*Godmark-Empaya Pre-Reservation Confirmation*\n`;
    text += `*Reference ID:* ${refNumber}\n`;
    text += `*Client Name:* ${formData.name}\n`;
    text += `*Phone:* ${formData.phone}\n`;
    text += `*Email:* ${formData.email}\n\n`;

    if (formData.inquiryType === 'reserve') {
      text += `*Inquiry:* Puppy Reservation 🐾\n`;
      text += `*Breed:* ${formData.breedInterest}\n`;
      text += `*Puppy Name:* ${formData.puppyName} (ID: ${formData.puppyId})\n`;
    } else if (formData.inquiryType === 'visit') {
      text += `*Inquiry:* Kennel Consultation Visit 🗓️\n`;
      text += `*Requested Date:* ${formData.visitDate}\n`;
      text += `*Requested Time:* ${formData.visitTime}\n`;
    } else if (formData.inquiryType === 'retrofit') {
      text += `*Inquiry:* Custom Retrofit Cage Customization 🔧\n`;
    } else {
      text += `*Inquiry:* General Consulting / Breeding Supplies 🛍️\n`;
    }

    if (formData.notes) {
      text += `\n*Client Notes:* _${formData.notes}_\n`;
    }

    text += `\n_Generated via Godmark-Empaya Kumasi Portal_`;

    const encodedText = encodeURIComponent(text);
    window.open(`https://wa.me/233549337392?text=${encodedText}`, '_blank');
  };

  const handleResetForm = () => {
    setIsSubmitted(false);
    onClearSelectedPuppy();
    setFormData({
      name: '',
      phone: '',
      email: 'godwintext@gmail.com',
      inquiryType: 'general',
      breedInterest: 'Cane Corso',
      puppyId: '',
      puppyName: '',
      visitDate: '',
      visitTime: '10:00',
      notes: '',
    });
  };

  return (
    <section id="contact" className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-surface-container/50 text-center relative scroll-mt-10">
      <div className="max-w-4xl mx-auto flex flex-col gap-10">
        
        {/* Title */}
        <div className="flex flex-col gap-3 items-center">
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-primary" id="contact-title">
            Get in Touch
          </h2>
          <p className="font-sans text-sm sm:text-base text-text-muted max-w-xl" id="contact-subtitle">
            Ready to meet your perfect compadre? Reach out to us today. Our breeding estate is located in Kumasi, Ghana.
          </p>
        </div>

        {/* 3-Column Quick Contact Cards (Matching screenshot) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left" id="contact-cards-container">
          {/* WhatsApp Card */}
          <div className="bg-white p-6 rounded-2xl border border-primary/5 shadow-sm hover:shadow-md transition-shadow flex flex-col gap-2 group">
            <div className="w-11 h-11 rounded-full bg-[#25D366]/15 text-[#25D366] flex items-center justify-center group-hover:scale-105 transition-transform shrink-0">
              <MessageSquare className="w-5.5 h-5.5 fill-[#25D366]/20 stroke-[2]" />
            </div>
            <p className="font-display font-bold text-sm text-primary mt-2">WhatsApp Us</p>
            <p className="font-sans text-sm font-semibold text-primary-light">+233 54 933 7392</p>
            <p className="font-sans text-[11px] text-text-muted leading-relaxed">Direct breed consulting 24/7</p>
          </div>

          {/* Social Media Card */}
          <div className="bg-white p-6 rounded-2xl border border-primary/5 shadow-sm hover:shadow-md transition-shadow flex flex-col gap-2 group">
            <div className="w-11 h-11 rounded-full bg-secondary-light/20 text-secondary flex items-center justify-center group-hover:scale-105 transition-transform shrink-0">
              <AtSign className="w-5.5 h-5.5 stroke-[2]" />
            </div>
            <p className="font-display font-bold text-sm text-primary mt-2">Social Media</p>
            <p className="font-sans text-sm font-semibold text-primary-light">@empiredogsgh</p>
            <p className="font-sans text-[11px] text-text-muted leading-relaxed">(Instagram/TikTok/Threads)</p>
          </div>

          {/* Location Card */}
          <div className="bg-white p-6 rounded-2xl border border-primary/5 shadow-sm hover:shadow-md transition-shadow flex flex-col gap-2 group">
            <div className="w-11 h-11 rounded-full bg-primary/10 text-primary flex items-center justify-center group-hover:scale-105 transition-transform shrink-0">
              <MapPin className="w-5.5 h-5.5 stroke-[2]" />
            </div>
            <p className="font-display font-bold text-sm text-primary mt-2">Location</p>
            <p className="font-sans text-sm font-semibold text-primary-light" data-location="Kumasi, Ghana">Kumasi, Ghana</p>
            <p className="font-sans text-[11px] text-text-muted leading-relaxed">Appointment kennel estate visits</p>
          </div>
        </div>

        {/* Custom Integrated Form & Scheduler Section */}
        <div className="bg-white p-6 sm:p-10 rounded-[2.5rem] shadow-sm border border-primary/10 text-left mt-2">
          <AnimatePresence mode="wait">
            {!isSubmitted ? (
              <motion.form
                key="booking-form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onSubmit={handleSubmit}
                className="flex flex-col gap-6"
                id="pre-reservation-form"
              >
                <div className="flex items-center gap-2 border-b border-primary/5 pb-3">
                  <Sparkles className="w-5 h-5 text-secondary animate-pulse" />
                  <h3 className="font-display font-extrabold text-lg sm:text-xl text-primary">
                    Pre-Reservation & Consultation Setup
                  </h3>
                </div>

                {selectedPuppy && (
                  <div className="bg-primary/5 border border-primary/10 p-4 rounded-xl flex items-center justify-between">
                    <div>
                      <p className="font-display text-xs font-bold text-primary">
                        Auto-filled Puppy: <span className="font-extrabold text-secondary">{selectedPuppy.puppy.name}</span>
                      </p>
                      <p className="font-sans text-xs text-text-muted">
                        Breed: {selectedPuppy.breed} • Status: {selectedPuppy.puppy.status} ({selectedPuppy.puppy.color})
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={onClearSelectedPuppy}
                      className="text-xs text-red-600 hover:underline font-bold"
                    >
                      Remove Clear
                    </button>
                  </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Name field */}
                  <div className="flex flex-col gap-2">
                    <label className="font-display text-xs font-bold uppercase tracking-wider text-primary flex items-center gap-1.5">
                      <User className="w-3.5 h-3.5 text-secondary" />
                      Your Full Name *
                    </label>
                    <input
                      required
                      type="text"
                      placeholder="e.g. Godwin Boateng"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="px-4 py-3 border border-primary/10 rounded-xl focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary text-sm font-sans placeholder-text-muted/50"
                    />
                  </div>

                  {/* Phone field */}
                  <div className="flex flex-col gap-2">
                    <label className="font-display text-xs font-bold uppercase tracking-wider text-primary flex items-center gap-1.5">
                      <Phone className="w-3.5 h-3.5 text-secondary" />
                      Phone Number (WhatsApp Active) *
                    </label>
                    <input
                      required
                      type="tel"
                      placeholder="e.g. +233 54 933 7392"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="px-4 py-3 border border-primary/10 rounded-xl focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary text-sm font-sans placeholder-text-muted/50"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {/* Email field */}
                  <div className="flex flex-col gap-2 md:col-span-1">
                    <label className="font-display text-xs font-bold uppercase tracking-wider text-primary flex items-center gap-1.5">
                      <Mail className="w-3.5 h-3.5 text-secondary" />
                      Email Address
                    </label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="px-4 py-3 border border-primary/10 rounded-xl focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary text-sm bg-neutral-50 font-sans"
                    />
                  </div>

                  {/* Inquiry Type */}
                  <div className="flex flex-col gap-2 md:col-span-1">
                    <label className="font-display text-xs font-bold uppercase tracking-wider text-primary">
                      Service / Inquiry Type
                    </label>
                    <select
                      value={formData.inquiryType}
                      onChange={(e) => setFormData({ ...formData, inquiryType: e.target.value })}
                      className="px-4 py-3 border border-primary/10 rounded-xl focus:outline-none focus:ring-1 focus:ring-primary bg-white text-sm font-sans"
                    >
                      <option value="general">General Inquiries</option>
                      <option value="reserve">Reserve a Puppy</option>
                      <option value="visit">Schedule Kennel Tour Visit</option>
                      <option value="retrofit">Custom Cabinets / Custom Crate</option>
                    </select>
                  </div>

                  {/* Active Selection details based on Inquiry Type */}
                  {formData.inquiryType === 'reserve' ? (
                    <div className="flex flex-col gap-2 md:col-span-1">
                      <label className="font-display text-xs font-bold uppercase tracking-wider text-primary">
                        Litter Breed Choice
                      </label>
                      <input
                        type="text"
                        disabled={!!selectedPuppy}
                        placeholder="e.g. Cane Corso / Frenchie"
                        value={formData.breedInterest}
                        onChange={(e) => setFormData({ ...formData, breedInterest: e.target.value })}
                        className="px-4 py-3 border border-primary/10 rounded-xl focus:outline-none text-sm bg-neutral-100 font-sans disabled:cursor-not-allowed"
                      />
                    </div>
                  ) : formData.inquiryType === 'visit' ? (
                    <div className="flex flex-col gap-2 md:col-span-1">
                      <label className="font-display text-xs font-bold uppercase tracking-wider text-primary flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5" />
                        Kennel Visiting Date
                      </label>
                      <input
                        required
                        type="date"
                        value={formData.visitDate}
                        onChange={(e) => setFormData({ ...formData, visitDate: e.target.value })}
                        className="px-4 py-2.5 border border-primary/10 rounded-xl focus:outline-none text-sm font-sans"
                      />
                    </div>
                  ) : (
                    <div className="flex flex-col gap-2 md:col-span-1">
                      <label className="font-display text-xs font-bold uppercase tracking-wider text-primary flex-shrink-0">
                        Primary Kennel Support
                      </label>
                      <div className="px-4 py-3 border border-neutral-100 rounded-xl bg-neutral-50 text-xs font-semibold text-primary italic leading-normal">
                        ★ Kumasi Registered Kennel
                      </div>
                    </div>
                  )}
                </div>

                {/* Additional notes message block */}
                <div className="flex flex-col gap-2">
                  <label className="font-display text-xs font-bold uppercase tracking-wider text-primary">
                    Details / Design Notes / Custom Crate Specs
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Provide additional details or tell us about your experience with large dog breeds..."
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    className="px-4 py-3 border border-primary/10 rounded-xl focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary text-sm font-sans resize-none"
                  />
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  className="px-8 py-4 bg-primary hover:bg-primary-light text-white font-display text-xs font-bold uppercase tracking-widest rounded-xl shadow-md transition-colors text-center cursor-pointer flex items-center justify-center gap-2"
                  id="submit-booking-form-btn"
                >
                  <Send className="w-4 h-4 text-secondary-light" />
                  Submit Booking Details
                </button>
              </motion.form>
            ) : (
              /* Success confirmation Screen with structured WhatsApp direct template */
              <motion.div
                key="success-screen"
                initial={{ transform: 'scale(0.95)', opacity: 0 }}
                animate={{ transform: 'scale(1)', opacity: 1 }}
                exit={{ transform: 'scale(0.95)', opacity: 0 }}
                className="text-center flex flex-col items-center gap-5 py-6 sm:py-10"
                id="booking-success-pnl"
              >
                <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 flex items-center justify-center shadow-inner">
                  <CheckCircle className="w-10 h-10 stroke-[2.5]" />
                </div>

                <div className="flex flex-col gap-1.5">
                  <h3 className="font-display font-extrabold text-2xl text-primary leading-tight">
                    Pre-Inquiry Registered!
                  </h3>
                  <p className="font-sans text-sm text-text-muted max-w-lg mx-auto">
                    Your allocation has been generated locally. Below is your companion reference ID. Click the button below to instantly transmit these details to Godmark-Empaya via WhatsApp for confirmation.
                  </p>
                </div>

                <div className="bg-primary/5 p-5 rounded-2xl border border-primary/10 max-w-md w-full text-left flex flex-col gap-2 font-mono text-xs">
                  <div className="flex justify-between border-b border-primary/10 pb-2 mb-2"><span className="font-bold">REFERENCE ID:</span><span className="font-extrabold text-secondary text-sm">{refNumber}</span></div>
                  <div><span className="font-semibold text-text-muted">NAME:</span> {formData.name}</div>
                  <div><span className="font-semibold text-text-muted">PHONE:</span> {formData.phone}</div>
                  {formData.inquiryType === 'reserve' && (
                    <div><span className="font-semibold text-text-muted">RESERVATION:</span> {formData.breedInterest} ({formData.puppyName || 'General Selection'})</div>
                  )}
                  {formData.inquiryType === 'visit' && (
                    <div><span className="font-semibold text-text-muted">VISIT APPOINTMENT:</span> {formData.visitDate} @ {formData.visitTime}</div>
                  )}
                </div>

                <div className="flex flex-col sm:flex-row gap-4 mt-4 w-full justify-center">
                  <button
                    onClick={handleSendWhatsApp}
                    className="px-6 py-4 bg-[#25D366] hover:bg-[#25D366]/90 text-white font-display text-xs font-bold uppercase tracking-wider rounded-xl shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer w-full sm:w-auto"
                    id="submit-to-whatsapp"
                  >
                    <MessageSquare className="w-5 h-5 fill-white/20" />
                    Open WhatsApp to Finish Allocation
                  </button>
                  <button
                    onClick={handleResetForm}
                    className="px-6 py-4 bg-white text-primary border border-primary-light hover:bg-primary/5 font-display text-xs font-bold uppercase tracking-wider rounded-xl transition-all cursor-pointer w-full sm:w-auto"
                  >
                    Register another inquiry
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}
