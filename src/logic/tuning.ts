const A4_HZ = 440;

export function midiToHz(midi: number): number {
  // MIDI 69 = A4 = 440 Hz
  return A4_HZ * Math.pow(2, (midi - 69) / 12);
}

/**
 * Build the MIDI value for Sa based on:
 * - selected note within octave (C=0..B=11)
 * - octave 3/4/5
 *
 * MIDI reference:
 * - C4 = 60, C3 = 48, C5 = 72
 */
export function saMidiFromChoice(
  saMidiOffset0to11: number,
  octave: 3 | 4 | 5,
): number {
  const C4_MIDI = 60;
  const baseC = C4_MIDI + (octave - 4) * 12;
  return baseC + saMidiOffset0to11;
}
