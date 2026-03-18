import React, { createContext, useContext, useState, ReactNode } from 'react';

export type IllusionCategory = 'control' | 'size' | 'motion' | 'shape' | 'color' | 'perspective';

export interface IllusionResult {
  id: string;
  category: IllusionCategory;
  errorPercentage: number;
  timeTaken: number;
}

interface GameState {
  currentStage: 'landing' | 'intro' | 'experiment' | 'results';
  currentIllusionIndex: number;
  results: IllusionResult[];
  setStage: (stage: 'landing' | 'intro' | 'experiment' | 'results') => void;
  nextIllusion: () => void;
  addResult: (result: IllusionResult) => void;
  resetGame: () => void;
}

const GameContext = createContext<GameState | undefined>(undefined);

export function GameProvider({ children }: { children: ReactNode }) {
  const [currentStage, setCurrentStage] = useState<'landing' | 'intro' | 'experiment' | 'results'>('landing');
  const [currentIllusionIndex, setCurrentIllusionIndex] = useState(0);
  const [results, setResults] = useState<IllusionResult[]>([]);

  const setStage = (stage: 'landing' | 'intro' | 'experiment' | 'results') => setCurrentStage(stage);

  const nextIllusion = () => {
    setCurrentIllusionIndex((prev) => prev + 1);
  };

  const addResult = (result: IllusionResult) => {
    setResults((prev) => [...prev, result]);
  };

  const resetGame = () => {
    setCurrentStage('landing');
    setCurrentIllusionIndex(0);
    setResults([]);
  };

  return (
    <GameContext.Provider value={{ currentStage, currentIllusionIndex, results, setStage, nextIllusion, addResult, resetGame }}>
      {children}
    </GameContext.Provider>
  );
}

export function useGame() {
  const context = useContext(GameContext);
  if (context === undefined) {
    throw new Error('useGame must be used within a GameProvider');
  }
  return context;
}
