import type { Swara } from "../schema/schema";
import type { SaChoice } from "../schema/schema";

export const SWARAS: Swara[] = [
  { name: "S", semi: 0 },
  { name: "R1", semi: 1 },
  { name: "R2", semi: 2 },
  { name: "G2", semi: 3 },
  { name: "G3", semi: 4 },
  { name: "M1", semi: 5 },
  { name: "M2", semi: 6 },
  { name: "P", semi: 7 },
  { name: "D1", semi: 8 },
  { name: "D2", semi: 9 },
  { name: "N2", semi: 10 },
  { name: "N3", semi: 11 },
];

export const SA_CHOICES: SaChoice[] = [
  { label: "1 (C)", midiOffset: 0 },
  { label: "1.5 (C#)", midiOffset: 1 },
  { label: "2 (D)", midiOffset: 2 },
  { label: "2.5 (D#)", midiOffset: 3 },
  { label: "3 (E)", midiOffset: 4 },
  { label: "4 (F)", midiOffset: 5 },
  { label: "4.5 (F#)", midiOffset: 6 },
  { label: "5 (G)", midiOffset: 7 },
  { label: "5.5 (G#)", midiOffset: 8 },
  { label: "6 (A)", midiOffset: 9 },
  { label: "6.5 (A#)", midiOffset: 10 },
  { label: "7 (B)", midiOffset: 11 },
];
