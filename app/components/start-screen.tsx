"use client";

import { useState } from "react";
import { isValidTrackId, normalizeTrackId } from "@/lib/id";

type StartScreenProps = {
  onOpen: (track: string) => void;
  onNewTrack: () => void;
};

export default function StartScreen({ onOpen, onNewTrack }: StartScreenProps) {
  const [input, setInput] = useState("");
  const [error, setError] = useState<string | null>(null);

  function handleOpen() {
    if (!isValidTrackId(input)) {
      setError("Die Track-ID muss aus 6 Buchstaben/Ziffern bestehen.");
      return;
    }
    setError(null);
    onOpen(normalizeTrackId(input));
  }

  return (
    <div className="flex flex-1 items-center justify-center p-6">
      <div className="w-full max-w-sm rounded-lg bg-white p-8 shadow dark:bg-zinc-900">
        <h1 className="mb-6 text-2xl font-semibold">RummyScore</h1>
        <form
          onSubmit={(event) => {
            event.preventDefault();
            handleOpen();
          }}
          className="flex flex-col gap-3"
        >
          <label className="text-sm font-medium text-zinc-600 dark:text-zinc-300">
            Track-ID
          </label>
          <input
            value={input}
            onChange={(event) => setInput(event.target.value)}
            placeholder="z. B. A1B2C3"
            maxLength={6}
            className="rounded border border-zinc-300 px-3 py-2 uppercase tracking-widest dark:border-zinc-600 dark:bg-zinc-800"
          />
          {error && <p className="text-sm text-red-600">{error}</p>}
          <div className="mt-2 flex flex-col gap-2">
            <button
              type="submit"
              className="rounded bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
            >
              Öffnen
            </button>
            <button
              type="button"
              onClick={onNewTrack}
              className="rounded border border-zinc-300 px-4 py-2 text-sm font-medium hover:bg-zinc-50 dark:border-zinc-600 dark:hover:bg-zinc-800"
            >
              Neuer Track
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
