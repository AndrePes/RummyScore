import { describe, expect, it } from "vitest";
import { computePlayerStats, totalRounds } from "../lib/stats";
import type { Round } from "../lib/types";

function round(date: string, entries: Record<string, number>): Round {
  return {
    id: date,
    track: "ABC123",
    date,
    entries: Object.entries(entries).map(([player, points]) => ({ player, points })),
  };
}

describe("computePlayerStats", () => {
  it("zählt Punkte, Siege und Niederlagen", () => {
    const players = ["Anna", "Ben"];
    const rounds = [
      round("2026-01-01", { Anna: 0, Ben: 10 }),
      round("2026-01-02", { Anna: 5, Ben: 0 }),
      round("2026-01-03", { Anna: 3, Ben: 4 }),
    ];

    const stats = computePlayerStats(rounds, players);

    expect(stats).toEqual([
      { player: "Anna", totalPoints: 8, wins: 1, losses: 2 },
      { player: "Ben", totalPoints: 14, wins: 1, losses: 2 },
    ]);
  });

  it("beginnt mit Nullen für Spieler ohne Runden", () => {
    const stats = computePlayerStats([], ["Solo"]);
    expect(stats).toEqual([{ player: "Solo", totalPoints: 0, wins: 0, losses: 0 }]);
  });
});

describe("totalRounds", () => {
  it("zählt die Anzahl der Runden", () => {
    expect(totalRounds([])).toBe(0);
    expect(totalRounds([round("2026-01-01", { A: 0, B: 1 })])).toBe(1);
  });
});
