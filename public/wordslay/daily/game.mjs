import {
  lexicon,
  schools,
  schoolNames,
  schoolOf,
  titleCase,
  ability,
  runes,
  base,
  points,
  nextLetters,
  values,
  foes,
  relics,
  kinds,
  secrets,
  shuffle,
  monster,
  fresh,
  newTile,
  rack,
  kind,
  blocked,
  tileValue,
  linkPower,
  linkDamage,
  breath,
  incoming,
  offers,
  choose,
  redraw,
  indices,
  hasPlay,
  preview,
  timeout,
  strike,
  enchant,
  quests,
  breakdown,
  score,
  restore,
  replay,
} from "./rules.mjs";
import { sprite, icon, sprites, palettes } from "./art.mjs";

// SOUND
// Procedural sounds. One audio context for the entire dungeon.
const scoreFX = (() => {
  let ctx, bus, noise;
  function start() {
    if (muted) return false;
    try {
      if (!ctx) {
        ctx = new (window.AudioContext || window.webkitAudioContext)();
        bus = ctx.createGain();
        const limiter = ctx.createDynamicsCompressor();
        limiter.threshold.value = -12;
        limiter.ratio.value = 6;
        limiter.attack.value = 0.002;
        bus.connect(limiter).connect(ctx.destination);
        noise = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
        const a = noise.getChannelData(0);
        for (let i = 0; i < a.length; i++) a[i] = Math.random() * 2 - 1;
      }
      if (ctx.state !== "running") ctx.resume().catch(() => {});
      bus.gain.setTargetAtTime(0.62, ctx.currentTime, 0.008);
      return true;
    } catch {
      return false;
    }
  }
  function hush() {
    if (bus) bus.gain.setTargetAtTime(0, ctx.currentTime, 0.008);
  }
  function hit(kind, f, to, len, level, delay = 0, attack = 0.003) {
    const time = ctx.currentTime + delay,
      end = time + len,
      g = ctx.createGain();
    const grit = kind === "noise",
      src = grit ? ctx.createBufferSource() : ctx.createOscillator();
    let target = src;
    if (grit) {
      src.buffer = noise;
      target = ctx.createBiquadFilter();
      target.type = "bandpass";
      target.Q.value = 0.8;
      src.connect(target);
    } else src.type = kind;
    target.frequency.setValueAtTime(f, time);
    target.frequency.exponentialRampToValueAtTime(to, end);
    g.gain.setValueAtTime(0.00001, time);
    g.gain.linearRampToValueAtTime(level, time + attack);
    g.gain.exponentialRampToValueAtTime(0.00001, end);
    target.connect(g);
    g.connect(bus);
    src.start(time);
    src.stop(end + 0.01);
  }
  const bell = (f, d = 0, v = 0.16, len = 0.52) => {
    hit("sine", f, f, len, v, d);
    hit("sine", f * 2.003, f * 2.003, len * 0.48, v * 0.24, d);
    hit("triangle", f * 1.5, f * 1.5, len * 0.32, v * 0.22, d);
  };
  function run(id, n = 0, special = false) {
    if (!start()) return;
    const f = [392, 494, 587, 659, 784, 988, 1175, 1319, 1568][n % 9] || 392;
    switch (id) {
      case "key":
        hit("noise", 1650, 520, 0.05, 0.13);
        hit("triangle", f, f * 0.87, 0.11, 0.14);
        break;
      case "undo":
        hit("triangle", 500, 190, 0.105, 0.13);
        break;
      case "tick":
        hit("noise", 3900, 1250, 0.046, 0.39);
        hit("triangle", f * 2.4, f * 1.8, 0.052, 0.24);
        hit("sine", f, f, 0.14, 0.24);
        if (special) bell(f * 1.5, 0.025, 0.18, 0.35);
        break;
      case "bonus":
        bell(784);
        bell(1175, 0.065);
        break;
      case "charge":
        hit("triangle", 190, 810, 0.36, 0.17, 0, 0.21);
        bell(1568, 0.19, 0.08);
        break;
      case "launch":
        hit("noise", 260, 3600, 0.54, 0.34, 0, 0.31);
        hit("sine", 310, 1190, 0.49, 0.095, 0, 0.26);
        break;
      case "hit":
      case "hurt":
        hit("noise", id === "hit" ? 3700 : 1400, 220, 0.15, 0.58);
        hit("triangle", 290, 61, 0.22, 0.41);
        hit("sine", id === "hit" ? 170 : 135, 46, 0.38, 0.55, 0.015);
        hit("noise", 460, 85, 0.35, 0.46, 0.025);
        if (n > 28 || special) {
          hit("noise", 1100, 150, 0.38, 0.35, 0.066);
          hit("sine", 98, 38, 0.56, 0.37, 0.06);
        }
        break;
      case "wind":
        hit("noise", 310, 2400, 0.48, 0.31, 0, 0.12);
        hit("noise", 2400, 430, 0.44, 0.21, 0.1, 0.07);
        break;
      case "earth":
        hit("triangle", 115, 41, 0.46, 0.32);
        for (let i = 0; i < 5; i++)
          hit("noise", 850, 110, 0.23, 0.32, 0.05 * i);
        break;
      case "water":
        for (let i = 0; i < 6; i++)
          hit("sine", 250 + i * 66, 790 + i * 120, 0.11, 0.15, i * 0.046);
        break;
      case "holy":
      case "sacred":
      case "arcane":
        bell(988);
        bell(1480, 0.065);
        bell(1976, 0.14);
        break;
      case "shadow":
      case "void":
      case "cursed":
        hit("triangle", 580, 55, 0.48, 0.2);
        hit("sine", 410, 49, 0.5, 0.14, 0.035);
        break;
      case "fire":
        for (let i = 0; i < 8; i++)
          hit("noise", 600 + i * 240, 130, 0.16, 0.21, i * 0.044);
        break;
      case "ice":
      case "block":
        for (let i = 0; i < 4; i++)
          bell([923, 1380, 1842, 2763][i], i * 0.019, 0.1, 0.42);
        break;
      case "lightning":
        for (let i = 0; i < 4; i++) {
          hit("sawtooth", 1300, 82, 0.09, 0.08, i * 0.072);
          hit("noise", 4700, 500, 0.15, 0.34, i * 0.073);
        }
        break;
      case "heal":
        bell(660);
        bell(988, 0.08);
        bell(1318, 0.16, 0.095);
        break;
      case "ko":
      case "victory":
        hit("noise", 1400, 70, 0.54, 0.39);
        (id === "ko"
          ? [392, 587, 784]
          : [392, 494, 587, 784, 988, 1175, 1568]
        ).forEach((x, i) => bell(x, 0.12 + i * 0.092, 0.16, 0.8));
        break;
      case "deal":
        for (let i = 0; i < 5; i++)
          hit("noise", 850 + 150 * i, 310, 0.08, 0.17, i * 0.041);
        break;
      case "enchant":
        for (let i = 0; i < 5; i++)
          bell([523, 659, 784, 1047, 1318][i], i * 0.057, 0.135);
        break;
      case "boss":
      case "loss":
        hit("triangle", 148, 42, 0.96, 0.3);
        hit("noise", 180, 70, 0.9, 0.38);
        [330, 294, 196].forEach((x, i) => bell(x, i * 0.16, 0.15, 0.72));
        break;
    }
  }
  return {
    run,
    start,
    hush,
    tone(f, l, d) {
      if (start()) bell(f, d, 0.13, l);
    },
  };
})();

