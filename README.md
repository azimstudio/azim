# azimstudio.dev

Sitio personal de **Admin Zaid Ibáñez Martínez** — desarrollo de software, ciencia de datos y aprendizaje profundo.

Next.js 16 (App Router) · React 19 · TypeScript · CSS propio. Bilingüe ES/EN.

- Producción: <https://azimstudio.vercel.app/es>
- Repositorio: <https://github.com/azimstudio/azim>
- Dominio y correo (pendiente): [`docs/dominio-y-correo.md`](docs/dominio-y-correo.md)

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

## Identidad

Marca **AZIM** (Admin Zaid Ibáñez Martínez), dark-only, según el brandbook definitivo: Carbón `#130B0D`, Superficie `#1E1316`, Línea `#3A2429`, Carmesí `#E8455F`, Rosa pálido `#F4B6C2`, Marfil `#F3E9EA`. Space Grotesk 400–700 + Share Tech Mono (dos tipografías). Los vectores del logotipo viven en `public/marca/assets/`.

## Manuales de marca

- `/marca/index.html` — entrada al manual (redirige al brandbook).
- `/marca/brandbook.html` y `/marca/brandbook.pdf` — brandbook v1.2: identidad, tipografía, componentes, temas, movimiento y aplicaciones.
- `/marca/assets/` — sigilo AZIM, versión clara, icono para favicon y ejemplo de Open Graph.

## Dónde editar

- Textos, proyectos, trayectoria y contacto: `app/[lang]/content.ts`.
- Colores y tipografía: variables `:root` / `[data-theme]` en `app/globals.css`.
- Metadata y dominio canónico: `generateMetadata` en `app/[lang]/layout.tsx`.
- CV en español e inglés: `cv/cv.tex` y `cv/cv-en.tex`; los PDF se publican en `public/cv/`.

## Pendientes antes de publicar

- [x] Añadir LinkedIn en `contact.links`.
- [x] Subir el CV a `public/cv/` y activar `contact.cv`.
- [x] Confirmar fechas de la trayectoria con el CV.
- [x] Verificar el rol en cada proyecto (PaleoVox, Paleo-CNN, sitio del laboratorio).
- [ ] Confirmar el nombre definitivo de la unidad: hoy figura como "Laboratorio de Inteligencia Artificial en Paleontología"; posible cambio a UIAPAL.
- [x] Publicar el CV sin teléfono.
- [x] Renombrar GitHub `azim02cuco` → `azimstudio` y actualizar el enlace.
- [ ] Dominio y correo: ver `docs/dominio-y-correo.md`.
- [x] Desplegar en Vercel: <https://azimstudio.vercel.app/es>.

## Convenciones

- Español e inglés siempre sincronizados: `en` está tipado como `typeof es`, así que una cadena faltante rompe el build.
- El cambio de idioma es un `<a>` normal, no `<Link>`, para que no se pierda el atributo de tema al reemplazar el layout raíz.
- El tema se guarda en `localStorage.theme` y se aplica antes del primer pintado.
