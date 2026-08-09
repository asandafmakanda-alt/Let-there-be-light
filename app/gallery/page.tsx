import type { Metadata } from "next";
import Image from "next/image";
import { GALLERY_IMAGES, resolveImage } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Gallery | Let There Be Light",
};

export default function GalleryPage() {
  return (
    <section className="bg-sand">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-20">
        <p className="uppercase tracking-[0.2em] text-gold text-xs font-semibold mb-4">
          Gallery
        </p>
        <h1 className="font-display text-4xl text-forest mb-4">
          Our work, in pictures
        </h1>
        <p className="text-forest/70 mb-12 max-w-xl">
          A look at the communities, land, and people behind Let There Be
          Light's programmes.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {GALLERY_IMAGES.map((img, i) => (
            <div
              key={img.seed}
              className={`relative rounded-xl overflow-hidden bg-sand ${
                i === 0 ? "sm:col-span-2 sm:row-span-2 aspect-square sm:aspect-auto" : "aspect-[4/3]"
              }`}
            >
              <Image
                src={resolveImage(img, 1000, 750)}
                alt={img.alt}
                fill
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                className="object-cover hover:scale-105 transition-transform duration-300"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
