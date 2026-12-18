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
  googleReadReviewsUrl: "https://www.google.com/maps/place/Zebra+Trades+Group+works+with+Wefittaps.com./@52.348701,-0.542036,17z/data=!4m8!3m7!1s0x4877bd70bcbfd5b3:0x5d299f260334bf59!8m2!3d52.348701!4d-0.542036!9m1!1b1!16s%2Fg%2F11j53m2kw_?entry=ttu&g_ep=EgoyMDI2MDYyOS4wIKXMDSoASAFQAw%3D%3D",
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
  ],
};

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/services", label: "Services" },
  { href: "/guides", label: "Advice & Guides" },
  { href: "/areas", label: "Areas We Cover" },
  { href: "/contact", label: "Contact" },
];

