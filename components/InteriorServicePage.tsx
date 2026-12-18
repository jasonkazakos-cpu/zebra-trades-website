import Link from "next/link";
import { CheckCircle2, ArrowRight } from "lucide-react";
import Container from "@/components/Container";
import SectionHeading from "@/components/SectionHeading";
import Docket from "@/components/Docket";
import Button from "@/components/Button";
import ValueProps from "@/components/ValueProps";
import ProcessSteps, { type Step } from "@/components/ProcessSteps";
import Faq, { type FaqItem } from "@/components/Faq";
import CoverageArea from "@/components/CoverageArea";
import CtaBand from "@/components/CtaBand";
import Gallery, { type GalleryImage } from "@/components/Gallery";
import { siteConfig } from "@/data/site";
import { services } from "@/data/services";

export type InteriorServicePageProps = {
  /** Slug in data/services.ts — used for the quote link, town pages and sibling links */
  serviceSlug: string;
  eyebrow: string;
  heading: string;
  intro: string;
  /** Optional guide price shown under the intro, e.g. "Labour from £1,795" */
  priceNote?: string;
  includedTitle: string;
  included: string[];
  steps: Step[];
  faqs: FaqItem[];
  gallery?: GalleryImage[];
  galleryTitle?: string;
  ctaTitle: string;
  ctaSubtitle: string;
};

export default function InteriorServicePage({
  serviceSlug,
  eyebrow,
  heading,
  intro,
  priceNote,
  includedTitle,
  included,
  steps,
  faqs,
  gallery,
  galleryTitle,
  ctaTitle,
  ctaSubtitle,
}: InteriorServicePageProps) {
  const service = services.find((s) => s.slug === serviceSlug);
  const label = service?.title ?? eyebrow;
  const quoteHref = `/contact?service=${encodeURIComponent(label)}`;
  const siblings = services.filter(
    (s) => s.group === "interiors" && s.slug !== serviceSlug && s.href,
  );

  return (
    <>
      <section className="relative overflow-hidden bg-ink">
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 15% 15%, rgba(242,102,11,0.16), transparent 55%)",
          }}
          aria-hidden="true"
        />
        <Container className="relative grid items-center gap-12 py-16 sm:py-20 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
              <Link href="/kitchens-and-interiors" className="hover:underline">
                Kitchens &amp; Fitted Interiors
              </Link>{" "}
              &middot; {eyebrow}
            </p>
            <h1 className="mt-4 font-display text-4xl font-bold uppercase leading-[0.95] tracking-tight text-paper sm:text-5xl">
              {heading}
            </h1>
            <p className="mt-6 max-w-md text-base leading-relaxed text-paper/75 sm:text-lg">
              {intro}
            </p>
            {priceNote && (
              <p className="mt-4 font-mono text-sm uppercase tracking-wide text-accent">
                {priceNote}
              </p>
            )}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button href={quoteHref} variant="primary">
                Request a Free Quote
              </Button>
              <Button href={siteConfig.phoneHref} variant="ghost-light">
                Call {siteConfig.phoneDisplay}
              </Button>
            </div>
          </div>

          <Docket />
        </Container>
      </section>

      {gallery && gallery.length > 0 && (
        <section className="bg-paper">
          <Container className="py-16 sm:py-20">
            <SectionHeading
              eyebrow="Gallery"
              title={galleryTitle ?? "Recent Work"}
              subtitle="Real jobs completed by Zebra Trades. Tap any photo to see it full size."
            />
            <div className="mt-10">
              <Gallery images={gallery} />
            </div>
          </Container>
        </section>
      )}

      <section className={gallery && gallery.length > 0 ? "bg-chalk" : "bg-paper"}>
        <Container className="py-16 sm:py-20">
          <SectionHeading eyebrow="What's Included" title={includedTitle} />
          <ul className="mt-10 grid gap-4 sm:grid-cols-2">
            {included.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 rounded-sm border border-line bg-paper px-5 py-4 text-sm text-ink"
              >
                <CheckCircle2
                  className="mt-0.5 size-4 shrink-0 text-accent"
                  strokeWidth={2}
                  aria-hidden="true"
                />
                {item}
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="bg-paper">
        <Container className="py-16 sm:py-20">
          <SectionHeading
            eyebrow="How It Works"
            title="From First Visit To Finished Room"
            subtitle="A clear, straightforward process, with the price agreed in writing before we start."
          />
          <div className="mt-10">
            <ProcessSteps steps={steps} />
          </div>
        </Container>
      </section>

      <section className="bg-chalk">
        <Container className="py-16 sm:py-20">
          <SectionHeading
            eyebrow="Why Zebra Trades"
            title="Why Choose Zebra Trades?"
            subtitle={`${siteConfig.yearsTrading} years in the trade, most of it in kitchens and fitted furniture.`}
          />
          <div className="mt-10">
            <ValueProps />
          </div>
        </Container>
      </section>

      <CoverageArea background="paper" serviceSlug={service?.locationSlug ?? serviceSlug} />

      <section className="bg-chalk">
        <Container className="py-16 sm:py-20">
          <SectionHeading eyebrow="Good To Know" title={`${label} FAQs`} />
          <div className="mt-10">
            <Faq faqs={faqs} />
          </div>
        </Container>
      </section>

      {siblings.length > 0 && (
        <section className="bg-paper">
          <Container className="py-12">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
              Also From Our Interiors Team
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              {siblings.map((s) => (
                <Link
                  key={s.slug}
                  href={s.href!}
                  className="inline-flex items-center gap-1.5 rounded-full border border-line bg-paper px-4 py-2 text-sm font-semibold text-ink transition-colors hover:border-accent"
                >
                  {s.title}
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              ))}
            </div>
          </Container>
        </section>
      )}

      <CtaBand
        title={ctaTitle}
        subtitle={ctaSubtitle}
        buttonLabel="Request a Quote"
        quoteHref={quoteHref}
      />
    </>
  );
}
