# Portafolio — David Ali Caballero Pérez

Portafolio personal de **David Ali Caballero Pérez** (Ingeniero de Sistemas y Desarrollador de Software), construido con **Astro** y **Tailwind CSS** bajo una estética **Neo-Medieval Editorial & Claroscuro**.

---

## Sistema de diseño

- **Modo Claro — Alabastro y Pan de Oro:** fondo pergamino sutil (`#FAF8F5`), tinta carbón cálida (`#1A1817`) y detalles en oro satinado (`#B8860B` / `#9A6F08` para contraste AA en texto pequeño).
- **Modo Oscuro — Claroscuro / Tenebrismo (`html.dark`):** fondo carbón profundo (`#0C0B0E`), marfil iluminado (`#F3EFE6`) y pan de oro (`#E5B84B`) con resplandor radial focal sutil.
- **Tipografía:** `Cinzel` para encabezados y acentos editoriales, `Inter` para cuerpo de lectura y `JetBrains Mono` para metadatos y etiquetas técnicas.
- **Arquitectura estática:** componentes `.astro` sin JavaScript innecesario, script anti-parpadeo de tema en `<head>`, View Transitions (`ClientRouter`) y animaciones de scroll respetando `prefers-reduced-motion`.

---

## Stack técnico

- **Framework:** [Astro](https://astro.build/) `^7.4.13` (salida estática)
- **Estilos:** [Tailwind CSS](https://tailwindcss.com/) `^4.3.5` (`@tailwindcss/vite`)
- **Validación de contenido:** Astro Content Collections (`glob` loader + Zod)
- **Runtime y gestor:** Node.js `>=22.23.4`, `pnpm`

---

## Estructura del proyecto

```text
/
├── public/
│   ├── cv-david-caballero.pdf      # Hoja de vida descargable
│   ├── favicon.svg / favicon.ico
│   └── media/                      # Recursos estáticos públicos
├── src/
│   ├── assets/
│   │   ├── badges/                 # Imágenes de insignias de certificaciones
│   │   └── projects/               # Capturas, diagramas y GIFs optimizados por proyecto
│   ├── components/
│   │   ├── CertificationCard.astro # Tarjeta con medallón heráldico / insignia oficial
│   │   ├── FiligreeCard.astro      # Tarjeta con escuadras ornamentales en las 4 esquinas
│   │   ├── HeraldicShield.astro    # Escudo heráldico SVG con monograma
│   │   ├── ProjectCard.astro       # Tarjeta de proyecto con vista previa y acciones
│   │   ├── ProjectGallery.astro    # Galería multimedia (imagen, GIF, video)
│   │   ├── SectionDivider.astro    # Divisor horizontal con rombo central dorado
│   │   ├── StackShield.astro       # Escudo contenedor para categorías del stack
│   │   └── ThemeToggle.astro       # Selector de tema Alabastro / Claroscuro
│   ├── content/
│   │   ├── certifications/         # Certificaciones en JSON (validado por Zod)
│   │   └── projects/               # Proyectos en JSON (validado por Zod)
│   ├── layouts/
│   │   └── BaseLayout.astro        # Layout base, header, footer, tema y efectos de scroll
│   ├── lib/
│   │   └── projects.ts             # Categorías y helper de portada multimedia
│   ├── pages/
│   │   ├── index.astro             # Inicio: Hero, Proyectos, Stack, Certificaciones y Contacto
│   │   └── proyectos/
│   │       ├── index.astro         # Archivo completo de proyectos
│   │       └── [slug].astro        # Ficha técnica individual de cada proyecto
│   ├── styles/
│   │   └── global.css              # Tokens de color, utilidades y animaciones
│   └── content.config.ts           # Esquemas Zod de `projects` y `certifications`
├── astro.config.mjs
└── package.json
```

---

## Gestión de contenido

### Proyectos (`src/content/projects/*.json`)

Cada proyecto se define en JSON y se valida en `src/content.config.ts`:

- `titulo`, `resumen`, `problema`, `solucion` (`string`)
- `category`: `'Desarrollo Web' | 'Backend & Datos' | 'Automatización & IA' | 'Sistemas & Tools'`
- `stack`: arreglo de tecnologías (`string[]`, mínimo 1)
- `decisiones` *(opcional)*: lista de decisiones técnicas (`string[]`)
- `image` / `imageAlt` *(opcionales)* o `media` *(opcional)*: lista de elementos `image`, `gif` o `video`
- `repoUrl`, `demoUrl` *(opcionales)*: URLs válidas
- `featured`: `boolean` (los destacados se muestran en la página principal)

### Certificaciones (`src/content/certifications/*.json`)

Cada acreditación se define en JSON:

- `title`, `issuer`, `date` (`string`)
- `category`, `highlights` *(opcionales)* (`string`)
- `credentialUrl` *(opcional)*: URL de verificación (por ejemplo, Credly)
- `badgeImage` *(opcional)*: ruta a imagen local dentro de `src/assets/badges/` (ej. `"../../assets/badges/cisco-networking-basics.png"`). Si se omite, se muestra un sello heráldico SVG dorado automáticamente.

---

## Comandos

Ejecutar desde la raíz del repositorio:

| Comando | Acción |
| :--- | :--- |
| `pnpm install` | Instala las dependencias del proyecto |
| `pnpm dev` | Inicia el servidor de desarrollo (`astro dev --host`) |
| `pnpm build` | Compila el sitio estático en `./dist/` |
| `pnpm preview` | Previsualiza localmente el build de producción |

Para ejecutar el servidor en segundo plano con el CLI de Astro:

```sh
npx astro dev --background
npx astro dev status
npx astro dev logs
npx astro dev stop
```

---

## Contacto

- **Correo:** davidcp0515@gmail.com
- **GitHub:** [PhoenixWhite03](https://github.com/PhoenixWhite03/)
- **LinkedIn:** [David Ali Caballero Pérez](https://www.linkedin.com/in/david-ali-caballero-p%C3%A9rez/)
