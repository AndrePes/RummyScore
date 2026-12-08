import { describe, expect, it } from "vitest";
import { InMemoryTrackRepository } from "../lib/repository";

describe("InMemoryTrackRepository", () => {
  it("erstellt einen Track mit zufälliger ID", async () => {
    const repo = new InMemoryTrackRepository();
    const track = await repo.createTrack(["Anna", "Ben"]);
    expect(track.track).toMatch(/^[A-Z0-9]{6}$/);
    expect(track.players).toEqual(["Anna", "Ben"]);
  });

  it("lädt einen Track per ID", async () => {
    const repo = new InMemoryTrackRepository();
    const created = await repo.createTrack(["Anna", "Ben"]);
    const loaded = await repo.getTrack(created.track);
    expect(loaded).toEqual({ track: created.track, players: ["Anna", "Ben"] });
  });

  it("gibt null zurück für unbekannte Tracks", async () => {
    const repo = new InMemoryTrackRepository();
    expect(await repo.getTrack("ZZZZZZ")).toBeNull();
  });

  it("speichert Runden und gibt sie chronologisch zurück", async () => {
    const repo = new InMemoryTrackRepository();
    const track = await repo.createTrack(["Anna", "Ben"]);

    await repo.addRound({
      track: track.track,
      date: "2026-01-02",
      entries: [{ player: "Anna", points: 0 }, { player: "Ben", points: 7 }],
    });
    await repo.addRound({
      track: track.track,
      date: "2026-01-01",
      entries: [{ player: "Anna", points: 3 }, { player: "Ben", points: 0 }],
    });

    const rounds = await repo.getRounds(track.track);
    expect(rounds).toHaveLength(2);
    expect(rounds.map((r) => r.date)).toEqual(["2026-01-01", "2026-01-02"]);
  });

  it("lehnt Runden für unbekannte Tracks ab", async () => {
    const repo = new InMemoryTrackRepository();
    await expect(
      repo.addRound({
        track: "ZZZZZZ",
        date: "2026-01-01",
        entries: [{ player: "Anna", points: 0 }],
      }),
    ).rejects.toThrow();
  });
});