// CINEMA
// Effects are cosmetic only. No animation changes a rack or roll.
function scenery() {
  if (calm()) return;
  const stage = get("stage");
  if (!get("motes")) {
    const layer = document.createElement("div");
    layer.id = "motes";
    for (let i = 0; i < 23; i++) {
      let n = document.createElement("i");
      Object.assign(n.style, {
        left: ((i * 37) % 100) + "%",
        top: 34 + ((i * 23) % 54) + "%",
        animationDelay: -0.71 * i + "s",
        animationDuration: 3 + (i % 5) + "s",
      });
      layer.append(n);
    }
    stage.prepend(layer);
  }
  stage.classList.toggle("danger", s.hp <= 20 && !s.end);
  stage.classList.toggle("throne", s.i === 9 && !s.pending);
}
function deal() {
  if (calm()) return;
  document.querySelectorAll(".tile").forEach((el, i) =>
    animate(
      el,
      [
        { opacity: 0.2, translate: "0 13px", rotate: "-5deg" },
        { opacity: 1, translate: "0 -3px", rotate: "1deg", offset: 0.7 },
        { translate: "0 0", rotate: "0deg" },
      ],
      240,
      i * 29,
      "backwards",
    ),
  );
}
function canvasFx(ms, paint, delay = 0) {
  if (calm()) return;
  let el = particle("canvasWrap", "<canvas></canvas>", 0, 0, "");
  let c = el.firstChild,
    w = el.clientWidth,
    h = el.clientHeight;
  if (!w || !h) {
    el.remove();
    return;
  }
  c.width = w;
  c.height = h;
  let b = c.getContext("2d"),
    start = performance.now() + delay;
  function frame(now) {
    if (!el.isConnected) return;
    let t = (now - start) / ms;
    if (t >= 1) {
      el.remove();
      return;
    }
    if (t >= 0) {
      b.clearRect(0, 0, w, h);
      b.save();
      paint(b, t, w, h);
      b.restore();
    }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}
function ring(b, x, y, r, c, alpha, width = 2) {
  b.save();
  b.globalAlpha = alpha;
  b.strokeStyle = c;
  b.lineWidth = width;
  b.beginPath();
  b.arc(x, y, r, 0, Math.PI * 2);
  b.stroke();
  b.restore();
}
function polygon(b, points, color) {
  b.fillStyle = color;
  b.beginPath();
  points.forEach(([x, y], i) => (i ? b.lineTo(x, y) : b.moveTo(x, y)));
  b.closePath();
  b.fill();
}
function glitter(b, x, y, size, c) {
  b.fillStyle = c;
  b.fillRect(x - size, y - 1, size * 2, 2);
  b.fillRect(x - 1, y - size, 2, size * 2);
}
function chargeFx(t, color) {
  if (calm()) return;
  let h = get("hero"),
    wand = h.lastElementChild;
  animate(
    wand,
    [
      { rotate: "0deg" },
      { rotate: "-32deg", filter: "brightness(1.5)" },
      { rotate: "20deg" },
    ],
    520,
  );
  animate(
    h,
    [
      { translate: "0" },
      { translate: "-9px 0", offset: 0.45 },
      { translate: "18px -5px", offset: 0.78 },
      { translate: "0" },
    ],
    730,
  );
  canvasFx(620, (b, q, w, h) => {
    const x = w * 0.295,
      y = h * 0.527;
    b.globalCompositeOperation = "lighter";
    for (let i = 0; i < 18; i++) {
      let a = i * 2.4 + q * 3,
        r = (1 - q) * (26 + i * 3);
      glitter(b, x + r * Math.cos(a), y + r * Math.sin(a), 2 + (i % 3), color);
    }
    ring(b, x, y, (1 - q) * 51 + 3, color, 1 - q);
    glitter(b, x, y, 18 * Math.sin(Math.PI * q), "#fffbc2");
  });
}
function trail(group, color) {
  if (calm()) return;
  let area = get("fx").getBoundingClientRect(),
    pts = [];
  canvasFx(790, (b, q, w, h) => {
    if (group.isConnected) {
      let g = group.getBoundingClientRect();
      pts.push([
        g.x - area.left + g.width / 2,
        g.y - area.top + g.height / 2,
        performance.now(),
      ]);
    }
    b.globalCompositeOperation = "lighter";
    for (let [x, y, time] of pts) {
      let age = (performance.now() - time) / 200;
      if (age > 1) continue;
      b.globalAlpha = (1 - age) * 0.4;
      b.fillStyle = color;
      b.fillRect(x - 6, y - 7, 12, 14);
      glitter(
        b,
        x + Math.cos(time) * 25,
        y + Math.sin(time) * 18,
        4,
        "#fffacb",
      );
    }
  });
}
function notice(label, color) {
  if (calm()) return;
  const n = particle("callout", label, 50, 35, color);
  animate(
    n,
    [
      { opacity: 0, scale: ".56", translate: "-50% 7px" },
      { opacity: 1, scale: "1.06", translate: "-50% 0", offset: 0.2 },
      { opacity: 1, scale: "1", translate: "-50% 0", offset: 0.72 },
      { opacity: 0, translate: "-50% -12px" },
    ],
    910,
    10,
    "both",
  );
}
function impact(t, kind, color) {
  if (calm()) return;
  const heavy = t.killed || t.d >= 35 || t.word.length >= 7;
  const first = t.id && !s.log.slice(0, -1).some((v) => v.id === t.id);
  let label =
    t.link === 3
      ? "CHAIN BURST"
      : t.secret ||
        (t.split
          ? "Split!"
          : t.chain
            ? "Combo +" + t.chain
            : t.word.length === t.size
              ? "Full rack!"
              : first
                ? "New · " + titleCase(t.id)
                : t.killed &&
                    s.log.filter((v) => v.room === t.room).length === 1
                  ? "One shot!"
                  : t.d >= 45
                    ? "Heavy hit!"
                    : "");
  if (label) notice(label, t.link === 3 ? "#a2ffaf" : color);
  if (t.link === 3) {
    burst("bolt", "#a2ffaf");
    scoreFX.run("lightning");
    guardHalo();
  }
  if (!["bolt", "flame", "frost"].includes(kind) && t.id) burst(kind, color);
  canvasFx(840, (b, q, w, h) => {
    let x = w * 0.77,
      y = h * 0.635,
      r = Math.min(h * 0.205, w * 0.137),
      p = 1 - (1 - q) ** 3;
    b.globalCompositeOperation = "lighter";
    ring(
      b,
      x,
      y,
      r * p * (heavy ? 1.8 : 1.15),
      color,
      (1 - q) ** 3,
      (heavy ? 8 : 4) * (1 - q),
    );
    if (q < 0.4) {
      b.globalAlpha = (1 - q / 0.4) ** 2;
      for (let i = 0; i < 10; i++) {
        let a = (i * Math.PI) / 5,
          dx = Math.cos(a),
          dy = Math.sin(a),
          len = r * (i % 2 ? 0.85 : 1.6);
        polygon(
          b,
          [
            [x - dy * 6, y + dx * 6],
            [x + dx * len, y + dy * len],
            [x + dy * 6, y - dx * 6],
          ],
          "#fff4a8",
        );
      }
    }
    b.globalAlpha = 1;
    b.globalCompositeOperation = "source-over";
    if (kind === "flame") {
      for (let i = 0; i < 28; i++) {
        let f = (q * 1.75 + i * 0.14) % 1,
          x1 = x + Math.sin(i * 12) * r * 0.87 + Math.sin(q * 10 + i) * 9,
          y1 = y + r * 0.7 - f * r * 2.3,
          size = r * (1 - f) * 0.39;
        b.globalAlpha = Math.min(1, (1 - q) * 3);
        for (let [ratio, c] of [
          [1, "#ff5422"],
          [0.71, "#ff9922"],
          [0.36, "#fff7a6"],
        ]) {
          let z = ratio * size;
          polygon(
            b,
            [
              [x1 - z, y1],
              [x1, y1 - z * 2],
              [x1 + z, y1],
              [x1, y1 + z],
            ],
            c,
          );
        }
      }
    } else if (kind === "frost") {
      for (let i = -3; i <= 3; i++) {
        let a = x + i * r * 0.26,
          z = y + r * 0.85,
          height = r * (2.3 - Math.abs(i) * 0.35) * Math.min(1, q * 6),
          dx = i * 6;
        b.globalAlpha = Math.min(0.87, (1 - q) * 3);
        polygon(
          b,
          [
            [a - 12, z],
            [a - 14, z - height * 0.75],
            [a + dx, z - height],
            [a + 10, z],
          ],
          "#3fa5ef",
        );
        polygon(
          b,
          [
            [a + 10, z],
            [a + dx, z - height],
            [a + 17, z - height * 0.55],
          ],
          "#a1f5ff",
        );
        polygon(
          b,
          [
            [a - 14, z - height * 0.75],
            [a + dx, z - height],
            [a, z - height * 0.6],
          ],
          "#efffff",
        );
      }
    } else if (kind === "bolt") {
      b.globalAlpha = (1 - q) ** 1.5;
      b.lineJoin = "round";
      for (let i = -1; i <= 1; i++) {
        b.beginPath();
        b.moveTo(x, y);
        for (let j = 1; j < 10; j++)
          b.lineTo(
            x +
              Math.cos(Math.floor(q * 8) * 17 + j * 3 + i * 7) * 14 +
              i * j * 7,
            y - j * h * 0.08,
          );
        b.strokeStyle = "#ffbb27";
        b.lineWidth = i === 0 ? 9 : 4;
        b.stroke();
        b.strokeStyle = "#fffff1";
        b.lineWidth = i === 0 ? 4 : 2;
        b.stroke();
      }
    }
    b.globalAlpha = 1 - q;
    for (let i = 0; i < (heavy ? 36 : 18); i++) {
      let a = i * 2.4,
        v = r * p * (0.45 + ((i * 13) % 31) / 18),
        xx = x + v * Math.cos(a),
        yy = y + v * Math.sin(a) + q * q * 48;
      if (i % 4) glitter(b, xx, yy, (1 - q) * 5, i % 2 ? color : "#fffbc7");
      else {
        b.fillStyle = color;
        b.fillRect(xx, yy, 5, 5);
      }
    }
  });
}
function shatter(i) {
  if (calm()) return;
  const map = sprites[art[i]],
    rows = map.length,
    cols = Math.max(...map.map((r) => r.length));
  let m = get("mob").firstElementChild.getBoundingClientRect(),
    area = get("fx").getBoundingClientRect();
  let unit = Math.min(m.width / cols, m.height / rows);
  const chunks = [];
  map.forEach((row, j) =>
    [...row].forEach((c, k) => {
      if (palettes[c] && (j + k) % 2 === 0)
        chunks.push([k - cols / 2, j - rows / 2, palettes[c], Math.random()]);
    }),
  );
  canvasFx(
    990,
    (b, t, w, h) => {
      let p = Math.sqrt(t);
      b.globalAlpha = 1 - t * t;
      for (let [x, y, col, v] of chunks) {
        b.fillStyle = t > 0.56 && v > 0.45 ? "#ffd460" : col;
        let xx = x * unit * (1 + p * v * 1.6) + w * 0.77,
          yy = y * unit * (1 + p * 0.72) + h * 0.61 - p * v * 100 + t * t * 155;
        b.fillRect(
          Math.round(xx),
          Math.round(yy),
          unit * (1 - t) + 1,
          unit * (1 - t) + 1,
        );
      }
    },
    230,
  );
}
function guardHalo() {
  if (calm()) return;
  canvasFx(640, (b, t, w, h) => {
    for (let i = 0; i < 3; i++)
      ring(
        b,
        w * 0.23,
        h * 0.63,
        h * (0.15 + 0.09 * t) + i * 6,
        "#86fbff",
        1 - t,
        4 - i,
      );
  });
}
function wound(t) {
  if (calm()) return;
  let a = particle("slashmark", "", 23, 61, "");
  animate(
    a,
    [
      { scale: ".2 1", opacity: 1 },
      { scale: "1.25 1", opacity: 1, offset: 0.25 },
      { scale: "1 .1", opacity: 0 },
    ],
    360,
    0,
    "forwards",
  );
  if (t.guard) guardHalo();
}
function celebrate() {
  canvasFx(2900, (b, t, w, h) => {
    for (let i = 0; i < 110; i++) {
      let y = (t * 1.4 - (i % 13) * 0.03) * h,
        x = w * (((i * 17) % 109) / 109) + Math.sin(t * 11 + i) * 22;
      b.fillStyle = ["#fffec8", "#f8ba4d", "#f49575", "#b5ef97"][i % 4];
      b.fillRect(x, y, 5, 5 + 4 * Math.sin(t * 25 + i));
    }
  });
}
async function jackpotFx(t) {
  if (calm()) return;
  const w = t.word;
  if (t.d >= 55 || t.secret) {
    animate(
      document.querySelector(".bg"),
      [
        { filter: "brightness(1)" },
        { filter: "brightness(.3)", offset: 0.35 },
        { filter: "brightness(.45)", offset: 0.78 },
        { filter: "brightness(1)" },
      ],
      1050,
    );
    const end = performance.now() + 290;
    function count(now) {
      if (now >= end) {
        get("detail").textContent = t.d + " DMG";
        return;
      }
      get("detail").textContent =
        Math.floor(t.d * Math.max(0, 1 - (end - now) / 290)) + " DMG";
      requestAnimationFrame(count);
    }
    requestAnimationFrame(count);
    scoreFX.run("charge");
    await sleep(320);
  }
  if (!t.secret) return;
  if (w === "DRAGON") {
    const dragon = particle("wyrm", sprite("dragon"), 0, 27, "");
    animate(
      dragon,
      [
        { transform: "translate(-110%,0)" },
        { transform: "translate(160%,-30%) rotate(12deg)", offset: 0.58 },
        { transform: "translate(500%,0)" },
      ],
      920,
      0,
      "both",
    );
    scoreFX.run("fire");
    canvasFx(
      640,
      (b, q, width, height) => {
        for (let j = 0; j < 44; j++) {
          let p = (q * 2 + j / 44) % 1;
          b.fillStyle = ["#ff5315", "#ffad16", "#ffff98"][j % 3];
          b.fillRect(
            width * (0.4 + p * 0.39),
            height * (0.33 + 0.32 * p) + Math.sin(j * 2) * p * 26,
            5 + p * 7,
            5 + p * 7,
          );
        }
      },
      310,
    );
  } else if (w === "METEOR") {
    scoreFX.run("earth");
    canvasFx(850, (b, t, width, height) => {
      for (let j = 30; j >= 0; j--) {
        let p = Math.max(0, t - j * 0.013),
          r = (1 - j / 31) * 26;
        b.fillStyle = j < 3 ? "#fffbcc" : j % 2 ? "#ff4f24" : "#ffb420";
        b.fillRect(
          width * (0.19 + 0.58 * p) - r,
          height * (p * p * 0.65) - r,
          r * 2,
          r * 2,
        );
      }
    });
  } else {
    const style = {
      THIEF: "drain",
      GHOST: "void",
      REVIVE: "heal",
      GAMBLE: "ring",
      JACKPOT: "stars",
      EXPLODE: "boom",
    }[w];
    scoreFX.run(
      w === "REVIVE" ? "heal" : w === "EXPLODE" ? "earth" : "enchant",
    );
    burst(style, w === "GHOST" ? "#bdf7ff" : "#ffd85e");
    if (w === "GHOST")
      animate(
        get("hero"),
        [{ opacity: 1 }, { opacity: 0.12 }, { opacity: 1 }],
        950,
      );
  }
  await sleep(440);
}

// EFFECTS
const sleep = (ms) =>
  new Promise((done) => setTimeout(done, quick ? ms * 0.46 : ms));
const calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
function animate(el, frames, duration, delay = 0, fill = "none") {
  if (!el.animate || calm()) return;
  return el.animate(frames, { duration, delay, fill, easing: "ease-out" });
}
function particle(cls, html, x, y, color) {
  let el = document.createElement("div");
  el.className = cls;
  el.innerHTML = html;
  Object.assign(el.style, { left: x + "%", top: y + "%", color });
  get("fx").append(el);
  return el;
}
function burst(kind, color, mini = false) {
  if (calm()) return;
  let glyph =
    {
      flame: "♦",
      frost: "❄",
      bolt: "ϟ",
      rock: "⬟",
      wave: "●",
      gust: "≈",
      drain: "♥",
      halo: "✦",
      curse: "☠",
      slash: "╱",
      ward: "⬡",
      ring: "○",
      bone: "✖",
      claw: "╱",
      stars: "★",
      clock: "◴",
      void: "●",
      heal: "+",
      boom: "✹",
    }[kind] || "✦";
  let center = ["heal", "ward", "halo"].includes(kind) ? 23 : 77;
  const origin = get("stage").clientWidth;
  if (kind === "bolt") {
    let b = particle(
      "zap",
      '<svg viewBox="0 0 100 100"><path d="M60 0L32 44L51 41L31 69L49 62L37 100L72 51L51 58L75 28L50 33Z" fill="currentColor" stroke="white" stroke-width="2"/></svg>',
      77,
      31,
      color,
    );
    animate(
      b,
      [{ opacity: 1 }, { opacity: 0.15 }, { opacity: 1 }, { opacity: 0 }],
      550,
      0,
      "forwards",
    );
  }
  for (let i = 0; i < (mini ? 7 : 17); i++) {
    let angle = i * 2.4,
      r = 34 + (i % 5) * 14,
      dx = Math.cos(angle) * r,
      dy = Math.sin(angle) * r;
    let p = particle("spark", glyph, center, 62, color);
    let from = "scale(.25)",
      to = "translate(" + dx + "px," + dy + "px) rotate(" + i * 19 + "deg)";
    if (kind === "flame" || kind === "heal" || kind === "halo")
      to = "translate(" + dx * 0.7 + "px," + (-r - 20) + "px) scale(1.3)";
    if (kind === "drain")
      to =
        "translate(" + (-0.54 * origin + dx * 0.35) + "px," + dy * 0.4 + "px)";
    if (kind === "rock" || kind === "frost") {
      from = "translate(" + dx + "px,-130px)";
      to = "translate(" + dx * 0.5 + "px,34px)";
    }
    if (kind === "gust" || kind === "wave")
      from = "translate(" + -0.54 * origin + "px," + dy * 0.6 + "px)";
    if (kind === "claw" || kind === "slash") {
      from = "translate(" + (dx + 45) + "px,-50px) scale(2)";
      to = "translate(" + (dx - 35) + "px,38px) scale(2)";
    }
    if (kind === "void" || kind === "curse") [from, to] = [to, from];
    if (kind === "clock" || kind === "ward" || kind === "ring")
      to =
        "rotate(" +
        i * 22 +
        "deg) translateY(-56px) rotate(-" +
        i * 22 +
        "deg)";
    animate(
      p,
      [
        { transform: from, opacity: 1 },
        { opacity: 1, offset: 0.48 },
        { transform: to, opacity: 0 },
      ],
      520 + (i % 4) * 80,
      i * 9,
      "both",
    );
  }
}
async function travel(t) {
  const fx = get("fx"),
    info = get("info"),
    detail = get("detail");
  fx.replaceChildren();
  const color = schools[t.id]?.[0] || "#ffdc8e";
  const explain = (n, part) => {
    info.textContent = n + " DMG";
    detail.textContent = part;
  };
  if (calm()) {
    for (let i = 0; i < t.word.length; i++) {
      scoreFX.run("tick", i, !!s.upgrades?.[t.word[i]]);
      await sleep(95);
    }
    explain(t.d, t.word + " · " + t.letters + " tile points");
    await sleep(320);
    return;
  }
  const group = particle("wordshot", "", 50, 100, color);
  const chars = [...t.word].map((l) => {
    let c = document.createElement("span");
    c.textContent = l;
    c.className = s.upgrades?.[l] || "";
    group.append(c);
    return c;
  });
  const area = fx.getBoundingClientRect(),
    bounds = group.getBoundingClientRect();
  const x = area.width * 0.27,
    y = -area.height * 0.36 - bounds.height / 2 - 10;
  const tray = get("typed");
  tray.style.visibility = "hidden";
  info.style.visibility = "hidden";
  const pause = t.word.length > 5 ? 113 : 129;
  let total = 0;
  for (let i = 0; i < chars.length; i++) {
    const v = t.parts[i];
    total += v;
    chars[i].classList.add("lit");
    animate(
      chars[i],
      [
        { translate: "0 0" },
        { translate: "0 -9px", scale: "1.2", offset: 0.35 },
        { translate: "0 0" },
      ],
      pause + 58,
    );
    scoreFX.run("tick", i, !!s.upgrades?.[t.word[i]]);
    const tile = document.querySelectorAll(".tile")[order.indexOf(pick[i])];
    animate(
      tile,
      [
        { translate: "0" },
        { translate: "0 -5px", filter: "brightness(1.75)" },
        { translate: "0" },
      ],
      225,
    );
    detail.textContent =
      t.word[i] + " +" + v + "   ·   " + total + " tile points";
    await sleep(pause);
  }
  if (values[t.word.length]) {
    total += values[t.word.length];
    detail.textContent =
      "Length +" + values[t.word.length] + "   ·   " + total + " points";
    scoreFX.run("bonus");
    await sleep(215);
  }
  for (const name of t.procs) {
    detail.textContent = name;
    scoreFX.run("bonus");
    animate(group, [{ scale: "1" }, { scale: "1.1" }, { scale: "1" }], 230);
    await sleep(260);
  }
  let delta = t.d - total - t.chain;
  detail.innerHTML =
    (t.id ? badge(t.id) + " · " : "") +
    (delta ? "Modifiers " + (delta > 0 ? "+" : "") + delta + " · " : "") +
    (t.chain ? "<b>Combo +" + t.chain + "</b> · " : "") +
    "<b>" +
    t.d +
    " DMG</b>";
  group.classList.add("charged");
  scoreFX.run("charge");
  chargeFx(t, color);
  await sleep(330);
  const pose = (dx, dy, z, r) =>
    "translate(" +
    dx +
    "px," +
    dy +
    "px) rotate(" +
    r +
    "deg) scale(" +
    z +
    ")";
  await jackpotFx(t);
  scoreFX.run("launch");
  trail(group, color);
  const flight = group.animate(
    [
      { transform: pose(0, 0, 1, 0) },
      { transform: pose(-area.width * 0.16, y * 0.35, 1.08, -9), offset: 0.28 },
      { transform: pose(-area.width * 0.09, y * 1.2, 1, -6), offset: 0.52 },
      { transform: pose(x * 0.4, y * 1.42, 0.9, 3), offset: 0.75 },
      {
        transform: pose(
          x,
          y,
          Math.min(0.82, (area.width * 0.41) / bounds.width),
          10,
        ),
      },
    ],
    {
      duration: quick ? 285 : 570,
      easing: "cubic-bezier(.45,.02,.68,.65)",
      fill: "forwards",
    },
  );
  await flight.finished.catch(() => {});
  group.remove();
  tray.style.visibility = "";
  info.style.visibility = "";
  animate(
    get("stage"),
    [
      { translate: "0" },
      { translate: "-4px 2px" },
      { translate: "3px -1px" },
      { translate: "0" },
    ],
    165,
  );
}
async function transition() {
  busy = true;
  const stage = get("stage");
  get("controls").inert = true;
  tone(530, 0.22);
  tone(800, 0.22, 0.12);
  animate(
    get("hero"),
    [{ left: "23%" }, { left: "49%", offset: 0.65 }, { left: "66%" }],
    580,
  );
  animate(stage, [{ opacity: 1 }, { opacity: 0 }], 560);
  await sleep(calm() ? 60 : 540);
  render();
  get("controls").inert = false;
  if (s.i === 9 && !s.pending) {
    scoreFX.run("boss");
    notice("Final boss", "#ffce77");
  }
  animate(stage, [{ opacity: 0 }, { opacity: 1 }], 420);
  animate(
    get("mob"),
    [
      { translate: "100% 0", opacity: 0 },
      { translate: "0", opacity: 1 },
    ],
    610,
  );
}
function pop(text, left) {
  let node = particle(
    "pop",
    text,
    left,
    48,
    left > 50 ? "#ffe185" : text.startsWith("+") ? "#95ffb2" : "#ff9180",
  );
  if (!calm()) setTimeout(() => node.remove(), 800);
}

// JOURNAL
// Records are device-local. Only the first daily on this browser counts.
const readJSON = (k, d) => {
  try {
    return JSON.parse(localStorage.getItem(k)) ?? d;
  } catch {
    return d;
  }
};
const writeJSON = (k, v) => {
  try {
    localStorage.setItem(k, JSON.stringify(v));
  } catch {
    stored = false;
  }
};
const journalKey = "ws-journal-v1";
const journal = readJSON(journalKey, {
  runs: {},
  foes: [],
  schools: [],
  relics: [],
});
const dateLabel = (d) =>
  new Date(d * 86400000).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  });
