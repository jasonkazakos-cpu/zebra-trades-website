// Google Ads conversion tracking.
//
// Tracking stays completely OFF (no Google script, no cookie banner) until
// googleAdsId is filled in. When Google Ads gives you the tag, copy:
//   - the ID that looks like "AW-123456789" into googleAdsId
//   - each conversion action's label (the part after the slash in
//     "AW-123456789/AbCdEfGhIjk") into conversionLabels
export const tracking = {
  googleAdsId: "",
  conversionLabels: {
    form: "", // Contact form sent
    call: "", // Phone number tapped
    whatsapp: "", // WhatsApp button tapped
  },
};

export type ConversionType = keyof typeof tracking.conversionLabels;

type Gtag = (...args: unknown[]) => void;

export function trackConversion(type: ConversionType) {
  const label = tracking.conversionLabels[type];
  const gtag = (window as unknown as { gtag?: Gtag }).gtag;
  if (!tracking.googleAdsId || !label || !gtag) return;
  gtag("event", "conversion", { send_to: `${tracking.googleAdsId}/${label}` });
}
