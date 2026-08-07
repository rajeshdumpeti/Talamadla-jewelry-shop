import { Gem, HandHeart, MessagesSquare, Sparkles } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
const items = [
  {
    icon: Sparkles,
    title: "Traditional Craftsmanship",
    text: "Jewellery shaped with an appreciation for detailed Indian ornament.",
  },
  {
    icon: MessagesSquare,
    title: "Custom Design Enquiries",
    text: "Share a reference and begin a personal design conversation.",
  },
  {
    icon: Gem,
    title: "Gold & Silver Collections",
    text: "Browse occasion, everyday, gold and silver design ideas.",
  },
  {
    icon: HandHeart,
    title: "Personal Assistance",
    text: "Speak directly with the shop for guidance, rates and availability.",
  },
];
export function Trust() {
  const reduced = useReducedMotion();
  return (
    <section
      id="about"
      className="section-pad border-y border-gold/10 bg-wine/15"
    >
      <div className="page-shell grid gap-px overflow-hidden rounded-2xl border border-gold/15 bg-gold/15 sm:grid-cols-2 xl:grid-cols-4">
        {items.map(({ icon: Icon, title, text }, i) => (
          <motion.article
            key={title}
            initial={reduced ? false : { opacity: 0, y: 18 }}
            whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
            viewport={{ once: true }}
            className="bg-panel p-7 sm:p-8"
          >
            <Icon className="mb-6 text-gold" strokeWidth={1.4} />
            <h2 className="font-serif text-xl text-ivory">{title}</h2>
            <p className="mt-3 text-sm leading-6 text-ivory/55">{text}</p>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
