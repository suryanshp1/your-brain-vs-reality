import React, { useState } from 'react';
import { IllusionProps } from '../data/illusions';
import { motion } from 'motion/react';

export default function KanizsaTriangleIllusion({ onComplete, isRevealed }: IllusionProps) {
  const [selected, setSelected] = useState<'yes' | 'no' | null>(null);

  const handleSelect = (choice: 'yes' | 'no') => {
    if (isRevealed) return;
    setSelected(choice);
    // If they see it, their brain is filling the gaps (30% error).
    const error = choice === 'yes' ? 30 : 0;
    onComplete(error);
  };

  return (
    <div className="flex flex-col items-center w-full">
      <div className="relative w-full max-w-lg h-80 flex justify-center items-center bg-white rounded-xl border border-white/10 overflow-hidden">
        
        {/* Pac-men */}
        <div className="relative w-64 h-64 flex items-center justify-center">
          <svg width="256" height="256" viewBox="0 0 256 256" fill="black">
            {/* Top Pac-man (missing bottom wedge) */}
            <path d="M128,48 A 32,32 0 1,1 96,80 L128,80 Z" transform="rotate(-45 128 48)" />
            {/* Bottom Left Pac-man (missing top right wedge) */}
            <path d="M64,176 A 32,32 0 1,1 96,208 L64,208 Z" transform="rotate(75 64 176)" />
            {/* Bottom Right Pac-man (missing top left wedge) */}
            <path d="M192,176 A 32,32 0 1,1 160,208 L192,208 Z" transform="rotate(195 192 176)" />
          </svg>
        </div>

        {/* Reveal Overlay */}
        {isRevealed && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
            className="absolute inset-0 bg-black/80 flex flex-col items-center justify-center p-8 text-center"
          >
            <span className="text-white font-mono font-bold text-xl mb-4">There is no triangle.</span>
            <p className="text-gray-300 text-sm">Your brain connects the missing edges of the "pac-men" to create a shape that doesn't exist.</p>
          </motion.div>
        )}
      </div>

      {!isRevealed && (
        <div className="w-full max-w-md mt-12 flex flex-col items-center gap-6">
          <p className="text-lg font-medium text-center">Do you see a solid white triangle pointing up?</p>
          <div className="flex gap-4">
            <button 
              onClick={() => handleSelect('yes')}
              className="px-8 py-3 bg-[var(--color-primary)] text-white font-bold rounded-xl hover:bg-opacity-90 transition-colors shadow-[0_0_20px_rgba(123,97,255,0.4)]"
            >
              Yes, clearly
            </button>
            <button 
              onClick={() => handleSelect('no')}
              className="px-8 py-3 bg-white/10 text-white font-bold rounded-xl hover:bg-white/20 transition-colors border border-white/20"
            >
              No, just pac-men
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
