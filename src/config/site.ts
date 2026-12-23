interface SiteConfig {
  url: string;
  name: string;
  tagline: string;
  role: string;
  location: string;
  whatsapp: string;
  githubUrl: string;
  linkedinUrl: string;
  cvFile: string;
}

/** Datos del sitio y de contacto. Es el único lugar donde hay que cambiarlos. */
export const site: SiteConfig = {
  /** Al comprar un dominio propio, cambiar solo esta línea. */
  url: 'https://jonathanaguilardev.netlify.app',
  name: 'Jonathan Aguilar',
  tagline: 'Soluciones Digitales',
  role: 'Desarrollador fullstack',
  location: 'Corrientes Capital',
  /** Formato internacional, sin "+", espacios ni guiones. */
  whatsapp: '5493795003092',
  githubUrl: 'https://github.com/aguilarJonathan92',
  /** Si queda vacío, el enlace no se muestra. */
  linkedinUrl: 'https://www.linkedin.com/in/jonathanalbertoaguilar/',
  /** Archivo dentro de public/. El botón aparece solo si el archivo existe. */
  cvFile: 'cv-jonathan-aguilar.pdf',
};

export const brand = `${site.name} | ${site.tagline}`;

/** Enlace a WhatsApp con el mensaje ya escrito. */
export function whatsappUrl(message = 'Hola, Jonathan. Vi tu sitio y quiero hacerte una consulta.'): string {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}

export const socialLinks = [
  { label: 'GitHub', url: site.githubUrl },
  { label: 'LinkedIn', url: site.linkedinUrl },
  { label: 'WhatsApp', url: whatsappUrl() },
].filter((link) => link.url !== '');
