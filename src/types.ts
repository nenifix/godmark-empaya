/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface ParentInfo {
  name: string;
  titles: string;
  avatarPlaceholder?: string;
}

export interface PuppyInfo {
  id: string;
  name: string;
  gender: 'Male' | 'Female';
  color: string;
  status: 'Available' | 'Reserved' | 'Holding';
  price?: string;
  imageUrl: string;
}

export interface Litter {
  id: string;
  breed: string;
  displayName: string;
  availableCount: number;
  bornDate: string;
  ageWeeks: number;
  description: string;
  sire: ParentInfo;
  dam: ParentInfo;
  featuredImage: string;
  secondaryImage: string;
  detailImage: string;
  puppies: PuppyInfo[];
  documentationUrl?: string;
}

export interface PremiumService {
  id: string;
  title: string;
  description: string;
  additionalDetails: string[];
  iconName: 'pets' | 'shopping_bag' | 'build' | 'swap_horiz';
  emoji: string;
  tag?: string;
}

export interface FAQ {
  question: string;
  answer: string;
  category: 'Breeding' | 'Ownership' | 'Services' | 'Visits';
}

export interface Testimonial {
  id: string;
  name: string;
  location: string;
  breedOwned: string;
  avatarUrl: string;
  quote: string;
  rating: number;
}
