/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Litter, PremiumService, FAQ, Testimonial } from './types';

export const LITTERS_DATA: Litter[] = [
  {
    id: 'cane-corso',
    breed: 'Cane Corso',
    displayName: 'Elite Cane Corso Italiano',
    availableCount: 4,
    bornDate: '2026-05-11', // Based on "18-day old" text relative to current date (approx May 2026)
    ageWeeks: 2.5,
    description: 'Phenomenal litter featuring absolute giant bone structures, profound athletic drives, and impeccable protective dispositions. Suitable for top-tier family guardianship or estate protection.',
    sire: {
      name: 'Pet Palace Gold',
      titles: 'DARKER KUPRIYANOV x VITTORIYA PERFETTA',
    },
    dam: {
      name: 'De Pore’s Athena',
      titles: 'CANAVARO RED DOGS CHAMPIONS x CALYPSO ANGELO IMPAVIDO',
    },
    featuredImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB-TSJQmffBB6HZ1VXpnZLWd7hVbJMrl6ZzA-rfhaB3cIovT68nCu9mHnd9x9kUT58mUJ3vVsCAbjWMuprl0CIhertIyjV51EE5s9nF69OOOe5gDCdmgRWYuVpfX4zv4_GmMMgzB9O5E6N1sjVJNiOS9KVaWRX33Ey54_dy8JGNLomNJECUnEolVcQwRnLrmRJHld6ojKNugDRwwGpWfWrXKlY0Ht0aehg3EUbeB2i_7Huj8YqpYS0jgI7qLSGgmyaMc9p72tUI33w',
    secondaryImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBt6Tt7pYYG2GNHv-jSiSHQpRo95jyiWneLlZHxtLeYOP1RLkzOgFQzz49-dl_h97DtSnA1K3nMK3rsza7wV1NAAgPcLKdBGI2Bg4uBQAkUQ-RaHtowrB-kjCzPmV2d5SjWesmLuCCW1UR0HRvgh0Ywpu7w4Xu20mC7inyo9V9G_skfJFOdO6LNS43Zs65gmDltpz_HKTqzmsdiNAB3rtDfNLm2-nZ26I4x7WkFy6adjP7a5nQ-uy5lNyUqexaASDyI6XnFwPbGU4I',
    detailImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCxbXQ8UgAhDrQrx0nrizD-spVNBq53aFPF1jhEqGvS11MJXH3rsA1zkAxobIvtRwXWGTuFjnKWkb4nqIMjW0UkkJdC8gSljAg5xGPqVbyvhz_D0Z1MsgrBaJAFOsK_fqrHnEssVBWAWZ7WvENEeKAfRZJrJOE37eELjeZqPHghp_DHQRW0Wuao16ZwZCdW_STrrw5mpkiLU_9Z_hdUHen7TWs6A5_sfu3bbPqLzMmYX5Tp0J7tIgZC6qjawCIw8tbmiJD41ezVmnc',
    documentationUrl: '#',
    puppies: [
      {
        id: 'cc-1',
        name: 'Vulkan (Male 1)',
        gender: 'Male',
        color: 'Fawn with Dark Mask',
        status: 'Available',
        price: 'Gh₵ 18,500',
        imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBt6Tt7pYYG2GNHv-jSiSHQpRo95jyiWneLlZHxtLeYOP1RLkzOgFQzz49-dl_h97DtSnA1K3nMK3rsza7wV1NAAgPcLKdBGI2Bg4uBQAkUQ-RaHtowrB-kjCzPmV2d5SjWesmLuCCW1UR0HRvgh0Ywpu7w4Xu20mC7inyo9V9G_skfJFOdO6LNS43Zs65gmDltpz_HKTqzmsdiNAB3rtDfNLm2-nZ26I4x7WkFy6adjP7a5nQ-uy5lNyUqexaASDyI6XnFwPbGU4I',
      },
      {
        id: 'cc-2',
        name: 'Titan (Male 2)',
        gender: 'Male',
        color: 'Jet Black Brilliance',
        status: 'Available',
        price: 'Gh₵ 19,000',
        imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCxbXQ8UgAhDrQrx0nrizD-spVNBq53aFPF1jhEqGvS11MJXH3rsA1zkAxobIvtRwXWGTuFjnKWkb4nqIMjW0UkkJdC8gSljAg5xGPqVbyvhz_D0Z1MsgrBaJAFOsK_fqrHnEssVBWAWZ7WvENEeKAfRZJrJOE37eELjeZqPHghp_DHQRW0Wuao16ZwZCdW_STrrw5mpkiLU_9Z_hdUHen7TWs6A5_sfu3bbPqLzMmYX5Tp0J7tIgZC6qjawCIw8tbmiJD41ezVmnc',
      },
      {
        id: 'cc-3',
        name: 'Athena Jr (Female 1)',
        gender: 'Female',
        color: 'Brindle Charcoal',
        status: 'Reserved',
        price: 'Gh₵ 17,500',
        imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB-TSJQmffBB6HZ1VXpnZLWd7hVbJMrl6ZzA-rfhaB3cIovT68nCu9mHnd9x9kUT58mUJ3vVsCAbjWMuprl0CIhertIyjV51EE5s9nF69OOOe5gDCdmgRWYuVpfX4zv4_GmMMgzB9O5E6N1sjVJNiOS9KVaWRX33Ey54_dy8JGNLomNJECUnEolVcQwRnLrmRJHld6ojKNugDRwwGpWfWrXKlY0Ht0aehg3EUbeB2i_7Huj8YqpYS0jgI7qLSGgmyaMc9p72tUI33w',
      },
      {
        id: 'cc-4',
        name: 'Bella (Female 2)',
        gender: 'Female',
        color: 'Fawn / Dark Sable Mask',
        status: 'Available',
        price: 'Gh₵ 17,500',
        imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCxbXQ8UgAhDrQrx0nrizD-spVNBq53aFPF1jhEqGvS11MJXH3rsA1zkAxobIvtRwXWGTuFjnKWkb4nqIMjW0UkkJdC8gSljAg5xGPqVbyvhz_D0Z1MsgrBaJAFOsK_fqrHnEssVBWAWZ7WvENEeKAfRZJrJOE37eELjeZqPHghp_DHQRW0Wuao16ZwZCdW_STrrw5mpkiLU_9Z_hdUHen7TWs6A5_sfu3bbPqLzMmYX5Tp0J7tIgZC6qjawCIw8tbmiJD41ezVmnc',
      },
      {
        id: 'cc-5',
        name: 'Dux (Male 3)',
        gender: 'Male',
        color: 'Charcoal Grey',
        status: 'Available',
        price: 'Gh₵ 19,500',
        imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBt6Tt7pYYG2GNHv-jSiSHQpRo95jyiWneLlZHxtLeYOP1RLkzOgFQzz49-dl_h97DtSnA1K3nMK3rsza7wV1NAAgPcLKdBGI2Bg4uBQAkUQ-RaHtowrB-kjCzPmV2d5SjWesmLuCCW1UR0HRvgh0Ywpu7w4Xu20mC7inyo9V9G_skfJFOdO6LNS43Zs65gmDltpz_HKTqzmsdiNAB3rtDfNLm2-nZ26I4x7WkFy6adjP7a5nQ-uy5lNyUqexaASDyI6XnFwPbGU4I',
      }
    ]
  },
  {
    id: 'french-bulldog',
    breed: 'French Bulldog',
    displayName: 'Royal Frenchies of Kumasi',
    availableCount: 3,
    bornDate: '2026-04-20',
    ageWeeks: 5.5,
    description: 'Exquisite, compact French Bulldogs with rare lilac, merle, and cream coats. Outstanding socialization, microchipped, and bred for excellent respiration and robust structure.',
    sire: {
      name: 'Lilac Baron of Empire',
      titles: 'UK IMPERIAL CHAMPION x MAJESTY BLUE VELVET',
    },
    dam: {
      name: 'Gold Coast Lola',
      titles: 'WEST AFRICA PRESTIGE WINNER x COCOA BEAN PRINCESS',
    },
    featuredImage: 'https://picsum.photos/seed/frenchie1/800/600',
    secondaryImage: 'https://picsum.photos/seed/frenchie2/400/400',
    detailImage: 'https://picsum.photos/seed/frenchie3/400/400',
    documentationUrl: '#',
    puppies: [
      {
        id: 'fb-1',
        name: 'Coco (Female)',
        gender: 'Female',
        color: 'Lilac Fawn Tan',
        status: 'Available',
        price: 'Gh₵ 15,000',
        imageUrl: 'https://picsum.photos/seed/frenchie1/500/500',
      },
      {
        id: 'fb-2',
        name: 'Otis (Male)',
        gender: 'Male',
        color: 'Platinum Lilac',
        status: 'Available',
        price: 'Gh₵ 16,500',
        imageUrl: 'https://picsum.photos/seed/frenchie2/500/500',
      },
      {
        id: 'fb-3',
        name: 'Milo (Male)',
        gender: 'Male',
        color: 'Blue Brindle Compact',
        status: 'Reserved',
        price: 'Gh₵ 14,000',
        imageUrl: 'https://picsum.photos/seed/frenchie3/500/500',
      }
    ]
  },
  {
    id: 'german-shepherd',
    breed: 'German Shepherd',
    displayName: 'Working Line GSD Noble Guard',
    availableCount: 2,
    bornDate: '2026-04-05',
    ageWeeks: 7.5,
    description: 'Working line German Shepherd Dogs with tremendous focus, high trainability, and standard straight back lines. Ideal for active households, protective duties, and professional sport training.',
    sire: {
      name: 'Sentry Commander Rex',
      titles: 'IGP3 GERMAN WORKING SIEGER x VILA VON DER SCHLUCH',
    },
    dam: {
      name: 'Kumasi Duchess Sasha',
      titles: 'NIGERIAN MILITARY PATROL SELECT x GOLDEN ECHO BRONKA',
    },
    featuredImage: 'https://picsum.photos/seed/gsd1/800/600',
    secondaryImage: 'https://picsum.photos/seed/gsd2/400/400',
    detailImage: 'https://picsum.photos/seed/gsd3/400/400',
    documentationUrl: '#',
    puppies: [
      {
        id: 'gs-1',
        name: 'Sarge (Male)',
        gender: 'Male',
        color: 'Deep Black & Rich Fawn',
        status: 'Available',
        price: 'Gh₵ 12,000',
        imageUrl: 'https://picsum.photos/seed/gsd1/500/500',
      },
      {
        id: 'gs-2',
        name: 'Kira (Female)',
        gender: 'Female',
        color: 'Sable Working Coat',
        status: 'Available',
        price: 'Gh₵ 11,500',
        imageUrl: 'https://picsum.photos/seed/gsd2/500/500',
      }
    ]
  }
];

