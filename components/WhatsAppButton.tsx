import { MessageCircle } from "lucide-react";
import { siteConfig } from "@/data/site";

// Floating "WhatsApp us" button shown on every page.
// A plain link (no third-party script), so it works with the site's
// Content-Security-Policy and doesn't slow the page down.
export default function WhatsAppButton() {
  return (
    <a
      href={siteConfig.whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Message Zebra Trades on WhatsApp (${siteConfig.phoneDisplay})`}
      className="fixed bottom-[calc(1rem+env(safe-area-inset-bottom))] right-4 z-40 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-black/20 transition-transform hover:scale-105 hover:bg-[#1ebe5b] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#25D366] sm:bottom-6 sm:right-6"
    >
      <MessageCircle className="size-6 shrink-0" strokeWidth={2} aria-hidden="true" />
      <span>WhatsApp us</span>
    </a>
  );
}
