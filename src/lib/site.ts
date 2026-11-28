// Everything you'll want to change lives here.
export const site = {
  name: "HomeLink Africa",
  url: "https://homelink.africa", // TODO: your real domain
  tagline: "Property management software for East Africa",
  description:
    "HomeLink is a suite of property tools for landlords, property managers and tenants in East Africa: rent and tenants, utility billing, mobile money collection, maintenance and more.",

  // TODO: your WhatsApp number in international format, digits only (e.g. 2567XXXXXXXX)
  whatsappNumber: "256XXXXXXXXX",
  whatsappMessage: "Hi HomeLink, I'd like to join the pilot.",

  // TODO: your contact email
  email: "hello@homelink.africa",
  city: "Kampala, Uganda",

  pricing: {
    monthly: "UGX 40,000",
    pilotMonths: 2,
    maxUnits: 30,
  },
};

export function whatsappHref(message: string = site.whatsappMessage) {
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const whatsappLink = whatsappHref();
