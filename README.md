# YuliEstilos — Tienda Online de Moda & Accesorios

Tienda online editorial de lujo accesible para la marca colombiana **YuliEstilos**, construida con **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, **Lucide React** y preparada para despliegue en **Cloudflare Pages (`.pages.dev`) + Cloudflare D1**.

## Características principales

- **Identidad visual editorial:** Paleta `#FAF8F5` (crema), `#FFFFFF`, `#1A1A1A` (carbón), `#C87D65` (terracota) y `#D4AF37` (dorado), con `Playfair Display` y `Plus Jakarta Sans`.
- **Imágenes editoriales demo a medida:** 14 fotografías locales en `public/images/` alineadas al estilo de marca.
- **Animaciones con Framer Motion:** Splash Loader inicial con `sessionStorage`, barra de progreso de scroll, parallax en Hero, `whileInView` escalonado, `layoutId` en selectores y respeto automático de `prefers-reduced-motion`.
- **Navegación móvil tipo app nativa:** Barra inferior fija (`Inicio`, `Catálogo`, `Favoritos`, `Bolsa`, `Cuenta`) con indicador animado y contadores en vivo.
- **Flujo completo de compra:** Catálogo filtrable, detalle de producto con guía de tallas, carrito lateral (Drawer) con progreso de envío gratis en COP, login/registro + perfil `/cuenta`, y checkout con **Confirmación en tienda** y **Cierre por WhatsApp (`wa.me`)**.
- **Base de datos Cloudflare D1 + Pages Functions:** Esquema SQL y migraciones en `migrations/` más endpoints serverless en `functions/api/*` (`/api/products`, `/api/auth`, `/api/orders`, `/api/wishlist`) con respaldo automático en `localStorage`.

## Desarrollo local

```bash
npm install
npm run dev
```

Consulta [DEPLOY_CLOUDFLARE.md](./DEPLOY_CLOUDFLARE.md) para conectar GitHub, crear tu base de datos Cloudflare D1 y publicar en `yuliestilos.pages.dev`.
