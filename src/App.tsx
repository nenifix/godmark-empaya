/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import FeaturedLitter from './components/FeaturedLitter';
import WhyChooseUs from './components/WhyChooseUs';
import Testimonials from './components/Testimonials';
import FAQs from './components/FAQs';
import BookingForm from './components/BookingForm';
import Footer from './components/Footer';
import { PuppyInfo } from './types';

export default function App() {
  const [selectedPuppy, setSelectedPuppy] = useState<{ breed: string; puppy: PuppyInfo } | null>(null);

  const handleReservePuppy = (breed: string, puppy: PuppyInfo) => {
    setSelectedPuppy({ breed, puppy });
    
    // Smooth scroll directly to the contact booking form
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleClearSelectedPuppy = () => {
    setSelectedPuppy(null);
  };

  return (
    <div className="min-h-screen bg-bg-warm flex flex-col antialiased selection:bg-primary/20 selection:text-primary">
      {/* 1. Sticky Navigation Header */}
      <Header />

      <main className="flex-grow">
        {/* 2. Hero Section with dynamic badging & official media graphics */}
        <Hero />

        {/* 3. Premium Services Bento Grid & Breed Matchmaker interactive quiz */}
        <Services />

        {/* 4. Active Pedigree Litters with interactive catalog & lightbox gallery */}
        <FeaturedLitter onReservePuppy={handleReservePuppy} />

        {/* 5. Trust Indicators, bulleted metrics list and Empire Dogs business card */}
        <WhyChooseUs />

        {/* 6. Client Endorsements / Testimonial reviews bento card deck */}
        <Testimonials />

        {/* 7. Collapsible FAQs accordion list with query search filters */}
        <FAQs />

        {/* 8. Get in touch contact panel & customized pre-reservation scheduler */}
        <BookingForm
          selectedPuppy={selectedPuppy}
          onClearSelectedPuppy={handleClearSelectedPuppy}
        />
      </main>

      {/* 9. Bottom branded Footer with persistent circular WhatsApp shortcut */}
      <Footer />
    </div>
  );
}
