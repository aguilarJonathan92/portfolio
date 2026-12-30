import { existsSync } from 'node:fs';
import { site } from './site';

/** Dirección del CV, o null si el archivo todavía no está en public/. */
export const cvUrl = existsSync(`public/${site.cvFile}`) ? `/${site.cvFile}` : null;
