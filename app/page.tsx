"use client";

import { useCallback, useState } from "react";
import type { Round, Track } from "@/lib/types";
import { repository } from "@/lib/repository";
import { computePlayerStats, totalRounds } from "@/lib/stats";
import StartScreen from "./components/start-screen";
import TrackOverview from "./components/track-overview";
import RoundsTable from "./components/rounds-table";
import NewTrackModal from "./components/new-track-modal";
import NewRoundModal from "./components/new-round-modal";

export default function Page() {
  const [track, setTrack] = useState<Track | null>(null);
  const [rounds, setRounds] = useState<Round[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [newTrackOpen, setNewTrackOpen] = useState(false);
  const [newRoundOpen, setNewRoundOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  const openTrack = useCallback(async (id: string) => {
    setLoading(true);
    setError(null);
    try {
      const found = await repository.getTrack(id);
      if (!found) {
        setError(`Kein Track mit der ID ${id} gefunden.`);
        return;
      }
      const foundRounds = await repository.getRounds(id);
      setTrack(found);
      setRounds(foundRounds);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unbekannter Fehler");
    } finally {
      setLoading(false);
    }
  }, []);

  const closeTrack = useCallback(() => {
    setTrack(null);
    setRounds([]);
    setError(null);
  }, []);

  const createTrack = useCallback(async (players: string[]) => {
    const created = await repository.createTrack(players);
    const createdRounds = await repository.getRounds(created.track);
    setTrack(created);
    setRounds(createdRounds);
  }, []);

  const createRound = useCallback(
    async (date: string, entries: { player: string; points: number }[]) => {
      if (!track) return;
      const created = await repository.addRound({ track: track.track, date, entries });
      setRounds((current) => [...current, created]);
    },
    [track],
  );

  return (
    <main className="mx-auto w-full max-w-4xl flex-1">
      {error && (
        <div className="mx-6 mt-6 rounded bg-red-50 px-4 py-2 text-sm text-red-700 dark:bg-red-900/30 dark:text-red-300">
          {error}
        </div>
      )}

      {loading && !track ? (
        <p className="p-6 text-zinc-500">Laden…</p>
      ) : !track ? (
        <StartScreen onOpen={openTrack} onNewTrack={() => setNewTrackOpen(true)} />
      ) : (
        <div className="flex flex-col">
          <TrackOverview
            track={track.track}
            players={track.players}
            stats={computePlayerStats(rounds, track.players)}
            rounds={totalRounds(rounds)}
            onBack={closeTrack}
          />
          <RoundsTable
            rounds={rounds}
            players={track.players}
            onNewRound={() => setNewRoundOpen(true)}
          />
        </div>
      )}

      <NewTrackModal
        open={newTrackOpen}
        onClose={() => setNewTrackOpen(false)}
        onCreate={createTrack}
      />
      {track && (
        <NewRoundModal
          open={newRoundOpen}
          players={track.players}
          onClose={() => setNewRoundOpen(false)}
          onCreate={createRound}
        />
      )}
    </main>
  );
}