function record() {
  if (s.practice || s.end === "legacy") return;
  const add = (key, list) =>
    (journal[key] = [...new Set([...journal[key], ...list])]);
  add(
    "foes",
    s.log.filter((t) => t.killed && !t.split).map((t) => t.name),
  );
  add("schools", s.log.map((t) => t.id).filter(Boolean));
  add("relics", s.items);
  if (s.end && !journal.runs[s.day]) {
    const stats = score(s);
    journal.runs[s.day] = {
      score: stats.total,
      hit: stats.top,
      won: s.end === "won",
      depth: s.end === "won" ? 10 : s.i,
      stars: quests(s).filter((q) => q.met).length,
    };
  }
  writeJSON(journalKey, journal);
}
function historyStats() {
  const runs = Object.values(journal.runs);
  let d = journal.runs[day] ? day : day - 1,
    streak = 0;
  while (journal.runs[d--]) streak++;
  return {
    streak,
    best: Math.max(0, ...runs.map((v) => v.score)),
    wins: runs.filter((v) => v.won).length,
    count: runs.length,
  };
}
function linkGuide() {
  show(
    "Word links",
    '<div class="example">STA<b>R</b> · <b>R</b>AI<b>N</b> · <b>N</b>ES<b>T</b> · <b>T</b>IDE</div>' +
      "<p>You keep the final letter of your cast. Start a different word with that letter for <b>+4 damage</b>. The next link adds <b>+8</b>. The third adds <b>+16 and blocks the counterattack</b>.</p>" +
      "<p>Links carry between rooms. A burst or an unlinked word resets your charge. A banished vowel cannot return. Your finishing letter comes back without its tile power.</p>" +
      "<p>Special words can also trigger a spell school. Switch schools on consecutive casts to add a separate combo bonus.</p>",
  );
}
function goalMarkup() {
  return quests(s)
    .map(
      (q) =>
        '<div class="goal ' +
        (q.met ? "cleared" : "") +
        '">' +
        icon(q.met ? "check" : "flag") +
        "<span>" +
        q.name +
        "</span><b>" +
        q.done +
        " / " +
        q.target +
        '</b><progress value="' +
        q.done +
        '" max="' +
        q.target +
        '"></progress></div>',
    )
    .join("");
}
function openJournal(tab = "Quests") {
  const stats = historyStats();
  let body = "";
  if (tab === "Quests") {
    body =
      "<p>Each completed quest adds <b>250 points</b> to this run.</p>" +
      goalMarkup() +
      "<h3>Current score</h3>" +
      Object.entries(breakdown(s))
        .filter(([, v]) => v > 0)
        .map(
          ([name, v]) => '<div class="row">' + name + "<b>+" + v + "</b></div>",
        )
        .join("") +
      '<div class="row">Total<b>' +
      score(s).total +
      " pts</b></div><p>Win for 2,000 points plus 15 per HP left and 100 for each cast under 20.</p>";
  } else if (tab === "Records") {
    body =
      '<div class="numbers"><div><b>' +
      stats.streak +
      "</b>Day streak</div><div><b>" +
      stats.wins +
      " / " +
      stats.count +
      "</b>Wins</div><div><b>" +
      stats.best +
      "</b>Best score</div></div>" +
      "<h3>Last seven dungeons</h3>" +
      Array.from({ length: 7 }, (_, i) => {
        const r = journal.runs[day - i];
        return (
          '<div class="row"><span>' +
          dateLabel(day - i) +
          "</span>" +
          (r
            ? "<span>" +
              r.depth +
              "/10 · " +
              r.stars +
              " quests</span><b>" +
              r.score +
              " pts</b>"
            : !i
              ? "In progress"
              : "—") +
          "</div>"
        );
      }).join("") +
      "<p>Complete a daily run to keep your streak. Records stay in this browser. Practice is separate.</p>";
  } else {
    body =
      "<p>Daily discoveries persist on this device.</p><h3>Foes defeated · " +
      journal.foes.length +
      " / " +
      foes.length +
      '</h3><div class="bestiary">' +
      foes
        .map(([name, desc, pic]) =>
          journal.foes.includes(name)
            ? "<div>" + sprite(pic) + "<span>" + name + "</span></div>"
            : '<div class="unknown" aria-label="Undiscovered">?</div>',
        )
        .join("") +
      "</div>" +
      "<h3>Spell schools · " +
      journal.schools.length +
      " / " +
      schoolNames.length +
      "</h3>" +
      schoolNames
        .filter((k) => journal.schools.includes(k))
        .map(
          (k) =>
            '<div class="row">' +
            badge(k) +
            "<span>" +
            ability(k) +
            "</span></div>",
        )
        .join("") +
      "<h3>Relics · " +
      journal.relics.length +
      " / " +
      Object.keys(relics).length +
      "</h3>" +
      Object.keys(relics)
        .filter((k) => journal.relics.includes(k))
        .map((k) => "<p><b>" + k + "</b> · " + relics[k] + "</p>")
        .join("");
  }
  show(
    "Journal",
    '<div class="tabs">' +
      ["Quests", "Records", "Discoveries"]
        .map(
          (k) =>
            '<button aria-pressed="' +
            (tab === k) +
            '" class="tab">' +
            k +
            "</button>",
        )
        .join("") +
      "</div>" +
      body,
  );
  document
    .querySelectorAll(".tab")
    .forEach((b) => (b.onclick = () => openJournal(b.textContent)));
}
function ribbon() {
  const n = quests(s).filter((q) => q.met).length;
  get("goals").innerHTML = icon("flag") + "Quests " + n + "/3";
  get("goals").onclick = () => openJournal();
  get("link").onclick = linkGuide;
  const lv = s.linkCount || 0;
  get("link").innerHTML =
    icon("link") +
    "<span>" +
    (s.anchor
      ? "Start with <b>" +
        s.anchor +
        "</b> · +" +
        linkDamage[lv + 1] +
        (lv === 2 ? " & block" : "")
      : "Word links") +
    "</span>" +
    '<span class="charge" aria-label="' +
    lv +
    ' of 3 links">' +
    [0, 1, 2]
      .map((i) => '<i class="' + (i < lv ? "lit" : "") + '"></i>')
      .join("") +
    "</span>";
  get("link").classList.toggle("primed", lv === 2);
}
function howTo() {
  show(
    "How to play",
    "<p><b>Clear ten rooms.</b> Beat five monsters and the boss. The other rooms offer a relic, a risky choice, a shop and a camp.</p>" +
      "<p><b>Cast a word.</b> Tap letters, drag across tiles or type 3–12 letters. Trace back to undo. Tap a wild tile to pick its letter. Press Cast or Enter. Surviving enemies hit back.</p>" +
      "<p><b>Plan a turn.</b> Striped sections of the health bars show the expected change. Tap the word to clear your selection.</p>" +
      "<p><b>Keep your last letter.</b> Start a different word with it for a link. Three links in a row fire a burst and block the counterattack.</p>" +
      "<p>Unused tiles stay. Symbols give special powers. The small number is damage. Open your pack for tile effects. Shuffle freely or redraw once per fight. Rescue replaces an unplayable rack.</p>" +
      "<p>Enchant letters after victories. Secret words and spell schools trigger automatically. Switch schools on consecutive casts for +2, +4, then +6 damage.</p>" +
      "<details><summary>Length bonus</summary>" +
      values
        .slice(3)
        .map(
          (n, i) =>
            '<div class="row">' + (i + 3) + " letters<b>+" + n + "</b></div>",
        )
        .join("") +
      "</details>" +
      "<p>Everyone gets the same dungeon until midnight UTC. Your first result counts. Practice requires membership.</p>" +
      '<button class="mainbtn" id="speed"></button>' +
      (!stored ? "<p>Saving is unavailable on this device.</p>" : ""),
  );
  const b = get("speed"),
    label = () =>
      (b.textContent = "Battle speed · " + (quick ? "Fast" : "Normal"));
  b.onclick = () => {
    quick = !quick;
    writeJSON("wsFast", quick);
    label();
  };
  label();
}

