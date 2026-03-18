import React from 'react';
import { IllusionProps } from '../data/illusions';
import { motion } from 'motion/react';

export default function HermannGridIllusion({ onComplete, isRevealed }: IllusionProps) {
  const handleSelect = (sawDots: boolean) => {
    if (isRevealed) return;
    onComplete(sawDots ? 30 : 0);
  };

  return (
    <div className="flex flex-col items-center w-full">
      <div className="relative p-1 sm:p-2 bg-white rounded-lg">
        <div className="grid grid-cols-6 gap-2 sm:gap-3 bg-white p-2 sm:p-3">
          {Array.from({length: 36}).map((_, i) => (
            <div key={i} className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 bg-black rounded-sm"></div>
          ))}
        </div>
        {isRevealed && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
            className="absolute inset-0 bg-black/90 flex flex-col items-center justify-center p-8 text-center rounded-lg"
          >
            <span className="text-white font-mono font-bold text-xl mb-4">There are no gray dots.</span>
            <p className="text-gray-300 text-sm">Your peripheral vision creates false shadows at the intersections due to lateral inhibition in your retina.</p>
          </motion.div>
        )}
      </div>

      {!isRevealed && (
        <div className="w-full max-w-md mt-12 flex flex-col items-center gap-6">
          <p className="text-lg font-medium text-center">Do you see faint gray dots appearing and disappearing at the white intersections?</p>
          <div className="flex gap-4">
            <button 
              onClick={() => handleSelect(true)}
              className="px-6 py-3 bg-[var(--color-primary)] text-white font-bold rounded-xl hover:bg-opacity-90 transition-colors shadow-[0_0_20px_rgba(123,97,255,0.4)]"
            >
              Yes, I see dots
            </button>
            <button 
              onClick={() => handleSelect(false)}
              className="px-6 py-3 bg-white/10 text-white font-bold rounded-xl hover:bg-white/20 transition-colors border border-white/20"
            >
              No, just white lines
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
