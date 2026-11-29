# Portfolio y servicios de Diego González (@diegonzalezdev)

Web profesional construida con Next.js (App Router), TypeScript y Tailwind CSS para presentar servicios de desarrollo full-stack, casos de estudio dedicados y formulario guiado de consulta.

## Inicio rápido en local

```bash
npm install
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

## Dónde editar tu contenido

Toda la información comercial y editorial está centralizada en [src/data/site.ts](src/data/site.ts):

- `siteConfig`: nombre visible, handle, correo, enlaces a GitHub, LinkedIn y URL real de agenda (Cal.com o Calendly), además del texto principal del hero.
- `caseStudies`: proyectos destacados en portada y sus páginas completas en `/proyectos/[slug]`.
- `serviceModalities`: pestañas interactivas de modalidades (`MVP en semanas`, `Producto a medida`, `Acompañamiento mensual`).
- `approachPillars` e `inquiryConfig`: pilares de trabajo y opciones del formulario guiado.

Las imágenes editoriales están guardadas en `public/images/`. Puedes reemplazarlas manteniendo relación `16:9` y los mismos nombres de archivo, o actualizando sus rutas en `src/data/site.ts`.

## Envío real del formulario (`/api/contact`)

Copia `.env.example` a `.env.local`:

```bash
cp .env.example .env.local
```

Variables disponibles:

- `NEXT_PUBLIC_SITE_URL`: dominio final del sitio (por ejemplo `https://diegonzalezdev.com`).
- `RESEND_API_KEY`: clave de API de [Resend](https://resend.com). Si está vacía, el endpoint funciona en **modo demo local** (valida los campos, aplica honeypot y límite por IP, y registra la consulta en la consola del servidor).
- `CONTACT_TO_EMAIL`: correo donde quieres recibir las consultas.
- `CONTACT_FROM_EMAIL`: remitente verificado en tu cuenta de Resend.

## Verificación de producción

```bash
npx tsc --noEmit
npm run lint
npm run build
npm run start
```
