
'use client';
import { useState, useEffect, useCallback, useRef } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { BestSellerSection } from '@/components/vehicles/BestSellerSection';
import { WhyChooseUsSection } from '@/components/layout/WhyChooseUsSection';
import { NewsSection } from '@/components/news/NewsSection';
import { AccessorySection } from '@/components/vehicles/AccessorySection';
import dynamic from 'next/dynamic';

const LeadGenPopup = dynamic(
  () => import('@/components/promotional/LeadGenPopup').then(mod => mod.LeadGenPopup),
  { ssr: false }
);


const heroSlides = [
  {
    id: 1,
    image: {
        imageUrl: '/banner/banner 1.jpg',
        description: 'E-scooter banner 1',
        imageHint: 'e-scooter'
    },
  },
  {
    id: 2,
    image: {
        imageUrl: '/banner/banner 2.jpg',
        description: 'E-scooter banner 2',
        imageHint: 'e-scooter'
    },
  },
  {
    id: 3,
    image: {
        imageUrl: '/banner/banner 3.jpg',
        description: 'E-scooter banner 3',
        imageHint: 'e-scooter'
    },
  },
  {
    id: 4,
    image: {
        imageUrl: '/banner/banner 4.jpg',
        description: 'E-scooter banner 4',
        imageHint: 'e-scooter'
    },
  },
  {
    id: 5,
    image: {
        imageUrl: '/banner/banner 5.jpg',
        description: 'E-scooter banner 5',
        imageHint: 'e-scooter'
    },
  },
  {
    id: 6,
    image: {
        imageUrl: '/banner/banner 6.jpg',
        description: 'E-scooter banner 6',
        imageHint: 'e-scooter'
    },
  },
];


export default function Home() {

  return (
    <div className="flex flex-col bg-background">
      <LeadGenPopup />

      <section className="relative h-[calc(100vh-80px)] w-full">
         <video
            className="w-full h-full object-cover"
            src="/banner/video-banner.mp4"
            autoPlay
            loop
            muted
            playsInline
          />
      </section>

      {/* Best Seller Section */}
      <BestSellerSection />

      <AccessorySection />

      <WhyChooseUsSection />

      <NewsSection />

    </div>
  );
}
