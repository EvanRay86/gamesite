// A spoiler-free portrait graphic rendered locally. The card receives totals
// and a boss sprite only, never the player's words, identity or save data.
import { palettes, sprites } from "./art.mjs";

export async function makeScorecard({
  day,
  practice,
  won,
  cleared,
  total,
  casts,
  hit,
  goals,
  boss,
}) {
  const paper = document.createElement("canvas");
  paper.width = 1080;
  paper.height = 1920;
  const ctx = paper.getContext("2d");
  const image = new Image();
  image.src = new URL("./keep.webp", import.meta.url).href;
  await Promise.allSettled([
    image.decode(),
    document.fonts.load("60px Tile"),
    document.fonts.load("60px Body"),
  ]);

  const ivory = "#fff5d8",
    gold = "#ffcf79",
    mint = "#83f3bf";
  const rect = (x, y, w, h, c) => {
    ctx.fillStyle = c;
    ctx.fillRect(x, y, w, h);
  };
  function print(str, y, size, ink = ivory, x = 540, face = "Body", max = 875) {
    ctx.font = size + "px " + face + ", sans-serif";
    ctx.textAlign = "center";
    ctx.fillStyle = ink;
    ctx.fillText(str, x, y, max);
  }
  function shade(y, height, stops) {
    const fade = ctx.createLinearGradient(0, y, 0, y + height);
    for (const [pos, ink] of stops) fade.addColorStop(pos, ink);
    rect(0, y, 1080, height, fade);
  }
  function diamond(cx, cy, r, color) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(Math.PI / 4);
    rect(-r, -r, 2 * r, 2 * r, color);
    ctx.restore();
  }
  function actor(id, x, baseline, maxSide) {
    const rows = sprites[id];
    const width = Math.max(...rows.map((r) => r.length));
    const unit = Math.floor(maxSide / Math.max(width, rows.length));
    const left = Math.round(x - (width * unit) / 2);
    ctx.fillStyle = "#130f19a8";
    ctx.beginPath();
    ctx.ellipse(x, baseline + 3, width * unit * 0.47, 26, 0, 0, 2 * Math.PI);
    ctx.fill();
    rows.forEach((row, y) =>
      Array.from(row).forEach((letter, col) => {
        if (palettes[letter])
          rect(
            left + unit * col,
            baseline - unit * (rows.length - y),
            unit,
            unit,
            palettes[letter],
          );
      }),
    );
  }
  const date = new Date(day * 86400000);
  const stamp = date
    .toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
      timeZone: "UTC",
    })
    .toUpperCase();
  rect(0, 0, 1080, 1920, "#20110d");
  if (image.naturalWidth) {
    const crop = (image.naturalHeight * 1080) / 930;
    ctx.drawImage(
      image,
      (image.naturalWidth - crop) / 2,
      0,
      crop,
      image.naturalHeight,
      0,
      0,
      1080,
      930,
    );
  }
  shade(0, 930, [
    [0, "#120c1d"],
    [0.24, "#170c1ebe"],
    [0.46, "#120c1d22"],
    [0.8, "#200d1716"],
    [1, "#21110e"],
  ]);
  shade(926, 994, [
    [0, "#21110e"],
    [0.58, "#321b10"],
    [1, "#170d0c"],
  ]);
  actor("hero", 271, 795, 283);
  actor("staff", 382, 786, 188);
  actor(boss, 767, 795, 367);

  // Keep critical information away from the top, bottom and right video controls.
  print("WORDSLAY", 274, 125, "#11091a", 540, "Tile");
  print("WORDSLAY", 263, 125, gold, 540, "Tile");
  print(
    (practice ? "PRACTICE" : "DAILY DUNGEON") + "    /    " + stamp,
    343,
    42,
  );
  rect(189, 396, 702, 3, "#ffc46d9a");
  diamond(540, 397, 15, gold);
  print(
    won ? "DUNGEON CLEARED" : "FELL IN ROOM " + (cleared + 1),
    949,
    60,
    won ? mint : "#ffab96",
  );
  const digits = total.toLocaleString("en-US");
  print(digits, 1142, 195, "#100907", 540, "Tile", 840);
  print(digits, 1131, 195, ivory, 540, "Tile", 840);
  print("P O I N T S", 1200, 39, gold);
  for (let j = 0; j < 10; j++) {
    const x = 153 + 79 * j;
    const color = j < cleared ? mint : j === cleared ? "#fa826c" : "#79533a";
    rect(x, 1269, 63, 63, "#130d0c");
    rect(x, 1263, 63, 63, color);
    rect(x + 5, 1268, 53, 5, "#ffffff44");
    if (j < cleared) {
      ctx.strokeStyle = "#164932";
      ctx.lineWidth = 7;
      ctx.beginPath();
      ctx.moveTo(x + 13, 1295);
      ctx.lineTo(x + 26, 1307);
      ctx.lineTo(x + 50, 1280);
      ctx.stroke();
    } else if (j === cleared) {
      print("×", 1312, 50, "#4f1819", x + 31);
    } else rect(x + 9, 1272, 45, 45, "#301c13");
  }
  for (const [x, val, name] of [
    [253, casts, "Casts"],
    [540, hit, "Best hit"],
    [827, goals + "/3", "Quests"],
  ]) {
    print(val, 1451, 74, ivory, x, "Body", 242);
    print(name, 1513, 42, gold, x);
  }
  rect(172, 1583, 736, 3, "#ae7845");
  print(
    practice ? "Wordslay Practice" : "Can you beat my score?",
    1681,
    56,
    mint,
  );
  print("gamesite.app/daily/wordslay", 1758, 43);
  for (const inset of [27, 43]) {
    ctx.strokeStyle = inset === 27 ? "#ecb66a" : "#a97642";
    ctx.lineWidth = inset === 27 ? 6 : 2;
    ctx.strokeRect(inset, inset, 1080 - 2 * inset, 1920 - 2 * inset);
  }
  for (const x of [43, 1037])
    for (const y of [43, 1877]) {
      diamond(x, y, 23, gold);
      diamond(x, y, 12, "#5c331d");
    }
  const blob = await new Promise((resolve, reject) =>
    paper.toBlob(
      (data) =>
        data ? resolve(data) : reject(new Error("PNG export unavailable")),
      "image/png",
    ),
  );
  const filename =
    "Wordslay-" +
    (practice ? "practice-" : "") +
    date.toISOString().slice(0, 10) +
    ".png";
  return { blob, filename };
}
