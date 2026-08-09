import Image from "next/image";
import Link from "next/link";
import { GALLERY_IMAGES, resolveImage } from "@/lib/site-data";

// Homepage teaser: a horizontally scrolling strip of photos. The full grid
// (with everything, plus "Load more") lives on the dedicated /gallery page.
const PREVIEW_COUNT = 10;

export default function Gallery() {
  const preview = GALLERY_IMAGES.slice(0, PREVIEW_COUNT);

  return (
    <section id="gallery" className="bg-sand">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-20">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
          <div className="max-w-2xl">
            <p className="uppercase tracking-[0.2em] text-gold text-xs font-semibold mb-4">
              Gallery
            </p>
            <h2 className="font-display text-3xl sm:text-4xl text-forest leading-tight">
              Our work, in pictures
            </h2>
          </div>
          <Link
            href="/gallery"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-gold hover:text-forest transition-colors shrink-0"
          >
            See more
            <span aria-hidden="true">&rarr;</span>
          </Link>
        </div>
      </div>

      {/* Full-bleed horizontal scroller */}
      <div className="overflow-x-auto pb-4 [-webkit-overflow-scrolling:touch] snap-x snap-mandatory">
        <div className="flex gap-4 px-4 sm:px-6 mx-auto max-w-6xl w-max sm:w-auto">
          {preview.map((img) => (
            <div
              key={img.seed}
              className="relative shrink-0 w-64 sm:w-72 aspect-[4/3] rounded-xl overflow-hidden bg-sand snap-start"
            >
              <Image
                src={resolveImage(img, 700, 525)}
                alt={img.alt}
                fill
                sizes="288px"
                className="object-cover"
              />
            </div>
          ))}
          <Link
            href="/gallery"
            className="relative shrink-0 w-64 sm:w-72 aspect-[4/3] rounded-xl overflow-hidden bg-forest text-sand flex flex-col items-center justify-center gap-2 hover:opacity-90 transition-opacity snap-start"
          >
            <span className="text-2xl" aria-hidden="true">&rarr;</span>
            <span className="text-sm font-semibold">See full gallery</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
