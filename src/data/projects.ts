import type { ImageMetadata } from 'astro';
import panol from '../assets/panol.png';
import tramaSur from '../assets/trama-sur.jpg';

export interface Project {
  name: string;
  description: string;
  url: string;
  /** Texto del botón, por ejemplo "Ver proyecto" o "Ver código". */
  linkLabel: string;
  /** Texto de la etiqueta, por ejemplo "Sitio de demostración". */
  badge?: string;
  /** Captura del proyecto. Sin ella, se muestra solo el texto. */
  image?: { src: ImageMetadata; alt: string };
}

/** Para sumar un proyecto, agregar un objeto a esta lista. */
export const projects: Project[] = [
  {
    name: 'Pañol, inventario para taller de transporte',
    description:
      'Proyecto en equipo del bootcamp de Devlights. Desarrollé el frontend en React y TypeScript, con backend en .NET.',
    url: 'https://inventory-zeta-teal.vercel.app',
    linkLabel: 'Ver proyecto',
    image: {
      src: panol,
      alt: 'Portada de Pañol, con el título "Cada repuesto en su estante, cada salida con su orden"',
    },
  },
  {
    name: 'Trama Sur',
    description:
      'Tienda de ropa con catálogo por categorías y consultas de talles y stock por WhatsApp. No es un cliente real.',
    url: 'https://demo-tienda-ropa.netlify.app',
    linkLabel: 'Ver proyecto',
    badge: 'Sitio de demostración',
    image: {
      src: tramaSur,
      alt: 'Portada de Trama Sur, con un perchero de ropa y el título "Ropa simple, hecha para durar"',
    },
  },
  {
    name: 'SoundWave Store',
    description:
      'Tienda de instrumentos musicales con catálogo, carrito, pedidos con pago simulado y panel de administración. La desarrollamos entre dos personas con Laravel, Filament y MariaDB.',
    url: 'https://github.com/aguilarJonathan92/ecommerce-laravel-filament',
    linkLabel: 'Ver código',
    badge: 'Proyecto universitario',
  },
];
