import type { ImageMetadata } from 'astro';
import tramaSur from '../assets/trama-sur.jpg';

export interface Project {
  name: string;
  description: string;
  url: string;
  image: ImageMetadata;
  imageAlt: string;
  /** Texto de la etiqueta, por ejemplo "Sitio de demostración". */
  badge?: string;
}

/** Para sumar un proyecto, agregar un objeto a esta lista. */
export const projects: Project[] = [
  {
    name: 'Trama Sur',
    description:
      'Tienda de ropa con catálogo por categorías y consultas de talles y stock por WhatsApp. No es un cliente real.',
    url: 'https://demo-tienda-ropa.netlify.app',
    image: tramaSur,
    imageAlt: 'Portada de Trama Sur, con un perchero de ropa y el título "Ropa simple, hecha para durar"',
    badge: 'Sitio de demostración',
  },
];
