export interface Story {
  id: string;
  index: string; // e.g. "01"
  couple: string;
  location: string;
  shortLocation: string;
  season: string;
  filmStock: string;
  description: string;
  images: {
    mainLaughing: string;
    veilPortrait: string;
    bwParty: string;
    warmReception: string;
    sideLeft?: string;
    sideRight?: string;
    prepDetail: string;
    leftProfile: string;
    railStack: {
      url: string;
      caption: string;
    }[];
  };
  gallery: string[];
}

export const STORIES: Story[] = [
  {
    id: "clara-julian",
    index: "01",
    couple: "Clara & Julian",
    location: "The Industrial Loft & Brooklyn Bridge, New York",
    shortLocation: "New York",
    season: "Autumn 2024",
    filmStock: "Contax 645 · Kodak Portra 400 & Tri-X 400",
    description: "An unapologetically intimate celebration weaving through Tribeca cobblestones and an airy waterfront warehouse in Brooklyn.",
    images: {
      mainLaughing: "/images/story-01-laughing.jpg",
      veilPortrait: "/images/story-01-veil.jpg",
      bwParty: "/images/story-01-bw.jpg",
      warmReception: "/images/story-01-reception.jpg",
      sideLeft: "/images/side-left.webp",
      sideRight: "/images/side-right.webp",
      prepDetail: "/images/story-01-veil.jpg",
      leftProfile: "/images/side-left.webp",
      railStack: [
        {
          url: "/images/story-01-reception.jpg",
          caption: "Cocktail toasts on the rooftop",
        },
        {
          url: "/images/story-01-laughing.jpg",
          caption: "Timber-beam ceremony under cascading smilax",
        },
        {
          url: "/images/story-01-bw.jpg",
          caption: "Dusk walk through DUMBO",
        },
      ],
    },
    gallery: [
      "/images/story-01-laughing.jpg",
      "/images/story-01-veil.jpg",
      "/images/story-01-bw.jpg",
      "/images/story-01-reception.jpg",
    ],
  },
  {
    id: "camille-mateo",
    index: "02",
    couple: "Camille & Mateo",
    location: "Villa Balbiano, Lake Como, Italy",
    shortLocation: "Lake Como",
    season: "Summer 2024",
    filmStock: "Leica M6 · Cinestill 50D · 35mm Summicron",
    description: "Classic Italian romance framed by cypress avenues, Riva wooden speedboats, and black-tie candlelit terrace dining.",
    images: {
      mainLaughing: "https://images.unsplash.com/photo-1532712938310-34cb3982ef74?auto=format&fit=crop&w=1200&q=85",
      veilPortrait: "https://images.unsplash.com/photo-1594552072238-b8a33785b261?auto=format&fit=crop&w=1000&q=85",
      bwParty: "https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?auto=format&fit=crop&w=1000&q=85",
      warmReception: "https://images.unsplash.com/photo-1470753937643-efeb931202a9?auto=format&fit=crop&w=1000&q=85",
      prepDetail: "https://images.unsplash.com/photo-1606800052052-a08af7148866?auto=format&fit=crop&w=1000&q=85",
      leftProfile: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=1000&q=85",
      railStack: [
        {
          url: "https://images.unsplash.com/photo-1509927083803-4bd519298ac4?auto=format&fit=crop&w=600&q=80",
          caption: "Wooden speedboat arrival across Como",
        },
        {
          url: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=600&q=80",
          caption: "Terrace vows overlooking Bellagio",
        },
        {
          url: "https://images.unsplash.com/photo-1469371670807-013ccf25f16a?auto=format&fit=crop&w=600&q=80",
          caption: "Champagne tower under olive groves",
        },
      ],
    },
    gallery: [
      "https://images.unsplash.com/photo-1532712938310-34cb3982ef74?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1594552072238-b8a33785b261?auto=format&fit=crop&w=1000&q=85",
      "https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?auto=format&fit=crop&w=1000&q=85",
      "https://images.unsplash.com/photo-1470753937643-efeb931202a9?auto=format&fit=crop&w=1000&q=85",
    ],
  },
  {
    id: "astrid-soren",
    index: "03",
    couple: "Astrid & Soren",
    location: "Son Marroig, Deià, Mallorca",
    shortLocation: "Mallorca",
    season: "Late Spring 2024",
    filmStock: "Hasselblad 500C/M · Ilford HP5 Plus",
    description: "Sun-drenched Mediterranean limestone cliffs, architectural drapery, and unstructured laughter until sunrise.",
    images: {
      mainLaughing: "https://images.unsplash.com/photo-1606800052052-a08af7148866?auto=format&fit=crop&w=1200&q=85",
      veilPortrait: "https://images.unsplash.com/photo-1509927083803-4bd519298ac4?auto=format&fit=crop&w=1000&q=85",
      bwParty: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1000&q=85",
      warmReception: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1000&q=85",
      prepDetail: "https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=1000&q=85",
      leftProfile: "https://images.unsplash.com/photo-1537633552985-df8429e8048b?auto=format&fit=crop&w=1000&q=85",
      railStack: [
        {
          url: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=600&q=80",
          caption: "Marble rotunda overlooking the Balearic Sea",
        },
        {
          url: "https://images.unsplash.com/photo-1545232979-8bf68ee9b1af?auto=format&fit=crop&w=600&q=80",
          caption: "Fireside flamenco into the small hours",
        },
        {
          url: "https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=600&q=80",
          caption: "Silk scarves in the coastal breeze",
        },
      ],
    },
    gallery: [
      "https://images.unsplash.com/photo-1606800052052-a08af7148866?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1509927083803-4bd519298ac4?auto=format&fit=crop&w=1000&q=85",
      "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1000&q=85",
    ],
  },
  {
    id: "elena-marcus",
    index: "04",
    couple: "Elena & Marcus",
    location: "Aynhoe Park, The Cotswolds, United Kingdom",
    shortLocation: "Cotswolds",
    season: "Winter 2024",
    filmStock: "Mamiya 7II · Kodak Tri-X 400 · 80mm f/4",
    description: "Whimsical high-fashion surrealism meet aristocratic warmth with candlelit banquet halls and midnight champagne.",
    images: {
      mainLaughing: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1200&q=85",
      veilPortrait: "https://images.unsplash.com/photo-1537633552985-df8429e8048b?auto=format&fit=crop&w=1000&q=85",
      bwParty: "https://images.unsplash.com/photo-1545232979-8bf68ee9b1af?auto=format&fit=crop&w=1000&q=85",
      warmReception: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1000&q=85",
      prepDetail: "https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=1000&q=85",
      leftProfile: "https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=1000&q=85",
      railStack: [
        {
          url: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=600&q=80",
          caption: "Grand drawing room dinner by candlelight",
        },
        {
          url: "https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?auto=format&fit=crop&w=600&q=80",
          caption: "Vintage Aston Martin getaway",
        },
        {
          url: "https://images.unsplash.com/photo-1591604466107-ec97de577aff?auto=format&fit=crop&w=600&q=80",
          caption: "Misty country estate stroll",
        },
      ],
    },
    gallery: [
      "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1537633552985-df8429e8048b?auto=format&fit=crop&w=1000&q=85",
    ],
  },
  {
    id: "vivienne-henri",
    index: "05",
    couple: "Vivienne & Henri",
    location: "Château de Villette, Île-de-France, France",
    shortLocation: "Paris",
    season: "Autumn 2024",
    filmStock: "Contax T2 · Kodak Gold 200 · 35mm",
    description: "Couture Vivienne Westwood gown, neoclassical limestone orangeries, and an effortless French dinner that stretched into dusk.",
    images: {
      mainLaughing: "https://images.unsplash.com/photo-1591604466107-ec97de577aff?auto=format&fit=crop&w=1200&q=85",
      veilPortrait: "https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=1000&q=85",
      bwParty: "https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?auto=format&fit=crop&w=1000&q=85",
      warmReception: "https://images.unsplash.com/photo-1470753937643-efeb931202a9?auto=format&fit=crop&w=1000&q=85",
      prepDetail: "https://images.unsplash.com/photo-1606800052052-a08af7148866?auto=format&fit=crop&w=1000&q=85",
      leftProfile: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=1000&q=85",
      railStack: [
        {
          url: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=600&q=80",
          caption: "Orangerie feast with garden roses",
        },
        {
          url: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=600&q=80",
          caption: "Fountain portraits at twilight",
        },
        {
          url: "https://images.unsplash.com/photo-1509927083803-4bd519298ac4?auto=format&fit=crop&w=600&q=80",
          caption: "Late night courtyard waltz",
        },
      ],
    },
    gallery: [
      "https://images.unsplash.com/photo-1591604466107-ec97de577aff?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=1000&q=85",
    ],
  },
];

