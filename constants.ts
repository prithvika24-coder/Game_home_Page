
import type { Game } from './types';

export const GAMES: Game[] = [
  {
    id: 1,
    name: 'Escape The Lava',
    type: 'Solo/Team',
    players: '1 to 6',
    image: 'https://picsum.photos/seed/lava-game/800/1200',
    description: 'Work with your team or go solo to navigate treacherous terrain and reach safety before the rising lava consumes you. A thrilling test of agility and quick thinking.'
  },
  {
    id: 2,
    name: 'Find The Color',
    type: 'Competition',
    players: '1 to 6',
    image: 'https://picsum.photos/seed/color-game/800/1200',
    description: 'Race against others in a vibrant, fast-paced arena. Your objective: find and stand on the correct color tile before time runs out. Only the sharpest eyes will survive.'
  },
  {
    id: 3,
    name: 'Red Light Green Light',
    type: 'Competition',
    players: '1 to 4',
    image: 'https://picsum.photos/seed/redlight-game/800/1200',
    description: 'A classic game of deadly precision. Move on green, freeze on red. One false move and you are out. Can you cross the finish line under the watchful eye of the doll?'
  },
  {
    id: 4,
    name: 'Sharp Shooter',
    type: 'Competition',
    players: '1 to 4',
    image: 'https://picsum.photos/seed/shooter-game/800/1200',
    description: 'Enter a high-tech firing range where speed and accuracy are everything. Compete for the high score by hitting dynamic targets in this intense test of marksmanship.'
  }
];
