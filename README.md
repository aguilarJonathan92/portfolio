# Jonathan Aguilar | Soluciones Digitales

Sitio profesional estático hecho con Astro, TypeScript y Tailwind CSS.

## Uso

Requiere Node.js 22.23.4 o superior.

```sh
npm install
npm run dev      # servidor local
npm run build    # revisa tipos y genera dist/
npm run preview  # muestra lo generado
```

## Dónde cambiar cada cosa

- Contacto, redes y URL del sitio: `src/config/site.ts`
- Proyectos: `src/data/projects.ts` (la imagen va en `src/assets/`)
- Servicios, estudios y tecnologías: `src/data/`
- Colores de los modos claro y oscuro: `src/styles/global.css`
- CV: guardar el PDF como `public/cv-jonathan-aguilar.pdf`. El botón aparece al volver a generar el sitio.
- Cabeceras de seguridad de Netlify: `public/_headers`

## Netlify

- Comando de build: `npm run build`
- Carpeta de publicación: `dist`
- Formulario: activar la detección de formularios (Forms) en el panel antes de publicar y configurar ahí el aviso por correo.

## Créditos

Logos de tecnologías, GitHub y LinkedIn: [Devicon](https://devicon.dev), licencia MIT (`LICENSE` en `src/assets/tech/` y `src/assets/icons/`).
Las marcas pertenecen a sus dueños.
