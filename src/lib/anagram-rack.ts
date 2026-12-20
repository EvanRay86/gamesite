/** Each tile can be used once, including repeated letters. */
export function rackFor(word: string, scrambled: string) {
  const sorted = (s: string) => [...s].sort().join("");
  const letters = word.toUpperCase();
  const source = scrambled.toUpperCase();
  if (sorted(letters) === sorted(source) && source !== letters) return [...source];
  return [...(letters.slice(1) + letters[0])];
}

export function reshuffle(tiles: number[], letters: string[], answer: string) {
  for (let i = 0; i < 12; i++) {
    const order = [...tiles];
    for (let j = order.length - 1; j > 0; j--) {
      const k = Math.floor(Math.random() * (j + 1));
      [order[k], order[j]] = [order[j], order[k]];
    }
    if (order.map(idx => letters[idx]).join("") !== answer && order.some((idx, j) => letters[idx] !== letters[tiles[j]])) return order;
  }
  return tiles;
}
