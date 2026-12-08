import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import type { Round, RoundEntry, Track } from "./types";
import { generateTrackId } from "./id";

export type NewRound = {
  track: string;
  date: string;
  entries: RoundEntry[];
};

export interface TrackRepository {
  createTrack(players: string[]): Promise<Track>;
  getTrack(track: string): Promise<Track | null>;
  addRound(round: NewRound): Promise<Round>;
  getRounds(track: string): Promise<Round[]>;
}

function getSupabaseClient(): SupabaseClient {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) {
    throw new Error(
      "Supabase ist nicht konfiguriert. Setze NEXT_PUBLIC_SUPABASE_URL und NEXT_PUBLIC_SUPABASE_ANON_KEY.",
    );
  }
  return createClient(url, key);
}

export class SupabaseTrackRepository implements TrackRepository {
  async createTrack(players: string[]): Promise<Track> {
    const client = getSupabaseClient();
    const track = generateTrackId();

    const { data, error } = await client.from("tracks").insert({ track, players }).select();
    if (error) throw error;

    return { track: track, players: data[0].players };
  }

  async getTrack(track: string): Promise<Track | null> {
    const client = getSupabaseClient();
    const { data, error } = await client
      .from("tracks")
      .select("track, players")
      .eq("track", track)
      .maybeSingle();
    if (error) throw error;
    if (!data) return null;
    return { track: data.track, players: data.players };
  }

  async addRound(round: NewRound): Promise<Round> {
    const client = getSupabaseClient();
    const { data, error } = await client
      .from("scores")
      .insert({ track: round.track, date: round.date, entries: round.entries })
      .select()
      .single();
    if (error) throw error;

    return {
      id: data.id,
      track: data.track,
      date: data.date,
      entries: data.entries,
    };
  }

  async getRounds(track: string): Promise<Round[]> {
    const client = getSupabaseClient();
    const { data, error } = await client
      .from("scores")
      .select("id, track, date, entries")
      .eq("track", track)
      .order("date", { ascending: true });
    if (error) throw error;

    return data.map((row) => ({
      id: row.id,
      track: row.track,
      date: row.date,
      entries: row.entries as RoundEntry[],
    }));
  }
}

export class InMemoryTrackRepository implements TrackRepository {
  private tracks = new Map<string, Track>();
  private scores = new Map<string, Round[]>();

  async createTrack(players: string[]): Promise<Track> {
    let track = generateTrackId();
    while (this.tracks.has(track)) {
      track = generateTrackId();
    }
    const created: Track = { track, players: [...players] };
    this.tracks.set(track, created);
    this.scores.set(track, []);
    return created;
  }

  async getTrack(track: string): Promise<Track | null> {
    const found = this.tracks.get(track);
    return found ? { track: found.track, players: [...found.players] } : null;
  }

  async addRound(round: NewRound): Promise<Round> {
    if (!this.tracks.has(round.track)) {
      throw new Error(`Track ${round.track} existiert nicht`);
    }
    const created: Round = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
      track: round.track,
      date: round.date,
      entries: round.entries.map((entry) => ({ ...entry })),
    };
    this.scores.get(round.track)!.push(created);
    return { ...created, entries: created.entries.map((entry) => ({ ...entry })) };
  }

  async getRounds(track: string): Promise<Round[]> {
    const rounds = this.scores.get(track);
    if (!rounds) return [];
    return [...rounds]
      .sort((a, b) => a.date.localeCompare(b.date))
      .map((round) => ({ ...round, entries: round.entries.map((entry) => ({ ...entry })) }));
  }
}

export const repository: TrackRepository = new SupabaseTrackRepository();
