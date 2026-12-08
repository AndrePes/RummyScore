const ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
const TRACK_ID_LENGTH = 6;

export function normalizeTrackId(input: string): string {
  return input.toUpperCase().replace(/[^A-Z0-9]/g, "");
}

export function isValidTrackId(input: string): boolean {
  return new RegExp(`^[A-Z0-9]{${TRACK_ID_LENGTH}}$`).test(normalizeTrackId(input));
}

export function generateTrackId(length: number = TRACK_ID_LENGTH): string {
  const bytes = new Uint8Array(length);
  crypto.getRandomValues(bytes);
  return Array.from(bytes, (byte) => ALPHABET[byte % ALPHABET.length]).join("");
}
