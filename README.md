# Landing premium de laboratorio biomolecular

Sitio one-page construido con **Next.js + React + TypeScript + Tailwind CSS**.

## Estructura principal

- `app/page.tsx`: composición de la landing.
- `components/*`: secciones reutilizables (Header, Hero, Productos, Estándar, Proceso, Contacto, Footer).
- `data/products.ts`: fuente única de productos (8 slots, 7 activos + 1 reservado).
- `public/products/*`: activos visuales de producto.

## Reemplazo de logo y activos

### Logo
El logo está representado por el bloque de texto `LOGO` en:
- `components/Header.tsx`
- `components/Footer.tsx`

Sustituye esos bloques por tu marca final cuando esté disponible.

### Imágenes de producto
Actualmente se incluyen imágenes SVG de referencia con el nombre de cada producto.
Reemplaza los archivos dentro de `public/products` manteniendo exactamente estos nombres:

- `pt-141.svg`
- `kpv.svg`
- `dsip.svg`
- `nad-plus.svg`
- `tesamorelin.svg`
- `mots-c.svg`
- `retatrutide.svg`
- `placeholder-product.svg`

> Si prefieres JPG/PNG/WebP, actualiza las rutas en `data/products.ts`.

## Desarrollo

```bash
npm install
npm run dev
```

## Validación

```bash
npm run lint
npm run build
```