// RESULTS
const onPortal =
  typeof window !== "undefined" &&
  document.documentElement?.dataset?.host === "gamesite";
const service = (endpoint) => (onPortal ? "/api/wordslay/" : "/") + endpoint;
function gameLink(run) {
  if (run.practice || !onPortal) return "";
  return (
    "https://gamesite.app/daily/wordslay#beat=" +
    run.day +
    "-" +
    score(run).total
  );
}
function challenge() {
  if (!onPortal) return null;
  try {
    const m = parent.location.hash.match(/^#beat=(\d{5})-(\d{1,6})$/);
    return m && Number(m[1]) === day ? Number(m[2]) : null;
  } catch {
    return null;
  }
}
function resultText(run, date) {
  const won = run.end === "won";
  const track = run.map
    .map((room, j) => (won || j < run.i ? "🟩" : j === run.i ? "🟥" : "⬛"))
    .join("");
  const best = Math.max(0, ...run.log.map((t) => t.d));
  return [
    "Wordslay " + (run.practice ? "Practice" : "Daily") + " · " + date,
    track,
    (won ? "🏆 10/10 cleared" : "Fell in room " + (run.i + 1) + "/10") +
      " · " +
      run.log.length +
      " casts",
    "⚡ " +
      best +
      " DMG · ♥ " +
      run.hp +
      " HP · " +
      run.found.length +
      " secrets",
    score(run).grade + " · " + score(run).total + " pts",
    gameLink(run),
  ]
    .filter(Boolean)
    .join("\n");
}
function manualCopy(text) {
  show(
    "Copy result",
    '<p>Select the text and tap Copy.</p><textarea id="copyText" readonly aria-label="Result to copy" rows="6"></textarea>',
  );
  const field = get("copyText");
  field.value = text;
  field.focus();
  field.select();
  field.setSelectionRange(0, text.length);
}
function syncChallenge() {
  const goal = challenge();
  const line = get("challenge");
  line.hidden = s.practice || !!s.end || goal === null;
  if (!line.hidden)
    line.textContent =
      "Friend challenge · Beat " + goal.toLocaleString("en-US") + " points";
  const result = get("duelResult");
  if (!result) return;
  result.textContent = "";
  if (!s.practice && s.end && goal !== null) {
    const delta = score(s).total - goal;
    result.textContent =
      delta === 0
        ? "Tie! " + goal.toLocaleString("en-US") + " pts"
        : (delta > 0 ? "You beat the challenge by " : "You fell short by ") +
          Math.abs(delta).toLocaleString("en-US") +
          " pts";
  }
}
if (onPortal) window.addEventListener("hashchange", syncChallenge);

async function openScorecard() {
  const daily = s;
  const { total, top } = score(daily);
  const stats = {
    day: daily.day,
    practice: daily.practice,
    won: daily.end === "won",
    cleared: daily.end === "won" ? 10 : daily.i,
    total,
    casts: daily.log.length,
    hit: top,
    goals: quests(daily).filter((q) => q.met).length,
    boss: daily.map[9][6],
  };
  const url = gameLink(daily);
  show(
    "Your scorecard",
    '<div id="cardPreview"><p role="status">Drawing your card…</p></div>',
  );
  const panel = get("cardPreview");
  try {
    const { makeScorecard } = await import("./scorecard.mjs");
    const { blob, filename } = await makeScorecard(stats);
    if (!panel.isConnected || !modal.open) return;
    const source = URL.createObjectURL(blob);
    modal.addEventListener("close", () => URL.revokeObjectURL(source), {
      once: true,
    });
    panel.innerHTML =
      '<img id="cardImage" alt=""/><div class="cardActions"><a id="cardSave">Save PNG</a><button id="cardShare" hidden>Share card</button></div><p role="status" id="cardNote">1080 × 1920  ·  Hold or right-click the image to save it.</p>';
    const img = get("cardImage");
    img.src = source;
    img.alt =
      "Wordslay " +
      (daily.practice ? "practice" : "daily") +
      " scorecard. " +
      total +
      " points, " +
      stats.cleared +
      " rooms cleared, " +
      stats.casts +
      " casts, " +
      top +
      " damage on the best hit and " +
      stats.goals +
      " quests completed.";
    const save = get("cardSave");
    save.href = source;
    save.download = filename;
    // Some mobile browsers handle downloads only in the outer page. The
    // Gamesite frame is same-origin and this runs in a direct user click.
    save.onclick = (event) => {
      if (
        !onPortal ||
        parent === window ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      )
        return;
      const download = parent.document.createElement("a");
      download.download = filename;
      download.href = source;
      download.hidden = true;
      parent.document.body.append(download);
      try {
        download.click();
        event.preventDefault();
      } finally {
        download.remove();
      }
    };
    if (navigator.share && navigator.canShare && typeof File === "function") {
      const files = [new File([blob], filename, { type: "image/png" })];
      if (!navigator.canShare({ files })) return;
      const share = get("cardShare");
      share.hidden = false;
      share.onclick = async () => {
        try {
          await navigator.share(
            url
              ? { files, text: "Can you beat my Wordslay score? " + url }
              : { files },
          );
        } catch (error) {
          if (error.name !== "AbortError")
            get("cardNote").textContent =
              "Save the PNG to share it from your photos.";
        }
      };
    }
  } catch {
    if (panel.isConnected && !get("cardImage"))
      panel.innerHTML =
        "<p>Couldn’t draw your card. Close this window and use Copy result to share your score.</p>";
  }
}

function bindResults(summary) {
  const copy = get("share"),
    practice = get("replay");
  syncChallenge();
  get("card").onclick = openScorecard;
  copy.onclick = async () => {
    try {
      await navigator.clipboard.writeText(summary);
      copy.textContent = "Copied!";
      setTimeout(() => (copy.textContent = "Copy result"), 2100);
    } catch {
      manualCopy(summary);
    }
  };
  const native = get("send");
  if (navigator.share) {
    native.hidden = false;
    native.onclick = async () => {
      try {
        await navigator.share({ text: summary });
      } catch (e) {
        if (e.name !== "AbortError") manualCopy(summary);
      }
    };
  }
  practice.onclick = async () => {
    practice.disabled = true;
    try {
      const res = await fetch(service("practice"), {
        method: "POST",
        cache: "no-store",
      });
      if (res.status === 401 || res.status === 403)
        return show(
          "Practice mode",
          "<p>Practice is reserved for active paid members. The daily dungeon is always free.</p><p>Practice has a fresh rack and separate, unranked results.</p>" +
            (onPortal && res.status === 401
              ? '<p><a href="/login?redirect=/daily/wordslay" target="_top">Sign in to Gamesite</a></p>'
              : ""),
        );
      if (!res.ok) throw Error();
      const { seed } = await res.json();
      if (!Number.isInteger(seed)) throw Error();
      s = { ...fresh(day, seed), official: s.official };
      save();
      render();
    } catch {
      show(
        "Practice mode",
        "<p>Couldn’t verify membership. Please try again.</p>",
      );
    } finally {
      practice.disabled = false;
    }
  };
  if (s.practice) practice.textContent = "Practice again";
  else
    fetch(service("practice"), { cache: "no-store" })
      .then((res) => {
        if (res.status === 204) practice.textContent = "Start practice";
      })
      .catch(() => {});
}
async function rankings() {
  const line = get("rank");
  if (s.practice) {
    line.textContent = "Practice · Unranked";
    return;
  }
  const { total, top } = score(s);
  let best = total,
    hit = top;
  try {
    best = Math.max(total, Number(localStorage.wsBest) || 0);
    localStorage.wsBest = best;
    hit = Math.max(top, Number(localStorage.wsHit) || 0);
    localStorage.wsHit = hit;
  } catch {}
  line.textContent =
    "Personal best " +
    best +
    " pts · " +
    hit +
    " DMG · " +
    historyStats().streak +
    " day streak";
  try {
    if (rankingCache) {
      line.textContent += rankingCache;
      return;
    }
    let r = await fetch(service("scores"), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ day, moves: s.moves }),
    });
    if (r.status === 401 && onPortal) {
      line.innerHTML +=
        '<br><a href="/login?redirect=/daily/wordslay" target="_top">Sign in to rank today’s run</a>';
      return;
    }
    if (!r.ok) throw Error();
    const a = await r.json();
    rankingCache =
      " · Daily #" +
      a.rank +
      " of " +
      a.players +
      " · Top " +
      a.best +
      (a.mine !== total ? " · Official " + a.mine : "");
    line.textContent += rankingCache;
  } catch {
    line.textContent += stored ? " · Local result" : " · Unranked";
  }
}