export const SERVICES_DATA: PremiumService[] = [
  {
    id: 'sales',
    title: 'Premium Pet Sales 🐶',
    description: 'Pedigree puppies with champion bloodlines, raised with elite medical and psychological care.',
    additionalDetails: [
      'Certified multi-generation pedigree documentation',
      'Age-appropriate vaccination protocols and deworming',
      'Microchipped with global reunification registries',
      'Basic puppy behavioral imprint preparation'
    ],
    iconName: 'pets',
    emoji: '🐕',
    tag: 'Championship Line'
  },
  {
    id: 'supplies',
    title: 'Pet Supplies 🛍️',
    description: 'High-quality food, engaging mental toys, and professional home grooming structural essentials.',
    additionalDetails: [
      'Bespoke imported high-protein diets',
      'Stimulative development toys for guard breeds',
      'Professional leash accessories & safety harnesses',
      'Kennel hygiene and coat preservation products'
    ],
    iconName: 'shopping_bag',
    emoji: '🎁'
  },
  {
    id: 'retrofit',
    title: 'Retrofit & Customization 🔧',
    description: 'Bespoke custom crates and secure travel structures designed precisely for your estate space.',
    additionalDetails: [
      'Custom heavy-duty indoor/outdoor steel cages',
      'IATA-compliant airline travel flight crates',
      'Vehicle containment barrier reinforcements',
      'Architectural dog house design & estate placement'
    ],
    iconName: 'build',
    emoji: '🔧',
    tag: 'Bestseller'
  },
  {
    id: 'trading',
    title: 'Trading 🔄',
    description: 'Selective trading representation and quality accessory exchanges for premium pet products.',
    additionalDetails: [
      'Trade-ins for structural pet equipment',
      'Pre-vetted premium accessory verification',
      'Exclusive selective breeding trading networks',
      'Canine estate liquidation consulting'
    ],
    iconName: 'swap_horiz',
    emoji: '🔄'
  }
];

