// src/audio/tone.ts
import { Buffer } from "buffer";
import { createAudioPlayer, setAudioModeAsync } from "expo-audio";

/**
 * Build a WAV file (16-bit PCM, mono) containing a sine wave.
 * Returns a data URI: data:audio/wav;base64,...
 */
function buildSineWavDataUri(
  freqHz: number,
  durationSec: number,
  sampleRate = 44100,
): string {
  const numSamples = Math.floor(durationSec * sampleRate);
  const numChannels = 1;
  const bitsPerSample = 16;
  const blockAlign = (numChannels * bitsPerSample) / 8;
  const byteRate = sampleRate * blockAlign;
  const dataSize = numSamples * blockAlign;

  const buffer = new ArrayBuffer(44 + dataSize);
  const view = new DataView(buffer);

  const writeString = (offset: number, str: string) => {
    for (let i = 0; i < str.length; i++)
      view.setUint8(offset + i, str.charCodeAt(i));
  };

  // RIFF header
  writeString(0, "RIFF");
  view.setUint32(4, 36 + dataSize, true);
  writeString(8, "WAVE");

  // fmt chunk
  writeString(12, "fmt ");
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true); // PCM
  view.setUint16(22, numChannels, true);
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, byteRate, true);
  view.setUint16(32, blockAlign, true);
  view.setUint16(34, bitsPerSample, true);

  // data chunk
  writeString(36, "data");
  view.setUint32(40, dataSize, true);

  // Harmonic series: fundamental + 2nd + 3rd overtone.
  // Perceptually much louder than a pure sine at the same peak amplitude.
  // Weights sum to 1.0, overall peak kept at 0.85 to avoid clipping.
  const amplitude = 0.85;
  const w1 = 0.65; // fundamental
  const w2 = 0.22; // octave above
  const w3 = 0.13; // fifth above octave

  const fadeMs = 25;
  const fadeSamples = Math.floor((fadeMs / 1000) * sampleRate);

  let offset = 44;
  for (let i = 0; i < numSamples; i++) {
    const t = i / sampleRate;
    let sample =
      (Math.sin(2 * Math.PI * freqHz * t) * w1 +
        Math.sin(2 * Math.PI * freqHz * 2 * t) * w2 +
        Math.sin(2 * Math.PI * freqHz * 3 * t) * w3) *
      amplitude;

    // fade in/out
    if (i < fadeSamples) sample *= i / fadeSamples;
    if (i > numSamples - fadeSamples) sample *= (numSamples - i) / fadeSamples;

    const intSample = Math.max(-1, Math.min(1, sample)) * 32767;
    view.setInt16(offset, intSample, true);
    offset += 2;
  }

  const bytes = new Uint8Array(buffer);
  const base64 = Buffer.from(bytes).toString("base64");
  return `data:audio/wav;base64,${base64}`;
}

let audioModeReady = false;
let currentPlayer: ReturnType<typeof createAudioPlayer> | null = null;

async function ensureAudioMode() {
  if (audioModeReady) return;

  await setAudioModeAsync({
    playsInSilentMode: true,   // audible even when ringer/silent switch is on
    allowsRecording: false,
  });

  audioModeReady = true;
}

export async function playTone(
  freqHz: number,
  durationSec = 5,
  volume = 1.0,
): Promise<void> {
  await ensureAudioMode();

  // Stop previous
  await stopTone();

  const uri = buildSineWavDataUri(freqHz, durationSec);

  // expo-audio: create player from URI (data URI works)
  const player = createAudioPlayer(uri);
  currentPlayer = player;

  try {
    player.volume = Math.max(0, Math.min(1, volume));
  } catch {
    // ignore if not supported in your version
  }

  try {
    player.seekTo(0);
  } catch {}

  player.play();
}

export async function stopTone(): Promise<void> {
  if (!currentPlayer) return;

  try {
    currentPlayer.pause();
  } catch {}

  try {
    currentPlayer.seekTo(0);
  } catch {}

  currentPlayer = null;
}
