export const siteConfig = {
  name: "Instante Eterno",
  photographer: "Reginaldo Portella",
  titleSuffix: "Fotografia urbana, skate e lifestyle",
  description:
    "Portfólio de fotografia urbana, skate, lifestyle, street photography, retratos e eventos por Reginaldo Portella.",
  baseUrl: "https://instante-eterno.vercel.app",
  contact: {
    whatsappNumber: "5500000000000",
    instagramUrl: "https://instagram.com/",
    email: "contato@instanteeterno.com.br",
  },
};

export function createWhatsAppUrl(message?: string) {
  const encodedMessage = message ? `?text=${encodeURIComponent(message)}` : "";

  return `https://wa.me/${siteConfig.contact.whatsappNumber}${encodedMessage}`;
}
