export const business = {
  name: "Talamadla Venkaiah & Sons",
  tagline: "Purity in every ornament, trust in every bond.",
  proprietor: "Talamadla Rajamouli",
  whatsappGreetingName: "Rajamouli",
  ownerPhone: "+18176730107",
  // Digits only, with country code. Defaults to the owner phone; set a different
  // number here if the shop's WhatsApp is a separate line, e.g. '919876543210'.
  whatsappNumber: "18176730107",
  googleMapsUrl: "https://maps.google.com/?q=Kamareddy+Telangana+503111",
  mapEmbedUrl:
    "https://www.google.com/maps?q=Talamadla+Venkaiah+and+Sons+Jewelry+Works+Kamareddy+Telangana&output=embed",
  address:
    "S NO 5, 6-441, Registration Office Road, NGO's Colony, Kamareddy, Telangana 503111, India",
  hours: [
    { days: "Monday to Saturday", time: "10:00 AM to 8:00 PM" },
    { days: "Sunday", time: "Please call ahead" },
  ],
  siteUrl: "https://talamadlavenkaiahandsons.com/",
} as const;

export const phoneHref = `tel:${business.ownerPhone}`;

export function whatsappHref(message: string) {
  return `https://wa.me/${business.whatsappNumber.replace(/\D/g, "")}?text=${encodeURIComponent(message)}`;
}
export const hello = `Hello ${business.whatsappGreetingName}`;
/** Opens the owner's WhatsApp chat with the message typed in, ready to send. Same as tapping a normal link. */
export function openWhatsApp(message: string) {
  const a = document.createElement("a");
  a.href = whatsappHref(message);
  a.target = "_blank";
  a.rel = "noopener noreferrer";
  document.body.append(a);
  a.click();
  a.remove();
}

export const generalWhatsappHref = whatsappHref(
  `${hello}, I would like to know more about your jewellery collections.`,
);
export const rateWhatsappHref = whatsappHref(
  `${hello}, please share today’s gold and silver rates.`,
);
export const bookVisitWhatsappHref = whatsappHref(
  `${hello}, I would like to book a visit to the shop or a video call to see designs. A day and time that suits me: `,
);
export const sendPhotoMessage = (photosLink: string | null) =>
  photosLink
    ? `${hello}, I could not find the design I want on your website. Here is what I am looking for: ${photosLink}

Could you please help?`
    : `${hello}, I could not find the design I want on your website. I will send a photo of what I am looking for. Could you please help?`;
