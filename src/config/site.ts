/** Datos del sitio y de contacto. Es el único lugar donde hay que cambiarlos. */
export const site = {
  /** Al comprar un dominio propio, cambiar solo esta línea. */
  url: 'https://jonathanaguilardev.netlify.app',
  name: 'Jonathan Aguilar',
  tagline: 'Soluciones Digitales',
  location: 'Corrientes Capital',
  /** Formato internacional, sin "+", espacios ni guiones. */
  whatsapp: '5493795003092',
  githubUser: 'aguilarJonathan92',
} as const;

export const brand = `${site.name} | ${site.tagline}`;
export const githubUrl = `https://github.com/${site.githubUser}`;

/** Enlace a WhatsApp con el mensaje ya escrito. */
export function whatsappUrl(message: string): string {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}
