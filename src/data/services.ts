export interface Service {
  name: string;
  description: string;
  /** Mensaje que se abre en WhatsApp al pedir presupuesto. */
  message: string;
}

export const services: Service[] = [
  {
    name: 'Landing page',
    description: 'Una página que explica qué ofrecés y lleva directo a la consulta.',
    message: 'Hola, Jonathan. Quiero una landing page para mi negocio. ¿Me pasás un presupuesto?',
  },
  {
    name: 'Catálogo con WhatsApp',
    description: 'Tus productos ordenados, con un botón para consultar por WhatsApp.',
    message: 'Hola, Jonathan. Quiero un catálogo con WhatsApp. ¿Me pasás un presupuesto?',
  },
  {
    name: 'WhatsApp Business',
    description: 'Configuro tu perfil, el catálogo y las respuestas rápidas.',
    message: 'Hola, Jonathan. Quiero configurar WhatsApp Business. ¿Me pasás un presupuesto?',
  },
  {
    name: 'Mantenimiento',
    description: 'Actualizo textos, fotos y productos para que tu sitio siga al día.',
    message: 'Hola, Jonathan. Necesito mantenimiento para mi sitio. ¿Me pasás un presupuesto?',
  },
];
