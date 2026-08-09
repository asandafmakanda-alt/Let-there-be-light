import Image from "next/image";
import Link from "next/link";
import { IMAGES, resolveImage } from "@/lib/site-data";

const PROGRAMMES = [
  {
    title: "Vuka Retail",
    body: "Reopening township and CBD storefronts, giving communities the power to manage and own their local retail spaces.",
    cta: { label: "Apply to join", href: "/apply-retail" },
    image: IMAGES.programmes.vukaRetail,
  },
  {
    title: "Land Reform",
    body: "Securing and cultivating agricultural land for community-led cooperatives, with locals at the forefront of food production.",
    cta: { label: "Apply for land", href: "/apply-land" },
    image: IMAGES.programmes.landReform,
  },
  {
    title: "Community Empowerment",
    body: "Equipping communities with the tools and knowledge to thrive economically and regain control over local markets.",
    cta: { label: "Get involved", href: "/donate" },
    image: IMAGES.programmes.communityEmpowerment,
  },
  {
    title: "Local Business Support",
    body: "Resources and training for local businesses and informal traders to help them reclaim ownership and operate competitively.",
    cta: { label: "Get involved", href: "/donate" },
    image: IMAGES.programmes.localBusiness,
  },
  {
    title: "Training & Development",
    body: "Comprehensive training in business management, retail operations, and agricultural practices for community members.",
    cta: { label: "Learn more", href: "/faq" },
    image: IMAGES.programmes.training,
  },
  {
    title: "Sustainable Solutions",
    body: "Advocating for sustainable practices that boost the local economy while supporting environmental stewardship.",
    cta: { label: "Get involved", href: "/donate" },
    image: IMAGES.programmes.sustainable,
  },
];

export default function Programmes() {
  return (
    <section id="programmes" className="bg-sand">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-20">
        <div className="max-w-2xl mb-12">
          <p className="uppercase tracking-[0.2em] text-gold text-xs font-semibold mb-4">
            Our Core Initiatives
          </p>
          <h2 className="font-display text-3xl sm:text-4xl text-forest leading-tight">
            Six ways we put communities in the owner's seat
          </h2>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {PROGRAMMES.map((p) => (
            <div
              key={p.title}
              className="bg-sand rounded-2xl border border-forest/15 border-t-4 border-t-gold overflow-hidden flex flex-col"
            >
              <div className="relative h-40">
                <Image
                  src={resolveImage(p.image, 700, 450)}
                  alt={p.image.alt || p.title}
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
              <div className="p-6 flex flex-col flex-1">
                <h3 className="font-display text-xl text-forest mb-2.5">
                  {p.title}
                </h3>
                <p className="text-sm text-forest/70 leading-relaxed flex-1">
                  {p.body}
                </p>
                <Link
                  href={p.cta.href}
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-gold hover:text-forest transition-colors"
                >
                  {p.cta.label}
                  <span aria-hidden="true">&rarr;</span>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
