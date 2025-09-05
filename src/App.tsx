import React, { useEffect } from 'react';
import { GamePhase } from "./types";
import PlayerSetup from './components/PlayerSetup';
import GameScreen from './components/GameScreen';
import Header from './components/Header';
import { useGame } from './context/GameContext';
import GameOverScreen from './components/GameOverScreen';
import DareSubmissionScreen from './components/DareSubmissionScreen';
import PauseMenu from './components/PauseMenu';
import Toast from './components/Toast';

const App: React.FC = () => {
  const { state } = useGame();

  useEffect(() => {
    const body = document.body;
    body.className = ''; // Reset classes
    if (state.settings.theme) {
      body.classList.add(`theme-${state.settings.theme}`);
    }
  }, [state.settings.theme]);


  const renderContent = () => {
    switch (state.gamePhase) {
      case GamePhase.SETUP:
        return <PlayerSetup />;
      case GamePhase.DARE_SUBMISSION:
        return <DareSubmissionScreen />;
      case GamePhase.PLAYING:
      case GamePhase.PAUSED:
        return <GameScreen />;
      case GamePhase.GAME_OVER:
        return <GameOverScreen />;
      default:
        return <PlayerSetup />;
    }
  };
  
  const getFontClass = () => {
    switch (state.settings.theme) {
        case 'spooky': return 'font-creepster';
        case 'pirate': return 'font-pirate';
        default: return 'font-poppins';
    }
  }

  return (
    <div className={`min-h-screen bg-transparent text-gray-100 p-4 sm:p-6 lg:p-8 selection:bg-pink-500 selection:text-white ${getFontClass()}`}>
      <div className="max-w-4xl mx-auto relative">
        <Header />
        <main className="mt-8">{renderContent()}</main>
        {state.gamePhase === GamePhase.PAUSED && <PauseMenu />}
        <Toast />
      </div>
    </div>
  );
};

export default App;


