import type { Option } from "../schema/schema";

export function randInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = randInt(0, i);
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/**
 * 4 options:
 * - correct
 * - adjacent (i-1, i+1 when available)
 * - one more near option (i-2 or i+2)
 * - fallback random if needed
 *
 * labels: array of swara names in the same order as your swara pool.
 */
export function buildOptions(correctIndex: number, labels: string[]): Option[] {
  const total = labels.length;
  const indices = new Set<number>([correctIndex]);

  if (correctIndex - 1 >= 0) indices.add(correctIndex - 1);
  if (correctIndex + 1 < total) indices.add(correctIndex + 1);

  if (indices.size < 4 && correctIndex - 2 >= 0) indices.add(correctIndex - 2);
  if (indices.size < 4 && correctIndex + 2 < total)
    indices.add(correctIndex + 2);

  while (indices.size < 4) indices.add(randInt(0, total - 1));

  return shuffle(Array.from(indices))
    .slice(0, 4)
    .map((i) => ({ index: i, label: labels[i] }));
}
