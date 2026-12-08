"use client";

import type { PlayerStats } from "@/lib/types";

type OverviewProps = {
  track: string;
  players: string[];
  stats: PlayerStats[];
  rounds: number;
  onBack: () => void;
};

export default function TrackOverview({
  track,
  players,
  stats,
  rounds,
  onBack,
}: OverviewProps) {
  return (
    <div className="flex flex-col gap-6 p-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-zinc-500">Track</p>
          <p className="font-mono text-2xl tracking-widest">{track}</p>
        </div>
        <button
          type="button"
          onClick={onBack}
          className="rounded border border-zinc-300 px-3 py-1.5 text-sm hover:bg-zinc-50 dark:border-zinc-600 dark:hover:bg-zinc-800"
        >
          Zurück
        </button>
      </div>

      <div>
        <h2 className="mb-3 text-lg font-semibold">Stand</h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {stats.map((stat) => (
            <div
              key={stat.player}
              className="rounded-lg border border-zinc-200 p-4 dark:border-zinc-700"
            >
              <p className="font-medium">{stat.player}</p>
              <dl className="mt-2 flex flex-col gap-1 text-sm text-zinc-600 dark:text-zinc-400">
                <div className="flex justify-between">
                  <dt>Punkte</dt>
                  <dd>{stat.totalPoints}</dd>
                </div>
                <div className="flex justify-between">
                  <dt>Gewonnen</dt>
                  <dd>{stat.wins}</dd>
                </div>
                <div className="flex justify-between">
                  <dt>Verloren</dt>
                  <dd>{stat.losses}</dd>
                </div>
              </dl>
            </div>
          ))}
        </div>
      </div>

      <p className="text-sm text-zinc-500">
        {rounds} {rounds === 1 ? "Runde" : "Runden"} gespielt · {players.length} Spieler
      </p>
    </div>
  );
}
