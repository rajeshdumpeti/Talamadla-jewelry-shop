export const business = {
  name: "Talamadla Venkaiah & Sons",
  subtitle: "JEWELRY WORKS",
  tagline: "Purity in Every Ornament, Trust in Every Bond.",
  proprietor: "Talamadla Rajamouli",
  whatsappGreetingName: "Rajamouli",
  ownerPhone: "+91XXXXXXXXXX",
  whatsappNumber: "91XXXXXXXXXX",
  googleMapsUrl: "https://maps.google.com/?q=Kamareddy+Telangana+503111",
  address:
    "S NO 5, 6-441, REGISTRATION OFFICE ROAD, NGO'S Colony, Kamareddy, Telangana 503111, India.",
  storeHours:
    "Monday – Saturday: 10:00 AM – 8:00 PM • Sunday: Please call ahead",
} as const;

export const phoneHref = `tel:${business.ownerPhone}`;

export function whatsappHref(message: string) {
  return `https://wa.me/${business.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const generalWhatsappHref = whatsappHref(
  `Hello ${business.whatsappGreetingName}, I would like to know more about your jewellery collections.`,
);
export const rateWhatsappHref = whatsappHref(
  `Hello ${business.whatsappGreetingName}, please share today’s gold and silver rates.`,
);
export const customDesignWhatsappHref = whatsappHref(
  `Hello ${business.whatsappGreetingName}, I would like to share a jewellery design reference for an enquiry.`,
);
