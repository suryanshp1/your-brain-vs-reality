import React, { useState, useEffect } from 'react';
import { IllusionProps } from '../data/illusions';

export default function ControlExperiment({ onComplete, isRevealed }: IllusionProps) {
  const [targetLength, setTargetLength] = useState(150);
  const [userLength, setUserLength] = useState(100);

  useEffect(() => {
    // Randomize target length between 100 and 200
    setTargetLength(Math.floor(Math.random() * 100) + 100);
    // Randomize starting user length
    setUserLength(Math.floor(Math.random() * 100) + 50);
  }, []);

  const handleSubmit = () => {
    if (isRevealed) return;
    const error = Math.abs(userLength - targetLength) / targetLength * 100;
    onComplete(error);
  };

  return (
    <div className="flex flex-col items-center w-full">
      <div className="relative w-full max-w-lg h-48 sm:h-64 flex flex-col justify-center items-center gap-12 bg-[#1A1D24] rounded-xl border border-white/10">
        <svg viewBox="0 0 400 200" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
          {/* Target Line */}
          <line x1={200 - targetLength/2} y1={70} x2={200 + targetLength/2} y2={70} stroke="white" strokeWidth="8" strokeLinecap="round" />
          
          {/* User Line */}
          <line x1={200 - userLength/2} y1={130} x2={200 + userLength/2} y2={130} stroke="var(--color-primary)" strokeWidth="8" strokeLinecap="round" className="transition-all duration-75" />

          {isRevealed && (
            <g stroke="var(--color-error)" strokeWidth="2" opacity="0.5">
              <line x1={200 - targetLength/2} y1={50} x2={200 - targetLength/2} y2={150} />
              <line x1={200 + targetLength/2} y1={50} x2={200 + targetLength/2} y2={150} />
            </g>
          )}
        </svg>
      </div>

      {!isRevealed && (
        <div className="w-full max-w-md mt-8 flex flex-col items-center gap-6">
          <input 
            type="range" 
            min="50" 
            max="250" 
            value={userLength}
            onChange={(e) => setUserLength(Number(e.target.value))}
            className="w-full accent-[var(--color-primary)]"
          />
          <button 
            onClick={handleSubmit}
            className="px-6 py-2 bg-white text-black font-bold rounded-full hover:bg-gray-200 transition-colors"
          >
            Lock Answer
          </button>
        </div>
      )}
    </div>
  );
}
