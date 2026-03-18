import React, { useState, useEffect } from 'react';
import { IllusionProps } from '../data/illusions';
import { motion, useAnimation } from 'motion/react';

export default function SteppingFeetIllusion({ onComplete, isRevealed }: IllusionProps) {
  const controls = useAnimation();
  const [isPlaying, setIsPlaying] = useState(true);

  useEffect(() => {
    if (isPlaying) {
      controls.start({
        x: ['-300%', '300%'],
        transition: {
          duration: 4,
          repeat: Infinity,
          ease: 'linear'
        }
      });
    } else {
      controls.stop();
    }
  }, [isPlaying, controls]);

  const handleStop = () => {
    if (isRevealed) return;
    setIsPlaying(false);
    // The illusion is that they move differently, but they move at the exact same speed.
    // We'll give an error of 30% because the user thinks they are stepping.
    onComplete(30);
  };

  return (
    <div className="flex flex-col items-center w-full">
      <div className="relative w-full max-w-2xl h-64 overflow-hidden rounded-xl border border-white/10 bg-white">
        
        {/* Striped Background */}
        <div 
          className="absolute inset-0"
          style={{
            backgroundImage: 'repeating-linear-gradient(90deg, #000 0px, #000 20px, #fff 20px, #fff 40px)',
            opacity: isRevealed ? 0.1 : 1,
            transition: 'opacity 1s ease'
          }}
        />

        {/* Moving Blocks */}
        <div className="absolute inset-y-0 left-1/2 flex flex-col justify-center gap-8 sm:gap-12 w-12 sm:w-16 -translate-x-1/2">
          <motion.div 
            animate={controls}
            className="w-12 h-12 sm:w-16 sm:h-16 bg-[#000080]" // Dark blue
          />
          <motion.div 
            animate={controls}
            className="w-12 h-12 sm:w-16 sm:h-16 bg-[#FFFF00]" // Yellow
          />
        </div>

        {/* Reveal Overlay */}
        {isRevealed && (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-10">
            <div className="bg-black/80 px-6 py-4 rounded-xl backdrop-blur-sm">
              <span className="text-white font-mono font-bold text-xl">They move at the exact same constant speed.</span>
            </div>
          </div>
        )}
      </div>

      {!isRevealed && (
        <div className="w-full max-w-md mt-12 flex flex-col items-center gap-6">
          <p className="text-lg font-medium text-center">Notice how they seem to step one after another?</p>
          <button 
            onClick={handleStop}
            className="px-8 py-3 bg-[var(--color-primary)] text-white font-bold rounded-full hover:bg-opacity-90 transition-colors shadow-[0_0_20px_rgba(123,97,255,0.4)]"
          >
            Reveal the Truth
          </button>
        </div>
      )}
    </div>
  );
}
