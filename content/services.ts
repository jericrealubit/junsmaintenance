// Canonical service taxonomy. Source of truth: SKILLS.md — keep this file and that
// doc in sync; do not edit the category/sub-service list here without updating SKILLS.md too.

export type Service = {
  slug: string;
  name: string;
  subServices: string[];
  description?: string;
  photos?: string[];
};

export type ServiceCategory = Service;

export const services: ServiceCategory[] = [
  {
    slug: "bricklaying",
    name: "Bricklaying",
    subServices: ["Extensions", "Alterations & Additions", "Brick Pointing", "Basic Bricklaying"],
    description:
      "From new extensions to repairing damaged brickwork, quality bricklaying protects your home's structure and keeps it looking sharp for decades.",
    photos: ["/images/services/bricklaying-01.webp"],
  },
  {
    slug: "concreting",
    name: "Concreting",
    subServices: ["Basic Concreting"],
    description:
      "Durable concrete work for driveways, slabs, and paths — laid to handle Perth's weather and everyday wear without cracking or shifting.",
    photos: ["/images/services/concreting-01.webp"],
  },
  {
    slug: "paving",
    name: "Paving",
    subServices: [
      "Basic Paving",
      "Paths",
      "Outdoor Paving",
      "Driveways",
      "Driveway Paving Repair",
    ],
    description:
      "Hard-wearing paving for driveways, paths, and outdoor areas, plus repairs for cracked or uneven pavers so your property stays safe and looking its best.",
    photos: [
      "/images/services/paving-01.jpg",
      "/images/services/paving-02.jpg",
      "/images/services/paving-03.webp",
      "/images/services/paving-04.webp",
      "/images/services/paving-05.webp",
    ],
  },
  {
    slug: "tiling",
    name: "Tiling",
    subServices: [
      "Basic Tiling",
      "Wall Tiling",
      "Floor Tiling",
      "Tile Removal",
      "Mosaic",
      "Kitchen Tiling",
      "Bathroom Tiling",
      "Grouting & Regrouting",
      "Tile & Grout Cleaning",
    ],
    description:
      "Precise tiling for kitchens, bathrooms, and floors, plus regrouting and tile & grout cleaning to bring tired surfaces back to life.",
    photos: [
      "/images/services/tiling-01.webp",
      "/images/services/tiling-02.webp",
      "/images/services/tiling-03.webp",
      "/images/services/tiling-04.webp",
      "/images/services/tiling-05.webp",
      "/images/services/tiling-06.webp",
      "/images/services/tiling-07.webp",
    ],
  },
  {
    slug: "rendering",
    name: "Rendering",
    subServices: ["Cement Render", "Bagging"],
    description:
      "Cement render and bagging that smooths and protects exterior walls, giving your home a clean, modern finish that stands up to the elements.",
    photos: ["/images/services/rendering-01.webp"],
  },
  {
    slug: "plastering-gyprock",
    name: "Plastering & Gyprock",
    subServices: [],
    description:
      "Clean, straight plastering and gyprock work for walls and ceilings — patch repairs through to full sheeting, finished ready to paint.",
  },
  {
    slug: "retaining-walls",
    name: "Retaining Walls",
    subServices: [],
    description:
      "Solid retaining walls that hold back soil and level out sloped yards, built to manage drainage and last for years without shifting.",
    photos: ["/images/services/retaining-walls-01.webp"],
  },
  {
    slug: "waterproofing",
    name: "Waterproofing",
    subServices: ["Seal Showers"],
    description:
      "Reliable waterproofing and shower sealing that stops leaks before they start, protecting your home from costly water damage.",
    photos: ["/images/services/waterproofing-01.webp"],
  },
  {
    slug: "landscaping-gardening",
    name: "Landscaping & Gardening",
    subServices: [],
    description:
      "General landscaping and garden work to shape up your outdoor space, from garden beds to full yard makeovers.",
    photos: ["/images/services/landscaping-gardening-01.webp"],
  },
  {
    slug: "garden-maintenance",
    name: "Garden Maintenance",
    subServices: ["Garden Cleanup"],
    description:
      "Regular garden maintenance and cleanups that keep your property tidy and easy to enjoy, without the weekend effort.",
  },
  {
    slug: "lawn-turf",
    name: "Lawn & Turf",
    subServices: ["Synthetic Turf Supply & Install", "Artificial Grass Installation"],
    description:
      "Synthetic turf and artificial grass supply and installation for a lush, low-maintenance lawn all year round.",
    photos: ["/images/services/lawn-turf-01.webp"],
  },
  {
    slug: "handyman",
    name: "Handyman",
    subServices: [
      "Odd Jobs",
      "Picture & Mirror Hanging",
      "Floor Board Installation",
      "Basic Painting",
      "Planter Box Installation",
      "Letterbox Installation",
      "Basic Home Maintenance",
    ],
    description:
      "From hanging pictures to basic painting and general repairs, our handyman service covers the odd jobs around the house that keep piling up.",
    photos: ["/images/services/handyman-01.webp"],
  },
  {
    slug: "patios-driveways",
    name: "Patios & Driveways",
    subServices: ["Patios", "Driveways"],
    description:
      "Patios and driveways built to handle daily use while adding real value and street appeal to your property.",
    photos: [
      "/images/services/patios-driveways-01.jpg",
      "/images/services/patios-driveways-02.jpg",
      "/images/services/patios-driveways-03.webp",
    ],
  },
];
