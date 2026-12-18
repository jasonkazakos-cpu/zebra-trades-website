import type { Metadata } from "next";
import InteriorServicePage from "@/components/InteriorServicePage";

export const metadata: Metadata = {
  title: "Fitted Bedrooms & Wardrobes in Cheshunt & Hertfordshire",
  description:
    "Fitted bedrooms and fitted wardrobes in Cheshunt and Hertfordshire, planned around your room, including alcoves and sloping ceilings. Free survey and fixed-price quote.",
  keywords: [
    "Fitted Bedrooms Cheshunt",
    "Fitted Wardrobes Cheshunt",
    "Fitted Wardrobes Hertfordshire",
    "Bedroom Furniture Fitter Hertfordshire",
  ],
  alternates: { canonical: "/fitted-bedrooms" },
};

export default function FittedBedroomsPage() {
  return (
    <InteriorServicePage
      serviceSlug="fitted-bedrooms"
      eyebrow="Fitted Bedrooms"
      heading="Fitted Bedrooms & Wardrobes in Hertfordshire"
      intro="Bedroom furniture planned and fitted around your room, from a single run of wardrobes to a complete fitted bedroom, using every bit of space including alcoves, corners and sloping ceilings."
      priceNote="Free survey · Fixed, written quotation"
      includedTitle="What We Can Fit"
      included={[
        "Floor-to-ceiling fitted wardrobes",
        "Alcove, corner and sloping-ceiling wardrobes",
        "Hinged or sliding wardrobe doors",
        "Drawer units, bedside cabinets and dressing tables",
        "Wardrobe interiors planned around how you use them",
        "Fitting of bedroom furniture you've already bought",
      ]}
      steps={[
        { number: "01", title: "Free Survey", body: "We measure the room and talk through what you need to store and how you use the space." },
        { number: "02", title: "Plan & Finishes", body: "We agree the layout, door style, colours and interior fittings with you." },
        { number: "03", title: "Fixed Quotation", body: "A written price for the whole job, agreed before anything is ordered." },
        { number: "04", title: "Installation", body: "Your furniture fitted, scribed to the walls and ceiling, with doors aligned and adjusted." },
        { number: "05", title: "Handover", body: "A final check-through with you, and we come back if anything needs a tweak." },
      ]}
      faqs={[
        {
          question: "Do you provide free quotations?",
          answer:
            "Yes. We visit, measure up and talk through your ideas, then send a fixed, written quote with no obligation to go ahead.",
        },
        {
          question: "Can you fit wardrobes into alcoves or under a sloping ceiling?",
          answer:
            "Yes. Fitted furniture is ideal for awkward spaces. We plan the wardrobes around the room so alcoves, chimney breasts and sloping ceilings become useful storage.",
        },
        {
          question: "Can you install bedroom furniture I've already bought?",
          answer:
            "Yes. If you've bought fitted bedroom furniture from a retailer, we can install it for you. We'll quote once we've seen what's involved.",
        },
        {
          question: "Are you insured?",
          answer: "Yes. Every job we carry out is covered by public liability insurance.",
        },
      ]}
      ctaTitle="Planning A Fitted Bedroom?"
      ctaSubtitle="Book a free survey and get a fixed, written price for your fitted wardrobes and bedroom furniture."
    />
  );
}
