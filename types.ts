
export type GameCategory = 'Physics & Destruction' | 'Audio & Music' | 'Generative Art' | 'Social & Sync' | 'Text & Logic' | 'HR Utilities';

export interface GameRoute {
  id: string;
  title: string;
  description: string;
  icon: any;
  color: string;
  category: GameCategory;
  isTeam?: boolean; // New flag for multiplayer highlighting
}

export interface Team {
  id: string;
  name: string;
  members: string[];
}

export interface ScoredTeam {
  name: string;
  roundScores: number[];
  totalScore: number;
}
