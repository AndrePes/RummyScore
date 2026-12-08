import type { PlayerStats, Round } from "./types";

export function computePlayerStats(rounds: Round[], players: string[]): PlayerStats[] {
  const stats = new Map<string, PlayerStats>();

  for (const player of players) {
    stats.set(player, { player, totalPoints: 0, wins: 0, losses: 0 });
  }

  for (const round of rounds) {
    for (const entry of round.entries) {
      const stat = stats.get(entry.player);
      if (!stat) continue;
      stat.totalPoints += entry.points;
      if (entry.points === 0) {
        stat.wins += 1;
      } else {
        stat.losses += 1;
      }
    }
  }

  return players.map((player) => stats.get(player)!);
}

export function totalRounds(rounds: Round[]): number {
  return rounds.length;
}
