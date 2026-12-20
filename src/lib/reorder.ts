/** Reorder only the available slots. Solved events must never move. */
export function reorder<T>(items: T[], from: number, to: number, locked: ReadonlySet<number>, swap = false) {
  const slots = items.map((_, i) => i).filter(i => !locked.has(i));
  const source = slots.indexOf(from);
  const target = slots.indexOf(to);
  if (source < 0 || target < 0 || source === target) return items;
  const free = slots.map(i => items[i]);
  if (swap) [free[source], free[target]] = [free[target], free[source]];
  else free.splice(target, 0, free.splice(source, 1)[0]);
  const next = items.slice();
  slots.forEach((i, j) => { next[i] = free[j]; });
  return next;
}
