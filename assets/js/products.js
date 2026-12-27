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
    platform: "iPhone and iPad game",
    summary:
      "Drop each storey from the crane and build the tallest tower in town. Slice off the overhang, chain Perfect drops, climb from morning to midnight and take on the daily tower.",
    status: "available",
    statusText: "On the App Store",
    storeUrl: "https://apps.apple.com/app/id6848134635",
    page: "games/up-a-storey/",
    image: "assets/img/games/up-a-storey/art-1200.webp",
    imageSmall: "assets/img/games/up-a-storey/art-640.webp",
    imageAlt:
      "Three phone screens from Up a Storey: a red-brick tower in the morning sun, a Perfect drop on an eleven-storey tower, and a sixty-storey tower at night under the moon.",
    tags: ["iPhone and iPad", "One tap", "Daily leaderboard", "Free with optional ads"],
    featured: true,
  },
  {
    id: "bloomhour",
    kind: "app",
    name: "Bloomhour",
    subtitle: "Focus Garden",
    platform: "iPhone and iPad app",
    summary:
      "Put your phone down and grow a calm garden, one focus session at a time. Fair focus rules, fifteen plants with no two alike, and a garden that changes with the seasons.",
    status: "available",
    statusText: "On the App Store",
    storeUrl: "https://apps.apple.com/app/id6848134838",
    page: "games/bloomhour/",
    image: "assets/img/games/bloomhour/art-1200.webp",
    imageSmall: "assets/img/games/bloomhour/art-640.webp",
    imageAlt:
      "Three phone screens from Bloomhour: the Focus screen on a spring morning with an apple tree in blossom, this week's garden bed in autumn full of plants, and a sunflower budding during a focus session at night under the moon.",
    tags: ["iPhone and iPad", "Focus timer", "Seasonal garden", "Free with optional Premium"],
  },
  {
    id: "lamplit-car-park",
    kind: "game",
    name: "Lamplit Car Park",
    subtitle: "Slide Puzzle",
    platform: "iPhone and iPad game",
    summary:
      "Your marigold car is boxed in. Slide the other cars and vans out of the way and drive out into the night. 150 levels, stars for the fewest moves and a new daily puzzle.",
    status: "available",
    statusText: "On the App Store",
    storeUrl: "https://apps.apple.com/app/id6848133729",
    page: "games/lamplit-car-park/",
    image: "assets/img/games/lamplit-car-park/art-1200.webp",
    imageSmall: "assets/img/games/lamplit-car-park/art-640.webp",
    imageAlt:
      "Three phone screens from Lamplit Car Park: a hard level with the next three moves of a hint numbered, a medium level at night with a purple car selected, and your marigold car driving straight out onto the road with its headlights on.",
    tags: ["iPhone and iPad", "Sliding puzzle", "Daily leaderboard", "Free with optional ads"],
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
    platform: "iPhone and iPad game",
    summary:
      "Thread sunny British motorway traffic with one thumb. Close shaves for bonus points, an ambulance Blue Light Run, six cars to unlock and a new Daily Road every day.",
    status: "available",
    statusText: "On the App Store",
    storeUrl: "https://apps.apple.com/app/id6848135450",
    page: "games/slip-road/",
    image: "assets/img/games/slip-road/art-1200.webp",
    imageSmall: "assets/img/games/slip-road/art-640.webp",
    imageAlt:
      "Three phone screens from Slip Road: a red hatchback squeezing past a white car for a combo, the menu over the motorway, and the ambulance on a Blue Light Run with its blue lights on.",
    tags: ["iPhone and iPad", "One thumb", "Daily leaderboard", "Free with optional ads"],
  },
  {
    id: "mown",
    kind: "game",
    name: "Mown",
    subtitle: "Lawn Stripe Puzzle",
    platform: "iPhone and iPad game",
    summary:
      "Mow the whole lawn, leave perfect stripes and use as few moves as you can. 120 lawns in five English gardens, with gnomes, a dog, sprinklers and a cat in the way.",
    status: "available",
    statusText: "On the App Store",
    storeUrl: "https://apps.apple.com/app/id6848135927",
    page: "games/mown/",
    image: "assets/img/games/mown/art-1200.webp",
    imageSmall: "assets/img/games/mown/art-640.webp",
    imageAlt:
      "Three phone screens from Mown: the Park with Biscuit the dog by the mower, the Cottage Garden half mown round its logs and flower beds, and the Stately Lawn with Marmalade the cat asleep on the stripes.",
    tags: ["iPhone and iPad", "Tap to mow", "Daily leaderboard", "Free with optional ads"],
  },
  {
    id: "teatime-sudoku",
    kind: "game",
    name: "Teatime Sudoku",
    subtitle: "Puzzle Book",
    platform: "iPhone and iPad game",
    summary:
      "Classic sudoku on cream paper, with hints that name the technique you need and explain it. 8,000 puzzles in four books, a technique guide and a new daily puzzle.",
    status: "available",
    statusText: "On the App Store",
    storeUrl: "https://apps.apple.com/app/id6848136350",
    page: "games/teatime-sudoku/",
    image: "assets/img/games/teatime-sudoku/art-1200.webp",
    imageSmall: "assets/img/games/teatime-sudoku/art-640.webp",
    imageAlt:
      "Three phone screens from Teatime Sudoku: a Steady puzzle on cream paper, the menu with today's puzzle pinned to the page, and a Tricky puzzle on Night paper.",
    tags: ["iPhone and iPad", "Classic sudoku", "Hints that teach", "Free with optional ads"],
  },
  {
    id: "seaside-stacks",
    kind: "game",
    name: "Seaside Stacks",
    subtitle: "Pier Snacks",
    platform: "iPhone and iPad game",
    summary:
      "Catch each customer's order in the right order on a wobbly stack, at five food stalls on a British seaside pier. 60 shifts, a Daily Special and Rush Hour.",
    status: "available",
    statusText: "On the App Store",
    storeUrl: "https://apps.apple.com/app/id6848136731",
    page: "games/seaside-stacks/",
    image: "assets/img/games/seaside-stacks/art-1200.webp",
    imageSmall: "assets/img/games/seaside-stacks/art-640.webp",
    imageAlt:
      "Three phone screens from Seaside Stacks: a leaning burger at the grill at sunset, a tall ice cream at the van, and a seven-piece sundae at the sundae bar.",
    tags: ["iPhone and iPad", "One finger", "Daily leaderboard", "Free with optional ads"],
  },
  {
    id: "moonstile",
    kind: "app",
    name: "Moonstile",
    subtitle: "Moon Phases",
    platform: "iPhone and iPad app",
    summary:
      "The Moon as it is right now, over a quiet stretch of British countryside. Every evening's phase, the next full moons, supermoons and eclipses, and reminders when you want them.",
    status: "available",
    statusText: "On the App Store",
    storeUrl: "https://apps.apple.com/app/id6848723831",
    page: "games/moonstile/",
    image: "assets/img/games/moonstile/art-1200.webp",
    imageSmall: "assets/img/games/moonstile/art-640.webp",
    imageAlt:
      "Three phone screens from Moonstile: the calendar for December with every evening's Moon, tonight's waxing gibbous Moon over dark hills, and a thin crescent in a dusk sky.",
    tags: ["iPhone and iPad", "Moon phases", "Reminders", "Free with optional Premium"],
  },
  {
    id: "puddock",
    kind: "app",
    name: "Puddock",
    subtitle: "To-Do & Habits",
    platform: "iPhone and iPad app",
    summary:
      "A to-do list with a frog in it. Each thing you tick grows a mushroom for your tadpole, until it grows legs, climbs out and becomes a frog. Nothing bad happens if you miss a day.",
    status: "available",
    statusText: "On the App Store",
    storeUrl: "https://apps.apple.com/app/id6848734539",
    page: "games/puddock/",
    image: "assets/img/games/puddock/art-1200.webp",
    imageSmall: "assets/img/games/puddock/art-640.webp",
    imageAlt:
      "Three phone screens from Puddock: the list on a moonlit night, the list by day with a purple frog on its lily pad above the to-dos and habits, and the big pond full of grown frogs.",
    tags: ["iPhone and iPad", "To-do list", "Habits", "Free with optional Premium"],
  },
  {
    id: "nightfare",
    kind: "game",
    name: "NightFare",
    subtitle: "Taxi Lane Hop",
    platform: "iPhone and iPad game",
    summary:
      "It's the night shift on the sea front. Tap or swipe to hop your taxi from lane to lane, pick up fares at the kerb, dodge the traffic and take on a new Daily Shift every day.",
    status: "available",
    statusText: "On the App Store",
    storeUrl: "https://apps.apple.com/app/id6850621155",
    page: "games/nightfare/",
    image: "assets/img/games/nightfare/art-1200.webp",
    imageSmall: "assets/img/games/nightfare/art-640.webp",
    imageAlt:
      "Three phone screens from NightFare: the menu over the sea front at night, a cream and teal cab driving up to someone waving under a street lamp, and a pink-and-white striped cab in five lanes of traffic.",
    tags: ["iPhone and iPad", "One tap", "Daily leaderboard", "Free with optional ads"],
  },
  {
    id: "branch-line-patience",
    kind: "game",
    name: "Branch Line Patience",
    subtitle: "Solitaire",
    platform: "iPhone and iPad game",
    summary:
      "Take a seat by the window. Classic Klondike patience at a railway carriage table, where every deal can be won, with Draw 1 or Draw 3 and a new daily deal for everyone.",
    status: "available",
    statusText: "On the App Store",
    storeUrl: "https://apps.apple.com/app/id6849888428",
    page: "games/branch-line-patience/",
    image: "assets/img/games/branch-line-patience/art-1200.webp",
    imageSmall: "assets/img/games/branch-line-patience/art-640.webp",
    imageAlt:
      "Three phone screens from Branch Line Patience: a Draw 1 deal on the slate-blue Dusk table, the menu with a lit train crossing a viaduct outside the carriage window, and a Draw 3 deal on the dark Night table.",
    tags: ["iPhone and iPad", "Klondike solitaire", "Daily leaderboard", "Free with optional ads"],
  },
  {
    id: "dewdrop-spider",
    kind: "game",
    name: "Dewdrop Spider",
    subtitle: "Solitaire",
    platform: "iPhone and iPad game",
    summary:
      "Classic spider solitaire in a quiet garden. Every suit you finish spins a ring of the web, every deal can be won, and there's a new daily deal for everyone.",
    status: "available",
    statusText: "On the App Store",
    storeUrl: "https://apps.apple.com/app/id6849932658",
    page: "games/dewdrop-spider/",
    image: "assets/img/games/dewdrop-spider/art-1200.webp",
    imageSmall: "assets/img/games/dewdrop-spider/art-640.webp",
    imageAlt:
      "Three phone screens from Dewdrop Spider: a two-suit deal on the slate step with a half-spun web above it, the menu with a small round spider beside a web full of dew at sunrise, and the same deal in the night garden under the moon.",
    tags: ["iPhone and iPad", "Spider solitaire", "Daily leaderboard", "Free with optional ads"],
  },
  {
    id: "reef-kraken",
    kind: "game",
    name: "Reef Kraken",
    subtitle: "Sink the Trawlers",
    platform: "iPhone and iPad game",
    summary:
      "Out past the reef, the fishing fleet is at work, and something huge is waking in the deep. Be the kraken: sink the boats, tear the nets and free every animal they've caught.",
    status: "available",
    statusText: "On the App Store",
    storeUrl: "https://apps.apple.com/app/id6849998704",
    page: "games/reef-kraken/",
    image: "assets/img/games/reef-kraken/art-1200.webp",
    imageSmall: "assets/img/games/reef-kraken/art-640.webp",
    imageAlt:
      "Three phone screens from Reef Kraken: the kraken pulling a dolphin net open, a Fury Run with green boats and a drifting heart, and the kraken wrapping its tentacles round a blue trawler.",
    tags: ["iPhone and iPad", "Landscape", "Daily leaderboard", "Free with optional ads"],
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
