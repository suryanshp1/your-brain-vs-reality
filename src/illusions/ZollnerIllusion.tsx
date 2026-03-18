import React, { useState, useEffect } from 'react';
import { IllusionProps } from '../data/illusions';

export default function ZollnerIllusion({ onComplete, isRevealed }: IllusionProps) {
  const [userAngle, setUserAngle] = useState(0);

  useEffect(() => {
    // Randomize initial angle between -5 and 5, excluding 0
    let randomAngle = (Math.random() * 10) - 5;
    if (Math.abs(randomAngle) < 1) randomAngle = randomAngle > 0 ? 2 : -2;
    setUserAngle(Number(randomAngle.toFixed(1)));
  }, []);

  const handleSubmit = () => {
    if (isRevealed) return;
    const error = Math.min(100, (Math.abs(userAngle) / 5) * 100);
    onComplete(error);
  };

  return (
    <div className="flex flex-col items-center w-full">
      <div className="relative w-full max-w-lg h-80 flex justify-center items-center bg-[#1A1D24] rounded-xl overflow-hidden">
        <svg viewBox="0 0 400 300" className="w-full h-full">
          {[70, 150, 230, 310].map((x, i) => {
            const rotation = i % 2 === 0 ? userAngle : -userAngle;
            return (
              <g key={i} transform={`rotate(${rotation}, ${x}, 150)`} className="transition-all duration-75">
                <line x1={x} y1={20} x2={x} y2={280} stroke="white" strokeWidth="6" />
                {Array.from({length: 14}).map((_, j) => {
                  const y = 30 + j * 18;
                  const angle = i % 2 === 0 ? 45 : -45;
                  return <line key={j} x1={x-20} y1={y} x2={x+20} y2={y} stroke="white" strokeWidth="2" transform={`rotate(${angle}, ${x}, ${y})`} />
                })}
              </g>
            );
          })}
          {isRevealed && (
            <g>
              <line x1={20} y1={50} x2={380} y2={50} stroke="var(--color-error)" strokeWidth="2" strokeDasharray="5,5" />
              <line x1={20} y1={150} x2={380} y2={150} stroke="var(--color-error)" strokeWidth="2" strokeDasharray="5,5" />
              <line x1={20} y1={250} x2={380} y2={250} stroke="var(--color-error)" strokeWidth="2" strokeDasharray="5,5" />
            </g>
          )}
        </svg>
      </div>

      {!isRevealed && (
        <div className="w-full max-w-md mt-8 flex flex-col items-center gap-6">
          <input 
            type="range" 
            min="-10" 
            max="10" 
            step="0.5"
            value={userAngle}
            onChange={(e) => setUserAngle(Number(e.target.value))}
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
