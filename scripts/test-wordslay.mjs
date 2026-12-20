// Run with node --test scripts/test-wordslay.mjs. No network or database required.
import test from "node:test";
import assert from "node:assert/strict";
import {
  lexicon,
  schoolOf,
  fresh,
  newTile,
  monster,
  blocked,
  rack,
  indices,
  strike,
  redraw,
  preview,
  offers,
  enchant,
  nextLetters,
  choose,
  quests,
  score,
  replay,
  restore,
  linkPower,
  incoming,
} from "../public/wordslay/daily/rules.mjs";

function fixture(id = 6) {
  const s = fresh(20000);
  s.enemy = 999;
  s.map[0] = ["Training dummy", "fight", 999, 8, "", id, "mirror"];
  return s;
}
function letters(s, w) {
  s.hand = [...(w + "EARTINOSSS").slice(0, s.size)].map((l) => newTile(s, l));
  s.ice = null;
}

test("A third link protects against damage and starts a new chain", () => {
  const s = fixture();
  for (const [link, w] of ["STAR", "RAIN", "NEST", "TIDE"].entries()) {
    letters(s, w);
    const turn = strike(s, w);
    assert.equal(turn.link, link);
    assert.equal(s.anchor, w.at(-1));
    assert(rack(s).includes(s.anchor));
    assert.equal(rack(s).length, s.size);
    if (link === 3) {
      assert.equal(turn.hit, 0);
      assert.equal(s.linkCount, 0);
    }
  }
  assert(redraw(s));
  assert(rack(s).includes("E"));
  for (const id of [1, 3, 7]) {
    s.map[0][5] = id;
    assert(blocked(s).every((i) => rack(s)[i] !== "E"));
  }
  s.log.push({ word: "EYE" });
  assert.equal(linkPower(s, "EYE"), 0);
  assert.equal(linkPower(s, "END"), 1);
  assert.equal(linkPower(s, "STAR"), 0);
});

test("Enchantments, chain bonuses and short-word relics combine across a vault", () => {
  const s = fresh(20807);
  for (const word of ["BAR", "RAIN", "NEST"]) assert(strike(s, word), word);
  assert(s.pending);
  assert.equal(s.linkCount, 2);
  assert.deepEqual(restore(s.day, s.moves), s);
  assert(enchant(s, "E", "ruby"));
  assert(choose(s, "The Minimalist"));
  const t = strike(s, "TIE");
  assert.equal(t.d, 104);
  assert.equal(t.link, 3);
  assert.equal(t.hit, 0);
  assert.equal(t.killed, true);
  assert.deepEqual(restore(s.day, s.moves), s);
});

test("The four rotating bosses have distinct counterplay", () => {
  const bosses = Array.from(
    { length: 4 },
    (_, n) => fresh(21000 + n).map[9][5],
  );
  assert.deepEqual(bosses, [10, 12, 13, 14]);
  const thorn = fixture(10);
  thorn.turn = 2;
  assert.equal(incoming(thorn), 14);
  const fire = fixture(12);
  fire.turn = 2;
  letters(fire, "STARE");
  assert(preview(fire, "STAR").hit > preview(fire, "STARE").hit);
  const iron = fixture(13);
  letters(iron, "EAR");
  assert(preview(iron, "EAR").procs.some((p) => p.startsWith("Armor")));
  iron.anchor = "E";
  assert(!preview(iron, "EAR").procs.some((p) => p.startsWith("Armor")));
  const hydra = fixture(14);
  letters(hydra, "EARS");
  assert(preview(hydra, "EARS").hit > preview(hydra, "EASE").hit);
});

test("Invalid input, modified casts and unfinished runs cannot be ranked", () => {
  const s = fresh(20807);
  assert.equal(replay(s.day, []), null);
  for (const move of [
    ["buy", "Moonstone"],
    ["cast", "BAR", [0, 0, 0]],
    ["cast", "BAR", []],
    ["cast", "FAKE", [1, 2, 3, 4]],
    ["timeout"],
    ["rune", "Q", "ruby"],
    ["__proto__"],
  ])
    assert.equal(restore(s.day, [move]), null);
  assert.equal(restore(s.day, Array(251).fill([])), null);
  assert.equal(quests(s).length, 3);
  assert.deepEqual(quests(s), quests(fresh(s.day)));
});

// Greedy reference player. Explore tile subsets, then pick one legal word.
const index = new Map();
for (let w of lexicon) {
  let k = [...w].sort().join("");
  if (!index.has(k) || schoolOf.has(w)) index.set(k, w);
}
function best(s) {
  const hand = rack(s)
    .filter((l, i) => !blocked(s).includes(i))
    .sort();
  let best = -Infinity,
    play;
  for (let n = 7; n < 2 ** hand.length; n++) {
    const w = index.get(hand.filter((_, i) => n & (1 << i)).join(""));
    if (!w) continue;
    let p = indices(s, w),
      a = preview(s, w, p);
    if (a.cost >= s.hp) continue;
    let val =
      Math.min(s.enemy, a.d) -
      a.hit -
      a.hazard -
      a.cost +
      a.heal -
      a.drain +
      a.gold * 0.15;
    if (val > best) {
      play = [w, p];
      best = val;
    }
  }
  return play;
}
function auto(s) {
  for (let n = 0; n < 150 && !s.end; n++) {
    if (s.pending) {
      assert(enchant(s, nextLetters(s)[0], "ruby"));
      continue;
    }
    if (!monster(s)[2]) {
      let o = offers(s).map((a) => a[0]);
      let name =
        s.i === 1
          ? o[0]
          : s.i === 3
            ? "Walk away"
            : s.i === 5
              ? s.gold >= 24
                ? o[0]
                : "Leave"
              : "Rest";
      assert(choose(s, name));
      continue;
    }
    let b = best(s);
    if (!b) {
      if (!redraw(s, !!s.spent)) break;
      continue;
    }
    assert(strike(s, ...b));
  }
  return s;
}

test("32 daily dungeons are finishable and every score reproduces on the server", () => {
  let victories = 0;
  for (let day = 20000; day < 20032; day++) {
    const s = auto(fresh(day));
    assert(s.end, "stalled on " + day);
    const copy = replay(day, JSON.parse(JSON.stringify(s.moves)));
    assert(copy, "cannot replay day " + day);
    assert.deepEqual(score(s), score(copy));
    assert.deepEqual(quests(s), quests(copy));
    assert.equal(replay(day, [...s.moves, ["redraw", false]]), null);
    if (s.end === "won") victories++;
  }
  assert(victories > 0);
});
