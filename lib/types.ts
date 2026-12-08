export type RoundEntry = {
  player: string;
  points: number;
};

export type Round = {
  id: string;
  track: string;
  date: string;
  entries: RoundEntry[];
};

export type Track = {
  track: string;
  players: string[];
};

export type PlayerStats = {
  player: string;
  totalPoints: number;
  wins: number;
  losses: number;
};
