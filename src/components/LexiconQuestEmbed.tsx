import { readFileSync } from "node:fs";
import { join } from "node:path";

// Give the original Phaser bundle its own document on every visit. This
// remounts the game on client navigation and keeps its CSS out of Daily.
const classic = readFileSync(
  join(process.cwd(), "public/wordslay/index.html"),
  "utf8",
).replace("<head>", '<head><base href="/wordslay/">');

export default function LexiconQuestEmbed() {
  return (
    <iframe
      title="Play Wordslay Classic"
      srcDoc={classic}
      className="mx-auto block aspect-[4/3] w-full max-w-[800px] border-0"
      style={{ touchAction: "none" }}
      allow="clipboard-write; web-share"
    />
  );
}
