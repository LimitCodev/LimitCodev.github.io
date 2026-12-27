# Portafolio de Alex Ynocencio (LimitCodev)

**https://limitcodev.github.io**

Portafolio personal con forma de buscador: escribes o eliges un tema y aparecen los proyectos y perfiles que
coinciden. Reúne mis proyectos de backend, datos e IA, mis logros de 2026 y los enlaces a LinkedIn, GitHub,
YouTube y HackerRank.

> **EN —** Personal portfolio shaped like a search engine: type or pick a topic to see matching projects and
> profiles. Backend, data and AI projects, 2026 achievements and links to my profiles.

## Secciones

- **Personal, Coder, Científico y Académico:** cuatro vistas de mi perfil, cada una con sus proyectos y
  plataformas, que se pueden ordenar.
- **Todos los proyectos:** la lista completa.
- **Búsqueda:** filtra proyectos y plataformas, y guarda el historial en el navegador.
- Tema claro u oscuro, interfaz en 7 idiomas y botón de contacto.

## Stack

React 18, TypeScript, Vite 6, Tailwind CSS 4 y componentes de shadcn/ui (Radix). Se publica en GitHub Pages con
GitHub Actions.

## Cómo correrlo

```bash
npm install
npm run dev      # servidor local
npm run build    # genera dist/
```

Cada push a la rama principal compila el sitio y lo publica (`.github/workflows/deploy.yml`).

## Dónde editar el contenido

| Qué | Archivo |
|---|---|
| Proyectos | `src/data/projects.ts` |
| Texto ampliado de cada ficha | `src/data/details.ts` |
| Perfiles y plataformas | `src/data/platforms.ts` |
| Textos de cada sección | `src/data/aspects.ts` |
| Traducciones de la interfaz | `src/utils/translations.ts` |
| Título, descripción, Open Graph y JSON-LD | `index.html` |
| Fichas de proyectos, página 404 y `sitemap.xml` | `paginas.ts` (se generan al compilar) |
| `robots.txt` e imagen para compartir | `public/` |

`public/googlea43bfafb6eee0d2b.html` verifica el sitio en Google Search Console: no lo borres.
`public/5a60b0eb681e7d6f9407c582ab0a2bcc.txt` es la clave de IndexNow: el despliegue avisa a Bing de los cambios con ella. Es pública por diseño.

## Créditos

Componentes, iconos y tipografía de terceros, con sus licencias, en [ATTRIBUTIONS.md](ATTRIBUTIONS.md).
