# Red Soluciones TI · Página personal de Gabriel Barrero

Next.js (App Router) + TypeScript. Sin dependencias extra: solo `next`, `react` y `react-dom`.

## Arrancar
```bash
npm install
cp .env.example .env.local   # completa WhatsApp y Telegram
npm run dev                  # http://localhost:3000
npm run build && npm start   # producción
```

## Configuración
1. **WhatsApp:** `.env.local` → `NEXT_PUBLIC_WHATSAPP=51XXXXXXXXX` (solo dígitos, con código de país).
2. **Telegram:** el formulario envía los contactos al terminar. Crea un bot con `@BotFather`,
   copia el token en `TELEGRAM_BOT_TOKEN`, escríbele al bot y obtén tu chat ID desde
   `https://api.telegram.org/bot<TOKEN>/getUpdates` para ponerlo en `TELEGRAM_CHAT_ID`.
   En producción, agrega ambas variables en Vercel.
3. **Foto de portada:** copia la imagen a `public/photos/` y asigna su ruta en `heroPhoto`
   dentro de `lib/content.ts`. Mientras sea `null` se ve un marco reservado.
4. **Casos de clientes:** agrega solo casos reales al arreglo `cases` de `lib/content.ts`. Vacío = la sección no se muestra.
5. **Dominio:** `lib/site.ts` → `url` (ya apunta a https://redsolucionesti.com).

## Estructura
- `app/` layout, página, SEO (`opengraph-image`, `robots`, `sitemap`, `icon.svg`), estilos globales y API (`api/contact`).
- `components/` Hero, Marquee, Services, Story, Cases, ContactForm, Embers (brasas del fondo), ScrollBar, ScrollReveal, TimelineProgress, PhotoFrame, Icon.
- `lib/content.ts` todos los textos y fotos. `lib/site.ts` datos de contacto.

## Notas
- El formulario envía las respuestas a Telegram mediante `app/api/contact/route.ts`; el cliente solo ve la confirmación final.
- Las tipografías (Sora y Manrope) se cargan desde Google Fonts con `<link>` en `app/layout.tsx`.
- Con "reducir movimiento" activado en el dispositivo, las animaciones se desactivan.
