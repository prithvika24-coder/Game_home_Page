
export interface Game {
  id: number;
  name: string;
  type: 'Solo/Team' | 'Competition';
  players: string;
  image: string;
  description: string;
}
