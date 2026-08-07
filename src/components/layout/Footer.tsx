import { business } from "../../data/business";
export function Footer() {
  return (
    <footer className="border-t border-gold/15 bg-[#080707] pb-24 pt-14 md:pb-8">
      <div className="page-shell grid gap-10 border-b border-gold/10 pb-10 md:grid-cols-[1.3fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-3">
            <span className="monogram">T</span>
            <div>
              <p className="font-serif text-lg text-ivory">{business.name}</p>
              <p className="text-[9px] tracking-[.26em] text-gold">
                {business.subtitle}
              </p>
            </div>
          </div>
          <p className="mt-5 font-serif italic text-ivory/50">
            “{business.tagline}”
          </p>
        </div>
        <div>
          <p className="footer-label">Quick links</p>
          <div className="mt-4 grid grid-cols-2 gap-3 text-sm text-ivory/50">
            {[
              ["Home", "#home"],
              ["Collections", "#collections"],
              ["Catalogue", "#catalogue"],
              ["About", "#about"],
              ["Visit Us", "#visit"],
              ["Contact", "#contact"],
            ].map(([label, href]) => (
              <a className="hover:text-gold" key={href} href={href}>
                {label}
              </a>
            ))}
          </div>
        </div>
        <div>
          <p className="footer-label">Our address</p>
          <p className="mt-4 text-sm leading-6 text-ivory/50">
            {business.address}
          </p>
        </div>
      </div>
      <div className="page-shell pt-7 text-xs text-ivory/35">
        © 2026 Talamadla Venkaiah & Sons. All rights reserved.
      </div>
    </footer>
  );
}
