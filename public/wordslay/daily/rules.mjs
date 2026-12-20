import { lexicon } from "./words.mjs";
const categories = {
  fire: [
    "FIRE",
    "BLAZE",
    "EMBER",
    "FLAME",
    "SCORCH",
    "IGNITE",
    "ASH",
    "CHAR",
    "BURN",
    "INFERNO",
    "SMOLDER",
    "SEAR",
    "TORCH",
    "PYRE",
    "FURNACE",
    "MOLTEN",
    "LAVA",
    "MAGMA",
    "KINDLE",
    "FLARE",
    "HEAT",
    "WARM",
    "HOT",
    "SINGE",
    "ABLAZE",
    "ARSON",
    "CINDER",
    "COMBUST",
    "FIERY",
    "FORGE",
    "HEARTH",
    "HEATED",
    "IGNITION",
    "SCORCHED",
    "SMELT",
    "VOLCANIC",
    "ERUPTION",
    "CHARRED",
  ],
  ice: [
    "ICE",
    "FROST",
    "CHILL",
    "FREEZE",
    "GLACIER",
    "SLEET",
    "COLD",
    "FROZEN",
    "FRIGID",
    "SHIVER",
    "NUMB",
    "WINTER",
    "BLIZZARD",
    "FLURRY",
    "ICICLE",
    "TUNDRA",
    "POLAR",
    "ARCTIC",
    "HAIL",
    "SNOW",
    "COOL",
    "FROSTY",
    "THAW",
    "GELID",
    "GLACIAL",
    "FROSTED",
    "CHILLED",
    "CHILLY",
    "FREEZING",
    "WINTRY",
    "SNOWY",
    "ICEBERG",
    "ICED",
  ],
  lightning: [
    "BOLT",
    "SHOCK",
    "SPARK",
    "ZAP",
    "STORM",
    "JOLT",
    "FLASH",
    "THUNDER",
    "VOLTAGE",
    "STATIC",
    "CHARGE",
    "SURGE",
    "ELECTRIC",
    "VOLT",
    "WATT",
    "ARC",
    "PLASMA",
    "CURRENT",
    "CHARGED",
    "SPARKED",
    "JOLTED",
    "SHOCKED",
    "STORMY",
  ],
  earth: [
    "STONE",
    "BOULDER",
    "QUAKE",
    "CRAG",
    "SLATE",
    "GRANITE",
    "RUBBLE",
    "ROCK",
    "GRAVEL",
    "PEBBLE",
    "CLIFF",
    "RIDGE",
    "SAND",
    "DIRT",
    "BEDROCK",
    "BASALT",
    "MARBLE",
    "QUARRY",
    "TREMOR",
    "SEISMIC",
    "TERRA",
    "GEODE",
    "FOSSIL",
    "MINERAL",
    "STONY",
    "ROCKY",
    "EARTHY",
    "QUAKING",
  ],
  water: [
    "WAVE",
    "TIDE",
    "RIVER",
    "FLOOD",
    "MIST",
    "RAIN",
    "OCEAN",
    "SPLASH",
    "STREAM",
    "POOL",
    "LAKE",
    "SEA",
    "DRIP",
    "SOAK",
    "DROWN",
    "DELUGE",
    "TORRENT",
    "PUDDLE",
    "CREEK",
    "MARSH",
    "SPRING",
    "SURF",
    "TIDAL",
    "AQUA",
    "RINSE",
    "WASH",
    "WET",
    "RAINY",
    "WATERY",
    "FLOODED",
    "MISTY",
    "OCEANIC",
  ],
  wind: [
    "GUST",
    "GALE",
    "BREEZE",
    "ZEPHYR",
    "SQUALL",
    "WIND",
    "DRAFT",
    "BLOW",
    "WHIRL",
    "CYCLONE",
    "TORNADO",
    "TYPHOON",
    "GUST",
    "WAFT",
    "WHISPER",
    "BLUSTERY",
    "GUSTY",
    "WINDY",
    "TEMPEST",
    "VORTEX",
    "DRIFT",
    "FLAP",
    "SWIRL",
    "AIRY",
    "BREEZY",
  ],
  shadow: [
    "SHADE",
    "GLOOM",
    "DUSK",
    "MURK",
    "VEIL",
    "NIGHT",
    "RAVEN",
    "SHADOW",
    "DARK",
    "DARKNESS",
    "MIDNIGHT",
    "ECLIPSE",
    "UMBRA",
    "SHROUD",
    "CLOAK",
    "STEALTH",
    "LURK",
    "SKULK",
    "PHANTOM",
    "WRAITH",
    "SPECTER",
    "HAUNT",
    "GRIM",
    "NOIR",
    "OBSIDIAN",
    "ONYX",
    "SOMBER",
    "DIM",
    "MURKY",
    "GLOOMY",
    "SHADOWY",
    "DUSKY",
    "VEILED",
    "CLOAKED",
  ],
  holy: [
    "GLOW",
    "DAWN",
    "HALO",
    "GRACE",
    "BLESS",
    "PURE",
    "RADIANT",
    "HOLY",
    "DIVINE",
    "SACRED",
    "LIGHT",
    "BRIGHT",
    "SHINE",
    "BEACON",
    "GLORY",
    "ANGEL",
    "VIRTUE",
    "DEVOUT",
    "PRAYER",
    "AURA",
    "LUMINOUS",
    "GLEAM",
    "BLESSED",
    "PURIFY",
    "SMITE",
    "CLEANSE",
    "HALLOWED",
    "SANCTIFY",
    "GLOWING",
    "SHINING",
  ],
  cursed: [
    "HEX",
    "BANE",
    "DOOM",
    "WOE",
    "PLAGUE",
    "BLIGHT",
    "DREAD",
    "CURSE",
    "WRATH",
    "RUIN",
    "SCOURGE",
    "TORMENT",
    "MALICE",
    "VENOM",
    "TOXIC",
    "WICKED",
    "VILE",
    "SINISTER",
    "FORSAKEN",
    "ACCURSED",
    "DOOMED",
    "BLIGHTED",
    "PLAGUED",
    "DREADFUL",
    "RUINOUS",
    "HEXED",
    "CURSED",
  ],
  sacred: [
    "VOW",
    "OATH",
    "RITE",
    "PSALM",
    "RELIC",
    "SHRINE",
    "RITUAL",
    "TEMPLE",
    "ALTAR",
    "SANCTUM",
    "CREED",
    "MANTRA",
    "COVENANT",
    "HYMN",
    "CANON",
    "PIETY",
    "PILGRIM",
    "DEVOTION",
    "ORDAINED",
    "REVERENT",
  ],
  strike: [
    "HIT",
    "STAB",
    "SLASH",
    "CHOP",
    "SMASH",
    "CRUSH",
    "CLEAVE",
    "STRIKE",
    "SWING",
    "HACK",
    "PUNCH",
    "KICK",
    "SLAM",
    "MAUL",
    "PUMMEL",
    "BATTER",
    "WALLOP",
    "CLOBBER",
    "THRASH",
    "SMITE",
    "SLAY",
    "KILL",
    "REND",
    "GORE",
    "IMPALE",
    "PIERCE",
    "LUNGE",
    "THRUST",
    "JAB",
    "SWIPE",
    "WHACK",
    "BASH",
    "BLUDGEON",
  ],
  defense: [
    "GUARD",
    "BLOCK",
    "PARRY",
    "WARD",
    "SHIELD",
    "DEFEND",
    "BRACE",
    "ARMOR",
    "COVER",
    "DEFLECT",
    "RESIST",
    "ENDURE",
    "FORTIFY",
    "PROTECT",
    "BULWARK",
    "SHELTER",
    "BUNKER",
    "GUARDED",
    "SHIELDED",
    "DEFENDED",
    "BRACED",
    "WARDEN",
  ],
  movement: [
    "DASH",
    "LEAP",
    "STEP",
    "FLEE",
    "RUN",
    "SLIDE",
    "VAULT",
    "DODGE",
    "ROLL",
    "SPRINT",
    "CHARGE",
    "RUSH",
    "LURCH",
    "BOLT",
    "DIVE",
    "EVADE",
    "ESCAPE",
    "DUCK",
    "SIDESTEP",
    "TUMBLE",
    "SWIFT",
    "AGILE",
    "NIMBLE",
    "QUICK",
    "DASHED",
    "LEAPED",
  ],
  command: [
    "YELL",
    "ROAR",
    "SHOUT",
    "BARK",
    "CRY",
    "HOWL",
    "BELLOW",
    "SCREAM",
    "COMMAND",
    "ORDER",
    "TAUNT",
    "MOCK",
    "JEER",
    "RALLY",
    "INSPIRE",
    "DEMAND",
    "DECREE",
    "PROCLAIM",
    "DECLARE",
    "FRIGHTEN",
    "TERRIFY",
    "SHRIEK",
    "WAIL",
    "SHOUTED",
    "ROARED",
    "BELLOWED",
    "SCREAMED",
  ],
  wound: [
    "GASH",
    "CUT",
    "RIP",
    "TEAR",
    "SCAR",
    "MAIM",
    "WOUND",
    "BLEED",
    "GORY",
    "GORE",
    "LACERATE",
    "SLICE",
    "GOUGE",
    "NICK",
    "SEVER",
    "MANGLE",
    "FLAY",
    "HACK",
    "BLOODY",
    "BLEEDING",
    "SCARRED",
    "WOUNDED",
    "GASHED",
    "MUTILATE",
    "BUTCHER",
  ],
  bone: [
    "SKULL",
    "RIB",
    "SPINE",
    "BONE",
    "MARROW",
    "SKELETON",
    "FEMUR",
    "TIBIA",
    "PELVIS",
    "STERNUM",
    "SKELETAL",
    "OSSIFY",
    "FRACTURE",
    "SPLINT",
    "CALCIUM",
    "CRANIUM",
    "JAWBONE",
    "RIBCAGE",
    "BONY",
  ],
  beast: [
    "WOLF",
    "BEAR",
    "FANG",
    "CLAW",
    "MAUL",
    "PROWL",
    "BEAST",
    "FERAL",
    "SAVAGE",
    "WILD",
    "PRIMAL",
    "HUNT",
    "PREDATOR",
    "PREY",
    "PACK",
    "HOWL",
    "GROWL",
    "SNARL",
    "BITE",
    "LUNGE",
    "STALK",
    "POUNCE",
    "LION",
    "TIGER",
    "HAWK",
    "EAGLE",
    "VIPER",
    "COBRA",
    "PANTHER",
    "RAPTOR",
    "BESTIAL",
    "UNTAMED",
  ],
  arcane: [
    "RUNE",
    "SIGIL",
    "GLYPH",
    "ARCANE",
    "MYSTIC",
    "SPELL",
    "SORCERY",
    "WIZARD",
    "MAGE",
    "ENCHANT",
    "CONJURE",
    "INVOKE",
    "ALCHEMY",
    "ELDRITCH",
    "OCCULT",
    "GRIMOIRE",
    "WARLOCK",
    "WITCH",
    "RITUAL",
    "MYSTICAL",
    "MAGICAL",
    "RUNIC",
    "CONJURED",
  ],
  time: [
    "HOUR",
    "ERA",
    "AGE",
    "WHEN",
    "NOW",
    "PAST",
    "TIME",
    "CLOCK",
    "MOMENT",
    "EPOCH",
    "EON",
    "DAWN",
    "DUSK",
    "YEAR",
    "DECADE",
    "CENTURY",
    "ETERNAL",
    "ANCIENT",
    "FUTURE",
    "TEMPORAL",
    "CHRONOS",
    "REWIND",
    "UNDO",
    "TIMELESS",
    "AGED",
    "TIMED",
  ],
  void: [
    "VOID",
    "NULL",
    "EMPTY",
    "GAP",
    "ABYSS",
    "HOLLOW",
    "NOTHING",
    "ZERO",
    "BLANK",
    "VACUUM",
    "OBLIVION",
    "NETHER",
    "BANISH",
    "EXILE",
    "ERASE",
    "VANISH",
    "PURGE",
    "EXPUNGE",
    "NULLIFY",
    "EMPTIED",
    "VOIDED",
    "ABYSSAL",
    "HOLLOWED",
  ],
  food: [
    "BREAD",
    "SOUP",
    "STEW",
    "CAKE",
    "MEAT",
    "FEAST",
    "BURGER",
    "PIZZA",
    "PASTA",
    "RICE",
    "FISH",
    "CORN",
    "APPLE",
    "GRAPE",
    "PEACH",
    "PLUM",
    "BEAN",
    "TOAST",
    "ROAST",
    "BAKE",
    "COOK",
    "FRIES",
    "TACO",
    "WRAP",
    "PIE",
    "HAM",
    "EGG",
    "NUT",
    "JAM",
    "ALE",
    "TEA",
    "BACON",
    "CHEESE",
    "SALAD",
    "WAFFLE",
    "PANCAKE",
    "MUFFIN",
    "COOKIE",
    "BISCUIT",
    "GRAVY",
    "BROTH",
    "SUSHI",
    "RAMEN",
    "CURRY",
    "KEBAB",
    "STEAK",
  ],
  royal: [
    "KING",
    "CROWN",
    "REGAL",
    "NOBLE",
    "DUKE",
    "REIGN",
    "QUEEN",
    "PRINCE",
    "THRONE",
    "ROYAL",
    "EMPEROR",
    "LORD",
    "KNIGHT",
    "BARON",
    "COUNT",
    "EARL",
    "MONARCH",
    "DYNASTY",
    "PALACE",
    "CASTLE",
    "EMPIRE",
    "REALM",
    "MAJESTIC",
    "IMPERIAL",
    "CROWNED",
    "RULING",
  ],
  onomatopoeia: [
    "BOOM",
    "BANG",
    "CRASH",
    "POW",
    "ZAP",
    "WHAM",
    "CRACK",
    "SNAP",
    "POP",
    "BUZZ",
    "HISS",
    "SIZZLE",
    "THUD",
    "CLANG",
    "CLAP",
    "SLAP",
    "WHACK",
    "SMACK",
    "SPLASH",
    "SWOOSH",
    "WHOOSH",
    "THUMP",
    "CRUNCH",
    "CLICK",
    "CLUNK",
    "DING",
    "RING",
    "PING",
    "BONK",
    "KABOOM",
    "SPLAT",
    "CRACKLE",
    "RUMBLE",
  ],
  insult: [
    "FOOL",
    "OAF",
    "BRUTE",
    "SCUM",
    "KNAVE",
    "IDIOT",
    "DOLT",
    "DUNCE",
    "LOUT",
    "SWINE",
    "WRETCH",
    "COWARD",
    "ROGUE",
    "FIEND",
    "PEST",
    "RAT",
    "SLUG",
    "WORM",
    "TOAD",
    "CREEP",
    "CHUMP",
    "DWEEB",
    "CLOD",
    "NINNY",
    "BUFFOON",
    "RASCAL",
    "VILLAIN",
  ],
  slang: [
    "RIZZ",
    "GYATT",
    "YEET",
    "SLAY",
    "VIBE",
    "SUS",
    "CAP",
    "LIT",
    "FLEX",
    "DRIP",
    "BASED",
    "MID",
    "RATIO",
    "SIGMA",
    "ALPHA",
    "BETA",
    "COPE",
    "SIMP",
    "GOAT",
    "BUSSIN",
    "SHEESH",
    "FANUM",
    "SKIBIDI",
    "OHIO",
    "BRUH",
    "FAM",
    "BRO",
    "SIS",
    "BESTIE",
    "ICONIC",
    "SAVAGE",
    "STAN",
    "LOWKEY",
    "HIGHKEY",
    "DELULU",
    "SNATCHED",
    "PERIODT",
    "BET",
    "CRINGE",
    "BOOMER",
    "KAREN",
    "CHAD",
    "THICC",
    "CLOUT",
    "WOKE",
    "GHOST",
    "CATFISH",
    "SHIP",
    "TEA",
    "SHADE",
    "SALTY",
    "EXTRA",
    "BASIC",
    "CLUTCH",
    "NOOB",
    "SWAG",
    "DANK",
    "CHEUGY",
  ],
  profanity: [
    "DAMN",
    "HELL",
    "ASS",
    "CRAP",
    "SHIT",
    "FUCK",
    "BITCH",
    "BASTARD",
    "DICK",
    "PISS",
    "SLUT",
    "WHORE",
    "COCK",
    "TITS",
    "BOOB",
    "BOOBS",
    "ARSE",
    "WANK",
    "TWAT",
    "BOLLOCKS",
    "BUGGER",
    "FECK",
    "BLOODY",
    "CUNT",
    "PRICK",
    "KNOB",
    "GIT",
    "SOD",
    "TURD",
    "SKANK",
    "HOE",
    "SMUT",
    "FILTH",
    "PERV",
    "LEWD",
    "CRUDE",
    "CRASS",
    "RUDE",
    "VULGAR",
    "PROFANE",
    "OBSCENE",
  ],
};
// Each school defines its tint, impact style, flat damage, recovery and guard.
const schools = {
  fire: ["#ff8646", "flame", 6, 0, 0, "Melts armor"],
  ice: ["#80edff", "frost", 2, 0, 0, "Freeze the counterattack"],
  lightning: ["#fff165", "bolt", 8, 0, 0, "Pierce armor"],
  earth: ["#dda879", "rock", 2, 0, 0, "Block 40% of damage dealt"],
  water: ["#67caff", "wave", 0, 8, 0],
  wind: ["#83ffca", "gust", 2, 0, 0, "Refresh redraw"],
  shadow: ["#d398ff", "drain", 2, 0, 0, "Drain 30% of damage dealt"],
  holy: ["#ffe393", "halo", 2, 5, 0],
  cursed: ["#ff6597", "curse", 14, 0, 0, "Costs 3 HP"],
  sacred: ["#fefbc0", "halo", 0, 4, 5],
  strike: ["#ffb156", "slash", 9, 0, 0],
  defense: ["#97c3ff", "ward", 0, 0, 10],
  movement: ["#84ffc8", "gust", 1, 0, 7],
  command: ["#ffda66", "ring", 4, 0, 4],
  wound: ["#ff7374", "slash", 5, 3, 0],
  bone: ["#fff3cf", "bone", 3, 0, 0, "Pierce armor · +30% vs undead"],
  beast: ["#ff9d71", "claw", 6, 0, 2],
  arcane: ["#d6a4ff", "stars", 10, 0, 0],
  time: ["#a7ffe6", "clock", 0, 0, 0, "Stop the counterattack"],
  void: ["#c994fa", "void", 4, 0, 0, "Pierce armor"],
  food: ["#a7f480", "heal", 0, 10, 0],
  royal: ["#ffda67", "stars", 5, 0, 5],
  onomatopoeia: ["#ffb653", "boom", 8, 0, 0],
  insult: ["#ff91ce", "curse", 2, 0, 6],
  slang: ["#6afee7", "ring", 3, 0, 0, "Refresh redraw"],
  profanity: ["#ff7399", "boom", 7, 0, 2],
};
const schoolNames = Object.keys(schools),
  schoolOf = new Map();
