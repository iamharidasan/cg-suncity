export const navigation = [
  ["Overview", "overview"],
  ["Residences", "residences"],
  ["Amenities", "zones"],
  ["Moments", "gallery"],
  ["Location", "location"],
] as const;

export const facts = [
  ["198+", " Life style Amenities"],
  ["Vaastu", "compliant"],
  ["2026 Multi level", "Quality check"],
] as const;

export const residences = [
  {
    name: "2 BHK",
    tag: "The Essentials",
    area: "~ 763 sq. ft.*",
    image: "res-2bhk.jpg",
    alt: "Maitri Park 2 BHK living room with study and city view",
  },
  {
    name: "3 BHK",
    tag: "Your Ideal Home Canvas",
    area: "~ 1,119 sq. ft.*",
    image: "res-3bhk.jpg",
    alt: "Maitri Park 3 BHK living room opening to a golf-view balcony",
  },
  {
    name: "4 BHK",
    tag: "Your Private Paradise",
    area: "~ 1,711 sq. ft.*",
    image: "res-4bhk.jpg",
    alt: "Maitri Park 4 BHK formal dining room",
  },
];

export type Residence = (typeof residences)[number];

export const zones = [
  {
    label: "Center Aera",
    image: "img-04.jpg",
    alt: "High-street retail promenade at the Urban Zone",
    amenities: ["High Street Retail", "Multi-Purpose Court"],
  },
  {
    label: "Ribbon Seating",
    image: "zone-maitri.jpg",
    alt: "Private parterre garden walks in the Maitri Zone",
    amenities: ["Amphitheatre", "Aqua Gym", "Clubhouse", "Grand Lawn", "Jacuzzi", "Kid’s Play Area", "Kid’s Pool"],
  },
  {
    label: "Entry Zone",
    image: "img-15.jpg",
    alt: "Lantern-lit nature trail through the Miyawaki forest",
    amenities: [
      "Friendship Pavilion",
      "Miyawaki Forest",
      "Multi-Function Lawn",
      "Nature Adventure Tower",
      "Padel Court",
      "Pickle Court",
    ],
  },
];

export const moments = [
  ["Kids Play Area", "Kids Play Area", "img-08.jpg", 1800, 1170],
  ["The Water Body", "A chandeliered welcome", "img-12.jpg", 1800, 1350],
  ["The Tropical Forest", "A hotel-like arrival, every day", "img-06.jpg", 1255, 744],
  ["The Gym", "Morning walks and parterre lawns", "img-16.jpg", 1800, 900],
  ["Triple Hight Entry", "Match-ready, every morning", "img-09.jpg", 1800, 1009],
] as const;

export const locations = [
  ["Metro Line 2B", "At doorstep"],
  ["Eastern Freeway", "2 min"],
  ["Eastern Expressway", "5 min"],
  ["Santacruz–Chembur Link Road", "6 min"],
  ["Bandra–Kurla Complex (BKC)", "20 min"],
  ["Bombay Presidency Golf Club", "1.8 km"],
  ["Chhatrapati Shivaji Intl. Airport", "25 min"],
] as const;
