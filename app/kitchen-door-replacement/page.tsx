import type { Metadata } from "next";
import InteriorServicePage from "@/components/InteriorServicePage";
import type { GalleryImage } from "@/components/Gallery";

export const metadata: Metadata = {
  title: "Kitchen Door Replacement in Cheshunt & Hertfordshire",
  description:
    "Kitchen door replacement in Cheshunt and Hertfordshire. New doors, drawer fronts, end panels and plinths on your existing units, with a fixed price agreed before we start.",
  keywords: [
    "Kitchen Door Replacement Cheshunt",
    "Replacement Kitchen Doors Hertfordshire",
    "Kitchen Makeover Cheshunt",
    "Kitchen Refresh Hertfordshire",
  ],
  alternates: { canonical: "/kitchen-door-replacement" },
};

const dir = "/images/kitchen-gallery";

const gallery: GalleryImage[] = [
  { src: `${dir}/before-and-after-indigo-shaker-door-cheshunt.webp`, alt: "Before and after indigo shaker kitchen doors in Cheshunt", caption: "Indigo Shaker Doors — Cheshunt" },
  { src: `${dir}/before-and-after-sky-blue-slab-flat-door-hoddesdon.webp`, alt: "Before and after sky blue slab kitchen doors in Hoddesdon", caption: "Sky Blue Slab Doors — Hoddesdon" },
  { src: `${dir}/before-and-after-blue-and-cashmere-wooden-kitchen-doors-hertford-.webp`, alt: "Before and after blue and cashmere wooden kitchen doors in Hertford", caption: "Blue & Cashmere Wooden Doors — Hertford" },
  { src: `${dir}/before-and-after-blue-and-cashmere-wooden-kitchen-doors-hertford-town.webp`, alt: "Before and after blue and cashmere wooden kitchen doors in Hertford town", caption: "Blue & Cashmere Wooden Doors — Hertford Town" },
  { src: `${dir}/before-and-after-black-and-off-white-kitchen-slab-flat-door-easy-clean-goffs-oak.webp`, alt: "Before and after black and off-white slab kitchen doors in Goffs Oak", caption: "Black & Off-White Slab Doors — Goffs Oak" },
  { src: `${dir}/before-and-after-black-and-white-gloss-kitchen-slab-flat-door-easy-clean-cuffley.webp`, alt: "Before and after black and white gloss slab kitchen doors in Cuffley", caption: "Black & White Gloss Slab Doors — Cuffley" },
  { src: `${dir}/before-and-after-flat-slab-door-off-white-matt-goffs-oak.webp`, alt: "Before and after off-white matt slab kitchen doors in Goffs Oak", caption: "Off-White Matt Slab Doors — Goffs Oak" },
  { src: `${dir}/before-and-after-flat-slab-door-off-white-matt-hertfordshire.webp`, alt: "Before and after off-white matt slab kitchen doors in Hertfordshire", caption: "Off-White Matt Slab Doors — Hertfordshire" },
  { src: `${dir}/before-and-after-ivory-shaker-solid-wood-door-hertfordshire-kitchen.webp`, alt: "Before and after ivory shaker solid wood kitchen doors in Hertfordshire", caption: "Ivory Shaker Solid Wood Doors — Hertfordshire" },
  { src: `${dir}/before-and-after-shaker-solid-wood-italian-doors-hertfordshire.webp`, alt: "Before and after shaker solid wood Italian kitchen doors in Hertfordshire", caption: "Solid Wood Italian Shaker Doors — Hertfordshire" },
  { src: `${dir}/before-and-after-sage-green-shaker-door.webp`, alt: "Before and after sage green shaker kitchen doors", caption: "Sage Green Shaker Doors" },
  { src: `${dir}/before-and-after-dark-grey-gloss-slab-flat-door.webp`, alt: "Before and after dark grey gloss slab kitchen doors", caption: "Dark Grey Gloss Slab Doors" },
];

export default function KitchenDoorReplacementPage() {
  return (
    <InteriorServicePage
      serviceSlug="kitchen-door-replacement"
      eyebrow="Kitchen Door Replacement"
      heading="Kitchen Door Replacement in Hertfordshire"
      intro="If your units are still sound, new doors, drawer fronts, end panels and plinths can make your kitchen look brand new, for far less than a full refit and with far less disruption."
      priceNote="Labour from £1,795 · Fixed price after a free survey"
      gallery={gallery}
      galleryTitle="Kitchen Door Makeovers"
      includedTitle="What A Door Replacement Covers"
      included={[
        "Measuring every door, drawer front and panel on a free survey",
        "Removing your old doors, drawer fronts and panels",
        "Fitting new doors and drawer fronts, aligned and adjusted",
        "New end panels, plinths and fillers where needed",
        "New handles and soft-close hinges fitted",
        "Old doors taken away and the kitchen left clean",
      ]}
      steps={[
        { number: "01", title: "Free Survey", body: "We check your units are in good condition and measure every door, drawer and panel." },
        { number: "02", title: "Choose Your Style", body: "Talk through colours, finishes and handles, from slab and handleless to shaker and solid wood." },
        { number: "03", title: "Fixed Quotation", body: "A written price for the whole job, agreed before anything is ordered." },
        { number: "04", title: "Fitting Day", body: "Old doors off, new doors on, everything aligned and adjusted. Most kitchens stay usable throughout." },
        { number: "05", title: "Handover", body: "A final check-through with you, and we come back if anything needs a tweak." },
      ]}
      faqs={[
        {
          question: "Is door replacement right for my kitchen?",
          answer:
            "If your cabinets are solid, dry and the layout works for you, replacing the doors is usually the best-value way to update a kitchen. If the carcasses are damaged or you want a different layout, a full installation may be better, and we'll tell you honestly on the survey.",
        },
        {
          question: "How much does kitchen door replacement cost?",
          answer:
            "Labour starts from £1,795 for an average kitchen. The final price depends on the number of doors and panels and the finish you choose, and you'll get a fixed written quote before we start.",
        },
        {
          question: "Can I change the worktops at the same time?",
          answer:
            "Yes. New worktops, handles, sinks and taps are often done alongside new doors. We'll include anything you'd like in the same quotation.",
        },
        {
          question: "How long does it take?",
          answer:
            "Most door replacements are completed in a day or two once the doors arrive, depending on the size of the kitchen.",
        },
        {
          question: "Are you insured?",
          answer: "Yes. Every job we carry out is covered by public liability insurance.",
        },
      ]}
      ctaTitle="Give Your Kitchen A New Look"
      ctaSubtitle="Book a free survey and get a fixed, written price for new doors, panels and plinths."
    />
  );
}
