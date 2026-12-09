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
];
