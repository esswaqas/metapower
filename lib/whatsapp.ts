// Put the client's WhatsApp number here: country code, no "+" and no leading 0.
export const WHATSAPP = "923035519303";

export const waLink = (message: string) =>
  `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`;