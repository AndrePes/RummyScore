"use client";

import type { Round } from "@/lib/types";

type RoundsTableProps = {
  rounds: Round[];
  players: string[];
  onNewRound: () => void;
};

export default function RoundsTable({ rounds, players, onNewRound }: RoundsTableProps) {
  return (
    <div className="flex flex-col gap-4 p-6 pt-0">
      <h2 className="text-lg font-semibold">Runden</h2>
      <div className="overflow-x-auto rounded-lg border border-zinc-200 dark:border-zinc-700">
        <table className="w-full text-sm">
          <thead className="bg-zinc-50 text-left dark:bg-zinc-800">
            <tr>
              <th className="px-4 py-2 font-medium">Spieltag</th>
              {players.map((player) => (
                <th key={player} className="px-4 py-2 font-medium">
                  {player}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rounds.length === 0 ? (
              <tr>
                <td
                  colSpan={players.length + 1}
                  className="px-4 py-6 text-center text-zinc-400"
                >
                  Noch keine Runden gespielt.
                </td>
              </tr>
            ) : (
              rounds.map((round) => {
                const byPlayer = new Map(round.entries.map((entry) => [entry.player, entry.points]));
                return (
                  <tr
                    key={round.id}
                    className="border-t border-zinc-100 dark:border-zinc-700"
                  >
                    <td className="px-4 py-2">{round.date}</td>
                    {players.map((player) => (
                      <td key={player} className="px-4 py-2">
                        {byPlayer.get(player) ?? "—"}
                      </td>
                    ))}
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
      <button
        type="button"
        onClick={onNewRound}
        className="self-start rounded bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
      >
        Neue Runde
      </button>
    </div>
  );
}
