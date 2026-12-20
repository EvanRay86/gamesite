import type { Group } from "../types/puzzle";

export function sameTrio(a: string[], b: string[]) {
  return a.length === 3 && b.length === 3 && a.every(w => b.includes(w));
}

/** Derive results from submitted trios so reloads keep the real history. */
export function clusterRound(groups: Group[], attempts: string[][]) {
  const solved: Group[] = [];
  const history: { words: string[]; colors: string[]; correct: boolean; oneAway: boolean }[] = [];
  let mistakes = 0;
  for (const words of attempts) {
    if (mistakes === 4 || solved.length === groups.length || !Array.isArray(words) ||
        words.length !== 3 || new Set(words).size !== 3 || history.some(h => sameTrio(h.words, words))) continue;
    const owners = words.map(w => groups.find(g => g.words.includes(w)));
    if (owners.some(g => !g || solved.includes(g))) continue;
    const count = new Set(owners).size;
    const correct = count === 1;
    if (correct) solved.push(owners[0]!);
    else mistakes++;
    history.push({ words, colors: owners.map(g => g!.color), correct, oneAway: count === 2 });
  }
  const won = solved.length === groups.length;
  return { solved, history, mistakes, won, finished: won || mistakes === 4 };
}
