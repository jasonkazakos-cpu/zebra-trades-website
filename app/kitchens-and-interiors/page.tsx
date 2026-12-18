import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import Container from "@/components/Container";
import SectionHeading from "@/components/SectionHeading";
import Button from "@/components/Button";
import ServiceCard from "@/components/ServiceCard";
import ProcessSteps from "@/components/ProcessSteps";
import CoverageArea from "@/components/CoverageArea";
import CtaBand from "@/components/CtaBand";
import Gallery, { type GalleryImage } from "@/components/Gallery";
import { GoogleRatingBadge } from "@/components/Testimonials";
import { services } from "@/data/services";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Kitchens, Fitted Bedrooms & Home Offices in Cheshunt & Hertfordshire",
  description:
    "Kitchen design and installation, kitchen door replacement, fitted bedrooms and home offices across Cheshunt and Hertfordshire, from a local specialist with 28 years in the trade.",
  keywords: [
    "Kitchen Fitter Cheshunt",
    "Kitchen Door Replacement Hertfordshire",
    "Fitted Bedrooms Cheshunt",
    "Fitted Home Office Hertfordshire",
  ],
  alternates: { canonical: "/kitchens-and-interiors" },
};

const dir = "/images/kitchen-gallery";

const gallery: GalleryImage[] = [
  { src: `${dir}/before-and-after-indigo-shaker-door-cheshunt.webp`, alt: "Before and after indigo shaker kitchen in Cheshunt", caption: "Indigo Shaker — Cheshunt" },
  { src: `${dir}/before-and-after-luxury-solid-wood-kitchen-cuffley.webp`, alt: "Before and after luxury solid wood kitchen in Cuffley", caption: "Luxury Solid Wood Kitchen — Cuffley" },
  { src: `${dir}/white-gloss-kitchen-rear-extension-cheshunt.webp`, alt: "White gloss kitchen in a rear extension in Cheshunt", caption: "White Gloss Kitchen Extension — Cheshunt" },
  { src: `${dir}/before-and-after-sky-blue-slab-flat-door-hoddesdon.webp`, alt: "Before and after sky blue slab door kitchen in Hoddesdon", caption: "Sky Blue Slab Doors — Hoddesdon" },
  { src: `${dir}/solid-oak-kitchen-broxbourne.webp`, alt: "Solid oak kitchen in Broxbourne", caption: "Solid Oak Kitchen — Broxbourne" },
  { src: `${dir}/before-and-after-grey-waltham-abbey-lucente-handle-less-kitchen.webp`, alt: "Before and after grey handleless kitchen in Waltham Abbey", caption: "Grey Handleless — Waltham Abbey" },
];

export default function KitchensAndInteriorsPage() {
  const interiorServices = services.filter((s) => s.group === "interiors");

  return (
    <>
      <section className="relative overflow-hidden bg-ink">
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 15% 15%, rgba(43,95,173,0.22), transparent 55%)",
          }}
          aria-hidden="true"
        />
        <Container className="relative py-16 sm:py-20 lg:py-24">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
            Our Speciality
          </p>
          <h1 className="mt-4 max-w-3xl font-display text-4xl font-bold uppercase leading-[0.95] tracking-tight text-paper sm:text-5xl lg:text-6xl">
            Kitchens &amp; Fitted Interiors
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-paper/75 sm:text-lg">
            Kitchens and fitted furniture are what we know best. With{" "}
            {siteConfig.yearsTrading} years in the trade, we design, supply and
            fit kitchens, replace kitchen doors, and build fitted bedrooms and
            home offices across {siteConfig.baseTown} and {siteConfig.county}.
          </p>
          <div className="mt-6">
            <GoogleRatingBadge dark />
          </div>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button
              href={`/contact?service=${encodeURIComponent("Kitchens & Fitted Interiors")}`}
              variant="primary"
              icon={<ArrowRight className="size-4" aria-hidden="true" />}
            >
              Book a Free Survey
            </Button>
            <Button href={siteConfig.phoneHref} variant="ghost-light">
              Call {siteConfig.phoneDisplay}
            </Button>
          </div>
        </Container>
      </section>

      <section className="bg-paper">
        <Container className="py-16 sm:py-20">
          <SectionHeading
            eyebrow="What We Do"
            title="Kitchens, Bedrooms & Home Offices"
            subtitle="From a full kitchen to a new set of doors, every job is priced in writing before we start."
          />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {interiorServices.map((service) => (
              <ServiceCard key={service.slug} service={service} />
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-chalk">
        <Container className="py-16 sm:py-20">
          <SectionHeading
            eyebrow="Recent Work"
            title="Kitchens We've Fitted"
            subtitle="A few recent kitchens and door makeovers from across Hertfordshire."
          />
          <div className="mt-10">
            <Gallery images={gallery} />
          </div>
          <div className="mt-8">
            <Button href="/kitchen-installation" variant="ghost-dark" icon={<ArrowRight className="size-4" aria-hidden="true" />}>
              See The Full Kitchen Gallery
            </Button>
          </div>
        </Container>
      </section>

      <section className="bg-paper">
        <Container className="py-16 sm:py-20">
          <SectionHeading
            eyebrow="How It Works"
            title="Simple, From Start To Finish"
            subtitle="The same straightforward process for every kitchen and fitted room."
          />
          <div className="mt-10">
            <ProcessSteps
              steps={[
                { number: "01", title: "Free Survey", body: "We visit, measure up and talk through what you want from the room." },
                { number: "02", title: "Design & Choices", body: "We agree the layout, finishes and any appliances or extras with you." },
                { number: "03", title: "Fixed Quotation", body: "A clear, written price for the whole job, agreed before work begins." },
                { number: "04", title: "Installation", body: "Fitted to a high standard, working tidily to keep disruption to a minimum." },
                { number: "05", title: "Handover", body: "A full check-through with you, and aftercare if anything needs a second look." },
              ]}
            />
          </div>
        </Container>
      </section>

      <CoverageArea background="chalk" />

      <CtaBand
        title="Planning A New Kitchen Or Fitted Room?"
        subtitle="Book a free survey and get a fixed, written price, with no obligation to go ahead."
        buttonLabel="Book a Free Survey"
        quoteHref={`/contact?service=${encodeURIComponent("Kitchens & Fitted Interiors")}`}
      />
    </>
  );
}
