import React, { useState, useEffect } from 'react';
import { IllusionProps } from '../data/illusions';

export default function EbbinghausIllusion({ onComplete, isRevealed }: IllusionProps) {
  const [targetSize, setTargetSize] = useState(30);
  const [userSize, setUserSize] = useState(20);

  useEffect(() => {
    setTargetSize(Math.floor(Math.random() * 10) + 25); // 25 to 35
    setUserSize(Math.floor(Math.random() * 15) + 15); // 15 to 30
  }, []);

  const handleSubmit = () => {
    if (isRevealed) return;
    const error = Math.abs(userSize - targetSize) / targetSize * 100;
    onComplete(error);
  };

  return (
    <div className="flex flex-col items-center w-full">
      <div className="relative w-full max-w-2xl h-64 flex justify-center items-center">
        <svg viewBox="0 0 500 250" className="w-full h-full">
          {/* Left Group */}
          <g transform="translate(125, 125)">
            {Array.from({length: 6}).map((_, i) => {
              const angle = (i * Math.PI * 2) / 6;
              return <circle key={i} cx={Math.cos(angle) * 85} cy={Math.sin(angle) * 85} r={35} fill="#4B5563" />
            })}
            <circle cx={0} cy={0} r={targetSize} fill="var(--color-primary)" />
          </g>
          
          {/* Right Group */}
          <g transform="translate(375, 125)">
            {Array.from({length: 8}).map((_, i) => {
              const angle = (i * Math.PI * 2) / 8;
              return <circle key={i} cx={Math.cos(angle) * 55} cy={Math.sin(angle) * 55} r={12} fill="#4B5563" />
            })}
            <circle cx={0} cy={0} r={userSize} fill="var(--color-primary)" className="transition-all duration-75" />
          </g>

          {isRevealed && (
            <g>
              <line x1={125} y1={125 - targetSize} x2={375} y2={125 - targetSize} stroke="var(--color-error)" strokeWidth="2" strokeDasharray="5,5" />
              <line x1={125} y1={125 + targetSize} x2={375} y2={125 + targetSize} stroke="var(--color-error)" strokeWidth="2" strokeDasharray="5,5" />
            </g>
          )}
        </svg>
      </div>

      {!isRevealed && (
        <div className="w-full max-w-md mt-8 flex flex-col items-center gap-6">
          <input 
            type="range" 
            min="10" 
            max="50" 
            value={userSize}
            onChange={(e) => setUserSize(Number(e.target.value))}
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
