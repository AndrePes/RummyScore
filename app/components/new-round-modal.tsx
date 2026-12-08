"use client";

import { useState } from "react";
import type { RoundEntry } from "@/lib/types";
import Modal from "./modal";

type NewRoundModalProps = {
  open: boolean;
  players: string[];
  onClose: () => void;
  onCreate: (date: string, entries: RoundEntry[]) => Promise<void> | void;
};

function today(): string {
  return new Date().toISOString().slice(0, 10);
}

export default function NewRoundModal({
  open,
  players,
  onClose,
  onCreate,
}: NewRoundModalProps) {
  const [date, setDate] = useState<string>(today());
  const [points, setPoints] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);

  function setPointsFor(player: string, value: string) {
    setPoints((current) => ({ ...current, [player]: value }));
  }

  function reset() {
    setDate(today());
    setPoints({});
  }

  async function handleSubmit() {
    const entries: RoundEntry[] = players.map((player) => ({
      player,
      points: Number(points[player] ?? 0),
    }));
    setSubmitting(true);
    try {
      await onCreate(date, entries);
      reset();
      onClose();
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <Modal open={open} title="Neue Runde" onClose={onClose}>
      <form
        onSubmit={(event) => {
          event.preventDefault();
          void handleSubmit();
        }}
        className="flex flex-col gap-3"
      >
        <div>
          <label className="mb-1 block text-sm font-medium text-zinc-600 dark:text-zinc-300">
            Spieltag
          </label>
          <input
            type="date"
            value={date}
            onChange={(event) => setDate(event.target.value)}
            className="rounded border border-zinc-300 px-3 py-2 text-sm dark:border-zinc-600 dark:bg-zinc-800"
          />
        </div>
        <div className="flex flex-col gap-2">
          <span className="text-sm font-medium text-zinc-600 dark:text-zinc-300">
            Punkte pro Spieler
          </span>
          {players.map((player) => (
            <div key={player} className="flex items-center gap-3">
              <span className="flex-1 text-sm">{player}</span>
              <input
                type="number"
                min={0}
                value={points[player] ?? ""}
                onChange={(event) => setPointsFor(player, event.target.value)}
                placeholder="0 = Sieg"
                className="w-24 rounded border border-zinc-300 px-3 py-2 text-sm dark:border-zinc-600 dark:bg-zinc-800"
              />
            </div>
          ))}
          <p className="text-xs text-zinc-400">
            Ein Wert von 0 zählt als Sieg für den Spieler.
          </p>
        </div>
        <div className="mt-2 flex justify-end gap-2">
          <button
            type="button"
            onClick={onClose}
            className="rounded border border-zinc-300 px-4 py-2 text-sm dark:border-zinc-600"
          >
            Abbrechen
          </button>
          <button
            type="submit"
            disabled={submitting}
            className="rounded bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-50"
          >
            {submitting ? "Speichern…" : "Runde speichern"}
          </button>
        </div>
      </form>
    </Modal>
  );
}