// Restore the precise rack and enemy from the moves preceding the selected
// cast. Run the visual sequence without writing saves, achievements or scores.
async function bestMoment() {
  if (busy || !s.end || !s.log.length) return;
  const daily = s,
    best = s.log.reduce((a, b) => (a.d >= b.d ? a : b));
  let remaining = s.log.indexOf(best);
  const index = s.moves.findIndex((m) => m[0] === "cast" && remaining-- === 0);
  if (index < 0) return;
  const before = restore(s.day, s.moves.slice(0, index), s.seed);
  if (!before) return;
  const [, w, p] = s.moves[index];
  const controls = get("controls");
  try {
    highlight = true;
    s = before;
    render();
    busy = true;
    controls.inert = true;
    pick = p.slice();
    for (let j = 0; j < p.length; j++)
      if (kind(s, p[j]) === "Wild") wild[p[j]] = w[j];
    update();
    get("trait").textContent = "Best hit · Room " + (best.room + 1);
    get("bottom").inert = true;
    await sleep(700);
    const t = strike(s, w, p);
    if (!t) return;
    await travel(t);
    const [color, kindName] = schools[t.id] || ["#ffc569", "stars"];
    scoreFX.run("hit", t.d, t.killed);
    if (t.id) scoreFX.run(t.id);
    impact(t, kindName, color);
    hp("enemy", t.name, Math.max(0, t.before - t.d + t.drain), t.targetMax);
    pop("−" + t.d, 71);
    get("trait").textContent = t.word + " · " + t.d + " damage";
    get("info").textContent = t.killed ? "Slain!" : t.d + " DMG";
    if (t.killed) {
      shatter(t.room);
      animate(
        get("mob"),
        [{ opacity: 1 }, { opacity: 0, scale: ".25" }],
        500,
        80,
        "forwards",
      );
    }
    await sleep(1550);
  } finally {
    get("mob")
      .getAnimations()
      .forEach((a) => a.cancel());
    controls.inert = false;
    get("bottom").inert = false;
    s = daily;
    highlight = false;
    render();
  }
}

// PLAY
const get = (id) => document.getElementById(id),
  modal = document.querySelector("dialog"),
  utc = () => Math.floor(Date.now() / 86400000);
const day = utc(),
  key = "wordslay4-" + day;
let rooms,
  art,
  wild = {},
  deadline = 0;
let s = fresh(day),
  pick = [],
  order = [],
  busy = false,
  muted = false,
  stored = true;
let highlight = false,
  newDayShown = false,
  rankingCache = null;
