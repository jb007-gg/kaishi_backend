'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const SESSION_STORAGE_KEY = 'promoPopupShown';

export function PromotionalPopup() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const hasBeenShown = sessionStorage.getItem(SESSION_STORAGE_KEY);

    if (!hasBeenShown) {
      const timer = setTimeout(() => {
        setIsOpen(true);
        sessionStorage.setItem(SESSION_STORAGE_KEY, 'true');
      }, 2000);

      return () => clearTimeout(timer);
    }
  }, []);

  const scooterImage = PlaceHolderImages.find((img) => img.id === 'e-scooter-promo');

  if (!isOpen) {
    return null;
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center">
          {/* Background Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          />

          {/* Modal Content */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            className="relative bg-background rounded-xl shadow-2xl w-[90vw] max-w-4xl overflow-hidden"
          >
            <Button
              variant="ghost"
              size="icon"
              className="absolute top-3 right-3 z-10 h-8 w-8"
              onClick={() => setIsOpen(false)}
            >
              <X className="h-5 w-5" />
              <span className="sr-only">Close</span>
            </Button>

            <div className="grid grid-cols-1 md:grid-cols-2">
              {/* Left Side: Image */}
              <div className="relative aspect-[4/3] md:aspect-auto">
                {scooterImage && (
                    <Image
                        src={scooterImage.imageUrl}
                        alt={scooterImage.description}
                        fill
                        className="object-cover"
                        data-ai-hint={scooterImage.imageHint}
                    />
                )}
              </div>

              {/* Right Side: Content */}
              <div className="flex flex-col justify-center p-8 lg:p-12">
                <Badge variant="secondary" className="w-fit">
                  New Arrival
                </Badge>
                <h2 className="mt-4 text-3xl font-bold font-headline">
                  Experience the Green Future
                </h2>
                <p className="mt-2 text-muted-foreground">
                  Introducing the new Electron Zgoo E-scooter. Sleek, powerful, and eco-friendly. The ultimate urban commuter has arrived.
                </p>
                <Button size="lg" className="mt-6 w-full md:w-fit">
                  Pre-order Now
                </Button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
