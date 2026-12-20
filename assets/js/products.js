/* ==========================================================================
   Every product on the site. kind: "tool" products show on the home page;
   kind: "game" and kind: "app" products show together on the Games & apps
   page (games/). Each grid follows the order of this list; set
   featured: true on the one to show large at the top.

   status:
     "available"  – on sale. Give storeUrl so the card links to the store too.
     "in-review"  – submitted, waiting for the store's review.
     "coming-soon" – announced, not submitted yet.
   Never put a store link here before the product is live.
   ========================================================================== */
window.PRODUCTS = [
  {
    id: "behavior-2d",
    kind: "tool",
    name: "Behavior 2D",
    subtitle: "Top-Down AI for Behavior Graph",
    platform: "Unity package",
    summary:
      "Top-down 2D versions of Unity's Behavior graph nodes on a 2D NavMesh, plus AI nodes, vision, hearing and six ready-made subgraphs for enemies, guards and companions.",
    status: "in-review",
    statusText: "In review at the Unity Asset Store",
    storeUrl: null,
    page: "products/behavior-2d/",
    image: "assets/img/products/behavior-2d/art-1200.webp",
    imageSmall: "assets/img/products/behavior-2d/art-640.webp",
    imageAlt:
      "A top-down level drawn from Behavior 2D's demo NavMesh: a guard's red vision cone has spotted the player while other characters patrol, hide and follow.",
    tags: ["Unity 6", "Behavior Graph", "2D NavMesh", "AI"],
    featured: true,
  },
  {
    id: "up-a-storey",
    kind: "game",
    name: "Up a Storey",
    subtitle: "Tower Stacker",
    platform: "Android game",
    summary:
      "Drop each storey from the crane and build the tallest tower in town. Slice off the overhang, chain Perfect drops, climb from morning to midnight and take on the daily tower.",
    status: "coming-soon",
    statusText: "Coming soon to Google Play",
    storeUrl: null,
    page: "games/up-a-storey/",
    image: "assets/img/games/up-a-storey/art-1200.webp",
    imageSmall: "assets/img/games/up-a-storey/art-640.webp",
    imageAlt:
      "Three phone screens from Up a Storey: a red-brick tower in the morning, the main menu, and the tower at night under the moon.",
    tags: ["Android", "Free with optional ads", "Daily leaderboard", "Plays offline"],
    featured: true,
  },
  {
    id: "bloomhour",
    kind: "app",
    name: "Bloomhour",
    subtitle: "Focus Garden",
    platform: "Android app",
    summary:
      "Put your phone down and grow a calm garden, one focus session at a time. Fair focus rules, fifteen plants with no two alike, and a garden that changes with the seasons.",
    status: "coming-soon",
    statusText: "Coming soon to Google Play",
    storeUrl: null,
    page: "games/bloomhour/",
    image: "assets/img/games/bloomhour/art-1200.webp",
    imageSmall: "assets/img/games/bloomhour/art-640.webp",
    imageAlt:
      "Three phone screens from Bloomhour: an apple tree in blossom chosen on a spring morning, an autumn garden bed full of plants, and lavender growing during a focus session at night.",
    tags: ["Android", "Focus timer", "Free with optional Premium", "No account"],
  },
  {
    id: "lamplit-car-park",
    kind: "game",
    name: "Lamplit Car Park",
    subtitle: "Slide Puzzle",
    platform: "Android game",
    summary:
      "Slide the cars aside and drive out of a calm, lamplit car park. 150 levels in five tiers, stars for the fewest moves, and a new daily puzzle with a daily leaderboard.",
    status: "coming-soon",
    statusText: "Coming soon to Google Play",
    storeUrl: null,
    page: "games/lamplit-car-park/",
    image: "assets/img/games/lamplit-car-park/art-1200.webp",
    imageSmall: "assets/img/games/lamplit-car-park/art-640.webp",
    imageAlt:
      "Three phone screens from Lamplit Car Park: a hard level, the main menu over a car park at night, and your yellow car driving out through the lifted barrier with its headlights on.",
    tags: ["Android", "Free with optional ads", "Daily leaderboard", "Plays offline"],
  },
  {
    id: "honeystone",
    kind: "game",
    name: "Honeystone",
    subtitle: "Village Shop",
    platform: "iPhone and iPad game",
    summary:
      "Run the corner shop in a honey-stone English village, one short day at a time. Fill the shelves, ring up animal customers at the brass till and grow your shop room by room.",
    status: "in-review",
    statusText: "Coming soon to the App Store",
    storeUrl: null,
    page: "games/honeystone/",
    image: "assets/img/games/honeystone/art-1200.webp",
    imageSmall: "assets/img/games/honeystone/art-640.webp",
    imageAlt:
      "Three phone screens from Honeystone: animal customers queuing at the till, the menu showing the full shop and the village, and the full three-floor shop on day 60.",
    tags: ["iPhone and iPad", "Free with optional ads", "Cosy shop sim", "Plays offline"],
  },
  {
    id: "slip-road",
    kind: "game",
    name: "Slip Road",
    subtitle: "Motorway Dash",
    platform: "Android game",
    summary:
      "Thread sunny British motorway traffic with one thumb. Close shaves for bonus points, an ambulance Blue Light Run, six cars to unlock and a new Daily Road every day.",
    status: "coming-soon",
    statusText: "Coming soon to Google Play",
    storeUrl: null,
    page: "games/slip-road/",
    image: "assets/img/games/slip-road/art-1200.webp",
    imageSmall: "assets/img/games/slip-road/art-640.webp",
    imageAlt:
      "Three phone screens from Slip Road: your red car squeezing past traffic, the menu over the motorway, and the ambulance on a Blue Light Run.",
    tags: ["Android", "Free with optional ads", "One thumb", "Plays offline"],
  },
  {
    id: "mown",
    kind: "game",
    name: "Mown",
    subtitle: "Lawn Stripe Puzzle",
    platform: "Android game",
    summary:
      "Mow every square of an English summer lawn in as few moves as you can. 120 lawns in five gardens, with gnomes, a dog, sprinklers and a cat in the way, and a new Daily Lawn.",
    status: "coming-soon",
    statusText: "Coming soon to Google Play",
    storeUrl: null,
    page: "games/mown/",
    image: "assets/img/games/mown/art-1200.webp",
    imageSmall: "assets/img/games/mown/art-640.webp",
    imageAlt:
      "Three phone screens from Mown: a park lawn with Biscuit the dog, a cottage lawn half-mown in light and dark stripes, and a stately lawn with Marmalade the cat.",
    tags: ["Android", "Free with optional ads", "Daily lawn", "Plays offline"],
  },
  {
    id: "teatime-sudoku",
    kind: "game",
    name: "Teatime Sudoku",
    subtitle: "Puzzle Book",
    platform: "Android game",
    summary:
      "Classic sudoku on cream paper, with hints that teach you each technique. 8,000 puzzles in four books, from Gentle to Fiendish, and a new daily puzzle.",
    status: "coming-soon",
    statusText: "Coming soon to Google Play",
    storeUrl: null,
    page: "games/teatime-sudoku/",
    image: "assets/img/games/teatime-sudoku/art-1200.webp",
    imageSmall: "assets/img/games/teatime-sudoku/art-640.webp",
    imageAlt:
      "Three phone screens from Teatime Sudoku: a puzzle with pencil notes, the cover of the puzzle book, and a puzzle on dark Night paper.",
    tags: ["Android", "Free with optional ads", "Hints that teach", "Plays offline"],
  },
  {
    id: "seaside-stacks",
    kind: "game",
    name: "Seaside Stacks",
    subtitle: "Pier Snacks",
    platform: "Android game",
    summary:
      "Catch each customer's order in the right order on a wobbly stack, at five food stalls on a British seaside pier. 60 shifts, a Daily Special and Rush Hour.",
    status: "coming-soon",
    statusText: "Coming soon to Google Play",
    storeUrl: null,
    page: "games/seaside-stacks/",
    image: "assets/img/games/seaside-stacks/art-1200.webp",
    imageSmall: "assets/img/games/seaside-stacks/art-640.webp",
    imageAlt:
      "Three phone screens from Seaside Stacks: a burger at the grill at sunset, the menu on the pier, and a tall sundae at the sundae bar.",
    tags: ["Android", "Free with optional ads", "Daily special", "Plays offline"],
  },
  {
    id: "updraught",
    kind: "game",
    name: "Updraught",
    subtitle: "Fell Glider",
    platform: "iPhone and iPad game",
    summary:
      "Glide down a misty valley with one thumb. Dodge mountains, pines and hot-air balloons, ride the golden warm air and collect feathers to unlock new gliders.",
    status: "coming-soon",
    statusText: "Coming soon to the App Store",
    storeUrl: null,
    page: "games/updraught/",
    image: "assets/img/games/updraught/art-1200.webp",
    imageSmall: "assets/img/games/updraught/art-640.webp",
    imageAlt:
      "Three phone screens from Updraught: a purple paraglider over a misty valley at dawn, gliding past snow-topped mountains in the morning, and flying towards warm air at dusk.",
    tags: ["iPhone and iPad", "Free with optional ads", "One thumb", "Plays offline"],
  },
];
