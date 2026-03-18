import React from 'react';
import { GameProvider, useGame } from './store/GameContext';
import LandingPage from './components/LandingPage';
import IntroScreen from './components/IntroScreen';
import ExperimentScreen from './components/ExperimentScreen';
import ResultScreen from './components/ResultScreen';

function GameController() {
  const { currentStage } = useGame();

  switch (currentStage) {
    case 'landing':
      return <LandingPage />;
    case 'intro':
      return <IntroScreen />;
    case 'experiment':
      return <ExperimentScreen />;
    case 'results':
      return <ResultScreen />;
    default:
      return <LandingPage />;
  }
}

export default function App() {
  return (
    <GameProvider>
      <GameController />
    </GameProvider>
  );
}
