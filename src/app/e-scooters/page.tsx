'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { scooters } from '@/lib/data';
import { ScooterProductCard } from '@/components/vehicles/ScooterProductCard';
import { Button } from '@/components/ui/button';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const PRODUCTS_PER_VIEW = 3;

export default function EScootersPage() {
  const [currentIndex, setCurrentIndex] = useState(0);
  
  const handlePrev = () => {
    setCurrentIndex((prevIndex) => Math.max(prevIndex - 1, 0));
  };
  
  const handleNext = () => {
    const maxIndex = scooters.length > PRODUCTS_PER_VIEW ? scooters.length - PRODUCTS_PER_VIEW : 0;
    setCurrentIndex((prevIndex) => Math.min(prevIndex + 1, maxIndex));
  };

  const canScrollPrev = currentIndex > 0;
  const canScrollNext = scooters.length > PRODUCTS_PER_VIEW && currentIndex < scooters.length - PRODUCTS_PER_VIEW;

  return (
    <div className="bg-white py-16">
      <div className="container mx-auto max-w-7xl px-4">
        <div className="text-center mb-12">
          <span className="inline-block bg-[#EE3625] text-white text-xs font-bold uppercase px-3 py-1 rounded-sm mb-2">
            SẢN PHẨM BÁN CHẠY
          </span>
          <h1 className="text-3xl md:text-4xl font-bold text-gray-800">
            Xe máy điện học sinh
          </h1>
        </div>
        
        <div className="relative overflow-hidden">
          <motion.div
            className="flex gap-8"
            animate={{ x: `calc(-${currentIndex * (100 / PRODUCTS_PER_VIEW)}% - ${currentIndex * 1}rem)` }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          >
            {scooters.map((scooter) => (
              <div key={scooter.id} className="flex-shrink-0 w-full" style={{ flexBasis: `calc(100% / ${PRODUCTS_PER_VIEW} - 1.5rem)` }}>
                <ScooterProductCard scooter={scooter} />
              </div>
            ))}
          </motion.div>
        </div>

        <div className="flex justify-center items-center gap-4 mt-8">
            <Button 
                onClick={handlePrev} 
                disabled={!canScrollPrev} 
                variant="outline"
                size="icon" 
                className="rounded-full bg-black text-white shadow-md hover:bg-gray-800 disabled:opacity-30 disabled:cursor-not-allowed"
            >
                <ChevronLeft />
                 <span className="sr-only">Previous</span>
            </Button>
             <Button 
                onClick={handleNext} 
                disabled={!canScrollNext} 
                variant="outline" 
                size="icon" 
                className="rounded-full bg-black text-white shadow-md hover:bg-gray-800 disabled:opacity-30 disabled:cursor-not-allowed"
            >
                <ChevronRight />
                <span className="sr-only">Next</span>
            </Button>
        </div>
      </div>
    </div>
  );
}
