export type ServiceGroup = "interiors" | "improvements";

export const serviceGroups: { key: ServiceGroup; title: string; eyebrow: string; subtitle: string; href: string }[] = [
  {
    key: "interiors",
    eyebrow: "Our Speciality",
    title: "Kitchens & Fitted Interiors",
    subtitle: "Kitchen design, fitting and door replacement, plus fitted bedrooms and home offices — the work we know best.",
    href: "/kitchens-and-interiors",
  },
  {
    key: "improvements",
    eyebrow: "Around The Home",
    title: "Home Improvements & Repairs",
    subtitle: "Pergolas, garden rooms, media walls and handyman jobs, priced clearly and done properly.",
    href: "/services#improvements",
  },
];

export type Service = {
  group: ServiceGroup;
  slug: string;
  title: string;
  icon: string; // lucide-react icon name, mapped in components/icon-map.tsx
  swatch: string; // hex colour for the paint-swatch tag
  teaser: string; // short one-liner for compact cards
  description: string; // longer copy for the services page
  href?: string; // optional dedicated page, falls back to /contact
  ctaLabel?: string; // card button text, defaults to "View pricing"
  // Fields used by service+location dynamic pages
  locationSlug?: string; // override slug used in /[service]/[location] routing
  tagline?: string;
  bullets?: string[];
};

