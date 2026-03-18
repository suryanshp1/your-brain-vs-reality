import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useGame } from '../store/GameContext';
import { soundEngine } from '../utils/sound';

const messages = [
  "Your brain processes 11 million bits of data per second.",
  "But it cheats constantly.",
  "Reality is a simulation created by your brain.",
  "Ready to see how easily you can be fooled?"
];

export default function IntroScreen() {
  const { setStage } = useGame();
  const [messageIndex, setMessageIndex] = useState(0);

  useEffect(() => {
    if (messageIndex < messages.length - 1) {
      const timer = setTimeout(() => {
        setMessageIndex(prev => prev + 1);
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [messageIndex]);

  const handleStart = () => {
    soundEngine.playClick();
    setStage('experiment');
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 text-center bg-[var(--color-bg)]">
      <AnimatePresence mode="wait">
        <motion.div
          key={messageIndex}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 1.1 }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl"
        >
          <h2 className="text-2xl sm:text-3xl md:text-5xl font-mono leading-tight text-[var(--color-accent)] px-4">
            {messages[messageIndex]}
          </h2>
        </motion.div>
      </AnimatePresence>

      {messageIndex === messages.length - 1 && (
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.5 }}
          onClick={handleStart}
          className="mt-12 sm:mt-16 px-6 py-3 sm:px-8 sm:py-4 bg-transparent border-2 border-[var(--color-accent)] text-[var(--color-accent)] font-bold text-lg sm:text-xl rounded-full hover:bg-[var(--color-accent)] hover:text-[var(--color-bg)] transition-colors"
        >
          Enter Perception Lab
        </motion.button>
      )}
    </div>
  );
}
