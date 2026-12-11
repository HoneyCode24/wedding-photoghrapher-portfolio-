export interface FilmStripFrameItem {
  id: string;
  src: string;
  title: string;
  couple?: string;
  location?: string;
  film?: string;
  position?: string; // e.g. "center", "center 30%", "top", "65% center"
}

// 8 Distinct, 3:2 Landscape High-Resolution Wedding Photographs (Zero Crop - Fully Visible)
export const DEFAULT_FILM_FRAMES: FilmStripFrameItem[] = [
  {
    id: 'frame-01',
    src: '/images/frame-01-veil-landscape.jpg',
    title: 'Terrace Vows & Billowing Veil',
    couple: 'Clara & Julian',
    location: 'Brooklyn Bridge & Tribeca, NY',
    film: 'KODAK VISION3 50D',
    position: 'center',
  },
  {
    id: 'frame-02',
    src: '/images/frame-02-laughing-landscape.jpg',
    title: 'Unstaged Champagne Toasts',
    couple: 'Clara & Julian',
    location: 'The Industrial Loft, Tribeca',
    film: 'KODAK VISION3 50D',
    position: 'center',
  },
  {
    id: 'frame-03',
    src: '/images/story-01-reception.jpg',
    title: 'Candlelit Banquet Hall',
    couple: 'Clara & Julian',
    location: 'Warehouse Candlelight Dinner',
    film: 'KODAK VISION3 500T',
    position: 'center',
  },
  {
    id: 'frame-04',
    src: '/images/side-left.webp',
    title: 'Silk Lace Couture Drapery',
    couple: 'Vivienne & Henri',
    location: 'Château de Villette, Paris',
    film: 'KODAK EKTACHROME 100D',
    position: 'center',
  },
  {
    id: 'frame-05',
    src: '/images/frame-lake-como.jpg',
    title: 'Riva Speedboat Arrival',
    couple: 'Camille & Mateo',
    location: 'Villa Balbiano, Lake Como',
    film: 'KODAK VISION3 50D',
    position: 'center',
  },
  {
    id: 'frame-06',
    src: '/images/side-right.webp',
    title: 'The Aristocratic Portrait',
    couple: 'Elena & Marcus',
    location: 'Aynhoe Park, The Cotswolds',
    film: 'KODAK TRI-X 7266',
    position: 'center',
  },
  {
    id: 'frame-07',
    src: '/images/frame-mallorca.jpg',
    title: 'Marble Rotunda Ceremony',
    couple: 'Astrid & Soren',
    location: 'Son Marroig, Deià, Mallorca',
    film: 'KODAK VISION3 50D',
    position: 'center',
  },
  {
    id: 'frame-08',
    src: '/images/story-01-bw.jpg',
    title: '2 AM Dancefloor Abandon',
    couple: 'Clara & Julian',
    location: 'DUMBO Waterfront, NY',
    film: 'KODAK TRI-X 400',
    position: 'center',
  },
];