for (let id of schoolNames)
  for (let w of categories[id]) {
    if (!schoolOf.has(w)) schoolOf.set(w, id);
    lexicon.add(w);
  }
const titleCase = (id) =>
  id === "onomatopoeia" ? "Boom" : id[0].toUpperCase() + id.slice(1);
function ability(id) {
  let [, , d, h, b, extra] = schools[id];
  return [d && "+" + d + " damage", h && "Heal " + h, b && "Block " + b, extra]
    .filter(Boolean)
    .join(" · ");
}
function fits(letters, w) {
  let hand = [...letters];
  for (let x of w) {
    let i = hand.indexOf(x);
    if (i < 0) return false;
    hand.splice(i, 1);
  }
  return true;
}
const runes = {
  ruby: ["Ruby", "fire", 4, 0, 0, "+4 attack"],
  jade: ["Jade", "heart", 1, 2, 0, "+1 attack · heal 2"],
  frost: ["Frost", "gem", 1, 0, 3, "+1 attack · block 3"],
};
function base(l) {
  return /[AEIOULNRST]/.test(l)
    ? 2
    : /[DG]/.test(l)
      ? 3
      : /[BCMP]/.test(l)
        ? 4
        : /[FHVWY]/.test(l)
          ? 5
          : /[K]/.test(l)
            ? 6
            : 8;
}
function points(s, l) {
  return base(l) + (runes[s.upgrades?.[l]]?.[2] || 0);
}
function nextLetters(s) {
  const all = [...new Set(rack(s))],
    fresh = all.filter((l) => !s.upgrades[l]);
  return fresh.length ? fresh : all;
}

