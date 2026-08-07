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
      <div className="page-shell flex h-[64px] items-center justify-between gap-4 lg:h-[74px] lg:gap-5">
        <a
          href="#home"
          className="group flex min-w-0 items-center gap-3"
          aria-label={`${business.name} home`}
        >
          <span className="monogram hidden lg:grid">T</span>
          <span className="min-w-0">
            <span className="block truncate font-serif text-[16px] tracking-wide text-ivory sm:text-lg">
              {business.name}
            </span>
            <span className="hidden text-[9px] tracking-[0.3em] text-gold/75 lg:block">
              {business.subtitle}
            </span>
            <span className="hidden text-[9px] tracking-[0.2em] text-gold/75 lg:block">
              Proprietor: {business.proprietor}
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
        <button
          className="focus-ring grid size-11 place-items-center rounded-full border border-gold/25 text-gold lg:hidden"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
      <div className="border-t border-white/8 lg:hidden">
        <div className="page-shell flex h-[50px] items-center justify-between gap-3">
          <a href="#home" className="truncate text-[11px] tracking-wide text-ivory/70">
            Proprietor: <span className="font-medium text-gold">{business.proprietor}</span>
          </a>
          <a className="btn-gold min-h-9 shrink-0 px-4 py-2 text-[10px]" href={phoneHref} aria-label={`Call ${business.proprietor}`}>
            <Phone size={14} /> Call
          </a>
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
