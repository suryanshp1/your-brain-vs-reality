import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useGame } from '../store/GameContext';
import { illusions } from '../data/illusions';
import { soundEngine } from '../utils/sound';

export default function ExperimentScreen() {
  const { currentIllusionIndex, addResult, nextIllusion, setStage } = useGame();
  const [startTime, setStartTime] = useState(Date.now());
  const [isRevealed, setIsRevealed] = useState(false);
  const [currentError, setCurrentError] = useState(0);

  const currentIllusion = illusions[currentIllusionIndex];

  useEffect(() => {
    setStartTime(Date.now());
    setIsRevealed(false);
  }, [currentIllusionIndex]);

  if (!currentIllusion) {
    setStage('results');
    return null;
  }

  const handleComplete = (errorPercentage: number) => {
    soundEngine.playReveal();
    const timeTaken = Date.now() - startTime;
    setCurrentError(errorPercentage);
    addResult({
      id: currentIllusion.id,
      category: currentIllusion.category,
      errorPercentage,
      timeTaken
    });
    setIsRevealed(true);
  };

  const handleNext = () => {
    soundEngine.playClick();
    if (currentIllusionIndex < illusions.length - 1) {
      nextIllusion();
    } else {
      soundEngine.playSuccess();
      setStage('results');
    }
  };

  const IllusionComponent = currentIllusion.component;

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-[var(--color-bg)]">
      <div className="w-full max-w-4xl flex justify-between items-center mb-8 px-4">
        <div className="text-gray-400 font-mono text-sm">
          Experiment {currentIllusionIndex + 1} / {illusions.length}
        </div>
        <div className="text-[var(--color-primary)] font-mono text-sm uppercase tracking-widest">
          {currentIllusion.category}
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={`illusion-${currentIllusion.id}`}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="w-full max-w-4xl flex flex-col items-center"
        >
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-2 text-center px-2">
            {currentIllusion.title}
          </h2>
          <p className="text-gray-400 mb-6 sm:mb-8 text-center max-w-2xl px-4 text-sm sm:text-base">
            {currentIllusion.description}
          </p>

          <div className="w-full bg-[#1A1D24] rounded-2xl p-4 sm:p-8 shadow-2xl border border-white/5 relative overflow-hidden flex flex-col items-center justify-center min-h-[300px] sm:min-h-[400px]">
            <IllusionComponent onComplete={handleComplete} isRevealed={isRevealed} />
          </div>

          {isRevealed && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-8 flex flex-col items-center max-w-2xl text-center"
            >
              <div className="mb-6">
                {currentError < 3 ? (
                  <p className="text-[var(--color-accent)] font-bold text-2xl mb-2">Incredible. You beat the illusion.</p>
                ) : currentError <= 10 ? (
                  <p className="text-yellow-400 font-bold text-2xl mb-2">Slight distortion detected.</p>
                ) : (
                  <p className="text-[var(--color-error)] font-bold text-2xl mb-2">Your brain lied to you.</p>
                )}
                <p className="text-gray-400 font-mono text-lg mb-4">
                  Error Margin: <span className="text-white font-bold">{currentError.toFixed(1)}%</span>
                </p>
                <p className="text-gray-300 text-md leading-relaxed bg-white/5 p-4 rounded-xl border border-white/10">
                  <span className="font-bold text-[var(--color-primary)] block mb-1">The Science:</span>
                  {currentIllusion.explanation}
                </p>
              </div>
              <button
                onClick={handleNext}
                className="px-6 py-3 sm:px-8 sm:py-4 bg-[var(--color-primary)] text-white font-bold text-base sm:text-lg rounded-full hover:bg-opacity-90 transition-all shadow-[0_0_20px_rgba(123,97,255,0.4)]"
              >
                {currentIllusionIndex < illusions.length - 1 ? 'Next Experiment' : 'See Results'}
              </button>
            </motion.div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