const pool =
  "TREASOND FIRELAND MISTROAD PAINTERS STONEBAR CRYSTALE HEARTING PLANETSO WANDERST SPEARING POTIONER CRESTING THUNDERS HUNTEDAR ROASTING STARMINE BREAKOUT GHOSTEAR RINGCAST CLOVERST MASTERLY TRAINERS BEASTING TRICKLES SPARKING TREASURE CREATION THORNIER REACTION MOUNTERS FROSTING MANTLERS STREAMON READINGS FIGHTERS DELIGHTS WHISTLER BURNIEST BLOOMERS GARDENST METEORSA FLAMESTR MONSTERS PAINTERY CLOISTER ROASTERD CRADLING SPIDERST ARTISANS RETAILED PLEASING TEARDROP FORTUNES SOURCING RAVENIST DREAMING DRAGONET EARTHSON RELEASED THRONEAS SHATTERS SPRINTER HARVESTS TAILORED MUSHROOM DAGGERSA CHARMING EMPERORS FLOATING BEARINGS CRAWLING HARMONIE BRIGHTEN CREATURE WEATHERS LANTERNS WARRIORS GATHERED MYSTICAL HEALINGS FATHOMER WARDINGS PLANTERS WATCHERS CAPTAINS TENSIONS PRISONER TREMBLES STRANGER GRINDERS CARDINAL MAGISTER CASTLERS WITCHERS SENTRIES SHADOWED SPELLING SCRIBEST STALKERS".split(
    " ",
  );
