const palettes = {
  k: "#100f26",
  d: "#272243",
  w: "#fff7d1",
  y: "#ffd567",
  o: "#da783a",
  b: "#875241",
  r: "#df414a",
  p: "#843050",
  f: "#fa9380",
  s: "#807f9e",
  i: "#bdc5de",
  a: "#6055b9",
  v: "#9a7af5",
  u: "#dfacff",
  t: "#27587b",
  c: "#51cfea",
  l: "#adfffe",
  g: "#21624d",
  m: "#3eab60",
  n: "#94df49",
  h: "#d8ff89",
};
const sprites = {
  hero: [
    "                kkkk",
    "           kkkkkvvvikk",
    "         kkavvvuuvaak",
    "       kkavvvvvaaaak",
    "      kavvvvaaaaadak",
    "     kavvvaaaaaddddk",
    "    kavvaaaakkkkkkkk",
    "    kavaaakkddkkkkdkk",
    "   kaaaakkdkkkkkkkkdk",
    "   kaaakdkkkkkwwkkwwk",
    "  kaaakddkkkkkyykkyyk",
    "  kaadkddkkkkkkkkkkdk",
    "  kadddddkdkkkkkkkdk",
    "   kddkkkkkddddddkk",
    " kkkkkrrrffffrrrrrkk",
    "krffrrpprrrrrrrpppk",
    " krrppkkppppprrkkk",
    " kppkkavaadkoykaavkk",
    " kk kaavvadkydkaakkfk",
    "   kavaadddkydkddkwwk",
    "  kaaadkffkyyykddkkk",
    "  kaaddkbbkbbobbbk",
    " kaaddddkkkaddkavk",
    " kaadddaaadaddkaavk",
    "kaddddaaadddddkdaak",
    "kddkkaadddddddkkddk",
    " kk kkkbokk  kbobkk",
    "     kbbbk   kbbbk",
    "     kkkkk   kkkkk",
  ],
  slime: [
    "          kk      kkkk",
    "        kknnkk  kknhhhk",
    "        kmhnnmkkmnnnnmk",
    "         kkmnmgkmnmmkk",
    "           kkkgmgkkk",
    "         kkkkkgkkkk",
    "       kkmnnhhhhnnnkk",
    "     kkmnhhhhnnnnnnnmkk",
    "    kmnhhwnnnnnnnnnnnnmk",
    "   kmnhwwnnnnnnnnnnhhnnmk",
    "   kmnhwnnnnnnnnnnnhwnnmk",
    "  kmnnnnnnnnnnnnnnnnnnnmmk",
    "  kmnnkkknnnnnnnkkknnnnmmk",
    " kmnnnkwknnnnnnnkwknnnnmmgk",
    " kmnnnkkknnnnnnnkkknnnmmmgk",
    " kmmffnnnnknnnknnnffnmmmmgk",
    "kgmmnnnmmmkkkkkmmmmmmnnmmggk",
    "kgmmmmmmmmmmmmmmmmmmmmmmmggk",
    "kggmmmggmmmmmmmmggmmmmgggggk",
    " kggggggggggggggggggggggggk",
    "  kkkkkkkkkkkkkkkkkkkkkkkk",
  ],
  bat: [
    " kk                         kk",
    " kavkk     k     k       kkvak",
    " kaavukk  kvk   kvk   kkuvaak",
    " kdavvvkk kaakkkavk kkvvvvadk",
    "  kdaavvakavvvvuvvakavvaaadk",
    "  kdpraakkavvvvvvvakkaarppdk",
    "  kdpfrakdkaaaaaaakdkarrfpdk",
    "   kprrkdyykddddkyydkarrpk",
    "    kpkadkwykkkk ywkadkapk",
    "    kk kadkdppppdkdak  kk",
    "       kaadkwrrwkdak",
    "        kdadkkkkadk",
    "         kddaaaddk",
    "          kkdkdkk",
    "           kk kk",
  ],
  bone: [
    "        kkkkkkkkk",
    "      kkiwwwwwwwwkk",
    "     kiwwwwswwwwwwwk",
    "    kiwwwwsswwwwwwwwk",
    "    kiwwwwwwwwwwwwwik",
    "    kikkkkwwwkkkkkwiik",
    "    kikkrykwikyrkkwiik",
    "    kikkkkikikkkkkiiik",
    "     kkiwwkkkwwiwiikk",
    "       kwkwwkwwkikk",
    "       kkkkkkkkkk",
    "    kkkddssssssddkkk",
    "   ksiikddkikddkiwwik",
    "   kssskwikiwikwisssk",
    "    kkkdddkikddddkkk",
    "   kik kwwkiwkiikkik",
    "   kwk kkkkkkkkdkkiik",
    "  kiiikbbbyyybbbkkiiik",
    "  kwwikbbbbybbbbkkiiwk",
    "   kkkkikkkkkkkik kkk",
    "      kwk     kwk",
    "     kiik     kiik",
    "    kwwwk     kwwwk",
    "    kkkkk     kkkkk",
  ],
  cap: [
    "        kkkkkkk",
    "      kkrrffrrrkk",
    "    kkrwwwwrrrrrrkk",
    "   krffwwwwrrrrwwrrk",
    "  krffrrwrrrrrwwwwrrk",
    " krwwrrrrrrrrrrwwrrrpk",
    " krwwwrrrrrrrpprrrwwpk",
    "kprwwrrrppppppppppppppk",
    "kppppppkkkkkkkkkkkkpppk",
    " kkkkkkbwwwwwwwwbbkkkk",
    "      kwwwwwwwwwwbk",
    "      kwkkwwwwkkwbk",
    "     kbwwkkwwkkwwbk",
    "     kbwwwwkkwwwwbk",
    "    kbbyyyyyyyyyybbk",
    "    kbyybbbyybbbbybk",
    "     kbbkkkbbkkkbbk",
    "      kk   kk   kk",
  ],
  wisp: [
    "             kk",
    "       k    klk",
    "       kk   kck    k",
    "       kck kcck   klk",
    "     kkcclklcck  klk",
    "    klccclccctckklck",
    "   klcccttcccctccclk",
    "   kccctdddtttttcck",
    "  kcttdkkkkkddttccck",
    "  kctdkkllkkllkdttck",
    "   ktddkcckkcckdtck",
    "   kctdkkkkkkkdtcck",
    "    kcttdkdddtccck",
    "     kkcttttccccck",
    "       kkcctttttck",
    "        kkcckkkcck",
    "         kck   kk",
    "          k",
  ],
  king: [
    "            ky k",
    "     ky     kyk     yk",
    "     kyyk  koyok  ky yk",
    "  k   koyykoywyokyyo k  k",
    "  kkk koyyyoyryoyyyok kkk",
    "  kmnkkkoooooooooookkknmk",
    "   kmngkkkkkkkkkkkkkgnmk",
    "   kgmnkgmgmmmmmgmgknmgk",
    "    kggmkkgggggggkkmggk",
    "     kggkyykkkkkyykggk",
    "      kggkrrykyrrkggk",
    "   kkkkggkkkkkkkkkggkkkk",
    "  kmnggggkwkwkwkwkggggnmk",
    " knnmmgggkkkwkwkkkgggmmnnk",
    "kmgggkkgggkkkkkkkgggkkgggmk",
    "kgkkgggkkgmmnmnmmgkkgggkkgk",
    " k kgmmggkkmnnnmkgggmmgk k",
    "   kmggkkggkny nkggkkggmk",
    "  kggmk kggkyrykggk kmggk",
    " kmmggk  kggkykggk  kggmmk",
    " kgggk  kgmmgggmmgk  kgggk",
    " kkgkk kgggggggggggk kkgkk",
    "   k  kgmgkkgggkkgmgk  k",
    "     kgmgk  kkk  kgmgk",
    "    kggggk       kggggk",
    "   kgggggk       kgggggk",
    "   kkkkkkk       kkkkkkk",
  ],
  staff: [
    "   k",
    "  klk",
    " klwck",
    " klcck",
    "  ktk",
    " kyoyk",
    "  kok",
    "  kbk",
    "  kbk",
    "  kbk",
    "  kbk",
    "  kbk",
    "  kbk",
    "  kbk",
    "  kbk",
    "  kbk",
    "  kbk",
    "  kbk",
    "  kbk",
  ],
};
function sprite(id) {
  let rows = sprites[id],
    w = Math.max(...rows.map((x) => x.length)),
    out = "";
  rows.forEach((row, y) => {
    for (let x = 0; x < row.length; ) {
      let c = row[x],
        k = x++;
      while (row[x] === c) x++;
      if (palettes[c])
        out +=
          '<path fill="' +
          palettes[c] +
          '" d="M' +
          k +
          " " +
          y +
          "h" +
          (x - k) +
          "v1H" +
          k +
          'Z"/>';
    }
  });
  return (
    '<svg aria-hidden="true" viewBox="0 0 ' +
    w +
    " " +
    rows.length +
    '" shape-rendering="crispEdges">' +
    out +
    "</svg>"
  );
}
const paths = {
  fight:
    "M3 3l4 1 13 13-3 3L4 7Z M14 19l5-5M18 18l4 4M4 20l6-6M3 16l5 5M14 8l4-4 3-1-1 4-4 4",
  chest:
    "M3 10V8q0-4 4-4h10q4 0 4 4v12H3ZM3 11h7m4 0h7M10 10h4v4h-4zM7 5v5m10-5v5",
  forge: "M3 7h18l-5 7H6ZM10 14v3l-4 3h13l-5-3v-3M6 4h11",
  well: "M12 2Q7 9 5 13a7 7 0 1 0 14 0Q17 9 12 2ZM9 15q0 2 2 2",
  shrine: "M12 2l7 9-7 8-7-8ZM3 21h18M12 7v6",
  boss: "M5 15l-3-10 6 5 4-7 4 7 6-5-3 10ZM6 19h12",
  sound: "M3 9h4l5-5v16l-5-5H3ZM16 8q4 4 0 8M19 5q7 7 0 14",
  mute: "M3 9h4l5-5v16l-5-5H3ZM16 9l6 6m0-6-6 6",
  help: "M9 9a3 3 0 1 1 5 2l-2 2v1M12 17v.2M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0",
  shuffle:
    "M3 6h2c6 0 7 12 13 12h3m-3-3 3 3-3 3M3 18h2q2 0 4-3m6-8 2-1h4m-3-3 3 3-3 3",
  swap: "M20 10A8 8 0 0 0 6 6L3 9m0-5v5h5m-4 5a8 8 0 0 0 14 4l3-3m0 5v-5h-5",
  back: "M9 5h12v14H9l-7-7ZM12 9l6 6m0-6-6 6",
  close: "M6 6l12 12M6 18 18 6",
  heart: "M12 21 2 11V6l3-3h4l3 3 3-3h4l3 3v5Z",
  star: "M12 2l3 7 7 3-7 3-3 7-3-7-7-3 7-3Z",
  fire: "M10 2q0 6-4 10a7 7 0 1 0 12-3l-2 3q0-6-6-10Z",
  leaf: "M4 18Q0 4 21 3q-2 20-17 15Zm-2 4L15 9",
  gem: "M2 9l5-6h10l5 6-10 12ZM2 9h20m-14 0 4 12 4-12-4-6Z",
  check: "M4 13l5 5L20 6",
  bolt: "M14 2 4 14h7l-1 8 10-12h-7Z",
  bag: "M8 8l-2-5h12l-2 5M8 8h8q12 13 0 13H8Q-4 21 8 8ZM12 8v5",
};
function icon(id) {
  return (
    '<svg aria-hidden="true" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" fill="' +
    (["heart", "bolt"].includes(id) ? "currentColor" : "none") +
    '"><path d="' +
    paths[id] +
    '"/></svg>'
  );
}
// Original pixel silhouettes reflected around the center line.
function reflect(lines) {
  return lines
    .split("/")
    .map((a) => a.padEnd(10, "."))
    .map((a) => a + [...a].reverse().join(""));
}
sprites.goblin = reflect(
  ".......kkk/......kggm/k....kgnnn/knk.kgnnhh/.knkgnnnnn/.kggkknnnn/..kgnwkkgn/...kgwykgn/....kgnnnn/.....kwwkk/....kbgwww/...kgbbyoo/..kggkbbbo/..kngkrrry/...kkkbbbd/.....kggkk/....kbbbk",
);
sprites.clock = reflect(
  "........kk/.......kyo/....kkkkyy/...kyoyyyy/..kyykkooo/.kookwwwww/.kykwwwkww/kyokwwwkkw/koykwwwwkw/kyykwwwwwk/kookwwwwww/.kyokwwwww/.kooykkwww/..kkyooyyy/...kdkkooo/..kybk.kkk/.koobk",
);
sprites.librarian = reflect(
  ".......kkk/.....kkwww/....kwiiii/...kwidddd/...kwwdkdd/...kiikkkk/...kikccck/...kwkllck/....kdkkkk/..kkkwwiii/.krrrkkwww/kowwwwwkkw/krprrrrrrk/krrryyyrrk/.kyrroorrk/..kkrrrrrk/....kkkrrk/......kbbb",
);
sprites.mimic = reflect(
  "....kkkkkk/...koyyyyo/..kybbbbyy/..kokkkkky/..kyrrykky/..koyrrryy/..kkkkkkkk/...kwkwkwk/....kddddd/..kkkprrrr/.kywwwkwkw/.koybyyyyy/.kybbbykkk/.kobbbykyy/.kybbbykkk/.kyyyyyyyy/..kkbkkkbb/..kbbbk.kk",
);
sprites.mirror = reflect(
  "k.......kk/kk.....kyy/kak...kyol/.kak.kycll/.kvkkocllc/..kkycclcc/..kyccllct/..kocllctd/.kycllctkk/.koclctddr/..kyctddkk/..kockwkkd/...kyckwwk/..kvkycttt/.kvakkyocc/.kk...kkyo/........kk",
);
sprites.witch = reflect(
  ".........k/........kc/.......kll/.......kcc/......ktlc/.....ktlcc/..kkkccccy/.kltllllly/kttccccccc/..kkkddddd/...kcdllkd/...kcdcckd/..klcddddd/.klcttkkkc/.kctkclllc/kcckktlccy/.kkktlcctt/..ktlccctt/.ktttttttt",
);
sprites.dragon = reflect(
  "k......kkk/kpk...krro/krrk.kroof/.krrkkrrrr/.krpkrkyyk/.krpkrwwkk/krrkkrrooo/krk.krkkwk/kk..kprrrr/...kroryyo/..krkrrooy/.kk.kprrrr/....kkrrkk/...koook",
);

