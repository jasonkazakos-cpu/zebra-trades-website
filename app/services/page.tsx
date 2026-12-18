import type { Metadata } from "next";
import Container from "@/components/Container";
import SectionHeading from "@/components/SectionHeading";
import ServiceCard from "@/components/ServiceCard";
import CtaBand from "@/components/CtaBand";
import Button from "@/components/Button";
import { services, serviceGroups } from "@/data/services";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Kitchens, kitchen door replacement, fitted bedrooms and home offices, plus pergolas, garden rooms, media walls and handyman work across Cheshunt and Hertfordshire.",
};

export default function ServicesPage() {
  return (
    <>
      <section className="bg-ink">
        <Container className="py-16 sm:py-20">
          <SectionHeading
            tone="light"
            eyebrow="What We Do"
            title="Our Services"
            subtitle="Kitchens and fitted interiors are our speciality, alongside quality home improvements, all backed by written, fixed-price quotes."
          />
        </Container>
      </section>

      {serviceGroups.map((group, i) => (
        <section
          key={group.key}
          id={group.key}
          className={i % 2 === 0 ? "bg-paper scroll-mt-24" : "bg-chalk scroll-mt-24"}
        >
          <Container className="py-16 sm:py-20">
            <SectionHeading eyebrow={group.eyebrow} title={group.title} subtitle={group.subtitle} />
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {services
                .filter((service) => service.group === group.key)
                .map((service) => (
                  <ServiceCard key={service.slug} service={service} variant="full" />
                ))}
            </div>
            {group.key === "interiors" && (
              <div className="mt-10">
                <Button href={group.href} variant="ghost-dark">
                  Explore Kitchens &amp; Interiors
                </Button>
              </div>
            )}
          </Container>
        </section>
      ))}

      <CtaBand
        title="Not Sure Which Service You Need?"
        subtitle="Describe the job and we'll point you in the right direction, with a free, fixed-price quote."
      />
    </>
  );
}
