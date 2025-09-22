
import React from 'react';
import type { Game } from '../types';
import { UsersIcon, PuzzlePieceIcon } from './Icons';

interface GameCardProps {
  game: Game;
  isSelected: boolean;
  onClick: () => void;
}

const GameCard: React.FC<GameCardProps> = ({ game, isSelected, onClick }) => {
  return (
    <div
      onClick={onClick}
      className={`
        relative flex-shrink-0 w-48 h-72 md:w-56 md:h-80 rounded-lg overflow-hidden cursor-pointer 
        transition-all duration-500 ease-in-out transform
        ${isSelected ? 'border-4 border-cyan-400 shadow-2xl shadow-cyan-400/40 scale-105' : 'border-2 border-transparent hover:border-cyan-400 hover:scale-105'}
      `}
      style={{ perspective: '1000px' }}
    >
      <img
        src={game.image}
        alt={game.name}
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-500"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
      <div className="absolute bottom-0 left-0 p-4 w-full text-white">
        <h3 className="font-orbitron text-lg font-bold uppercase truncate">{game.name}</h3>
        <div className="flex items-center gap-4 mt-2 text-xs text-gray-300">
          <div className="flex items-center gap-1.5">
            <PuzzlePieceIcon className="w-4 h-4" />
            <span>{game.type.split('/')[0]}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <UsersIcon className="w-4 h-4" />
            <span>{game.players}</span>
          </div>
        </div>
      </div>
       {isSelected && (
        <div className="absolute inset-0 border-4 border-cyan-400 rounded-lg pointer-events-none animate-pulse-slow"></div>
       )}
    </div>
  );
};

export default GameCard;
