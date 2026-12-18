import type { Metadata } from "next";
import InteriorServicePage from "@/components/InteriorServicePage";

export const metadata: Metadata = {
  title: "Fitted Home Offices in Cheshunt & Hertfordshire",
  description:
    "Fitted home office furniture in Cheshunt and Hertfordshire: desks, storage and shelving built to fit spare rooms, box rooms and alcoves. Free survey and fixed-price quote.",
  keywords: [
    "Fitted Home Office Cheshunt",
    "Home Office Furniture Hertfordshire",
    "Fitted Desk Hertfordshire",
    "Built In Office Furniture Cheshunt",
  ],
  alternates: { canonical: "/home-offices" },
};

export default function HomeOfficesPage() {
  return (
    <InteriorServicePage
      serviceSlug="home-offices"
      eyebrow="Home Offices"
      heading="Fitted Home Offices in Hertfordshire"
      intro="Turn a spare bedroom, box room or alcove into a proper place to work, with a fitted desk, storage and shelving built to the space you have."
      priceNote="Free survey · Fixed, written quotation"
      includedTitle="What We Can Fit"
      included={[
        "Fitted desks and workstations, single or double",
        "Built-in cupboards, drawers and filing storage",
        "Shelving and display units",
        "Box-room and alcove layouts that make the most of small spaces",
        "Tidy cable routing so wires stay out of sight",
        "Spare-room layouts that combine an office with a guest bed",
      ]}
      steps={[
        { number: "01", title: "Free Survey", body: "We measure the room and talk through how you work and what you need to store." },
        { number: "02", title: "Plan & Finishes", body: "We agree the layout, desk size, storage and finishes with you." },
        { number: "03", title: "Fixed Quotation", body: "A written price for the whole job, agreed before anything is ordered." },
        { number: "04", title: "Installation", body: "Your office furniture fitted and scribed to the room, ready to use." },
        { number: "05", title: "Handover", body: "A final check-through with you, and we come back if anything needs a tweak." },
      ]}
      faqs={[
        {
          question: "Do you provide free quotations?",
          answer:
            "Yes. We visit, measure up and talk through your ideas, then send a fixed, written quote with no obligation to go ahead.",
        },
        {
          question: "Can you fit an office into a small box room?",
          answer:
            "Yes. Fitted furniture works especially well in small rooms because it's made to the exact space, so nothing is wasted.",
        },
        {
          question: "Can a home office double as a guest room?",
          answer:
            "Yes. We can plan the room so it works as an office day to day and still has space for guests when you need it.",
        },
        {
          question: "Would a garden room office suit me better?",
          answer:
            "If you need a separate space away from the house, a garden room can be a great option, and we build those too. We're happy to talk through both.",
        },
        {
          question: "Are you insured?",
          answer: "Yes. Every job we carry out is covered by public liability insurance.",
        },
      ]}
      ctaTitle="Ready For A Proper Home Office?"
      ctaSubtitle="Book a free survey and get a fixed, written price for your fitted home office."
    />
  );
}
