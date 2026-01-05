
export type GameCategory = 'Rapid Icebreakers' | 'Team Cohesion' | 'Creativity & Collaboration' | 'Energy & Focus' | 'HR Utilities';

export interface GameRoute {
  id: string;
  title: string;
  description: string;
  icon: any;
  color: string;
  category: GameCategory;
  isTeam?: boolean; 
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
