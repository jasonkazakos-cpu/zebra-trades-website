// Real customer reviews from the Zebra Trades Google Business Profile.
// Quote reviewers word for word. "…" marks where a long review was shortened.
export type GoogleReview = {
  name: string;
  context?: string;
  service: string;
  rating: number;
  quote: string;
};

export const googleReviews: GoogleReview[] = [
  {
    name: "Darren Bates",
    service: "Kitchen Design & Installation",
    rating: 5,
    quote:
      "We chose Jason to design and install our kitchen. We were not disappointed! He is a honest, reliable guy, very helpful. Knowledgeable about products, clean and tidy work. Highly recommend",
  },
  {
    name: "Raeyan Mckay",
    service: "CCTV Installation",
    rating: 5,
    quote:
      "So glad I found Jason. He's professional, friendly, knowledgeable and really reasonably priced. I needed a CCTV camera installed at short notice following a break-in, and Jason was happy to fit me in. He arrived on time, got the job done quickly and made sure I was happy with everything before he left.",
  },
  {
    name: "Y Mckay",
    context: "Ambassador Square",
    service: "CCTV Installation",
    rating: 5,
    quote:
      "He was able to attend at short notice, was professional, helpful and efficient throughout. The installation was completed to a high standard, and everything was handled smoothly. … I'll definitely be keeping his details for future handyman jobs and would happily recommend Zebra Trades to anyone looking for reliable tradespeople.",
  },
];
