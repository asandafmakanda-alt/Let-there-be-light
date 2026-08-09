"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { NAV_LINKS, ORG } from "@/lib/site-data";

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50">
      <div className="bg-sand text-forest shadow-sm border-b border-forest/10">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 flex items-center justify-between h-20">
          <Link href="/" className="flex items-center gap-2.5 sm:gap-3 shrink-0 min-w-0">
            <div className="relative h-20 w-24 sm:h-30 sm:w-30 shrink-0">
              <Image
                src="/images/logo/logo.png"
                alt="Let There Be Light logo"
                fill
                sizes="(min-width: 640px) 480px, 480px"
                quality={100}
                className="object-contain"
                priority
              />
            </div>
            {/* <span className="font-display text-[13px] sm:text-lg leading-none whitespace-nowrap tracking-tight">
              Let There Be Light
            </span> */}
          </Link>

          <nav className="hidden md:flex items-center gap-7 font-medium text-sm">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="hover:text-gold transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-4">
            <div className="relative h-8 w-24 sm:h-40 sm:w-40 shrink-0">
              <Image
                src={ORG.commonismLogo}
                alt="Commonism Economy logo"
                fill
                sizes="480px"
                quality={100}
                className="object-contain"
              />
            </div>
            <Link
              href="/donate"
              className="inline-block bg-gold hover:opacity-90 text-forest font-semibold text-sm px-5 py-2.5 rounded-full transition-opacity"
            >
              Donate
            </Link>
          </div>

          {/* Mobile toggle */}
          <button
            className="md:hidden p-2"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              {open ? (
                <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
              ) : (
                <path d="M3 6h18M3 12h18M3 18h18" strokeLinecap="round" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile menu */}
        {open && (
          <div className="md:hidden bg-sand border-t border-forest/10 px-4 pb-5 pt-4 flex flex-col gap-4 font-medium text-sm">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="hover:text-gold transition-colors"
              >
                {link.label}
              </Link>
            ))}
            <div className="flex items-center gap-3 pt-1">
              <div className="relative h-8 w-24 shrink-0">
                <Image
                  src={ORG.commonismLogo}
                  alt="Commonism Economy logo"
                  fill
                  sizes="480px"
                  quality={100}
                  className="object-contain"
                />
              </div>
              <Link
                href="/donate"
                onClick={() => setOpen(false)}
                className="flex-1 inline-block text-center bg-gold hover:opacity-90 text-forest font-semibold px-5 py-2.5 rounded-full transition-opacity"
              >
                Donate
              </Link>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
