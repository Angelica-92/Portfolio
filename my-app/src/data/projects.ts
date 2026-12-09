export type workCategory = 'professional' | 'concept';

import dkHero from '../assets/images/work/DK hero.avif';
import unsplash from '../assets/images/work/Unsplash.jpeg';
import groceceryPrime from '../assets/images/work/Grocery Prime.avif';
import hikeWithMe from '../assets/images/work/Hike With ME.avif';

export type Project = {
  id: number;
  name: string;
  desc: string;
  image: string;
  skills: string[];
  category: workCategory;
};

export const projects: Project[] = [
    {
        id: 1,
        name: 'Hero Redesign to Improve Conversion',
        desc: 'Redesigned a conversion-focused hero section to improve user experience and CTA performance.',
        image: dkHero,
        skills: ['Wireframe', 'Prototype', 'JS', 'CSS', 'HTML'],
        category: 'professional'
    },
    {
        id: 2,
        name: 'User Research & Insight Presentation',
        desc: 'Combined behavioral analytics and survey data to identify user needs, pain points, and opportunities for improvement.',
        image: unsplash,
        skills: ['Crazy Egg', 'Wireframe'],
        category: 'professional'
    },
     {
        id: 3,
        name: 'Grocery Prime',
        desc: 'Designed a mobile-first grocery shopping experience to simplify decisions and streamline the purchase journey.',
        image: groceceryPrime,
        skills: ['Interviews', 'Wireframe', 'prototype'],
        category: 'concept'
    },
    {
        id: 4,
        name: 'Hike With Me',
        desc: 'Designed a mobile experience for discovering hiking trails and connecting with others outdoors',
        image: hikeWithMe,
        skills: ['Persona', 'Empathy map', 'User journey', 'Wireframe', 'Prototyping'],
        category: 'concept'
    },
];