// Three separate heads sit on one coiled body.
sprites.hydra = (() => {
  const rows = Array.from({ length: 29 }, () => Array(38).fill(" "));
  const paint = (ox, oy, art) =>
    art.forEach((v, j) =>
      [...v].forEach((l, i) => {
        if (l !== ".") rows[oy + j][ox + i] = l;
      }),
    );
  paint(5, 10, [
    "kkk........kkk........kkk",
    "kvgk......kgngk......kgvk",
    "kvmk......kgmgk......kmvk",
    "kgmgk.....kgngk.....kgmgk",
    "kgmngk....kgmgk....kgnmgk",
    "kgnmmgk...kgngk...kgmmngk",
    ".kgmnmgk..kgmgk..kgmnmgk",
    "..kggmmgkkmmnmkkgmmggggk",
    "...kkgmnnnnnnnnnnnmmgkk",
    ".....kkgmmgggyggmmgkk",
    ".....kknmggyoyoggmmkk",
    "....kgmnggyyyyyggnmggk",
    "....kgmgkkgooogkkgmmgkkk",
    "...knnmgkkgyyygkkgmmmnngk",
    "...kgmmnnngooognnngggmmgk",
    "..kgngggmmggggggmmnnnngk",
    "..kggk.kkggmmmmmmggggkk",
    "..kkk....kkkkkkkkkkkk",
  ]);
  const head = [
    ".kk.....kk.",
    ".kvkkkkkvk.",
    "kkgumhmugkk",
    "kgmnnhnnmgk",
    "kggknnnkggk",
    "kgwykgkywgk",
    ".kmgmmmgnk.",
    "..kgmmmgk..",
    "..kwkkkwk..",
    "..kprrrpk..",
    "...kkkkk...",
  ];
  paint(0, 5, head);
  paint(13, 0, head);
  paint(24, 5, head);
  return rows.map((r) => r.join(""));
})();
sprites.oracle = reflect(
  ".....kk.../.....kyk../..kk.koykk/.kiikkyyyo/.kksikooyy/kiskdiisoy/kiadkdsiii/ksadkkdddk/kkkdikkkkv/.kkiiakvvv/..kadakvuw/..kkdaakvv/.kiikddkkk/kiiksiddii/kssksadkso/kkkaaaakyy/kikkdkkkyo/kiskaakkdk/ksakkivkid/kkakdsakds/.kkkddkkaa/..k.kk.kkd/........kk",
);
paths.journal =
  "M5 3h14v18H5q-3 0-3-3V6q0-3 3-3ZM5 3v14M2 18q0-2 3-2h14M12 6l1 2 2 1-2 1-1 2-1-2-2-1 2-1Z";
paths.link =
  "M10 7l3-3a5 5 0 0 1 7 7l-3 3M14 17l-3 3a5 5 0 0 1-7-7l3-3M8 16l8-8";
paths.flag = "M5 22V3q4-3 8 0t8 0v10q-4 3-8 0t-8 0";
paths.speed = "M3 7l6 5-6 5M11 7l6 5-6 5M21 6v12";

export { sprite, icon, sprites, palettes };