export const services: Service[] = [
  {
    group: "interiors",
    slug: "kitchen-installation",
    title: "Kitchen Installation",
    icon: "Wrench",
    swatch: "#2B5FAD",
    teaser: "Full kitchen fits, from carcasses and worktops to the final tap.",
    description: "We fit complete kitchens from start to finish, including units, worktops, sinks, taps and integrated appliances, working to a fixed price agreed before we begin.",
    href: "/kitchen-installation",
    tagline: "Professional kitchen fitting from strip-out to final fix.",
    bullets: ["Full strip-out and disposal", "Unit and worktop installation", "Sink and waste connection", "Appliance installation", "Works with all major suppliers", "Fixed-price quotations"],
  },
  {
    group: "interiors",
    slug: "kitchen-door-replacement",
    title: "Kitchen Door Replacement",
    icon: "DoorOpen",
    swatch: "#0E9594",
    teaser: "New doors, panels and plinths on your existing units, without a full refit.",
    description: "If your kitchen units are still sound, replacing the doors, drawer fronts, end panels and plinths gives the room a completely new look for far less than a new kitchen, with much less disruption.",
    href: "/kitchen-door-replacement",
    tagline: "Kitchen door, panel and plinth replacement — a new look without a new kitchen.",
    bullets: ["Doors and drawer fronts", "End panels and plinths", "New handles and hinges", "Most standard units", "Far less disruption than a refit", "Fixed-price quotation"],
  },
  {
    group: "interiors",
    slug: "fitted-bedrooms",
    title: "Fitted Bedrooms",
    icon: "BedDouble",
    swatch: "#6B4FA0",
    teaser: "Fitted wardrobes and bedroom furniture, planned around your room.",
    description: "We plan and fit bedroom furniture built around your room, from a single run of wardrobes to a full fitted bedroom, making the most of alcoves, awkward corners and sloping ceilings.",
    href: "/fitted-bedrooms",
    ctaLabel: "Find out more",
    tagline: "Fitted wardrobes and bedroom furniture, planned and installed to suit your room.",
    bullets: ["Floor-to-ceiling fitted wardrobes", "Alcove and sloping-ceiling solutions", "Drawers and bedside units", "Hinged or sliding doors", "Interiors planned around you", "Fixed-price quotation"],
  },
  {
    group: "interiors",
    slug: "home-offices",
    title: "Home Offices",
    icon: "Laptop",
    swatch: "#C28A1E",
    teaser: "Fitted desks, storage and shelving that turn any room into a proper workspace.",
    description: "We fit home office furniture built to the space you have, whether that's a spare bedroom, a box room or an alcove, with desks, storage and shelving that keep work tidy and out of the way.",
    href: "/home-offices",
    ctaLabel: "Find out more",
    tagline: "Fitted home office furniture — desks, storage and shelving built to fit.",
    bullets: ["Fitted desks and workstations", "Built-in storage and shelving", "Box-room and alcove layouts", "Tidy cable management", "Finishes to match your home", "Fixed-price quotation"],
  },
  {
    group: "interiors",
    slug: "appliance-fitting",
    locationSlug: "appliance-installation",
    title: "Appliance Installation",
    icon: "PlugZap",
    swatch: "#8456A8",
    teaser: "Ovens, washing machines, dishwashers and more, fitted safely.",
    description: "We fit and connect domestic appliances, including ovens, hobs, washing machines, dishwashers and fridge-freezers, and take the old packaging away with us.",
    href: "/appliance-installation",
    tagline: "Professional fitting of washing machines, dishwashers, ovens, hobs and more.",
    bullets: ["Washing machine installation", "Dishwasher fitting", "Electric oven and hob installation", "Integrated appliance fitting", "Transit bolt removal included", "Connection tested before handover"],
  },
  {
    group: "improvements",
    slug: "pergolas-gazebos",
    locationSlug: "pergolas",
    title: "Pergolas & Gazebos",
    icon: "Umbrella",
    swatch: "#4C9A56",
    teaser: "Built outdoor structures that make more of your garden, year-round.",
    description: "We design and build pergolas and gazebos to suit your garden, giving you a shaded, sheltered space to enjoy outside, built to last through British weather.",
    href: "/pergolas",
    tagline: "Timber and aluminium pergolas and gazebos — designed and built for your garden.",
    bullets: ["Timber and aluminium options", "Freestanding and wall-mounted", "Louvred roof systems", "Integrated lighting available", "Permitted development guidance", "Built to last"],
  },
  {
    group: "improvements",
    slug: "garden-rooms",
    title: "Garden Rooms",
    icon: "Warehouse",
    swatch: "#B0623C",
    teaser: "A fully built garden room, ready to use as an office, gym or studio.",
    description: "We build insulated garden rooms that give you extra living space without the cost or disruption of an extension, fitted out and ready for power and lighting.",
    href: "/garden-rooms",
    tagline: "Fully insulated garden rooms for home offices, studios and leisure spaces.",
    bullets: ["Fully insulated for year-round use", "Suitable for offices, studios and gyms", "Electrical connection included", "Interior finishing available", "Permitted development advice", "Adds value to your property"],
  },
  {
    group: "improvements",
    slug: "media-walls",
    title: "Media Walls",
    icon: "Flame",
    swatch: "#C2452E",
    teaser: "Bespoke media walls with electric fireplaces, storage and lighting.",
    description: "We design and build bespoke media walls featuring TV recesses, electric fireplaces, integrated storage and LED lighting, finished ready for decoration.",
    href: "/media-walls",
    tagline: "Bespoke media wall construction with electric fireplaces, TV recesses and LED lighting.",
    bullets: ["Bespoke media wall construction", "Electric fireplace installation", "TV recess and mounting", "LED lighting integration", "Hidden cable management", "Supply and install packages"],
  },
  {
    group: "improvements",
    slug: "handyman",
    title: "Handyman",
    icon: "Hammer",
    swatch: "#F2660B",
    teaser: "From a wonky shelf or dripping tap to a full list of odd jobs, sorted in one visit.",
    description: "Our handyman service covers the small jobs that pile up around the house: fixing, fitting, hanging and repairing, including small plumbing jobs like taps, toilets and radiator valves. Book a Minimum Visit for a single task or a Half or Full Day to work through a longer list.",
    href: "/handyman",
    tagline: "Reliable handyman services — odd jobs, repairs and installations done properly.",
    bullets: ["TV wall mounting", "Flat-pack furniture assembly", "Door fitting and adjustment", "Small plumbing repairs", "General home repairs", "Half-day and full-day packages"],
  },
];

export function getServiceBySlug(slug: string) {
  return services.find((service) => service.slug === slug);
}