export const FAQS_DATA: FAQ[] = [
  {
    question: 'How do you verify the transparent breeding and lineage?',
    answer: 'Every puppy from Godmark-Empaya accompanies certified multi-generational pedigree documents outlining official Kennel Club registration records of both the Sire (father) and Dam (mother), including genetic test reports cleared of dominant hereditary health defaults.',
    category: 'Breeding'
  },
  {
    question: 'Can I visit the kennel in Kumasi, Ghana?',
    answer: 'Absolutely! We pride ourselves on open and clean facilities. Visits are conducted strictly via scheduled consultations in order to safeguard the safety and medical integrity of our maternal litters. You can book an appointment directly through our online scheduler.',
    category: 'Visits'
  },
  {
    question: 'What premium after-sale support is offered?',
    answer: 'We provide lifetime advisory assistance covering professional training advice, specialized nutrition plans, and vaccination timelines. Our digital contact channels remain 100% reachable for any emergency consulting.',
    category: 'Services'
  },
  {
    question: 'Do you offer airline travel crate customization?',
    answer: 'Yes! Our custom retrofit division designs IATA-compliant, heavy-duty flight and shipping crates to guarantee your dog travels securely and is certified to fly with international carriers.',
    category: 'Services'
  },
  {
    question: 'How do I officially reserve or lock-in a puppy?',
    answer: 'Puppies can be reserved by placing a refundable holding stake and executing our transparent transfer contract. This locks down the specific pup until they reach the legal 8-week developmental threshold required to transition home.',
    category: 'Ownership'
  }
];

