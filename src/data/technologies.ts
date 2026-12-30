import type { ImageMetadata } from 'astro';
import aspnetcore from '../assets/tech/aspnetcore.svg';
import astro from '../assets/tech/astro.svg';
import csharp from '../assets/tech/csharp.svg';
import css from '../assets/tech/css.svg';
import dotnet from '../assets/tech/dotnet.svg';
import entityframework from '../assets/tech/entityframework.svg';
import git from '../assets/tech/git.svg';
import github from '../assets/tech/github.svg';
import html from '../assets/tech/html.svg';
import javascript from '../assets/tech/javascript.svg';
import laravel from '../assets/tech/laravel.svg';
import php from '../assets/tech/php.svg';
import postgresql from '../assets/tech/postgresql.svg';
import react from '../assets/tech/react.svg';
import sql from '../assets/tech/sql.svg';
import tailwind from '../assets/tech/tailwind.svg';
import typescript from '../assets/tech/typescript.svg';
import wpf from '../assets/tech/wpf.svg';

export interface Technology {
  name: string;
  logo: ImageMetadata;
  /** Logo negro que se invierte en modo oscuro. */
  monochrome?: boolean;
}

export const technologies: Technology[] = [
  { name: 'C#', logo: csharp },
  { name: '.NET', logo: dotnet },
  { name: 'ASP.NET Core', logo: aspnetcore },
  { name: 'Entity Framework Core', logo: entityframework },
  { name: 'WPF', logo: wpf },
  { name: 'SQL', logo: sql },
  { name: 'PostgreSQL', logo: postgresql },
  { name: 'React', logo: react },
  { name: 'TypeScript', logo: typescript },
  { name: 'JavaScript', logo: javascript },
  { name: 'HTML', logo: html },
  { name: 'CSS', logo: css },
  { name: 'Tailwind CSS', logo: tailwind },
  { name: 'PHP', logo: php },
  { name: 'Laravel', logo: laravel },
  { name: 'Astro', logo: astro, monochrome: true },
  { name: 'Git', logo: git },
  { name: 'GitHub', logo: github, monochrome: true },
];
