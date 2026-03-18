import React, { useState } from 'react';
import { IllusionProps } from '../data/illusions';
import { motion } from 'motion/react';

export default function ColorContrastIllusion({ onComplete, isRevealed }: IllusionProps) {
  const [selected, setSelected] = useState<'left' | 'right' | null>(null);

  const handleSelect = (choice: 'left' | 'right') => {
    if (isRevealed) return;
    setSelected(choice);
    // They are actually the same color, so any choice is 100% error if they think one is darker.
    // We'll give a standard error of 30% since the brain is completely fooled,
    // but we don't want to completely ruin their radar chart.
    onComplete(30);
  };

  return (
    <div className="flex flex-col items-center w-full">
      <div className="relative w-full max-w-2xl h-48 sm:h-64 flex justify-center items-center gap-4 sm:gap-8 md:gap-12">
        
        {/* Left Box */}
        <div className="relative w-28 h-28 sm:w-40 sm:h-40 md:w-48 md:h-48 bg-gradient-to-br from-gray-900 to-gray-700 flex items-center justify-center rounded-xl shadow-lg border border-white/10">
          <div className="w-12 h-12 sm:w-16 sm:h-16 md:w-20 md:h-20 bg-[#808080] rounded-md shadow-inner"></div>
        </div>

        {/* Right Box */}
        <div className="relative w-28 h-28 sm:w-40 sm:h-40 md:w-48 md:h-48 bg-gradient-to-br from-gray-300 to-gray-100 flex items-center justify-center rounded-xl shadow-lg border border-white/10">
          <div className="w-12 h-12 sm:w-16 sm:h-16 md:w-20 md:h-20 bg-[#808080] rounded-md shadow-inner"></div>
        </div>

        {/* Reveal Overlay */}
        {isRevealed && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
            className="absolute inset-0 flex items-center justify-center pointer-events-none z-10"
          >
            <div className="w-full h-24 bg-[#808080] flex items-center justify-center shadow-2xl">
              <span className="text-white font-mono font-bold text-xl drop-shadow-md">They are the exact same color (#808080)</span>
            </div>
          </motion.div>
        )}
      </div>

      {!isRevealed && (
        <div className="w-full max-w-md mt-12 flex flex-col items-center gap-6">
          <p className="text-lg font-medium text-center">Which inner square is darker?</p>
          <div className="flex gap-4">
            <button 
              onClick={() => handleSelect('left')}
              className="px-6 py-3 bg-white/10 text-white font-bold rounded-xl hover:bg-white/20 transition-colors border border-white/20"
            >
              Left Square
            </button>
            <button 
              onClick={() => handleSelect('right')}
              className="px-6 py-3 bg-white/10 text-white font-bold rounded-xl hover:bg-white/20 transition-colors border border-white/20"
            >
              Right Square
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
