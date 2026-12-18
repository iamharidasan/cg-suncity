export const navigation = [
  ["Overview", "overview"],
  ["Pricing", "pricing"],
  ["Residences", "residences"],
  ["Amenities", "zones"],
  ["Moments", "gallery"],
  ["Videos", "videos"],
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
  ["Chocolate Kids Play School", "2 mins"],
  ["Learn Hub – Preschool", "8 mins"],
  ["Peekaboo Play School & Learning Centre", "12 mins"],
  ["RiDi Mindz International Preschool", "15 mins"],
  ["Sparkle Montessori Preschool", "12 mins"],
  ["Kidz Wonder World Preschool", "12 mins"],
] as const;
