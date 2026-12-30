# Dominio y correo

Estado actual (todo gratis):

| Pieza | Dónde |
|---|---|
| Código | `github.com/azimstudio/azim` |
| Sitio | `https://azimstudio.vercel.app/es` |
| Correo | `zaidibanez@ciencias.unam.mx` (institucional) |
| Costo | $0 |

El dominio y el correo con marca quedan pendientes para cuando quieras gastar. Aquí están los pasos exactos para no perder el hilo.

---

## 1. Conseguir `azimstudio.dev`

### Opción A — gratis un año (GitHub Student Pack)

1. Entra a `education.github.com/pack` con la cuenta `azimstudio`.
2. Verifica tu condición de estudiante con `@ciencias.unam.mx` o comprobante de inscripción.
3. Reclama la oferta de **Name.com** (25+ extensiones, incluida `.dev`).
4. Registra `azimstudio.dev` a tu nombre.

- Gratis 12 meses; después renueva a precio normal (~$12–15 USD/año).
- La oferta se puede usar una sola vez: elige el dominio que quieras conservar.

### Opción B — Cloudflare Registrar (de pago, mismo día)

1. Dashboard → **Domain Registration → Register Domains**.
2. Busca `azimstudio.dev` y cómpralo (~$12–15 USD/año, vende a costo).
3. La zona se crea automáticamente en tu cuenta.

---

## 2. Dejar el dominio en Cloudflare (obligatorio para el correo)

Email Routing necesita que el DNS lo maneje Cloudflare. **No cambies los nameservers a Vercel**, o pierdes el correo.

- Si compraste en Cloudflare Registrar: ya está listo.
- Si lo compraste en Name.com (Student Pack): agrega el sitio en Cloudflare y cambia en Name.com los nameservers por los dos que te dé Cloudflare. Puede tardar hasta 24 h.

---

## 3. Conectar el dominio a Vercel (sin mover el DNS)

1. Vercel → proyecto `azim` → **Settings → Domains → Add** → `azimstudio.dev`.
2. Vercel muestra los registros. Créalos en **Cloudflare → DNS**:
   - `A` para el dominio raíz → `76.76.21.21` (o el valor que indique Vercel).
   - `CNAME` para `www` → `cname.vercel-dns.com`.
3. En Cloudflare, deja esos registros en **DNS only** (nube gris), no proxied, para que Vercel emita el certificado sin conflictos.
4. Espera la verificación en Vercel.

---

## 4. Ajustar la URL canónica

1. Vercel → **Settings → Environment Variables**.
2. Agrega `NEXT_PUBLIC_SITE_URL = https://azimstudio.dev` (Production).
3. Redeploy.

El código ya lee esa variable; sin ella usa `https://azimstudio.vercel.app`.

---

## 5. Correo con Cloudflare Email Routing (gratis)

1. Cloudflare → dominio → **Email → Email Routing → Enable**.
2. **Destination addresses** → agrega `zaidibanez@ciencias.unam.mx` → confirma el correo de verificación que llega a tu correo.
3. **Routing rules**:
   - `azim@azimstudio.dev` → `zaidibanez@ciencias.unam.mx`
   - `contacto@azimstudio.dev` → `zaidibanez@ciencias.unam.mx`
4. Opcional: activar *catch-all*.
5. Cloudflare crea los MX y el SPF automáticamente. No los borres.
6. Prueba desde otro correo a `azim@azimstudio.dev`.

**Limitación:** Email Routing solo recibe y reenvía. Para *responder* como `azim@azimstudio.dev` hace falta un SMTP aparte (Zoho gratis, Brevo, Resend) o Google Workspace. Configúralo en tu cuenta de correo → *Cuentas → Enviar como*.

---

## 6. Después del cambio

- Actualizar el correo público del sitio y del CV si se decide usar `azim@azimstudio.dev`.
- Añadir `azimstudio.dev` al CV como portafolio.
- Regenerar el PDF del CV (`cd cv && latexmk -pdf cv.tex`).

---

## Costos

| Momento | Costo |
|---|---|
| Hoy (Vercel + correo institucional) | $0 |
| Dominio con Student Pack | $0 el primer año |
| Dominio en Cloudflare Registrar | ~$12–15 USD/año |
| Email Routing | $0 |
| Renovación del dominio | ~$12–15 USD/año |

## Nota sobre automatización

El MCP de Cloudflare está autorizado en **solo lectura**. Para configurar Email Routing o DNS desde el agente hace falta el CLI `cf` (`npm i -g cf`, luego `cf auth login`) o hacerlo en la dashboard.
