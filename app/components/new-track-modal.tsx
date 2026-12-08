"use client";

import { useState } from "react";
import Modal from "./modal";

type NewTrackModalProps = {
  open: boolean;
  onClose: () => void;
  onCreate: (players: string[]) => Promise<void> | void;
};

export default function NewTrackModal({ open, onClose, onCreate }: NewTrackModalProps) {
  const [names, setNames] = useState<string[]>(["", ""]);
  const [submitting, setSubmitting] = useState(false);

  function updateName(index: number, value: string) {
    setNames((current) => current.map((name, i) => (i === index ? value : name)));
  }

  function addPlayer() {
    setNames((current) => [...current, ""]);
  }

  function removePlayer(index: number) {
    setNames((current) =>
      current.length === 1 ? current : current.filter((_, i) => i !== index),
    );
  }

  async function handleSubmit() {
    const players = names.map((name) => name.trim()).filter((name) => name.length > 0);
    if (players.length < 2) return;
    setSubmitting(true);
    try {
      await onCreate(players);
      setNames(["", ""]);
      onClose();
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <Modal open={open} title="Neuer Track" onClose={onClose}>
      <form
        onSubmit={(event) => {
          event.preventDefault();
          void handleSubmit();
        }}
        className="flex flex-col gap-3"
      >
        <label className="text-sm font-medium text-zinc-600 dark:text-zinc-300">
          Spieler
        </label>
        {names.map((name, index) => (
          <div key={index} className="flex items-center gap-2">
            <input
              className="flex-1 rounded border border-zinc-300 px-3 py-2 text-sm dark:border-zinc-600 dark:bg-zinc-800"
              value={name}
              placeholder={`Spieler ${index + 1}`}
              onChange={(event) => updateName(index, event.target.value)}
              autoFocus={index === names.length - 1}
            />
            <button
              type="button"
              onClick={() => removePlayer(index)}
              disabled={names.length === 1}
              className="rounded px-2 py-2 text-sm text-zinc-500 hover:text-red-600 disabled:opacity-30"
              aria-label="Spieler entfernen"
            >
              &minus;
            </button>
          </div>
        ))}
        <button
          type="button"
          onClick={addPlayer}
          className="self-start text-sm font-medium text-blue-600 hover:underline"
        >
          + Spieler hinzufügen
        </button>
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
            {submitting ? "Erstellen…" : "Track erstellen"}
          </button>
        </div>
      </form>
    </Modal>
  );
}
