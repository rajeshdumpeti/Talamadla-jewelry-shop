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
      <div className="page-shell flex h-[74px] items-center justify-between gap-5">
        <a
          href="#home"
          className="group flex min-w-0 items-center gap-3"
          aria-label={`${business.name} home`}
        >
          <span className="monogram">T</span>
          <span className="min-w-0">
            <span className="block truncate font-serif text-[15px] tracking-wide text-ivory sm:text-lg">
              {business.name}
            </span>
            <span className="block text-[9px] tracking-[0.3em] text-gold/75">
              {business.subtitle}
            </span>
            <span className="block text-[9px] tracking-[0.3em] text-gold/75">
              Proprietor: Talamadla Rajamouli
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
