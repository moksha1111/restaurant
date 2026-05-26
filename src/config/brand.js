// ─────────────────────────────────────────────────────────────────────────
// brand.js — single source of truth for everything that changes per client.
//
// To rebrand this template for a new restaurant: edit the values below,
// drop in their photos, save. Every component on the page reads from this
// object, so nothing should be hardcoded elsewhere.
//
// Structural choices (palette, fonts, icons, layout) live in tailwind.config
// and the components themselves — not here.
// ─────────────────────────────────────────────────────────────────────────

const brand = {
  // 1 ─── Identity ────────────────────────────────────────────────────────
  name: "Tavolo",
  // Single letter shown inside the round monogram in nav + footer.
  monogram: "T",
  // Browser tab + SEO title. Applied via document.title in main.jsx.
  pageTitle: "Tavolo — Eight courses, one table.",

  // 2 ─── Contact / practical info ────────────────────────────────────────
  contact: {
    // Used as `tel:` href on the Hero "Call us" CTA.
    phone: "+380000000000",
    // Plain string shown under the Hero CTAs.
    hours: "Open Wed–Sun · One seating at 19:00 · Reservations only",
  },

  // 3 ─── Nav ─────────────────────────────────────────────────────────────
  nav: {
    links: [
      { label: "Menu", href: "#features" },
      { label: "Cellar", href: "#features" },
      { label: "Voices", href: "#testimonials" },
      { label: "Visit", href: "#footer" },
    ],
    ctaLabel: "Reserve",
  },

  // 4 ─── Hero ────────────────────────────────────────────────────────────
  hero: {
    notice: "Now taking autumn reservations",
    preWord: "Where every dish tells a",
    // The animated cycling words at the end of the headline. Pick 4–6.
    rotatingWords: ["story", "craft", "memory", "journey", "ritual"],
    subtitle:
      "An eight-course seasonal tasting menu in the old town. Local farms, low-intervention wines, no fixed menu — just trust the kitchen.",
    primaryCta: "Reserve a table",
    secondaryCta: "Call us",
  },

  // 5 ─── Features section ────────────────────────────────────────────────
  // Icons are kept in Features.jsx (they're a structural design choice, not
  // content) — only the text + image of each tab is configurable here.
  features: {
    eyebrow: "What we do",
    // Heading split: the first part renders normally, italicHeading renders
    // in italic terracotta after a line break.
    heading: "Three rooms.",
    italicHeading: "One evening.",
    subtitle:
      "What you eat, what you drink, where you sit — each chosen the same morning your reservation begins.",
    tabs: [
      {
        // `id` is what useState compares — keep it stable across rebrands.
        // `iconName` maps to a Lucide icon imported in Features.jsx.
        id: "menu",
        iconName: "utensils",
        label: "The Menu",
        badge: "Eight courses",
        title: "A new menu each month, written the morning of service.",
        description:
          "Our chef walks the local market every morning. What ends up on your plate that evening depends on what was best at the stalls — heritage tomatoes from Volyn, butter from a single dairy in Sumy, fish landed off Odesa that afternoon. No printed menu, no choices. Just trust.",
        buttonText: "View this month",
        imageSrc:
          "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1600&q=80",
        imageAlt: "A composed plate of food in a fine-dining setting",
      },
      {
        id: "cellar",
        iconName: "wine",
        label: "The Cellar",
        badge: "Wine pairings",
        title: "A cellar of small growers, paired course by course.",
        description:
          "Our sommelier favours low-intervention winemakers from Georgia, the Loire, and the Carpathian foothills. Every pour is matched to the course in front of you — a glass of skin-contact riesling beside the smoked beetroot, a dry méthode traditionelle with the last cheese.",
        buttonText: "See the cellar",
        imageSrc:
          "https://images.unsplash.com/photo-1543007630-9710e4a00a20?auto=format&fit=crop&w=1600&q=80",
        imageAlt: "A glass of red wine on a candle-lit table",
      },
      {
        id: "room",
        iconName: "sofa",
        label: "The Room",
        badge: "28 seats",
        title: "A converted 19th-century bakery, restored room by room.",
        description:
          "We seat twenty-eight people across a single bar and four communal tables. Open kitchen. Original brick vault. One menu, one seating, two and a half hours from amuse to mignardise — long enough to feel like an evening, short enough to feel deliberate.",
        buttonText: "See the space",
        imageSrc:
          "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1600&q=80",
        imageAlt: "An intimate restaurant interior with warm lighting",
      },
    ],
  },

  // 6 ─── Testimonials section ────────────────────────────────────────────
  testimonials: {
    eyebrow: "What they say",
    heading: "Voices from the",
    italicHeading: "room.",
    autoplay: true,
    items: [
      {
        quote:
          "I was floored. The mushroom-and-bone-marrow tartlet alone is worth the drive. They source like a Michelin star and serve like a neighbour.",
        name: "Tamar Mendelson",
        designation: "Restaurant critic, Salt Magazine",
        src: "https://images.unsplash.com/photo-1512316609839-ce289d3eba0a?q=80&w=1200&auto=format&fit=crop",
      },
      {
        quote:
          "This is the kind of room you take your parents to and watch them remember they used to enjoy long dinners. The space and the service do a quiet kind of work.",
        name: "Joe Charlescraft",
        designation: "Frequent diner",
        src: "https://images.unsplash.com/photo-1628749528992-f5702133b686?q=80&w=1200&auto=format&fit=crop",
      },
      {
        quote:
          "Tavolo treats wine the way a good bookshop treats books — with personality. The pét-nat alongside the smoked beetroot is a pairing I will think about for years.",
        name: "Martina Edelweist",
        designation: "Sommelier, Vinea Bar",
        src: "https://images.unsplash.com/photo-1524267213992-b76e8577d046?q=80&w=1200&auto=format&fit=crop",
      },
      {
        quote:
          "I came in expecting fine dining theatre. I left with the recipe for the bread course on the back of my receipt. Everyone working here clearly loves it.",
        name: "Omar Reza",
        designation: "First-time guest",
        src: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=1200&auto=format&fit=crop",
      },
    ],
  },

  // 7 ─── Footer ──────────────────────────────────────────────────────────
  footer: {
    description:
      "An eight-course seasonal tasting menu in the heart of the old town. Open Wednesday through Sunday. One seating, twenty-eight seats.",
    sections: [
      {
        title: "Visit",
        links: [
          { name: "Reservations", href: "#reserve" },
          { name: "Find us", href: "#" },
          { name: "Private events", href: "#" },
          { name: "Gift dining", href: "#" },
        ],
      },
      {
        title: "Menus",
        links: [
          { name: "This month", href: "#features" },
          { name: "Wine list", href: "#features" },
          { name: "Dietary notes", href: "#" },
          { name: "Cooking classes", href: "#" },
        ],
      },
      {
        title: "Stories",
        links: [
          { name: "The kitchen", href: "#" },
          { name: "Our farmers", href: "#" },
          { name: "Press & reviews", href: "#" },
          { name: "Careers", href: "#" },
        ],
      },
    ],
    social: {
      instagram: "#",
      facebook: "#",
      twitter: "#",
    },
    waitlistPlaceholder: "Join the wait-list",
    waitlistCta: "Join",
    copyright: "© 2026 Tavolo. Wood-fired since 2019.",
    legalLinks: [
      { name: "Privacy", href: "#" },
      { name: "Allergens", href: "#" },
      { name: "House policy", href: "#" },
    ],
  },
};

export default brand;
