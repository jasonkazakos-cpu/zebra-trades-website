// Central place for business details used across the site.
export const siteConfig = {
  name: "Zebra Trades",
  motto: "Black & White Prices. Lots of Colours.",
  phoneDisplay: "07872 121425",
  phoneHref: "tel:+447872121425",
  whatsappHref:
    "https://wa.me/447872121425?text=" +
    encodeURIComponent("Hi Zebra Trades, I found you on your website and I'd like a quote for: "),
  email: "info@zebratrades.co.uk",
  facebookUrl: "https://www.facebook.com/ZebraTradesUK/",
  facebookReviewsUrl: "https://www.facebook.com/ZebraTradesUK/reviews",
  googleReviewUrl: "https://g.page/r/CVm_NAMmnyldEAE/review",
  googleReadReviewsUrl: "https://maps.google.com/?cid=6713071705183797081",
  // Update these when the Google profile changes
  googleRating: 5.0,
  googleReviewCount: 38,
  // TODO: confirm real opening hours
  hours: [
    { days: "Monday – Friday", time: "8:00am – 6:00pm" },
    { days: "Saturday", time: "9:00am – 1:00pm" },
    { days: "Sunday", time: "Closed" },
  ],
  yearsTrading: 28,
  yearsAsZebra: 7,
  baseTown: "Cheshunt",
  county: "Hertfordshire",
  areas: [
    "Cheshunt",
    "Broxbourne",
    "Hoddesdon",
    "Waltham Cross",
    "Cuffley",
    "Goffs Oak",
    "Enfield",
    "Hertford",
    "Brookmans Park",
    "Waltham Abbey",
  ],
};

export const navLinks: { href: string; label: string; short?: string; hideOnDesktop?: boolean }[] = [
  { href: "/", label: "Home", hideOnDesktop: true },
  { href: "/kitchens-and-interiors", label: "Kitchens & Interiors" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About Us", short: "About" },
  { href: "/guides", label: "Advice & Guides", short: "Guides" },
  { href: "/areas", label: "Areas We Cover", short: "Areas" },
  { href: "/contact", label: "Contact" },
];
