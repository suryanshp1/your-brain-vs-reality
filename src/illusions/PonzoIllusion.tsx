import React, { useState, useEffect } from 'react';
import { IllusionProps } from '../data/illusions';

export default function PonzoIllusion({ onComplete, isRevealed }: IllusionProps) {
  const [targetLength, setTargetLength] = useState(100);
  const [userLength, setUserLength] = useState(150);

  useEffect(() => {
    setTargetLength(Math.floor(Math.random() * 40) + 80); // 80 to 120
    setUserLength(Math.floor(Math.random() * 60) + 120); // 120 to 180
  }, []);

  const handleSubmit = () => {
    if (isRevealed) return;
    const error = Math.abs(userLength - targetLength) / targetLength * 100;
    onComplete(error);
  };

  return (
    <div className="flex flex-col items-center w-full">
      <div className="relative w-full max-w-lg h-64 sm:h-80 flex justify-center items-center bg-white rounded-xl border border-white/10 overflow-hidden">
        
        <svg className="w-full h-full" viewBox="0 0 400 320" fill="none" preserveAspectRatio="xMidYMid meet">
          {/* Train Tracks (Perspective Lines) */}
          <g stroke="#ccc" strokeWidth="4">
            <path d="M180 20 L50 320" />
            <path d="M220 20 L350 320" />
            {/* Horizontal ties */}
            <path d="M165 60 L235 60" />
            <path d="M150 100 L250 100" />
            <path d="M130 150 L270 150" />
            <path d="M105 210 L295 210" />
            <path d="M75 280 L325 280" />
          </g>

          {/* Top Line (User Adjustable) */}
          <line 
            x1={200 - userLength / 2} 
            y1={100} 
            x2={200 + userLength / 2} 
            y2={100} 
            stroke="var(--color-primary)" 
            strokeWidth="8" 
            className="transition-all duration-75"
          />

          {/* Bottom Line (Reference) */}
          <line 
            x1={200 - targetLength / 2} 
            y1={250} 
            x2={200 + targetLength / 2} 
            y2={250} 
            stroke="black" 
            strokeWidth="8" 
          />

          {/* Reveal Guides */}
          {isRevealed && (
            <g stroke="var(--color-error)" strokeWidth="2" strokeDasharray="5,5" opacity="0.5">
              <line x1={200 - targetLength / 2} y1={100} x2={200 - targetLength / 2} y2={250} />
              <line x1={200 + targetLength / 2} y1={100} x2={200 + targetLength / 2} y2={250} />
            </g>
          )}
        </svg>
      </div>

      {!isRevealed && (
        <div className="w-full max-w-md mt-8 flex flex-col items-center gap-6">
          <p className="text-lg font-medium text-center">Adjust the top purple line to match the length of the bottom black line.</p>
          <input 
            type="range" 
            min="50" 
            max="200" 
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
