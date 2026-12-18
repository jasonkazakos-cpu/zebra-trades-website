"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Phone } from "lucide-react";
import Logo from "@/components/Logo";
import Container from "@/components/Container";
import SwatchStrip from "@/components/SwatchStrip";
import FacebookIcon from "@/components/icons/FacebookIcon";
import { navLinks, siteConfig } from "@/data/site";

export default function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 bg-ink">
      <Container className="flex h-18 items-center justify-between py-3">
        <Logo />

        <nav className="hidden xl:flex items-center gap-6 mx-6" aria-label="Primary">
          {navLinks.filter((link) => !link.hideOnDesktop).map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`whitespace-nowrap font-medium text-sm uppercase tracking-wide transition-colors ${
                  active ? "text-accent" : "text-paper/85 hover:text-paper"
                }`}
                aria-current={active ? "page" : undefined}
              >
                {link.short ?? link.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden xl:flex items-center gap-5">
          <a
            href={siteConfig.facebookUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Follow Zebra Trades on Facebook (opens in a new tab)"
            title="Zebra Trades on Facebook"
            className="text-paper/70 hover:text-accent transition-colors"
          >
            <FacebookIcon className="size-5" />
          </a>
          <a
            href={siteConfig.phoneHref}
            className="flex items-center gap-2 whitespace-nowrap text-sm font-semibold text-paper hover:text-accent transition-colors"
          >
            <Phone className="size-4" strokeWidth={1.75} aria-hidden="true" />
            {siteConfig.phoneDisplay}
          </a>
          <Link
            href="/contact"
            className="whitespace-nowrap rounded-sm bg-accent px-5 py-2.5 text-sm font-semibold text-paper hover:bg-accent-dark transition-colors"
          >
            Get a Free Quote
          </Link>
        </div>

        <button
          type="button"
          className="xl:hidden text-paper p-2 -mr-2"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? (
            <X className="size-7" aria-hidden="true" />
          ) : (
            <Menu className="size-7" aria-hidden="true" />
          )}
        </button>
      </Container>

      <SwatchStrip />

      {open && (
        <div className="xl:hidden border-t border-paper/10 bg-ink">
          <Container className="flex flex-col py-4">
            <nav className="flex flex-col" aria-label="Mobile">
              {navLinks.map((link) => {
                const active = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className={`py-3 border-b border-paper/10 font-medium uppercase tracking-wide text-sm ${
                      active ? "text-accent" : "text-paper/90"
                    }`}
                    aria-current={active ? "page" : undefined}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>
            <a
              href={siteConfig.phoneHref}
              className="flex items-center gap-2 mt-4 text-paper font-semibold"
            >
              <Phone className="size-4" strokeWidth={1.75} aria-hidden="true" />
              {siteConfig.phoneDisplay}
            </a>
            <a
              href={siteConfig.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Follow Zebra Trades on Facebook (opens in a new tab)"
              title="Zebra Trades on Facebook"
              className="flex items-center gap-2 mt-4 text-paper/80 text-sm font-medium hover:text-accent transition-colors"
            >
              <FacebookIcon className="size-4" />
              Follow us on Facebook
            </a>
            <Link
              href="/contact"
              onClick={() => setOpen(false)}
              className="mt-4 rounded-sm bg-accent px-5 py-3 text-center text-sm font-semibold text-paper"
            >
              Get a Free Quote
            </Link>
          </Container>
        </div>
      )}
    </header>
  );
}
