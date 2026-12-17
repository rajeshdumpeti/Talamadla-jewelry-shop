import { useEffect } from "react";

// Shown instead of the whole site when VITE_SITE_SUSPENDED=true (see README, "Suspending the site").
// It is deliberately self-contained: it does not load the catalogue, search or any other part of the app.
export default function Suspended() {
  const contact = import.meta.env.VITE_ADMIN_CONTACT?.trim();
  useEffect(() => {
    document.title = "Service suspended";
    const meta = document.createElement("meta");
    meta.name = "robots";
    meta.content = "noindex, nofollow";
    document.head.appendChild(meta);
    return () => {
      meta.remove();
    };
  }, []);
  const href = contact
    ? contact.includes("@")
      ? `mailto:${contact}`
      : `tel:${contact.replace(/[^\d+]/g, "")}`
    : "";
  return (
    <main className="grid min-h-svh place-items-center bg-velvet px-6 py-16 text-center">
      <div className="mx-auto max-w-3xl">
        <img
          src="/logo-emblem.webp"
          alt=""
          width={162}
          height={108}
          className="mx-auto mb-10 h-24 w-auto opacity-90 sm:h-28"
        />
        <p className="mb-5 text-sm uppercase tracking-[0.3em] text-gold-hi">
          Error 503 · Service suspended
        </p>
        <h1 className="text-[clamp(2.4rem,7vw,4.8rem)] leading-[1.08]">
          This website is temporarily unavailable
        </h1>
        <div
          aria-hidden
          className="mx-auto my-8 h-px w-24 bg-gradient-to-r from-transparent via-gold to-transparent"
        />
        <p className="mx-auto max-w-xl text-lg leading-8 text-pearl/80 sm:text-xl">
          Access to this site has been suspended. Please contact the site
          administrator to restore service.
        </p>
        <p
          lang="te"
          className="mx-auto mt-4 max-w-xl text-lg leading-8 text-pearl/65"
        >
          ఈ వెబ్‌సైట్ ప్రస్తుతం అందుబాటులో లేదు. సేవను పునరుద్ధరించడానికి దయచేసి
          సైట్ నిర్వాహకుడిని సంప్రదించండి.
        </p>
        {contact && (
          <a href={href} className="btn btn-gold mt-10">
            Contact administrator · {contact}
          </a>
        )}
        <p className="mt-14 text-sm text-pearl/45">
          Talamadla Venkaiah &amp; Sons
        </p>
      </div>
    </main>
  );
}