export const TESTIMONIALS_DATA: Testimonial[] = [
  {
    id: '1',
    name: 'Kofi Owusu',
    location: 'Nhyiaeso, Kumasi',
    breedOwned: 'Cane Corso (Sire: Pet Palace Gold)',
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&h=120&q=80',
    quote: 'Absolutely flawless experience. Vulkan is now 11 months old, showing remarkable poise, deep structure, and protective loyalty. The pedigree paperwork was perfectly certified and provided immediately.',
    rating: 5
  },
  {
    id: '2',
    name: 'Bernice Duah',
    location: 'East Legon, Accra',
    breedOwned: 'French Bulldog',
    avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=120&h=120&q=80',
    quote: 'I had my custom pink IATA-compliant flight crate customized by Godmark-Empaya, and the workmanship is premium. My Frenchie arrived in London fully serene. Lifetime recommendation!',
    rating: 5
  },
  {
    id: '3',
    name: 'Dr. Daniel Boateng',
    location: 'Patasi, Kumasi',
    breedOwned: 'German Shepherd (Working Line)',
    avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=120&h=120&q=80',
    quote: 'Rarely do you find breeders with such deep scientific knowledge of genetics and structural health. Godmark-Empaya Enterprise sets the absolute gold standard for canine breeding in West Africa.',
    rating: 5
  }
];
