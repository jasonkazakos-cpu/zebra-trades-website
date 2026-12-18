import type { GalleryImage } from "@/components/Gallery";

// Jason's own completed projects. Add new photos to public/images/recent-work
// (full size) and public/images/recent-work/thumbs (small), then list them here.
const dir = "/images/recent-work";

export type RecentWork = GalleryImage & { town?: string };

export const recentWork: RecentWork[] = [
  {
    src: `${dir}/indigo-solid-wood-kitchen-hertfordshire.webp`,
    alt: "Indigo painted solid wood shaker kitchen with white quartz island in Hertfordshire",
    caption: "Indigo solid wood kitchen · Hertfordshire",
  },
  {
    src: `${dir}/true-handleless-white-kitchen-black-trim.webp`,
    alt: "True handleless white kitchen island with black trim and dark worktop",
    caption: "True handleless white kitchen with black trim",
  },
  {
    src: `${dir}/cambridge-ivory-solid-wood-kitchen.webp`,
    alt: "Cambridge ivory solid wood kitchen with blue island under a vaulted ceiling",
    caption: "Cambridge ivory solid wood kitchen",
  },
  {
    src: `${dir}/open-plan-kitchen-brookmans-park.webp`,
    town: "brookmans-park",
    alt: "Open plan sage shaker kitchen with waterfall island in Brookmans Park",
    caption: "Open plan kitchen · Brookmans Park",
  },
  {
    src: `${dir}/drinks-station-bar-cuffley.webp`,
    town: "cuffley",
    alt: "Dark painted drinks station and bar with granite worktop in Cuffley",
    caption: "Drinks station & bar · Cuffley",
  },
  {
    src: `${dir}/luxury-office-solid-wood-waltham-abbey.webp`,
    town: "waltham-abbey",
    alt: "Luxury home office with solid wood cabinets, lit shelving and granite worktops in Waltham Abbey",
    caption: "Luxury solid wood office · Waltham Abbey",
  },
  {
    src: `${dir}/marble-desk-goffs-oak.webp`,
    town: "goffs-oak",
    alt: "Waterfall granite desk with fitted cabinetry in Goffs Oak",
    caption: "Stone desk & fitted shelving · Goffs Oak",
  },
  {
    src: `${dir}/butler-pantry-larder-cabinet-hertford.webp`,
    town: "hertford",
    alt: "Butler pantry larder cabinet with oak interior and spice racks in Hertford",
    caption: "Butler pantry larder cabinet · Hertford",
  },
];
