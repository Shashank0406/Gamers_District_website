export const BRAND = {
  name: "Gamers District",
  shortName: "GD",
  domain: "https://www.thegamersdistrict.com",
  location: {
    area: "Kokapet",
    city: "Hyderabad",
    state: "Telangana",
    country: "India",
    display: "Kokapet, Hyderabad",
    full: "Kokapet, Hyderabad, Telangana",
  },
  /** Opening: 2 January 2027, 12:00 AM IST */
  openingDateIso: "2027-01-01T18:30:00.000Z",
  openingDisplay: "2 JANUARY 2027",
  openingShort: "02.01.2027",
  tagline: "YOUR GAME. YOUR DISTRICT. YOUR RULES.",
  email: "gamersdistrict27@gmail.com",
  instagram: "https://www.instagram.com/thegamersdistrict",
  mapsUrl: "https://maps.app.goo.gl/RY15u8gQ9uZ2ncUJ6",
  phone: "",
} as const;

export const NAV_LINKS = [
  { label: "HOME", href: "/#home" },
  { label: "THE EXPERIENCE", href: "/#experience" },
  { label: "ABOUT GD", href: "/#about" },
  { label: "LOCATION", href: "/#location" },
  { label: "TOURNAMENTS", href: "/tournaments/" },
] as const;

export const TOURNAMENT = {
  title: "TOURNAMENTS",
  headline: "ENTER THE DISTRICT CUP.",
  dateDisplay: "9 JANUARY 2027",
  dateShort: "09.01.2027",
  prize: "₹10,000",
  prizeBreakdown: "₹5,000 cash + ₹5,000 in GD hours",
  entryFee: "₹500 per team",
  teamSize: 5,
  upiId: "7075050408@hdfc",
  payeeName: "Gamers District Private Limited",
  recipientEmail: BRAND.email,
  formId: "lwg5quo44n8",
  formAction: "https://forminit.com/f/lwg5quo44n8",
  maxScreenshotBytes: 10 * 1024 * 1024,
  minAge: 10,
  maxAge: 80,
  whatsappConfirmation: "You will receive confirmation on WhatsApp.",
  whatsappPhoneHint:
    "Enter the WhatsApp phone number used for confirmation.",
} as const;

export const HERO = {
  headline: "ENTER THE NEXT LEVEL.",
  subheadline: "YOUR GAME. YOUR DISTRICT. YOUR RULES.",
  description:
    "A premium gaming destination in Kokapet — high-performance PCs, PlayStation lounges, racing simulators, and a community built for players who take the game seriously.",
  brandLine: "Gamers District · Kokapet, Hyderabad",
  primaryCta: { label: "DISCOVER GD", href: "/#experience" },
  secondaryCta: { label: "OPENING 02.01.2027", href: "/#opening" },
} as const;

export const EXPERIENCE = {
  title: "MORE THAN JUST GAMING.",
  subtitle:
    "Three ways to play under one roof — engineered for competitive edge and immersive nights.",
  cards: [
    {
      id: "pc",
      title: "PC GAMING",
      description:
        "High-refresh competitive setups built for ranked grind, LAN energy, and every title that matters. Walk in. Lock in. Dominate.",
      image: "/images/pc-gaming.jpg",
      alt: "Gamers District PC gaming floor with cyan-lit stations",
    },
    {
      id: "ps",
      title: "PLAYSTATION LOUNGE",
      description:
        "Couch co-op, fighting games, and cinematic single-player sessions on premium screens. Console nights, elevated.",
      image: "/images/playstation.jpg",
      alt: "Gamers District PlayStation lounge with sofas and wall screens",
    },
    {
      id: "racing",
      title: "RACING SIMULATORS",
      description:
        "Direct-drive wheels, force feedback, and cockpits that feel race-day real. From street circuits to F1 pace.",
      image: "/images/racing.jpg",
      alt: "Gamers District racing sim zone with triple-monitor rigs",
    },
  ],
} as const;

export const ABOUT = {
  title: "BUILT FOR GAMERS.",
  subtitle: "CREATED FOR THE COMMUNITY.",
  body: "Gamers District is more than stations and screens. It is a space designed for competitive gaming, premium setups, and the people who show up for each other — tournaments, immersive experiences, and nights that turn into legends.",
  points: [
    "Competitive gaming floors with performance-first hardware",
    "Premium setups tuned for comfort and long sessions",
    "A community hub for squads, solos, and new friends",
    "Tournaments and events that bring Kokapet together",
    "Immersive experiences beyond the standard café playbook",
  ],
  image: "/images/about.jpg",
  imageAlt: "Gamers District branded feature wall and gaming stations",
} as const;

export const OPENING = {
  title: "THE COUNTDOWN HAS BEGUN.",
  body: "Something new is coming to Kokapet. On 2 January 2027, Gamers District opens its doors — a destination for players who want more than just another café.",
} as const;

export const LOCATION = {
  title: "YOUR NEW GAMING DESTINATION.",
  body: "Find us in Kokapet, Hyderabad — a growing hub ready for a gaming landmark built for the community.",
  mapsLabel: "Open in Google Maps",
  mapsCta: "View on Google Maps",
} as const;

export const SEO = {
  title: "Gamers District | Premium Gaming Café in Hyderabad",
  description:
    "Gamers District — a premium gaming café opening 2 January 2027 in Kokapet, Hyderabad. PC gaming, PlayStation lounge, racing simulators, and community.",
  ogImage: "/images/hero.jpg",
} as const;
