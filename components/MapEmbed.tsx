import { MAP, ORG } from "@/lib/site-data";

export default function MapEmbed({ compact = false }: { compact?: boolean }) {
  return (
    <div className="rounded-2xl overflow-hidden border border-forest/15 bg-sand">
      <div className={compact ? "h-56" : "h-80"}>
        <iframe
          title="Let There Be Light location"
          src={MAP.embedSrc}
          width="100%"
          height="100%"
          style={{ border: 0 }}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
      <a
        href={MAP.directionsUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-between gap-3 px-5 py-4 bg-sand hover:bg-gold/20 transition-colors"
      >
        <span className="text-sm">
          <span className="block font-semibold text-forest">{ORG.address}</span>
          <span className="text-forest/60">Open in Google Maps for directions</span>
        </span>
        <span className="text-gold text-lg" aria-hidden="true">
          &rarr;
        </span>
      </a>
    </div>
  );
}
