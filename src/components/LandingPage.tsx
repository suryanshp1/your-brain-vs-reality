import React from 'react';
import { motion } from 'motion/react';
import { useGame } from '../store/GameContext';
import { Brain } from 'lucide-react';
import { soundEngine } from '../utils/sound';

export default function LandingPage() {
  const { setStage } = useGame();

  const handleStart = () => {
    soundEngine.playClick();
    setStage('intro');
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 text-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="max-w-2xl"
      >
        <div className="mb-8 flex justify-center">
          <Brain className="w-24 h-24 text-[var(--color-primary)]" />
        </div>
        <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold mb-6 tracking-tighter uppercase px-2">
          Your Brain <span className="text-[var(--color-error)]">vs</span> Reality
        </h1>
        <p className="text-lg sm:text-xl md:text-2xl text-gray-400 mb-12 font-mono px-4">
          9 experiments that will break your perception
        </p>
        
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleStart}
          className="px-6 py-3 sm:px-8 sm:py-4 bg-[var(--color-primary)] text-white font-bold text-lg sm:text-xl rounded-full shadow-[0_0_30px_rgba(123,97,255,0.5)] hover:shadow-[0_0_50px_rgba(123,97,255,0.8)] transition-shadow"
        >
          Start Experiment
        </motion.button>
      </motion.div>
    </div>
  );
}
