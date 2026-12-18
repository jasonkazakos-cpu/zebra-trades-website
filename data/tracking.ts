// Google Ads conversion tracking.
//
// Tracking stays completely OFF (no Google script, no cookie banner) until
// googleAdsId is filled in. When Google Ads gives you the tag, copy:
//   - the ID that looks like "AW-123456789" into googleAdsId
//   - each conversion action's label (the part after the slash in
//     "AW-123456789/AbCdEfGhIjk") into conversionLabels
export const tracking = {
  // Google Tag Manager container. Tags inside it are managed in GTM.
  googleTagManagerId: "GTM-MH3RG73L",
  googleAdsId: "",
  conversionLabels: {
    form: "", // Contact form sent
    call: "", // Phone number tapped
    whatsapp: "", // WhatsApp button tapped
  },
};

export type ConversionType = keyof typeof tracking.conversionLabels;

type Gtag = (...args: unknown[]) => void;

export const trackingEnabled = Boolean(
  tracking.googleTagManagerId || tracking.googleAdsId,
);

// Event names pushed to the dataLayer, so tags in Google Tag Manager can use
// them as triggers (Custom Event trigger with this exact name).
export const dataLayerEvents: Record<ConversionType, string> = {
  form: "contact_form_submit",
  call: "phone_click",
  whatsapp: "whatsapp_click",
};

export function trackConversion(type: ConversionType) {
  const w = window as unknown as { gtag?: Gtag; dataLayer?: unknown[] };
  w.dataLayer = w.dataLayer || [];
  w.dataLayer.push({ event: dataLayerEvents[type] });

  const label = tracking.conversionLabels[type];
  if (!tracking.googleAdsId || !label || !w.gtag) return;
  w.gtag("event", "conversion", { send_to: `${tracking.googleAdsId}/${label}` });
}

// Script placed in <head> on every page. Consent defaults to "denied" before
// anything Google loads; the cookie banner switches it on if accepted.
export function headTrackingScript(consentKey: string) {
  const { googleTagManagerId: gtm, googleAdsId: ads } = tracking;
  if (!gtm && !ads) return "";
  return [
    "window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;",
    "gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied',wait_for_update:500});",
    `try{if(localStorage.getItem('${consentKey}')==='granted'){gtag('consent','update',{ad_storage:'granted',ad_user_data:'granted',ad_personalization:'granted',analytics_storage:'granted'});}}catch(e){}`,
    "gtag('js',new Date());",
    ads ? `gtag('config','${ads}');` : "",
    gtm
      ? `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${gtm}');`
      : "",
    ads
      ? `(function(d){var j=d.createElement('script');j.async=true;j.src='https://www.googletagmanager.com/gtag/js?id=${ads}';d.head.appendChild(j);})(document);`
      : "",
  ].join("");
}

export const CONSENT_KEY = "zt-cookie-consent";
