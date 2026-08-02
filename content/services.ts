// Canonical service taxonomy. Source of truth: SKILLS.md — keep this file and that
// doc in sync; do not edit the category/sub-service list here without updating SKILLS.md too.

export type Service = {
  slug: string;
  name: string;
  subServices: string[];
  description?: string; // written per PLAN.md Phase 3
};

export type ServiceCategory = Service;

export const services: ServiceCategory[] = [
  {
    slug: "bricklaying",
    name: "Bricklaying",
    subServices: ["Extensions", "Alterations & Additions", "Brick Pointing", "Basic Bricklaying"],
  },
  {
    slug: "concreting",
    name: "Concreting",
    subServices: ["Basic Concreting"],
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
  },
  {
    slug: "rendering",
    name: "Rendering",
    subServices: ["Cement Render", "Bagging"],
  },
  {
    slug: "plastering-gyprock",
    name: "Plastering & Gyprock",
    subServices: [],
  },
  {
    slug: "retaining-walls",
    name: "Retaining Walls",
    subServices: [],
  },
  {
    slug: "waterproofing",
    name: "Waterproofing",
    subServices: ["Seal Showers"],
  },
  {
    slug: "landscaping-gardening",
    name: "Landscaping & Gardening",
    subServices: [],
  },
  {
    slug: "garden-maintenance",
    name: "Garden Maintenance",
    subServices: ["Garden Cleanup"],
  },
  {
    slug: "lawn-turf",
    name: "Lawn & Turf",
    subServices: ["Synthetic Turf Supply & Install", "Artificial Grass Installation"],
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
  },
  {
    slug: "patios-driveways",
    name: "Patios & Driveways",
    subServices: ["Patios", "Driveways"],
  },
];
