import Link from "next/link";
import Image from "next/image";
import { NAV_LINKS, ORG, MAP } from "@/lib/site-data";

export default function Footer() {
  return (
    <footer className="bg-forest text-sand">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 pt-12">
        <div className="flex items-center justify-between gap-4 pb-10 border-b border-sand/20">
          <div className="relative h-32 w-32 sm:h-32 sm:w-32 shrink-0">
            <Image
              src={ORG.logo}
              alt="Let There Be Light logo"
              fill
              sizes="480px"
              quality={100}
              className="object-contain brightness-100"
            />
          </div>
          <div className="relative h-32 w-32 sm:h-40 sm:w-40 shrink-0">
            <Image
              src={ORG.commonismLogo}
              alt="Commonism Economy logo"
              fill
              sizes="480px"
              quality={100}
              className="object-contain brightness-0"
            />
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="text-sm text-sand/80 leading-relaxed">
            {ORG.tagline}
          </p>
        </div>

        <div>
          <h3 className="font-display text-base mb-4 text-sand">Explore</h3>
          <ul className="space-y-2.5 text-sm">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="hover:text-gold transition-colors">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-display text-base mb-4 text-sand">Apply &amp; Give</h3>
          <ul className="space-y-2.5 text-sm">
            <li>
              <Link href="/apply-land" className="hover:text-gold transition-colors">
                Reclaim Agricultural Land
              </Link>
            </li>
            <li>
              <Link href="/apply-retail" className="hover:text-gold transition-colors">
                Join Vuka Retail
              </Link>
            </li>
            <li>
              <Link href="/donate" className="hover:text-gold transition-colors">
                Donate / Partner
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="font-display text-base mb-4 text-sand">Contact</h3>
          <ul className="space-y-2.5 text-sm">
            <li>
              {ORG.address}
              {" · "}
              <a
                href={MAP.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gold hover:opacity-80 transition-opacity"
              >
                Get directions
              </a>
            </li>
            <li>
              <a href={`mailto:${ORG.infoEmail}`} className="hover:text-gold transition-colors">
                {ORG.infoEmail}
              </a>
            </li>
            <li>
              <a
                href={ORG.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-gold transition-colors"
              >
                Facebook
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-sand/20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-5 text-xs text-sand/60">
          &copy; {new Date().getFullYear()} Let There Be Light. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
