import { useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { business, phoneHref } from "../../data/business";
const links = [
  ["Home", "#home"],
  ["Collections", "#collections"],
  ["About", "#about"],
  ["Visit Us", "#visit"],
  ["Contact", "#contact"],
];

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-gold/15 bg-ink/85 backdrop-blur-xl">
      <div className="page-shell flex h-[86px] items-center justify-between gap-2 lg:h-[74px] lg:gap-5">
        <a
          href="#home"
          className="group flex min-w-0 flex-1 items-center gap-3 lg:flex-none"
          aria-label={`${business.name} home`}
        >
          <span className="monogram hidden lg:grid">T</span>
          <span className="min-w-0">
            <span className="block truncate font-serif text-[13px] tracking-wide text-ivory min-[390px]:text-[15px] sm:text-lg">
              {business.name}
            </span>
            <span className="block text-[8px] tracking-[0.24em] text-gold/75 sm:text-[9px] sm:tracking-[0.3em]">
              {business.subtitle}
            </span>
            <span className="mt-1 block truncate text-[8px] tracking-wide text-ivory/55 sm:text-[9px]">
              Proprietor: <strong className="font-semibold text-gold">{business.proprietor}</strong>
            </span>
          </span>
        </a>
        <nav
          className="hidden items-center gap-7 lg:flex"
          aria-label="Primary navigation"
        >
          {links.map(([label, href]) => (
            <a key={href} className="nav-link" href={href}>
              {label}
            </a>
          ))}
        </nav>
        <a className="btn-gold hidden lg:inline-flex" href={phoneHref}>
          <Phone size={16} /> Call Now
        </a>
        <div className="flex shrink-0 items-center gap-1.5 lg:hidden">
          <a className="btn-gold header-call-small" href={phoneHref} aria-label={`Call ${business.proprietor}`}>
            <Phone size={13} /> Call
          </a>
          <button
            className="focus-ring grid size-9 place-items-center rounded-full border border-gold/25 text-gold"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
          >
            {open ? <X size={18} /> : <Menu size={19} />}
          </button>
        </div>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden border-t border-gold/10 bg-ink lg:hidden"
          >
            <div className="page-shell flex flex-col py-4">
              {links.map(([label, href]) => (
                <a
                  key={href}
                  className="border-b border-white/5 py-4 text-sm tracking-wide text-ivory/75"
                  href={href}
                  onClick={() => setOpen(false)}
                >
                  {label}
                </a>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
