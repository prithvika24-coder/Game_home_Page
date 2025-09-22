
import React, { useState, useMemo } from 'react';
import { GAMES } from './constants';
import type { Game } from './types';
import GameCard from './components/GameCard';
import { UsersIcon, PuzzlePieceIcon, ChevronLeftIcon, ChevronRightIcon } from './components/Icons';

const App: React.FC = () => {
  const [selectedGameIndex, setSelectedGameIndex] = useState(0);

  const selectedGame = useMemo(() => GAMES[selectedGameIndex], [selectedGameIndex]);

  const handleNext = () => {
    setSelectedGameIndex((prevIndex) => (prevIndex + 1) % GAMES.length);
  };

  const handlePrev = () => {
    setSelectedGameIndex((prevIndex) => (prevIndex - 1 + GAMES.length) % GAMES.length);
  };

  return (
    <div className="min-h-screen bg-[#0a0a1a] text-gray-100 flex flex-col overflow-hidden relative">
      {/* Background Glow Effect */}
      <div
        className="absolute top-0 left-0 w-full h-full bg-cover bg-center bg-no-repeat transition-all duration-1000 ease-in-out"
        style={{ backgroundImage: `url(${selectedGame.image})`, opacity: 0.15, filter: 'blur(12px)' }}
        key={selectedGame.id}
      ></div>
      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-transparent via-transparent to-[#0a0a1a]"></div>

      <header className="absolute top-0 left-0 w-full p-6 md:p-8 z-20">
        <h1 className="text-2xl md:text-3xl font-bold font-orbitron tracking-widest text-white uppercase">
          Game Hub
        </h1>
      </header>

      <main className="flex-grow flex flex-col justify-end p-6 md:p-8 z-10">
        <div className="flex flex-col lg:flex-row gap-8 lg:items-end">
          {/* Game Details */}
          <div className="flex-1 animate-fade-in-up">
            <h2 className="text-5xl md:text-7xl font-bold font-orbitron uppercase tracking-wider text-white" style={{ textShadow: '0 0 15px rgba(0, 255, 255, 0.5)' }}>
              {selectedGame.name}
            </h2>
            <div className="flex items-center gap-6 mt-4 mb-6">
              <div className="flex items-center gap-2 text-cyan-300">
                <PuzzlePieceIcon className="w-5 h-5" />
                <span className="font-semibold">{selectedGame.type}</span>
              </div>
              <div className="flex items-center gap-2 text-cyan-300">
                <UsersIcon className="w-5 h-5" />
                <span className="font-semibold">{selectedGame.players} Players</span>
              </div>
            </div>
            <p className="max-w-xl text-gray-300 text-lg leading-relaxed">
              {selectedGame.description}
            </p>
            <button className="mt-8 bg-cyan-400 text-black font-bold font-orbitron py-3 px-10 rounded-sm uppercase tracking-widest text-lg transform hover:scale-105 transition-transform duration-300 hover:shadow-lg hover:shadow-cyan-400/50">
              Launch Game
            </button>
          </div>

          {/* Game Carousel */}
          <div className="lg:w-[50%] xl:w-[45%]">
            <div className="relative">
                <div className="flex overflow-x-auto snap-x snap-mandatory scrollbar-hide pb-4 space-x-4 md:space-x-6">
                    {GAMES.map((game, index) => (
                        <GameCard
                        key={game.id}
                        game={game}
                        isSelected={index === selectedGameIndex}
                        onClick={() => setSelectedGameIndex(index)}
                        />
                    ))}
                    {/* Ghost element to show there's more */}
                    <div className="flex-shrink-0 w-16 h-full relative group">
                        <div className="w-full h-full bg-white/5 border-2 border-dashed border-white/20 rounded-lg flex items-center justify-center">
                           <span className="text-gray-400 group-hover:text-white transition-colors">More...</span>
                        </div>
                    </div>
                </div>
                <div className="absolute -bottom-2 -right-2 w-1/4 h-full bg-gradient-to-l from-[#0a0a1a] to-transparent pointer-events-none md:hidden"></div>
            </div>
            <div className="hidden md:flex justify-end items-center mt-4 gap-4">
              <button onClick={handlePrev} className="p-3 bg-white/10 rounded-full hover:bg-cyan-400/50 transition-colors duration-300 disabled:opacity-50">
                <ChevronLeftIcon className="w-6 h-6"/>
              </button>
              <button onClick={handleNext} className="p-3 bg-white/10 rounded-full hover:bg-cyan-400/50 transition-colors duration-300 disabled:opacity-50">
                <ChevronRightIcon className="w-6 h-6"/>
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;

