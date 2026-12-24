import { useRef, useState, type FormEvent } from "react";
import { CalendarClock, MessageCircle } from "lucide-react";
import {
  bookVisitWhatsappHref,
  hello,
  openWhatsApp,
} from "../../data/business";
import { useI18n } from "../../i18n";
import { requestMountAll } from "../../lib/mountAll";
import { prefersReducedMotion } from "../../lib/nav";
import { usePhotos } from "../../lib/photos";
import { PhotoPicker } from "../enquiry/PhotoPicker";

export function EnquiryForm() {
  const { t } = useI18n();
  const whatOptions = t("formWhatOptions") as readonly string[];
  const occasionOptions = t("formOccasionOptions") as readonly string[];
  const [name, setName] = useState("");
  const [what, setWhat] = useState(0);
  const [occasion, setOccasion] = useState(0);
  const [budget, setBudget] = useState("");
  const [needBy, setNeedBy] = useState("");
  const [details, setDetails] = useState("");
  const [error, setError] = useState(false);
  const photos = usePhotos();
  const nameInput = useRef<HTMLInputElement>(null);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError(true);
      // The button is far below the name box on a phone, so bring the box back into view, ready to type.
      // Sections above load as they come near; load them first so they do not push the box away mid-scroll.
      requestMountAll();
      nameInput.current?.parentElement?.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth", block: "start" });
      nameInput.current?.focus({ preventScroll: true });
      return;
    }
    setError(false);
    // The message is sent in English so the shop receives a consistent format.
    const enWhat = [
      "Necklace or haaram",
      "Earrings",
      "Bangles or kada",
      "Ring",
      "Full bridal set",
      "Something else",
    ][what];
    const enOcc = [
      "Wedding",
      "Engagement",
      "Festival",
      "Birth or naming ceremony",
      "Gift",
      "Everyday wear",
    ][occasion];
    const lines = [
      `${hello},`,
      "",
      `My name is ${name.trim()}. I would like to enquire about a custom piece.`,
      "",
      `Looking for: ${enWhat}`,
      `Occasion: ${enOcc}`,
    ];
    if (budget.trim()) lines.push(`Budget: ${budget.trim()}`);
    if (needBy) lines.push(`Needed by: ${needBy}`);
    if (details.trim()) lines.push("", `Details: ${details.trim()}`);
    if (photos.link) lines.push("", `Reference photos: ${photos.link}`);
    lines.push("", "Thank you!");
    openWhatsApp(lines.join("\n"));
  };

  return (
    <section
      id="enquire"
      className="band bg-wine/60"
      aria-labelledby="enquire-title"
    >
      <div className="shell grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div>
          <h2 id="enquire-title" className="text-4xl sm:text-5xl">
            {t("formTitle")}
          </h2>
          <p className="mt-5 max-w-md text-lg leading-8 text-pearl/75">
            {t("formBody")}
          </p>
          <div className="mt-8 max-w-md border-t border-pearl/15 pt-6">
            <p className="text-base leading-6 text-pearl/70">
              {t("bookVisitNote")}
            </p>
            <a
              className="btn btn-line-gold mt-4"
              href={bookVisitWhatsappHref}
              target="_blank"
              rel="noopener noreferrer"
            >
              <CalendarClock size={17} />
              {t("bookVisit")}
            </a>
          </div>
        </div>
        <form
          onSubmit={submit}
          noValidate
          className="grid gap-5 sm:grid-cols-2"
        >
          <div className="sm:col-span-2">
            <label htmlFor="f-name" className="text-base">
              {t("formName")}
            </label>
            <input
              id="f-name"
              ref={nameInput}
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                setError(false);
              }}
              autoComplete="name"
              required
              aria-invalid={error}
              aria-describedby={error ? "f-name-err" : undefined}
              className="field mt-2"
            />
            {error && (
              <p
                id="f-name-err"
                role="alert"
                className="mt-1.5 text-base text-gold-hi"
              >
                {t("formRequired")}
              </p>
            )}
          </div>
          <div>
            <label htmlFor="f-what" className="text-base">
              {t("formWhat")}
            </label>
            <select
              id="f-what"
              value={what}
              onChange={(e) => setWhat(Number(e.target.value))}
              className="field mt-2"
            >
              {whatOptions.map((o, i) => (
                <option key={o} value={i} className="text-velvet">
                  {o}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="f-occ" className="text-base">
              {t("formOccasion")}
            </label>
            <select
              id="f-occ"
              value={occasion}
              onChange={(e) => setOccasion(Number(e.target.value))}
              className="field mt-2"
            >
              {occasionOptions.map((o, i) => (
                <option key={o} value={i} className="text-velvet">
                  {o}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="f-budget" className="text-base">
              {t("formBudget")}
            </label>
            <input
              id="f-budget"
              value={budget}
              onChange={(e) => setBudget(e.target.value)}
              className="field mt-2"
            />
          </div>
          <div>
            <label htmlFor="f-date" className="text-base">
              {t("formNeedBy")}
            </label>
            <input
              id="f-date"
              type="date"
              value={needBy}
              onChange={(e) => setNeedBy(e.target.value)}
              className="field mt-2 [color-scheme:dark]"
            />
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="f-details" className="text-base">
              {t("formDetails")}
            </label>
            <textarea
              id="f-details"
              rows={3}
              value={details}
              onChange={(e) => setDetails(e.target.value)}
              maxLength={500}
              className="field mt-2"
            />
          </div>
          <div className="sm:col-span-2">
            <PhotoPicker state={photos} />
          </div>
          <div className="sm:col-span-2">
            <button type="submit" disabled={photos.uploading} className="btn btn-gold w-full disabled:cursor-wait disabled:opacity-60 sm:w-auto">
              <MessageCircle size={18} />
              {photos.uploading ? t("photoUploading") : t("formSend")}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
