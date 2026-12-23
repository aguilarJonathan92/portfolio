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

- Datos de contacto y URL del sitio: `src/config/site.ts`
- Cabeceras de seguridad de Netlify: `public/_headers`

## Netlify

- Comando de build: `npm run build`
- Carpeta de publicación: `dist`
