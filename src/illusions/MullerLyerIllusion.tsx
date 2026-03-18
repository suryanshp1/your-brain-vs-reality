import React, { useState, useEffect } from 'react';
import { IllusionProps } from '../data/illusions';

export default function MullerLyerIllusion({ onComplete, isRevealed }: IllusionProps) {
  const [targetLength, setTargetLength] = useState(200);
  const [userLength, setUserLength] = useState(150);

  useEffect(() => {
    setTargetLength(Math.floor(Math.random() * 100) + 150); // 150 to 250
    setUserLength(Math.floor(Math.random() * 100) + 100); // 100 to 200
  }, []);

  const handleSubmit = () => {
    if (isRevealed) return;
    const error = Math.abs(userLength - targetLength) / targetLength * 100;
    onComplete(error);
  };

  return (
    <div className="flex flex-col items-center w-full">
      <div className="relative w-full max-w-lg h-48 sm:h-64 flex flex-col justify-center gap-16">
        <svg viewBox="0 0 400 200" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
          {/* Reference Line (<--->) */}
          <g transform="translate(200, 60)">
            <line x1={-targetLength/2} y1={0} x2={targetLength/2} y2={0} stroke="white" strokeWidth="4" />
            <polyline points={`${-targetLength/2 + 15},-15 ${-targetLength/2},0 ${-targetLength/2 + 15},15`} stroke="white" strokeWidth="4" fill="none" />
            <polyline points={`${targetLength/2 - 15},-15 ${targetLength/2},0 ${targetLength/2 - 15},15`} stroke="white" strokeWidth="4" fill="none" />
          </g>

          {/* User Adjustable Line (>---<) */}
          <g transform="translate(200, 140)">
            <line x1={-userLength/2} y1={0} x2={userLength/2} y2={0} stroke="var(--color-primary)" strokeWidth="4" className="transition-all duration-75" />
            <polyline points={`${-userLength/2 - 15},-15 ${-userLength/2},0 ${-userLength/2 - 15},15`} stroke="var(--color-primary)" strokeWidth="4" fill="none" className="transition-all duration-75" />
            <polyline points={`${userLength/2 + 15},-15 ${userLength/2},0 ${userLength/2 + 15},15`} stroke="var(--color-primary)" strokeWidth="4" fill="none" className="transition-all duration-75" />
          </g>

          {/* Reveal Guides */}
          {isRevealed && (
            <g stroke="var(--color-error)" strokeWidth="2" strokeDasharray="5,5" opacity="0.5">
              <line x1={200 - targetLength/2} y1={40} x2={200 - targetLength/2} y2={160} />
              <line x1={200 + targetLength/2} y1={40} x2={200 + targetLength/2} y2={160} />
            </g>
          )}
        </svg>
      </div>

      {!isRevealed && (
        <div className="w-full max-w-md mt-8 flex flex-col items-center gap-6">
          <input 
            type="range" 
            min="100" 
            max="300" 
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