function shuffle(a, seed) {
  a = a.slice();
  for (let i = a.length - 1; i; i--) {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    let j = Math.floor((seed / 4294967296) * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
const values = [0, 0, 0, 0, 2, 6, 12, 20, 30, 42, 56, 72, 90];
const foes = [
  ["Letter Goblin", "Steals one tile per turn, down to six.", "goblin"],
  ["Ice Witch", "Freezes two tiles. Fire or three casts thaw them.", "witch"],
  ["Mimic", "Adds a quarter of your last hit to its attack.", "mimic"],
  ["Librarian", "Bans a different letter each turn.", "librarian"],
  ["Moss Slime", "Splits into two smaller slimes on defeat.", "slime"],
  ["Vampire", "Heals 4 per vowel if it survives.", "bat"],
  ["Mirror Demon", "Palindromes deal five times damage.", "mirror"],
  ["The Censor", "Locks two letters each turn.", "bone"],
  ["Timekeeper", "30 seconds per cast or take a hit.", "clock"],
  ["Mad Alchemist", "Changes letter values each turn.", "cap"],
  ["Thorn King", "Gains 3 attack each turn.", "king"],
  ["Vault Guardian", "Win a rare relic.", "wisp"],
  [
    "Cinder Drake",
    "Every third hit burns. Cast 5+ letters to douse it.",
    "dragon",
  ],
  ["Iron Oracle", "Break 12 armor with a link or 6+ letters.", "oracle"],
  [
    "Night Hydra",
    "Repeating a letter in one word cuts its attack in half.",
    "hydra",
  ],
];
// All special rooms, quests and bosses use the run seed. No server-side randomness in a daily.
const bossIds = [10, 12, 13, 14];
function bossOf(s) {
  return bossIds[
    (((s.seed ?? s.day) % bossIds.length) + bossIds.length) % bossIds.length
  ];
}
const relics = {
  "Vowel Vampire": "Heal 2 per vowel.",
  "Stuttering Skull": "Repeated letters score triple.",
  "The Minimalist": "Three-letter words deal 4× damage.",
  "Loaded Dice": "Each letter has a 15% chance to double.",
  "Glass Cannon": "Double damage. Halve maximum HP.",
  "Pocket Dictionary": "+10% damage per different word length used.",
  "Echo Chamber": "Repeat the previous spell effect.",
  "Alphabet Soup": "Each letter gains +2 after its first use.",
  "Unfinished Business": "Carry over excess damage to the next enemy.",
  "Midas Touch": "Turn a plain tile to gold every turn.",
  Ember: "+6 damage.",
  Quill: "+12 damage at five or more letters.",
  Fang: "Heal 4 per cast.",
  Hammer: "+10 damage for three or four letters.",
  Prism: "Double your first hit in each fight.",
  Echo: "+4 per vowel.",
  Moonstone: "Take 4 less damage.",
  "Silver Thread": "+5 damage on linked words.",
  "Briar Heart": "Heal 4 HP with each link.",
  Stillwater: "Guard 5 HP on words of five letters or more.",
  "Devil’s Bargain": "Deal 50% more damage. Enemies hit twice as hard.",
};
const kinds = {
  Wild: ["✦", "Choose any letter."],
  Bomb: ["✹", "Use in three casts or lose 8 HP."],
  Diamond: ["♦", "Multiply damage by 1.5."],
  Blood: ["♥", "12 base damage. Costs 3 HP."],
  Ghost: ["♧", "Stays after you cast."],
  Lightning: ["ϟ", "Scores unused neighbors."],
  Gold: ["●", "Earn 8 extra gold."],
  Cursed: ["☠", "Lose 2 HP each cast until used."],
  Inferno: ["▲", "Gains 3 damage each turn held."],
  Mirror: ["◈", "Copies the tile to its right, wrapping around."],
};
const secrets = {
  DRAGON: "Dragon breath",
  METEOR: "Meteor strike",
  THIEF: "Steal a relic",
  GHOST: "Phase shift",
  GAMBLE: "Roll the dice",
  JACKPOT: "Golden rack",
  REVIVE: "Extra life",
  EXPLODE: "Detonation",
};
for (const w of [
  ...Object.keys(secrets),
  ..."BOOKKEEPER BOOKKEEPERS BOOKKEEPING THUNDERING THUNDERBOLT THUNDERSTORM LIGHTNING EARTHQUAKE EXPLOSION EXPLOSIONS IMMORTAL DRAGONFIRE WILDFIRES STARLIGHT MOONLIGHT WATERFALL WATERFALLS NIGHTFALL DICTIONARY SPELLBOOK ADVENTURE ADVENTURES ADVENTURER MAGICALLY DANGEROUS TREASURES TREASURED ENCHANTED ENCHANTING SCORCHING LIGHTNING STRAWBERRY STRAWBERRIES BLACKBERRY BLACKBERRIES SUNFLOWER SUNFLOWERS FIREWORKS SWORDSMAN MOUNTAINS SKELETONS PERMISSION HAPPINESS CHAMPIONS CHALLENGE CELEBRATE DESTROYED DISCOVERY DISCOVERED DISCOVERIES SPELLBOUND FORESTERS PAINTINGS MASTERPIECE CELEBRATION CELEBRATIONS".split(
    " ",
  ),
])
  lexicon.add(w);
function roll(s, key, n) {
  let x = (s.seed ?? s.day) ^ 0x45d9f3b;
  for (const c of String(key)) x = Math.imul(x ^ c.charCodeAt(0), 16777619);
  x = Math.imul(x ^ (x >>> 16), 0x7feb352d);
  x = Math.imul(x ^ (x >>> 15), 0x846ca68b);
  return ((x ^ (x >>> 16)) >>> 0) % n;
}
function route(s) {
  let ids = shuffle([...Array(10).keys()], roll(s, "route", 1e9)),
    j = 0;
  return [36, 0, 48, 0, 64, 0, 90, 0, 98, 155].map((hp, i) => {
    if (!hp)
      return {
        1: ["Relic Vault", "chest"],
        3: ["Crossroads", "shrine"],
        5: ["Night Market", "forge"],
        7: ["Ember Camp", "well"],
      }[i];
    let id = i === 9 ? bossOf(s) : ids[j++],
      [name, rule, pic] = foes[id];
    return [
      name,
      i === 9 ? "boss" : "fight",
      id === 4 ? Math.ceil(hp * 0.55) : hp,
      [5, 0, 7, 0, 8, 0, 11, 0, 11, 13][i],
      rule,
      id,
      pic,
    ];
  });
}
function monster(s) {
  return s.duel
    ? [
        "Vault Guardian",
        "fight",
        72,
        10,
        "Optional elite · win a relic.",
        11,
        "wisp",
      ]
    : s.map[s.i];
}
function fresh(day, seed) {
  let s = {
    version: 4,
    linkCount: 0,
    anchor: null,
    day,
    seed,
    practice: seed !== undefined,
    hp: 80,
    max: 80,
    gold: 0,
    earned: 0,
    i: 0,
    log: [],
    moves: [],
    items: [],
    upgrades: {},
    hand: [],
    seq: 0,
    turn: 0,
    spent: 0,
    end: "",
    size: 10,
    carry: 0,
    lives: 0,
    reroll: 0,
    bought: [],
    used: "",
    found: [],
  };
  s.map = route(s);
  s.enemy = s.map[0][2];
  dealHand(s);
  return s;
}
function newTile(s, l, k = "") {
  return { l, k, age: 0, uid: ++s.seq };
}
function dealHand(s) {
  const tag = "hand" + s.seq;
  const word = roll(s, tag, 4)
    ? pool[roll(s, tag + "a", pool.length)]
    : Object.keys(secrets)[roll(s, tag + "b", 8)];
  let letters =
    word +
    "EARTINSOLU"
      .repeat(2)
      .slice(roll(s, tag + "c", 10))
      .slice(0, s.size - word.length);
  s.hand = shuffle(
    [...letters].map((l) => newTile(s, l)),
    roll(s, tag + "d", 1e9),
  );
  s.hand[roll(s, tag + "e", s.size)].k =
    Object.keys(kinds)[roll(s, tag + "f", 10)];
  if (s.ban) replaceVowel(s);
  if (s.perma) s.hand[0].k = "Cursed";
  if (s.anchor) s.hand[s.hand.length - 1] = newTile(s, s.anchor);
}
function replaceVowel(s) {
  for (let t of s.hand) if (t.l === s.ban) t.l = "EA".replace(s.ban, "")[0];
}
function refill(s) {
  const bag = "EEEAARIOOUTNSLDRHCTPMGBFWYKJVQXZ";
  while (s.hand.length < s.size) {
    let vowels = s.hand.filter((t) => /[AEIOU]/.test(t.l)).length;
    let chars =
      s.hand.some((t) => t.l === "Q") && !s.hand.some((t) => t.l === "U")
        ? "U"
        : vowels < 3
          ? "EEAAIOU"
          : vowels >= 5
            ? bag.slice(10)
            : bag;
    if (s.ban) chars = chars.replaceAll(s.ban, "") || "E";
    let key = "draw" + s.seq,
      l = chars[roll(s, key, chars.length)];
    s.hand.push(
      newTile(
        s,
        l,
        roll(s, key + "k", 7) ? "" : Object.keys(kinds)[roll(s, key + "s", 10)],
      ),
    );
  }
}
function rack(s) {
  return s.hand.map((t) => t.l);
}
function kind(s, i) {
  let a = s.hand[i].k;
  return a === "Mirror" ? s.hand[(i + 1) % s.hand.length].k : a;
}
function blocked(s) {
  let id = monster(s)[5],
    a = shuffle(
      s.hand.filter((t) => t.l !== s.anchor),
      roll(s, "locks" + s.i + ":" + (id === 1 ? 0 : s.turn), 1e9),
    );
  if (id === 1 && !s.thaw && s.turn < 3) {
    if (!s.ice) s.ice = a.slice(0, 2).map((t) => t.uid);
    return s.hand
      .map((t, i) => (s.ice.includes(t.uid) ? i : -1))
      .filter((i) => i >= 0);
  }
  let banned = [...new Set(a.map((t) => t.l))].slice(
    0,
    id === 3 ? 1 : id === 7 ? 2 : 0,
  );
  return s.hand
    .map((t, i) => (banned.includes(t.l) ? i : -1))
    .filter((i) => i >= 0)
    .slice(0, Math.max(0, a.length - 5));
}
function tileValue(s, i, l = s.hand[i].l) {
  let k = kind(s, i);
  return (
    (s.polish === l ? 3 : 0) +
    (k === "Blood"
      ? 12
      : monster(s)[5] === 9
        ? 1 + roll(s, "alchemy" + s.turn + ":" + s.hand[i].uid, 9)
        : base(l)) +
    (runes[s.upgrades[l]]?.[2] || 0) +
    (s.items.includes("Alphabet Soup") && s.used.includes(l)
      ? s.twist === "Alphabet Soup"
        ? 4
        : 2
      : 0) +
    (k === "Inferno" ? 3 * s.hand[i].age : 0)
  );
}
// A link uses the last letter of a DIFFERENT word from the previous cast.
// The third link releases the charge. The next chain can start immediately.
function linkPower(s, w) {
  if (!s.anchor || w[0] !== s.anchor || w === s.log.at(-1)?.word) return 0;
  return (s.linkCount || 0) + 1;
}
const linkDamage = [0, 4, 8, 16];
function breath(s) {
  return monster(s)[5] === 12 && s.turn % 3 === 2;
}
function incoming(s) {
  let m = monster(s);
  return Math.max(
    0,
    (m[3] +
      (breath(s)
        ? 16
        : m[5] === 10
          ? 3 * s.turn
          : m[5] === 2
            ? Math.floor((s.log.at(-1)?.d || 0) / 4)
            : 0)) *
      (s.items.includes("Devil’s Bargain") ? 2 : 1) -
      (s.items.includes("Moonstone") ? (s.twist === "Moonstone" ? 8 : 4) : 0),
  );
}
function gain(s, n) {
  s.gold += n;
  s.earned += n;
}
function addItem(s, name) {
  if (s.items.includes(name)) {
    gain(s, 10);
    return;
  }
  s.items.push(name);
  if (name === "Glass Cannon") {
    s.max = Math.floor(s.max / 2);
    s.hp = Math.min(s.hp, s.max);
  }
}
function loot(s, key, rare = false) {
  let list = Object.keys(relics)
    .slice(0, rare ? 10 : -1)
    .filter((n) => !s.items.includes(n));
  return shuffle(list, roll(s, key, 1e9));
}
function offers(s) {
  const free = (name, desc) => [name, desc, 0];
  if (s.i === 1)
    return loot(s, "vault")
      .slice(0, 3)
      .map((n) => free(n, relics[n]));
  if (s.i === 3)
    return shuffle(
      [
        free("Blood offering", "Spend 20 HP for a rare relic."),
        free("Wider rack", "Banish one vowel for two more slots."),
        free("Trial by combat", "Fight an extra elite for a rare relic."),
        free(
          "Twisted relic",
          "Double your first relic. Gain a permanent curse tile.",
        ),
      ],
      roll(s, "fork", 1e9),
    )
      .slice(0, 2)
      .concat([free("Walk away", "Keep your health and tiles.")]);
  if (s.i === 7)
    return [
      free("Rest", "Recover 30 HP."),
      free("Devil’s Bargain", relics["Devil’s Bargain"]),
      free("Walk away", "Keep your build."),
    ];
  if (s.i === 5) {
    let n = loot(s, "market" + s.reroll)[0],
      k = ["Wild", "Diamond", "Lightning", "Ghost"][
        roll(s, "rare" + s.reroll, 4)
      ];
    return [
      [n, relics[n], 24],
      ["Extra slot", "Expand your rack by one.", 22],
      ["Potion", "Heal 20 HP.", 12],
      ["Rune polish", "Add 3 damage to a letter this run.", 14],
      [k, kinds[k][1], 15],
      ["Cleanse", "Clear curses and bombs.", 6],
      ["Reroll", "Refresh the relic and rare tile.", 5],
      free("Leave", "Continue to the elite."),
    ];
  }
  return [];
}
function advance(s) {
  s.turn = s.spent = 0;
  s.ice = null;
  s.thaw = false;
  s.split = 0;
  if (s.i === 9) {
    s.end = "won";
    return;
  }
  s.i++;
  s.enemy = monster(s)[2] || 0;
  refill(s);
}
function choose(s, name, arg) {
  if (s.end || s.pending || s.duel) return false;
  let offer = offers(s).find((a) => a[0] === name);
  if (!offer || s.gold < offer[2] || s.bought.includes(name)) return false;
  if (
    (name === "Blood offering" && s.hp <= 20) ||
    (name === "Extra slot" && s.size >= 12) ||
    (name === "Potion" && s.hp >= s.max) ||
    (name === "Rune polish" && !rack(s).includes(arg)) ||
    (name === "Wider rack" && !["A", "E", "I", "O", "U"].includes(arg)) ||
    (name === "Cleanse" &&
      !s.hand.some((t) => ["Bomb", "Cursed"].includes(t.k)))
  )
    return false;
  s.gold -= offer[2];
  s.moves.push(["buy", name, arg ?? null]);
  if (relics[name]) addItem(s, name);
  if (name === "Blood offering") {
    s.hp -= 20;
    addItem(s, loot(s, "blood", true)[0]);
  }
  if (name === "Rest" || name === "Potion")
    s.hp = Math.min(s.max, s.hp + (name === "Rest" ? 30 : 20));
  if (name === "Trial by combat") {
    s.duel = true;
    s.enemy = 72;
    return true;
  }
  if (name === "Twisted relic") {
    s.twist = s.items[0];
    if (s.twist === "Glass Cannon") s.hp = Math.min(s.hp, (s.max = 20));
    s.hand[0].k = "Cursed";
    s.perma = true;
  }
  if (name === "Wider rack") {
    s.size = 12;
    s.ban = arg;
    replaceVowel(s);
    if (s.anchor === arg) s.anchor = null;
    refill(s);
  }
  if (name === "Extra slot") {
    s.size++;
    refill(s);
  }
  if (name === "Rune polish") {
    s.polish = arg;
  }
  if (kinds[name]) s.hand[0].k = name;
  if (name === "Cleanse") {
    s.perma = false;
    for (let t of s.hand) if (["Bomb", "Cursed"].includes(t.k)) t.k = "";
  }
  if (name === "Reroll") s.reroll++;
  if (s.i === 5 && name !== "Leave") {
    if (name !== "Reroll") s.bought.push(name);
    return true;
  }
  advance(s);
  return true;
}
function redraw(s, rescue = false) {
  if (
    s.end ||
    s.pending ||
    !monster(s)[2] ||
    (s.spent && !rescue) ||
    (rescue && hasPlay(s))
  )
    return false;
  s.moves.push(["redraw", rescue]);
  s.spent = 1;
  dealHand(s);
  s.ice = null;
  return true;
}
function indices(s, w) {
  const a = [],
    locks = blocked(s);
  for (let c of w) {
    let idx = s.hand.findIndex(
      (t, i) => t.l === c && !a.includes(i) && !locks.includes(i),
    );
    if (idx < 0)
      idx = s.hand.findIndex(
        (t, i) => kind(s, i) === "Wild" && !a.includes(i) && !locks.includes(i),
      );
    if (idx < 0) return null;
    a.push(idx);
  }
  return a;
}
const tiny = [...lexicon].filter((w) => w.length === 3);
function hasPlay(s) {
  const a = blocked(s),
    b = rack(s).filter((l, i) => !a.includes(i));
  for (let i = 0; i < b.length; i++)
    for (let j = 0; j < b.length; j++)
      if (j !== i)
        for (let k = 0; k < b.length; k++)
          if (k !== i && k !== j && lexicon.has(b[i] + b[j] + b[k]))
            return true;
  if (
    s.hand.some((t, i) => kind(s, i) === "Wild") &&
    tiny.some((w) => indices(s, w))
  )
    return true;
  const chars = new Set(b);
  for (let w of lexicon)
    if (
      w.length > 3 &&
      w.length <= b.length &&
      chars.has(w[0]) &&
      chars.has(w[1]) &&
      fits(b, w)
    )
      return true;
  return false;
}
function preview(s, w, p = indices(s, w) || []) {
  const prev = s.log.at(-1),
    m = monster(s),
    id = schoolOf.get(w),
    n = w.length,
    v = (w.match(/[AEIOU]/g) || []).length;
  const procs = [],
    power = (name) =>
      s.items.includes(name) ? 1 + (s.twist === name ? 1 : 0) : 0;
  let heal = 4 * power("Fang") + 2 * v * power("Vowel Vampire"),
    guard = 0,
    cost = 0,
    bonus = 0,
    mult = 1,
    coins = 0;
  const link = linkPower(s, w);
  if (link) {
    bonus += linkDamage[link] + 5 * power("Silver Thread");
    heal += 4 * power("Briar Heart");
    procs.push(link === 3 ? "Chain burst!" : "Link +" + linkDamage[link]);
    if (link === 3) guard += incoming(s);
  }
  if (n >= 5 && power("Stillwater")) guard += 5 * power("Stillwater");
  if (breath(s) && n >= 5) {
    guard += incoming(s);
    procs.push("Doused");
  }
  if (m[5] === 14 && new Set(w).size < n) {
    guard += Math.ceil(incoming(s) / 2);
    procs.push("Hydra stunned");
  }
  const tags = [id, ...Array(power("Echo Chamber")).fill(prev?.id)].filter(
    Boolean,
  );
  for (let k of tags) {
    const a = schools[k];
    bonus += a[2];
    heal += a[3];
    guard += a[4];
    if (k === "cursed") cost += 3;
  }
  const extras = new Set();
  let parts = p.map((i, j) => {
    let l = w[j],
      k = kind(s, i),
      r = runes[s.upgrades[l]],
      a = tileValue(s, i, l);
    if (r) {
      heal += r[3];
      guard += r[4];
    }
    if (w.indexOf(l) !== w.lastIndexOf(l) && power("Stuttering Skull")) {
      a *= 1 + 2 * power("Stuttering Skull");
      procs.push("Stuttering Skull");
    }
    if (
      roll(s, "dice" + s.hand[i].uid + "-" + s.log.length, 100) <
      15 * power("Loaded Dice")
    ) {
      a *= 2;
      procs.push("Loaded Dice");
    }
    if (k === "Blood") cost += 3;
    if (k === "Diamond") {
      mult *= 1.5;
      procs.push("Diamond ×1.5");
    }
    if (k === "Gold") coins += 8;
    if (k === "Lightning")
      for (let x of [i - 1, i + 1])
        if (s.hand[x] && !p.includes(x)) extras.add(x);
    return a;
  });
  const letters = parts.reduce((a, b) => a + b, 0),
    secret = secrets[w];
  if (secret) procs.push(secret);
  if (w === "EXPLODE")
    s.hand.forEach((_, i) => {
      if (!p.includes(i)) extras.add(i);
    });
  for (const i of extras) bonus += tileValue(s, i);
  if (w === "DRAGON") bonus += 45;
  if (w === "METEOR") bonus += 60;
  if (w === "GHOST") guard += incoming(s);
  if (w === "GAMBLE") mult *= roll(s, "gamble" + s.log.length, 6);
  for (const [name, amount] of Object.entries({
    Ember: 6,
    Quill: n >= 5 ? 12 : 0,
    Hammer: n <= 4 ? 10 : 0,
    Echo: v * 4,
  })) {
    if (amount && power(name)) {
      bonus += amount * power(name);
      procs.push(name);
    }
  }
  if (tags.length > 1) procs.push("Echo Chamber");
  if (power("Vowel Vampire") && v) procs.push("Vowel Vampire");
  if (power("Alphabet Soup") && [...w].some((l) => s.used.includes(l)))
    procs.push("Alphabet Soup");
  for (const [name, amt] of Object.entries({
    "The Minimalist": n === 3 ? 3 : 0,
    "Pocket Dictionary":
      0.1 * new Set([...s.log.map((x) => x.word.length), n]).size,
    "Glass Cannon": 1,
    "Devil’s Bargain": 0.5,
    Prism: s.turn ? 0 : 1,
  })) {
    if (power(name) && amt) {
      mult *= 1 + power(name) * amt;
      procs.push(name);
    }
  }
  if (m[5] === 6 && [...w].reverse().join("") === w) {
    mult *= 5;
    procs.push("Reflection ×5");
  }
  if (tags.includes("bone") && [5, 7].includes(m[5])) mult *= 1.3;
  let chain =
    id && prev?.id && id !== prev.id ? Math.min(6, (prev.chain || 0) + 2) : 0;
  let d =
    n >= 3
      ? Math.floor((letters + values[n] + bonus) * mult + 0.000001) +
        chain +
        s.carry
      : 0;
  const armor =
    m[5] === 13 &&
    n < 6 &&
    !link &&
    !tags.some((k) => ["lightning", "bone", "fire", "void"].includes(k));
  if (armor && d > 1) {
    let absorbed = Math.min(12, d - 1);
    d -= absorbed;
    procs.push("Armor −" + absorbed);
  }
  for (let k of tags) {
    if (k === "earth") guard += Math.round(0.4 * d);
    if (k === "shadow") heal += Math.round(0.3 * d);
    if (k === "ice" || k === "time") guard += incoming(s);
  }
  const killed = d >= s.enemy,
    hit = killed ? 0 : Math.max(0, incoming(s) - guard);
  let hazard = 0;
  s.hand.forEach((t, i) => {
    if (!p.includes(i) && !extras.has(i))
      hazard +=
        kind(s, i) === "Cursed"
          ? 2
          : kind(s, i) === "Bomb" && t.age >= 2
            ? 8
            : 0;
  });
  const drain = m[5] === 5 && !killed ? Math.min(v * 4, m[2] - s.enemy + d) : 0;
  heal = Math.min(s.max - s.hp, heal);
  const gold =
    coins +
    2 +
    Math.max(0, n - 4) +
    (killed ? 5 + Math.min(8, Math.floor((d - s.enemy) / 6)) : 0) +
    (id && !s.log.some((t) => t.id === id) ? 4 : 0);
  return {
    id,
    link,
    parts,
    letters,
    d,
    hit,
    guard,
    heal,
    cost,
    chain,
    drain,
    secret,
    procs: [...new Set(procs)],
    hazard,
    gold,
    killed,
    tags,
    extras: [...extras],
  };
}
function revive(s) {
  if (s.hp <= 0) {
    if (s.lives) {
      s.lives--;
      s.hp = Math.ceil(s.max / 2);
    } else {
      s.hp = 0;
      s.end = "lost";
    }
  }
}
function timeout(s) {
  if (s.end || s.pending || monster(s)[5] !== 8) return false;
  s.moves.push(["timeout"]);
  s.hp -= incoming(s);
  s.turn++;
  revive(s);
  return true;
}
function strike(s, w, p = indices(s, w)) {
  if (
    s.end ||
    s.pending ||
    !s.enemy ||
    typeof w !== "string" ||
    w.length < 3 ||
    !lexicon.has(w) ||
    !Array.isArray(p) ||
    w.length !== p.length ||
    new Set(p).size !== p.length
  )
    return false;
  let locks = blocked(s);
  if (
    p.some(
      (i, j) =>
        !Number.isInteger(i) ||
        !s.hand[i] ||
        locks.includes(i) ||
        (s.hand[i].l !== w[j] && kind(s, i) !== "Wild"),
    )
  )
    return false;
  const t = preview(s, w, p),
    m = monster(s);
  if (s.hp <= t.cost) return false;
  s.moves.push(["cast", w, p.slice()]);
  t.word = w;
  t.room = s.i;
  t.name = m[0];
  t.pic = m[6];
  t.size = s.hand.length;
  t.before = s.enemy;
  t.targetMax = m[2];
  s.linkCount = t.link % 3;
  s.anchor = w.at(-1) === s.ban ? null : w.at(-1);
  s.carry = 0;
  if (t.killed && s.items.includes("Unfinished Business"))
    s.carry = (t.d - s.enemy) * (s.twist === "Unfinished Business" ? 2 : 1);
  if (w === "REVIVE") s.lives++;
  if (w === "THIEF") {
    t.prize = loot(s, "steal" + s.log.length)[0];
    if (t.prize) addItem(s, t.prize);
  }
  if (t.secret && !s.found.includes(w)) s.found.push(w);
  if (t.tags.includes("fire")) s.thaw = true;
  if (t.tags.some((k) => k === "wind" || k === "slang")) s.spent = 0;
  gain(s, t.gold);
  s.enemy = Math.max(0, s.enemy - t.d + t.drain);
  s.hp = Math.min(s.max, s.hp + t.heal - t.hit - t.cost - t.hazard);
  revive(s);
  s.used = [...new Set(s.used + w)].join("");
  s.log.push(t);
  s.turn++;
  const tail = s.hand[p.at(-1)];
  s.hand = s.hand
    .map((tile, i) => {
      const k = kind(s, i);
      if (
        t.extras.includes(i) ||
        (p.includes(i) && k !== "Ghost") ||
        (k === "Bomb" && tile.age >= 2)
      )
        return null;
      return { ...tile, age: tile.age + 1 };
    })
    .filter(Boolean);
  if (m[5] === 0 && !t.killed && s.size > 6) {
    s.size--;
    if (s.hand.length) s.hand.shift();
  }
  // Reclaim the final letter as an ordinary tile. Never clone a reusable
  // special power or let repeated all-Ghost plays grow the hand.
  if (s.anchor && !s.hand.some((t) => t.uid === tail.uid && t.l === s.anchor)) {
    if (s.hand.length >= s.size) s.hand.pop();
    s.hand.push(newTile(s, s.anchor));
  }
  refill(s);
  if (s.perma && !s.hand.some((t) => t.k === "Cursed")) s.hand[0].k = "Cursed";
  if (w === "JACKPOT") s.hand.forEach((t) => (t.k = "Gold"));
  if (s.items.includes("Midas Touch"))
    for (let i = 0; i < (s.twist === "Midas Touch" ? 2 : 1); i++) {
      let a = s.hand.filter((t) => !t.k);
      if (a.length) a[roll(s, "gold" + s.seq + i, a.length)].k = "Gold";
    }
  if (t.killed && !s.end) {
    if (m[5] === 4 && s.split < 2) {
      s.split++;
      s.enemy = Math.ceil(m[2] * 0.44);
      t.split = true;
      return t;
    }
    if (s.duel) {
      s.duel = false;
      t.prize = loot(s, "duel", true)[0];
      addItem(s, t.prize);
    }
    if (m[5] === 0)
      s.size = s.ban ? 12 : 10 + (s.bought.includes("Extra slot") ? 1 : 0);
    advance(s);
    if (!s.end) s.pending = true;
  }
  return t;
}
function enchant(s, l, k) {
  if (!s.pending || !Object.hasOwn(runes, k) || !nextLetters(s).includes(l))
    return false;
  s.moves.push(["rune", l, k]);
  s.upgrades[l] = k;
  s.pending = false;
  return true;
}
const missions = [
  ["Link three times", 3, (s) => s.log.filter((t) => t.link).length],
  [
    "Use 3 spell schools",
    3,
    (s) => new Set(s.log.map((t) => t.id).filter(Boolean)).size,
  ],
  [
    "Strike for 45 damage",
    45,
    (s) => s.log.reduce((a, t) => Math.max(a, t.d), 0),
  ],
  [
    "Cast a 7-letter word",
    7,
    (s) => s.log.reduce((a, t) => Math.max(a, t.word.length), 0),
  ],
  ["Use 16 different letters", 16, (s) => s.used.length],
  [
    "Finish 2 foes in one hit",
    2,
    (s) => s.log.filter((t) => t.killed && t.before === t.targetMax).length,
  ],
  [
    "Use 3 word lengths",
    3,
    (s) => new Set(s.log.map((t) => t.word.length)).size,
  ],
  ["Release a chain burst", 1, (s) => s.log.filter((t) => t.link === 3).length],
  ["Earn 65 gold", 65, (s) => s.earned],
];
function quests(s) {
  return shuffle(missions, roll(s, "goals", 1e9))
    .slice(0, 3)
    .map(([name, target, stat]) => {
      let done = Math.min(target, stat(s));
      return { name, target, done, met: done === target };
    });
}
function breakdown(s) {
  const completed = s.end === "won",
    top = s.log.reduce((n, t) => Math.max(n, t.d), 0);
  return {
    "Rooms cleared": (completed ? 10 : s.i) * 700,
    "Strongest hit": Math.min(1500, top * 5),
    "Spell schools": new Set(s.log.map((t) => t.id).filter(Boolean)).size * 150,
    Secrets: s.found.length * 250,
    "Gold earned": Math.min(1000, s.earned * 5),
    Quests: quests(s).filter((q) => q.met).length * 250,
    "Boss defeated": completed ? 2000 : 0,
    "Health left": completed ? s.hp * 15 : 0,
    "Under 20 casts": completed ? Math.max(0, 20 - s.log.length) * 100 : 0,
  };
}
function score(s) {
  let cleared = s.end === "won" ? 10 : s.i,
    top = Math.max(0, ...s.log.map((t) => t.d));
  const total = Object.values(breakdown(s)).reduce((a, b) => a + b, 0);
  return {
    total,
    top,
    grade:
      cleared < 10
        ? cleared >= 7
          ? "Veteran"
          : "Explorer"
        : total >= 13000
          ? "Legendary"
          : total >= 11500
            ? "Heroic"
            : "Champion",
  };
}
function restore(day, moves, seed) {
  const s = fresh(day, seed);
  if (!Array.isArray(moves) || moves.length > 250) return null;
  const actions = { cast: strike, rune: enchant, buy: choose, redraw, timeout };
  for (const move of moves) {
    if (
      !Array.isArray(move) ||
      move.length > 3 ||
      typeof move[0] !== "string" ||
      !Object.hasOwn(actions, move[0]) ||
      s.end
    )
      return null;
    const [op, a, b] = move;
    if (
      op === "cast" &&
      (typeof a !== "string" || a.length > 12 || !Array.isArray(b))
    )
      return null;
    if (
      (op === "buy" || op === "rune") &&
      (typeof a !== "string" || (b != null && typeof b !== "string"))
    )
      return null;
    if (op === "redraw" && typeof a !== "boolean") return null;
    if (!actions[op](s, a, b)) return null;
  }
  return s;
}
function replay(day, moves) {
  const s = restore(day, moves);
  return s?.end ? s : null;
}

export {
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
};
