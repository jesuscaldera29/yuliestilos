# Despliegue de YuliEstilos en GitHub + Cloudflare Pages (`.pages.dev`) + Base de Datos D1

Este proyecto está configurado para desplegarse en **Cloudflare Pages** con URL `https://yuliestilos.pages.dev` y base de datos SQL **Cloudflare D1** mediante **Pages Functions** (`functions/api/*`).

## 1. Subir a GitHub

```bash
git remote add origin https://github.com/TU_USUARIO/yuliestilos.git
git branch -M main
git push -u origin main
```

## 2. Crear la Base de Datos en Cloudflare D1

```bash
npx wrangler login
npx wrangler d1 create yuliestilos-db
```

Copia el `database_id` generado por Wrangler y pégalo en `wrangler.jsonc` reemplazando `REPLACE_WITH_YOUR_D1_DATABASE_ID`.

Aplica las migraciones y carga el catálogo inicial en D1 remoto:

```bash
npx wrangler d1 migrations apply yuliestilos-db --remote
```

## 3. Conectar GitHub en Cloudflare Pages (`.pages.dev`)

1. En **Cloudflare Dashboard → Workers & Pages → Create → Pages → Connect to Git**.
2. Selecciona tu repositorio `yuliestilos`.
3. Configura el build:
   - **Project name:** `yuliestilos` (generará `yuliestilos.pages.dev`)
   - **Build command:** `npm run build`
   - **Build output directory:** `out`
4. En **Settings → Functions → D1 database bindings**, agrega:
   - **Variable name:** `DB`
   - **D1 database:** `yuliestilos-db`
5. Haz clic en **Save and Deploy**.

## 4. Probar Cloudflare Pages + D1 en local

```bash
npm run build
npm run db:migrate:local
npm run cf:dev
```
