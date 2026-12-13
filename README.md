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

## Dónde editar

- Textos, proyectos, trayectoria y contacto: `app/[lang]/content.ts`.
- Colores y tipografía: variables `:root` / `[data-theme]` en `app/globals.css`.
- Metadata y dominio canónico: `generateMetadata` en `app/[lang]/layout.tsx`.

## Pendientes antes de publicar

- [ ] Añadir LinkedIn en `contact.links`.
- [ ] Subir el CV a `public/cv.pdf` y definir `contact.cv` (hoy está en `null` y el botón no aparece).
- [ ] Confirmar fechas de la trayectoria y el periodo de Paleo-Mesh.
- [ ] Verificar el rol en cada proyecto (PaleoVox, Paleo-CNN, sitio del laboratorio).
- [ ] Renombrar GitHub `azim02cuco` → `adminzaid` y actualizar el enlace.
- [ ] Comprar el dominio y actualizar `metadataBase`.
- [ ] Desplegar en Vercel.

## Convenciones

- Español e inglés siempre sincronizados: `en` está tipado como `typeof es`, así que una cadena faltante rompe el build.
- El cambio de idioma es un `<a>` normal, no `<Link>`, para que no se pierda el atributo de tema al reemplazar el layout raíz.
- El tema se guarda en `localStorage.theme` y se aplica antes del primer pintado.
