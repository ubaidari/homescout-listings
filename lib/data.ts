export type PropertyType = "apartment" | "house" | "condo";

export type Property = {
  id: string;
  title: string;
  type: PropertyType;
  price: number;
  beds: number;
  baths: number;
  area: number;
  city: string;
  description: string;
  image: string;
};

export const properties: Property[] = [
  {
    id: "pine-grove-residence",
    title: "Pine Grove Residence",
    type: "house",
    price: 925000,
    beds: 4,
    baths: 3,
    area: 2840,
    city: "Asheville",
    description:
      "A private forest-edge home with vaulted timber ceilings, an east-facing breakfast terrace, and layered landscaping that frames long mountain views.",
    image: "linear-gradient(135deg, #173d33 0%, #4f7f62 48%, #d3bd92 100%)"
  },
  {
    id: "harbor-stone-loft",
    title: "Harbor Stone Loft",
    type: "apartment",
    price: 515000,
    beds: 2,
    baths: 2,
    area: 1210,
    city: "Portland",
    description:
      "An airy apartment with masonry character, gallery lighting, and a flexible den overlooking a quiet tree-lined harbor district.",
    image: "linear-gradient(135deg, #203d37 0%, #7c8b75 52%, #cbb98d 100%)"
  },
  {
    id: "willow-court-condo",
    title: "Willow Court Condo",
    type: "condo",
    price: 648000,
    beds: 3,
    baths: 2,
    area: 1560,
    city: "Charleston",
    description:
      "A composed corner condo with deep balconies, refined stone finishes, and shared garden courtyards designed for slow evenings.",
    image: "linear-gradient(135deg, #102f2a 0%, #5c7262 45%, #bca575 100%)"
  },
  {
    id: "cedarline-house",
    title: "Cedarline House",
    type: "house",
    price: 1185000,
    beds: 5,
    baths: 4,
    area: 3520,
    city: "Bend",
    description:
      "A sculptural family home with cedar cladding, a sunken lounge, chef's kitchen, and a studio wing for remote work or guests.",
    image: "linear-gradient(135deg, #0f2926 0%, #496d57 50%, #d7c49a 100%)"
  },
  {
    id: "market-atelier-apartment",
    title: "Market Atelier Apartment",
    type: "apartment",
    price: 435000,
    beds: 1,
    baths: 1,
    area: 890,
    city: "Savannah",
    description:
      "A warm one-bedroom apartment with oversized windows, custom storage, and immediate access to markets, cafes, and pocket parks.",
    image: "linear-gradient(135deg, #1c4638 0%, #6c876d 46%, #ceb47f 100%)"
  },
  {
    id: "stone-terrace-condo",
    title: "Stone Terrace Condo",
    type: "condo",
    price: 782000,
    beds: 3,
    baths: 3,
    area: 1880,
    city: "Santa Fe",
    description:
      "A calm terrace residence with shaded outdoor rooms, mineral plaster walls, and a generous primary suite set apart from guest rooms.",
    image: "linear-gradient(135deg, #17352f 0%, #647864 50%, #c7b37f 100%)"
  }
];