let quick = readJSON("wsFast", false) === true;
const savedRun = (saved, practice = false) => {
  if (
    !saved ||
    saved.day !== day ||
    saved.version !== 4 ||
    saved.practice !== practice
  )
    return;
  try {
    const replayed = restore(
      day,
      saved.moves,
      practice ? saved.seed : undefined,
    );
    if (!replayed) return;
    if (!replayed.end && Number.isFinite(saved.deadline))
      replayed.deadline = saved.deadline;
    return replayed;
  } catch {}
};
try {
  s = savedRun(readJSON(key, null)) || s;
  muted = localStorage.wsMute === "yes";
} catch {
  stored = false;
}
function save() {
  writeJSON(s.practice ? key + "-practice" : key, s);
  record();
}
function tone(f, t = 0.17, d = 0) {
  scoreFX.tone(f, t, d);
}
document.addEventListener("pointerdown", scoreFX.start);
document.addEventListener("keydown", scoreFX.start);
function sound() {
  get("audio").innerHTML = icon(muted ? "mute" : "sound");
  get("audio").ariaLabel = muted ? "Enable sound" : "Mute sound";
}
sound();
get("audio").onclick = () => {
  muted = !muted;
  sound();
  if (muted) scoreFX.hush();
  else tone(620);
  try {
    localStorage.wsMute = muted ? "yes" : "no";
  } catch {}
};
get("date").textContent = dateLabel(day);
get("hero").innerHTML = sprite("hero") + sprite("staff");
function show(title, body) {
  document.querySelector("section").innerHTML =
    '<h2 id="title">' + title + "</h2>" + body;
  modal.setAttribute("aria-labelledby", "title");
  if (!modal.open) modal.showModal();
  modal.scrollTop = 0;
}
get("help").innerHTML = icon("help");
get("close").innerHTML = icon("close");
get("close").onclick = () => modal.close();
get("help").onclick = howTo;
get("journal").innerHTML = icon("journal");
get("journal").onclick = () => openJournal("Records");
get("bag").onclick = () =>
  show(
    "Pack · " + s.gold + " gold",
    "<p>" +
      s.lives +
      " spare lives · " +
      s.carry +
      " carry damage</p>" +
      s.items
        .map(
          (n) =>
            "<p><b>" +
            n +
            (s.twist === n ? " ×2" : "") +
            "</b> · " +
            relics[n] +
            "</p>",
        )
        .join("") +
      Object.entries(s.upgrades)
        .map(
          ([l, k]) =>
            "<p>" + l + " · " + runes[k][0] + " " + runes[k][5] + "</p>",
        )
        .join("") +
      (s.polish ? "<p>" + s.polish + " · polished +3</p>" : "") +
      "<h2>Special tiles</h2>" +
      Object.entries(kinds)
        .map(
          ([k, [sym, d]]) => "<p>" + sym + " <b>" + k + "</b> · " + d + "</p>",
        )
        .join(""),
  );
get("history").onclick = () =>
  show(
    "Battle log",
    (s.official ? "<p><b>Daily score saved</b></p>" : "") +
      (s.log
        .slice()
        .reverse()
        .map(
          (t) =>
            '<div class="row"><span>R' +
            (t.room + 1) +
            " · <b>" +
            t.word +
            "</b> " +
            (t.id ? badge(t.id) : "") +
            "</span><span>" +
            t.d +
            " DMG · +" +
            t.gold +
            " gold · " +
            (t.killed ? "Slain" : "−" + t.hit + " HP") +
            (t.link ? " · Link " + t.link : "") +
            (t.chain ? " · Combo +" + t.chain : "") +
            (t.cost ? " · −" + t.cost + " HP" : "") +
            (t.heal ? " · +" + t.heal : "") +
            "</span></div>",
        )
        .join("") || "<p>Your casts will appear here.</p>"),
  );
