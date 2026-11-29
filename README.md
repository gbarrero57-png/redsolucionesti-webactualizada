# Red Soluciones TI · Página personal de Gabriel Barrero

Next.js (App Router) + TypeScript. Sin dependencias extra: solo `next`, `react` y `react-dom`.

## Arrancar
```bash
npm install
cp .env.example .env.local   # y completa NEXT_PUBLIC_WHATSAPP
npm run dev                  # http://localhost:3000
npm run build && npm start   # producción
```

## Lo que falta por completar
1. **WhatsApp:** `.env.local` → `NEXT_PUBLIC_WHATSAPP=51XXXXXXXXX` (solo dígitos, con código de país).
2. **Fotos:** copia las imágenes a `public/photos/` y escribe sus rutas en `lib/content.ts`
   (`heroPhoto` y el arreglo `photos` de cada etapa). Mientras sea `null` se ve un marco reservado.
3. **Casos de clientes:** agrega solo casos reales al arreglo `cases` de `lib/content.ts`. Vacío = la sección no se muestra.
4. **Dominio:** `lib/site.ts` → `url` (ya apunta a https://redsolucionesti.com).

## Estructura
- `app/` layout, página, SEO (`opengraph-image`, `robots`, `sitemap`, `icon.svg`) y estilos globales.
- `components/` Hero, Marquee, Services, Story, Cases, ContactForm, Embers (brasas del fondo), ScrollBar, ScrollReveal, TimelineProgress, PhotoFrame, Icon.
- `lib/content.ts` todos los textos y fotos. `lib/site.ts` datos de contacto.

## Notas
- El formulario no usa servidor: al terminar abre WhatsApp con las respuestas ya escritas.
- Las tipografías (Sora y Manrope) se cargan desde Google Fonts con `<link>` en `app/layout.tsx`.
- Con "reducir movimiento" activado en el dispositivo, las animaciones se desactivan.
