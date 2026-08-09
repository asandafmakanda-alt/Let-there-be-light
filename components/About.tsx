import Image from "next/image";
import Link from "next/link";
import { IMAGES, resolveImage } from "@/lib/site-data";

export default function About() {
  return (
    <section id="about" className="bg-sand">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-20 grid lg:grid-cols-2 gap-12 items-center">
        <div className="relative aspect-[4/3] rounded-3xl overflow-hidden">
          <Image
            src={resolveImage(IMAGES.aboutTeaser, 1000, 750)}
            alt={IMAGES.aboutTeaser.alt}
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
        <div>
          <p className="uppercase tracking-[0.2em] text-gold text-xs font-semibold mb-4">
            Our Ideology
          </p>
          <h2 className="font-display text-3xl sm:text-4xl text-forest leading-tight mb-6">
            What is the Commonism Economy?
          </h2>
          <div className="space-y-5 text-forest/80 leading-relaxed">
            <p>
              Commonism is an economic model where resources, land, and
              profits are shared equally, so that no single community member
              is left without. It is the principle underneath every
              programme we run.
            </p>
            <p>
              In our <strong className="text-forest">agricultural
              projects</strong>, community land is farmed collectively. Food
              produced feeds the community directly, while surplus crops are
              sold to fund local development.
            </p>
          </div>
          <Link
            href="/about"
            className="mt-7 inline-flex items-center gap-1.5 text-sm font-semibold text-gold hover:text-forest transition-colors"
          >
            More about our mission &amp; vision
            <span aria-hidden="true">&rarr;</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
