# adminzaid.dev

Sitio personal de **Admin Zaid Ibañez Martínez** — desarrollo de software científico y paleontología computacional.

Next.js 16 (App Router) · React 19 · TypeScript · CSS propio. Bilingüe ES/EN.

## Desarrollo

```bash
npm install
npm run dev     # http://localhost:3000 → redirige a /es o /en
npm run build
npm run lint
npm start
```

## Estructura

```
app/
├── [lang]/
│   ├── layout.tsx        Layout por idioma: fuentes, metadata, tema
│   ├── page.tsx          Todas las secciones del sitio
│   ├── content.ts        TODO el texto en ES/EN (editar aquí)
│   ├── site-chrome.tsx   Header y footer
│   └── theme-toggle.tsx  Botón claro/oscuro
├── globals.css           Tokens de color, tipografía y estilos
└── icon.svg              Favicon
proxy.ts                  Redirige "/" al idioma del navegador
```

## Estilos (vista previa)

Siete sistemas visuales completos, todos con tema claro y oscuro. Se cambian desde el panel flotante o por URL:

- `/es?skin=editorial` — grotesca, tarjetas suaves
- `/es?skin=console` — monoespaciada, terminal
- `/es?skin=specimen` — serif, papel, ficha de colección
- `/es?skin=swiss` — blanco y negro, mayúsculas
- `/es?skin=academic` — serif institucional, azul marino
- `/es?skin=geo` — tonos tierra, capas
- `/es?skin=brutal` — bordes gruesos y sombras duras

Cada estilo propone una paleta; el color se puede cambiar aparte.

## Paletas (vista previa)

El sitio trae cuatro paletas conmutables desde el selector flotante de la esquina inferior derecha. También se pueden abrir por URL:

- `/es?palette=amber`
- `/es?palette=blue`
- `/es?palette=slate`
- `/es?palette=red`

La elección se guarda en `localStorage.palette`. Cuando se defina la paleta final, se elimina el selector y se deja solo el acento elegido.

## Manuales de marca

- `/marca/index.html` — índice de los siete sistemas visuales.
- `/marca/brandbook.html?skin=editorial|console|specimen|swiss|academic|geo|brutal` — manual navegable por estilo.
- `/marca/brandbook-<estilo>.pdf` — un PDF por cada uno de los siete estilos.
- `/marca/assets/` — símbolo en SVG (color y monocromo).

## Dónde editar

- Textos, proyectos, trayectoria y contacto: `app/[lang]/content.ts`.
- Colores y tipografía: variables `:root` / `[data-theme]` en `app/globals.css`.
- Metadata y dominio canónico: `generateMetadata` en `app/[lang]/layout.tsx`.

## Pendientes antes de publicar

- [x] Añadir LinkedIn en `contact.links`.
- [x] Subir el CV a `public/cv/` y activar `contact.cv`.
- [x] Confirmar fechas de la trayectoria con el CV.
- [ ] Verificar el rol en cada proyecto (PaleoVox, Paleo-CNN, sitio del laboratorio).
- [ ] Decidir si el CV publicado conserva el teléfono o se sube una versión sin datos de contacto.
- [ ] Renombrar GitHub `azim02cuco` → `adminzaid` y actualizar el enlace.
- [ ] Comprar el dominio y actualizar `metadataBase`.
- [ ] Desplegar en Vercel.

## Convenciones

- Español e inglés siempre sincronizados: `en` está tipado como `typeof es`, así que una cadena faltante rompe el build.
- El cambio de idioma es un `<a>` normal, no `<Link>`, para que no se pierda el atributo de tema al reemplazar el layout raíz.
- El tema se guarda en `localStorage.theme` y se aplica antes del primer pintado.
