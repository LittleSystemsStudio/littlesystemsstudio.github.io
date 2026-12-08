/* ==========================================================================
   Every product on the site. The home page's grid follows the order of this
   list; set featured: true on the one to show large at the top.

   status:
     "available"  – on sale. Give storeUrl so the card links to the store too.
     "in-review"  – submitted, waiting for the store's review.
     "coming-soon" – announced, not submitted yet.
   Never put a store link here before the product is live.
   ========================================================================== */
window.PRODUCTS = [
  {
    id: "behavior-2d",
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
];
