import { ArrowUpRight, Clock3, MapPin } from "lucide-react";
import { business } from "../../data/business";
import { SectionHeading } from "../ui/SectionHeading";
export function Visit() {
  return (
    <section
      id="visit"
      className="section-pad border-y border-gold/10 bg-wine/10"
    >
      <div className="page-shell">
        <SectionHeading
          eyebrow="Find us in Kamareddy"
          title="Visit Our Store"
          body="See the details up close, discuss designs and ask for today’s rates in person."
        />
        <div className="mt-12 grid overflow-hidden rounded-3xl border border-gold/15 bg-panel lg:grid-cols-[1fr_1.1fr]">
          <div className="flex flex-col justify-center p-7 sm:p-12">
            <MapPin className="text-gold" />
            <h3 className="mt-6 font-serif text-3xl text-ivory">
              Talamadla Venkaiah & Sons
            </h3>
            <p className="mt-5 max-w-md leading-7 text-ivory/65">
              {business.address}
            </p>
            <div className="mt-7 flex items-start gap-3 border-t border-gold/12 pt-7 text-sm text-ivory/55">
              <Clock3 className="mt-0.5 shrink-0 text-gold" size={18} />
              <span>
                <strong className="block pb-1 font-medium text-ivory/80">
                  Store hours
                </strong>
                {business.storeHours}
              </span>
            </div>
            <a
              className="btn-gold mt-8 self-start"
              href={business.googleMapsUrl}
              target="_blank"
              rel="noreferrer"
            >
              Get Directions <ArrowUpRight size={16} />
            </a>
          </div>
          <a
            href={business.googleMapsUrl}
            target="_blank"
            rel="noreferrer"
            className="map-art group relative min-h-[340px] overflow-hidden border-t border-gold/12 lg:border-l lg:border-t-0"
            aria-label="Open store directions in Google Maps"
          >
            <div className="map-grid absolute inset-0" />
            <div className="absolute left-[24%] top-[27%] h-[2px] w-[68%] rotate-[23deg] bg-gold/15" />
            <div className="absolute left-[12%] top-[62%] h-[2px] w-[82%] -rotate-[15deg] bg-gold/15" />
            <div className="absolute inset-0 grid place-items-center">
              <span className="grid size-20 place-items-center rounded-full border border-gold/40 bg-ink/80 text-gold shadow-[0_0_60px_rgba(197,156,71,.22)] transition group-hover:scale-110">
                <MapPin size={30} />
              </span>
            </div>
            <span className="absolute bottom-7 left-7 text-xs uppercase tracking-[.2em] text-gold/65">
              Registration Office Road • Kamareddy
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
