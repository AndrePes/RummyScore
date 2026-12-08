import { describe, expect, it } from "vitest";
import {
  generateTrackId,
  isValidTrackId,
  normalizeTrackId,
} from "../lib/id";

describe("normalizeTrackId", () => {
  it("konvertiert nach oben und entfernt ungültige Zeichen", () => {
    expect(normalizeTrackId("a1b2c3")).toBe("A1B2C3");
    expect(normalizeTrackId("a b-c.d3")).toBe("ABCD3");
  });
});

describe("isValidTrackId", () => {
  it("akzeptiert 6 alphanumerische Zeichen", () => {
    expect(isValidTrackId("A1B2C3")).toBe(true);
    expect(isValidTrackId("abcdef")).toBe(true);
  });

  it("lehnt zu kurze oder zu lange IDs ab", () => {
    expect(isValidTrackId("ABC")).toBe(false);
    expect(isValidTrackId("A1B2C3D")).toBe(false);
    expect(isValidTrackId("")).toBe(false);
  });
});

describe("generateTrackId", () => {
  it("generiert eine 6-stellige ID aus Buchstaben und Ziffern", () => {
    for (let i = 0; i < 100; i++) {
      const id = generateTrackId();
      expect(id).toMatch(/^[A-Z0-9]{6}$/);
    }
  });

  it("erzeugt eindeutige IDs", () => {
    const seen = new Set<string>();
    for (let i = 0; i < 1000; i++) {
      seen.add(generateTrackId());
    }
    expect(seen.size).toBe(1000);
  });
});