function hp(id, label, x, max) {
  get(id).innerHTML =
    '<div class="hp"><div>' +
    icon(id === "player" ? "heart" : "fight") +
    label +
    "</div><span>" +
    x +
    " / " +
    max +
    '</span></div><div class="bar"><div style="width:' +
    (100 * x) / max +
    '%"></div></div>';
}
function render() {
  rooms = s.map.slice();
  if (s.duel) rooms[s.i] = monster(s);
  art = rooms.map((r) => r[6]);
  wild = {};

  scenery();
  get("fx").replaceChildren();
  busy = false;
  pick = [];
  order = s.hand.map((_, i) => i);
  if (!highlight) record();
  syncChallenge();
  ribbon();
  get("ribbon").hidden = !!(s.pending || s.end || !monster(s)[2]);
  let i = s.pending ? s.log.at(-1).room : s.i,
    [name, type, max, atk, rule] = rooms[i],
    event = !max;
  get("route").innerHTML =
    '<div class="num">' +
    (s.practice ? "Practice · " : "") +
    "Room " +
    (i + 1) +
    ' <small>/ 10</small></div><div class="steps">' +
    rooms
      .map(
        ([n, t], j) =>
          '<button title="' +
          n +
          '" aria-label="Room ' +
          (j + 1) +
          " " +
          n +
          '" class="node ' +
          t +
          (j < i || s.end === "won" ? " done" : j === i ? " here" : "") +
          '">' +
          icon(j < i || s.end === "won" ? "check" : t) +
          "</button>",
      )
      .join("") +
    "</div>";
  document.querySelectorAll(".node").forEach(
    (b, j) =>
      (b.onclick = () => {
        let [n, t, m, a, r] = rooms[j];
        show(
          n,
          "<p>Room " +
            (j + 1) +
            " of 10</p>" +
            (m
              ? "<p>" + m + " HP · " + a + " base attack</p><p>" + r + "</p>"
              : "<p>" +
                {
                  1: "Choose a relic.",
                  3: "Take a risk or walk away.",
                  5: "Spend gold on items, runes and tiles.",
                  7: "Heal or take a bargain.",
                }[j] +
                "</p>"),
        );
      }),
  );
  hp("player", "You", s.hp, s.max);
  get("enemy").hidden = !!event;
  if (!event) {
    hp("enemy", name, s.enemy, max);
    if (!s.end)
      get("enemy").innerHTML +=
        '<div class="intent">' +
        icon("fight") +
        " Hits for " +
        incoming(s) +
        "</div>";
  }
  get("trait").textContent = breath(s)
    ? "Fire breath! Use 5+ letters to stop it."
    : event
      ? "Choose one reward"
      : (s.split ? "Slime " + s.split + "/2 · " : i === 6 ? "Elite · " : "") +
        rule;
  get("mob").className =
    "actor " +
    (event
      ? "reward"
      : i === 9
        ? "boss"
        : ["bat", "wisp", "mirror"].includes(art[i])
          ? "air"
          : "");
  get("mob").classList.toggle("mini", !!s.split);
  get("mob").innerHTML = event ? icon(type) : sprite(art[i]);
  document.querySelector(".bg").classList.toggle("keep", i >= 6);
  document.querySelector(".bg").style.filter =
    "hue-rotate(" + [0, 12, 40, 64, 295, 323, -29, 18, -54, 0][i] + "deg)";
  get("bag").innerHTML = icon("bag") + " " + s.gold + " gold";
  get("history").innerHTML = icon("star") + " Log · " + s.log.length;
  get("controls").innerHTML = "";
  deadline = 0;
  if (s.pending) return upgrade();
  if (s.end) {
    if (s.end === "won") get("mob").innerHTML = "";
    return finish();
  }
  if (event) {
    get("trait").textContent =
      s.i === 5
        ? "Spend gold or leave the market"
        : s.i === 3
          ? "Take a risk or walk away"
          : "Choose one reward";
    return shop();
  }
  deadline = 0;
  if (monster(s)[5] === 8) {
    if (s.turn || s.deadline) startClock();
    else get("trait").textContent = "30 seconds from your first tile.";
  }
  get("controls").innerHTML =
    '<div class="spell" aria-live="polite"><button type="button" id="typed" title="Clear word" hidden></button><span id="info"></span><button class="back" id="back" aria-label="Delete last letter">' +
    icon("back") +
    '</button></div><div id="detail"></div><div id="rack"></div><div class="actions"><button id="shuffle">' +
    icon("shuffle") +
    'Shuffle</button><button class="cast" id="cast">' +
    icon("bolt") +
    'Cast</button><button id="swap">' +
    icon("swap") +
    "Redraw · " +
    (1 - s.spent) +
    "</button></div>";
  get("cast").onclick = cast;
  get("typed").onclick = () => {
    if (busy || !pick.length) return;
    pick = [];
    wild = {};
    scoreFX.run("undo");
    update();
  };
  get("back").onclick = () => {
    if (!busy) {
      delete wild[pick.pop()];
      scoreFX.run("undo");
      update();
    }
  };
  get("shuffle").onclick = () => {
    if (!busy) {
      order = shuffle(order, Date.now());
      tiles();
      scoreFX.run("deal");
    }
  };
  const rescue = !hasPlay(s);
  get("swap").disabled = !!s.spent && !rescue;
  if (rescue) get("swap").textContent = "Rescue";
  get("swap").onclick = () => {
    if (!busy && redraw(s, rescue)) {
      scoreFX.run("deal");
      save();
      render();
    }
  };
  tiles();
}
function askLetter(options, cb) {
  show(
    "Choose a letter",
    '<div class="letters">' +
      [...new Set(options)]
        .map((l) => '<button class="letter">' + l + "</button>")
        .join("") +
      "</div>",
  );
  document.querySelectorAll("dialog .letter").forEach(
    (b) =>
      (b.onclick = () => {
        modal.close();
        cb(b.textContent);
      }),
  );
}
function shop() {
  const list = offers(s);
  get("controls").innerHTML =
    '<div class="event"><h2>' +
    monster(s)[0] +
    " · " +
    s.gold +
    ' gold</h2><div class="choices market">' +
    list
      .map(
        ([n, d, c]) =>
          '<button class="choice" ' +
          (s.gold < c ||
          s.bought.includes(n) ||
          (n === "Blood offering" && s.hp <= 20) ||
          (n === "Potion" && s.hp === s.max) ||
          (n === "Extra slot" && s.size >= 12) ||
          (n === "Cleanse" &&
            !s.hand.some((t) => ["Bomb", "Cursed"].includes(t.k)))
            ? "disabled"
            : "") +
          ">" +
          icon(relics[n] ? "star" : c ? "bag" : "gem") +
          "<b>" +
          n +
          (s.bought.includes(n) ? " · Sold" : c ? " · " + c + "g" : "") +
          "</b><span>" +
          d +
          "</span></button>",
      )
      .join("") +
    "</div></div>";
  document.querySelectorAll(".choice").forEach(
    (b, j) =>
      (b.onclick = () => {
        const n = list[j][0];
        const buy = (arg) => {
          let before = s.items.length;
          if (!busy && choose(s, n, arg)) {
            scoreFX.run("enchant");
            save();
            if (s.i === 5 && n !== "Leave") render();
            else transition();
            if (n === "Blood offering")
              show(
                "Rare relic",
                "<p>" +
                  s.items[before] +
                  " · " +
                  relics[s.items[before]] +
                  "</p>",
              );
          }
        };
        if (n === "Rune polish" || n === "Wider rack")
          askLetter(n === "Wider rack" ? "AEIOU" : rack(s), buy);
        else buy();
      }),
  );
}
function tip(i) {
  const t = s.hand[i],
    k = kind(s, i);
  return (
    (t.k === "Mirror" ? "Mirror · " : "") +
    (k
      ? k + " · " + (k === "Bomb" ? 3 - t.age + " casts left" : kinds[k][1])
      : "")
  );
}
function tiles() {
  const locks = blocked(s);
  get("rack").style.setProperty("--cols", Math.ceil(order.length / 2));
  get("rack").style.setProperty("--slots", order.length);
  get("rack").style.setProperty(
    "--glyphSize",
    order.length > 10 ? "22px" : "26px",
  );
  get("rack").innerHTML = order
    .map((i) => {
      let t = s.hand[i],
        l = t.l,
        k = s.upgrades[l],
        r = runes[k],
        val = tileValue(s, i),
        lock = locks.includes(i);
      let desc =
        l +
        " · " +
        val +
        " damage" +
        (s.anchor === l ? " · Link starter" : "") +
        (r ? " · " + r[0] + " " + r[5] : "") +
        " " +
        tip(i);
      return (
        '<button class="tile ' +
        (s.anchor === l ? "starter " : "") +
        (k || "") +
        " " +
        t.k +
        '" ' +
        (lock ? "disabled" : "") +
        ' aria-label="' +
        desc +
        '" title="' +
        desc +
        '">' +
        (r ? icon(r[1]) : "") +
        '<span class="glyph">' +
        (lock ? "×" : t.k ? kinds[t.k][0] : "") +
        '</span><span class="face">' +
        l +
        '</span><span class="points">' +
        val +
        "</span></button>"
      );
    })
    .join("");
  const row = get("rack");
  const buttons = Array.from(row.querySelectorAll(".tile"));
  let drag = null, traced = false;
  buttons.forEach((button, k) => {
    const index = order[k];
    button.onclick = (event) => {
      if (!traced || event.detail === 0) select(index);
      traced = false;
    };
    button.onpointerdown = (e) => {
      if (busy || !e.isPrimary || e.button !== 0) return;
      traced = false;
      if (button.disabled || kind(s, index) === "Wild" || pick.includes(index)) return;
      drag = { id: e.pointerId, index, start: pick.length, last: index };
      button.setPointerCapture(e.pointerId);
    };
  });
  row.onpointermove = (e) => {
    if (!drag || e.pointerId !== drag.id || busy || modal.open) return;
    const target = document.elementFromPoint(e.clientX, e.clientY)?.closest(".tile");
    const k = buttons.indexOf(target);
    if (k < 0 || target.disabled) return;
    const index = order[k];
    if (index === drag.last || kind(s, index) === "Wild") return;
    if (!traced) {
      traced = true;
      select(drag.index);
    }
    drag.last = index;
    if (pick.length > drag.start + 1 && pick.at(-2) === index) select(pick.at(-1));
    else if (!pick.includes(index)) select(index);
  };
  row.onlostpointercapture = row.onpointercancel = row.onpointerup = (e) => {
    if (drag?.id === e.pointerId) drag = null;
  };
  update();
  deal();
}
function badge(id) {
  return '<b style="color:' + schools[id][0] + '">' + titleCase(id) + "</b>";
}
get("book").onclick = () => {
  let found = s.found;
  try {
    found = Object.keys(secrets).filter(
      (w) =>
        s.found.includes(w) ||
        JSON.parse(localStorage.wsSecrets || "[]").includes(w),
    );
  } catch {}
  const seen = new Map();
  for (let t of s.log)
    if (t.id) {
      if (!seen.has(t.id)) seen.set(t.id, new Set());
      seen.get(t.id).add(t.word);
    }
  show(
    "Spellbook",
    "<p>Secrets · " +
      found.length +
      "/8 · All runs</p>" +
      found.map((w) => "<p>" + w + " · " + secrets[w] + "</p>").join("") +
      "<p>" +
      seen.size +
      " of " +
      schoolNames.length +
      " categories discovered this run. Category powers activate automatically when you cast a matching word.</p>" +
      ([...seen]
        .map(
          ([id, words]) =>
            '<div class="entry">' +
            badge(id) +
            " · " +
            ability(id) +
            "<p>" +
            [...words].join(" · ") +
            "</p></div>",
        )
        .join("") || "<p>Your discoveries will appear here.</p>"),
  );
};
function upgrade() {
  let prev = s.log.at(-1),
    options = nextLetters(s),
    letter = options[0],
    kind = "ruby";
  get("mob").innerHTML = "";
  get("enemy").hidden = true;
  get("trait").textContent = prev.word + " · " + prev.d + " damage";
  get("fx").innerHTML =
    '<div class="clear"><div>ROOM ' +
    (prev.room + 1) +
    " CLEARED</div>" +
    rooms[prev.room][0] +
    " defeated</div>";
  get("controls").innerHTML =
    '<div id="enchant"><h2>Enchant a letter</h2><p>Choose from the next hand. Every copy stays enchanted this run.</p><div class="letters">' +
    options.map((l) => '<button class="letter">' + l + "</button>").join("") +
    '</div><div class="runes">' +
    Object.entries(runes)
      .map(
        ([k, r]) =>
          '<button class="rune ' +
          k +
          '"><b>' +
          icon(r[1]) +
          " " +
          r[0] +
          "</b><span>" +
          r[5] +
          "</span></button>",
      )
      .join("") +
    '</div><button class="mainbtn" id="nextRoom"></button></div>';
  function paint() {
    document.querySelectorAll(".letter").forEach((b, i) => {
      b.setAttribute("aria-pressed", options[i] === letter);
      b.onclick = () => {
        letter = options[i];
        tone(510);
        paint();
      };
    });
    document.querySelectorAll(".rune").forEach((b, i) => {
      let k = Object.keys(runes)[i];
      b.setAttribute("aria-pressed", k === kind);
      b.onclick = () => {
        kind = k;
        tone(655);
        paint();
      };
    });
    get("nextRoom").textContent =
      (letter
        ? "Apply " + runes[kind][0] + " to " + letter + " · "
        : "Continue · ") + rooms[s.i][0];
  }
  paint();
  get("nextRoom").onclick = () => {
    if (busy) return;
    if (!letter) s.pending = false;
    else if (!enchant(s, letter, kind)) return;
    scoreFX.run("enchant");
    save();
    transition();
  };
}
function startClock() {
  if (highlight || monster(s)[5] !== 8 || deadline) return;
  deadline = s.deadline || Date.now() + 30000;
  s.deadline = deadline;
  save();
}
function select(i, l) {
  if (busy || blocked(s).includes(i)) return;
  startClock();
  if (pick.includes(i)) {
    pick.splice(pick.indexOf(i), 1);
    delete wild[i];
  } else {
    if (kind(s, i) === "Wild") {
      if (!l)
        return askLetter("ABCDEFGHIJKLMNOPQRSTUVWXYZ", (c) => select(i, c));
      wild[i] = l;
    }
    pick.push(i);
  }
  scoreFX.run(pick.includes(i) ? "key" : "undo", pick.length);
  update();
}
function word() {
  return pick.map((i) => wild[i] || s.hand[i].l).join("");
}
function forecast(id, current, max, next) {
  const bar = get(id).querySelector(".bar");
  if (!bar) return;
  const delta = next - current;
  if (!delta) {
    bar.querySelector(".forecast")?.remove();
    bar.removeAttribute("title");
    return;
  }
  const part = bar.querySelector(".forecast") || document.createElement("i");
  part.className = "forecast" + (delta > 0 ? " recovery" : "");
  part.style.left = (100 * Math.min(current, next)) / max + "%";
  part.style.width = (100 * Math.abs(delta)) / max + "%";
  bar.title = current + " → " + next + " HP";
  if (!part.parentNode) bar.append(part);
}

function update() {
  let w = word(),
    valid = w.length >= 3 && lexicon.has(w),
    a = preview(s, w, pick),
    { id, d, hit, heal, cost, letters, chain } = a;
  get("link").classList.toggle("linked", !!a.link);
  get("typed").textContent = w;
  get("typed").hidden = !w;
  get("typed").setAttribute("aria-label", w + " · Clear word");
  get("back").hidden = !w;
  let error = w.length >= 3 && (!valid || s.hp <= cost);
  get("info").className = error ? "error" : "";
  get("info").innerHTML = !w
    ? '<span class="empty">Tap, drag or type a word</span>'
    : w.length < 3
      ? letters + " pts · 3+ letters"
      : !valid
        ? "Unknown word"
        : s.hp <= cost
          ? "Low HP"
          : w === "GAMBLE" && !s.found.includes(w)
            ? "Roll"
            : d + " DMG" + (d >= s.enemy ? " · KO" : "");
  let modifier = d - letters - values[w.length];
  get("detail").innerHTML = id
    ? badge(id) +
      " · " +
      ability(id) +
      (chain ? " · <b>Combo +" + chain + "</b>" : "")
    : valid
      ? letters +
        " pts + " +
        values[w.length] +
        " length" +
        (modifier
          ? " " +
            (modifier > 0 ? "+ " : "− ") +
            Math.abs(modifier) +
            " modifiers"
          : "")
      : w
        ? ""
        : s.log.at(-1)?.id
          ? "Switch from " +
            badge(s.log.at(-1).id) +
            " · combo +" +
            Math.min(6, (s.log.at(-1).chain || 0) + 2)
          : s.hand.some((t) => t.k === "Bomb")
            ? "Bomb · use within " +
              Math.min(
                ...s.hand.filter((t) => t.k === "Bomb").map((t) => 3 - t.age),
              ) +
              " casts or lose 8 HP"
            : "3–12 letters · keep unused tiles";

  let intent = document.querySelector(".intent");
  const last = pick.at(-1);
  if (intent)
    intent.innerHTML =
      icon("fight") +
      (valid && !error
        ? d >= s.enemy
          ? "No counter"
          : hit
            ? "Hits for " + hit
            : "Blocked"
        : "Hits for " + incoming(s));
  if (valid && !error)
    get("detail").innerHTML =
      (id ? badge(id) + " · " : letters + " pts · ") +
      (chain ? "Combo +" + chain + " · " : "") +
      "+" +
      a.gold +
      "g" +
      (heal ? " · Heal " + heal : "") +
      (cost + a.hazard ? " · Lose " + (cost + a.hazard) + " HP" : "") +
      (a.drain ? " · Drains " + a.drain : "") +
      (a.procs.length && !a.secret && !a.link ? " · " + a.procs[0] : "");
  if (!w && !s.log.length && !s.hand.some((t) => t.k === "Bomb"))
    get("detail").textContent =
      "Cast 3+ letters. Your last letter starts a link.";
  if (valid && !error && a.link)
    get("detail").innerHTML =
      "<b>" +
      (a.link === 3 ? "Burst +16 · Block" : "Link +" + linkDamage[a.link]) +
      "</b> · " +
      get("detail").innerHTML;
  else if (!valid && last !== undefined && tip(last))
    get("detail").textContent = tip(last);
  else if (!w && s.carry)
    get("detail").textContent = "Overkill · +" + s.carry + " damage";
  const gamble = w === "GAMBLE" && !s.found.includes(w);
  const project = valid && !error && !gamble;
  const hpAfter = Math.max(0, Math.min(s.max, s.hp + heal - hit - cost - a.hazard));
  const enemyAfter = Math.max(0, s.enemy - d + a.drain);
  forecast("enemy", s.enemy, monster(s)[2], project ? enemyAfter : s.enemy);
  forecast("player", s.hp, s.max, project ? hpAfter : s.hp);
  if (project && !hpAfter) {
    get("detail").textContent = s.lives || w === "REVIVE"
      ? "This cast uses an extra life"
      : "Fatal hit · This cast ends your run";
    get("detail").classList.add("warning");
  } else {
    get("detail").classList.remove("warning");
  }
  if (gamble && intent) {
    intent.innerHTML = icon("fight") + "Unknown";
    get("detail").textContent = "Risky cast · random multiplier";
  }
  get("cast").disabled = !valid || s.hp <= cost;
  document.querySelectorAll(".tile").forEach((b, k) => {
    let i = order[k],
      pos = pick.indexOf(i);
    b.classList.toggle("picked", pos >= 0);
    b.setAttribute("aria-pressed", pos >= 0);
    if (b.querySelector && kind(s, i) === "Wild") {
      let l = pos >= 0 ? wild[i] : s.hand[i].l;
      b.querySelector(".face").textContent = l;
      b.querySelector(".points").textContent = tileValue(s, i, l);
    }
  });
}
async function cast() {
  if (busy) return;
  if (deadline && Date.now() >= deadline) {
    tick();
    return;
  }
  const prior = quests(s).filter((q) => q.met).length;
  let i = s.i,
    t = strike(s, word(), pick);
  if (!t) return;
  if (t.secret)
    try {
      localStorage.wsSecrets = JSON.stringify([
        ...new Set([...JSON.parse(localStorage.wsSecrets || "[]"), t.word]),
      ]);
    } catch {}
  busy = true;
  s.deadline = 0;
  deadline = 0;
  save();
  let controls = get("controls"),
    hero = get("hero"),
    mob = get("mob");
  controls.inert = true;
  document.querySelectorAll(".forecast").forEach(el => el.remove());
  get("detail").classList.remove("warning");
  get("cast").disabled = true;
  try {
    get("info").textContent = t.id ? titleCase(t.id) : "Casting";
    get("trait").textContent = "";
    await travel(t);
    if (quests(s).filter((q) => q.met).length > prior) {
      ribbon();
      scoreFX.run("enchant");
      get("goals").textContent = "Quest complete · +250";
    }
    let [color, kind] = schools[t.id] || ["#ffce77", "stars"];
    scoreFX.run("hit", t.d, t.killed);
    if (t.id) scoreFX.run(t.id);
    impact(t, kind, color);

    pop("−" + t.d, 71);
    animate(
      mob,
      [{ filter: "brightness(4)" }, { translate: "12% 0" }, { translate: "0" }],
      300,
    );
    hp("enemy", rooms[i][0], t.killed ? 0 : s.enemy, rooms[i][2]);
    get("trait").innerHTML = t.id
      ? badge(t.id) + " · " + ability(t.id)
      : t.word + " · " + t.d + " damage";
    get("info").textContent = t.split
      ? "Split!"
      : t.killed
        ? "Slain!"
        : t.d + " DMG";
    get("detail").textContent =
      t.d +
      " damage · +" +
      t.gold +
      " gold" +
      (t.hazard ? " · Trap −" + t.hazard + " HP" : "") +
      (t.prize ? " · " + t.prize : "");
    if (t.heal) scoreFX.run("heal");
    if (t.heal || t.cost)
      pop(
        t.heal > t.cost ? "+" + (t.heal - t.cost) : "−" + (t.cost - t.heal),
        18,
      );
    if (t.killed) {
      hp("player", "You", s.hp, s.max);
      scoreFX.run(s.end === "lost" ? "loss" : i === 9 ? "victory" : "ko");
      shatter(i);
      animate(
        mob,
        [
          { opacity: 1 },
          { translate: "0 -10%", rotate: "-9deg" },
          { scale: ".14", translate: "0 25%", opacity: 0 },
        ],
        660,
        130,
        "forwards",
      );
      await sleep(calm() ? 250 : 1450);
    } else {
      await sleep(calm() ? 450 : 1050);
      if (t.hit) {
        animate(
          mob,
          [{ left: "77%" }, { left: "38%", offset: 0.54 }, { left: "77%" }],
          480,
        );
        await sleep(calm() ? 0 : 245);
        animate(
          hero,
          [
            { filter: "brightness(4)", translate: "-10% 0" },
            { translate: "0" },
          ],
          340,
        );
        pop("−" + t.hit, 18);
        scoreFX.run("hurt");
        wound(t);
      } else {
        get("trait").textContent = "Counterattack blocked";
        scoreFX.run("block");
        guardHalo();
      }
      hp("player", "You", s.hp, s.max);
      if (s.end === "lost") scoreFX.run("loss");
      await sleep(calm() ? 150 : 735);
    }
  } finally {
    mob.getAnimations().forEach((a) => a.cancel());
    get("fx").replaceChildren();
    controls.inert = false;
    render();
  }
}
function finish() {
  const legacy = s.end === "legacy";
  const summary = legacy ? s.official : resultText(s, get("date").textContent);
  if (s.end === "won") celebrate();
  get("trait").textContent = legacy
    ? "Daily complete"
    : s.end === "won"
      ? s.map[9][0] + " defeated"
      : "The dungeon claims another soul";
  get("controls").innerHTML =
    '<div class="event result"><h2>' +
    (legacy
      ? "Daily complete"
      : s.end === "won"
        ? "Dungeon cleared!"
        : "Run ended") +
    '</h2><div id="receipt"></div><div id="duelResult"></div><div class="revisit"><button id="highlight">Watch best hit</button><button id="recap">Score breakdown</button></div><div id="rank"></div><div class="actions"><button class="cast" id="share" aria-live="polite">Copy result</button><button id="card">Scorecard</button><button id="send" hidden>Share</button></div><button id="replay">Practice · Members only</button><p id="next"></p></div>';
  // Keep the preview compact while retaining the challenge URL in the clipboard and native share.
  get("receipt").textContent = summary
    .split("\n")
    .filter((line) => !line.startsWith("https://"))
    .join("\n");
  if (!legacy && s.log.length) {
    const best = s.log.reduce((a, b) => (a.d >= b.d ? a : b));
    get("trait").textContent =
      "Best hit · " + best.word + " · " + best.d + " DMG";
  }
  if (!s.practice && !legacy && s.official !== summary) {
    s.official = summary;
    save();
  }
  get("recap").onclick = () => openJournal();
  get("highlight").hidden = !s.log.length;
  get("highlight").onclick = bestMoment;
  bindResults(summary);
  rankings();
  tick();
}
function tick() {
  if (!newDayShown && day !== utc() && !modal.open && !busy) {
    show(
      "A new dungeon awaits",
      '<p>Finish your current run or refresh to start today’s dungeon.</p><button class="mainbtn" id="newDay">New dungeon</button>',
    );
    get("newDay").onclick = () => {
      if (onPortal) parent.location.reload();
      else location.reload();
    };
    newDayShown = true;
  }
  if (deadline && !busy && !s.end && !s.pending && monster(s)[5] === 8) {
    let left = Math.ceil((deadline - Date.now()) / 1000);
    get("trait").textContent =
      "Timekeeper · " + Math.max(0, left) + "s to cast";
    if (left <= 0) {
      if (modal.open) modal.close();
      timeout(s);
      s.deadline = 0;
      deadline = 0;
      save();
      scoreFX.run("hurt");
      render();
    }
  }
  if (get("next"))
    get("next").textContent =
      day !== utc()
        ? "A new dungeon is ready. Reload to play."
        : "Next dungeon in " +
          new Date((utc() + 1) * 86400000 - Date.now())
            .toISOString()
            .slice(11, 19);
}
document.addEventListener("keydown", (e) => {
  if (e.ctrlKey || e.altKey || e.metaKey || busy || modal.open || !get("rack"))
    return;
  if (
    e.key === "Enter" &&
    e.target.tagName === "BUTTON" &&
    e.target.matches(":focus-visible") &&
    e.target !== get("cast") &&
    !pick.length
  )
    return;
  if (e.key === "Enter") {
    e.preventDefault();
    if (!e.repeat) cast();
  } else if (e.key === "Backspace") {
    e.preventDefault();
    delete wild[pick.pop()];
    scoreFX.run("undo");
    update();
  } else if (e.key === "Escape") {
    pick = [];
    wild = {};
    update();
  } else if (/^[a-z]$/i.test(e.key)) {
    let letters = rack(s),
      i =
        order.find(
          (x) =>
            !blocked(s).includes(x) &&
            !pick.includes(x) &&
            letters[x] === e.key.toUpperCase(),
        ) ??
        order.find(
          (x) =>
            !blocked(s).includes(x) &&
            !pick.includes(x) &&
            kind(s, x) === "Wild",
        );
    if (i !== undefined) select(i, e.key.toUpperCase());
  }
});
const timer = setInterval(tick, 1000);
async function boot() {
  let saved;
  try {
    saved = JSON.parse(localStorage.getItem(key + "-practice"));
  } catch {}
  if (
    s.end &&
    saved?.practice &&
    saved.day === day &&
    Number.isInteger(saved.seed) &&
    !saved.end
  ) {
    try {
      const response = await fetch(service("practice"), {
        cache: "no-store",
        signal: AbortSignal.timeout(4000),
      });
      if (response.status === 204) {
        const trial = savedRun(saved, true);
        if (trial) s = { ...trial, official: resultText(s, dateLabel(day)) };
      }
    } catch {}
  }
  render();
}
boot();
