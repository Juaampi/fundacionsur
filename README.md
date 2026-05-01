# Escuela de Oficios | Sur Servicios Educativos

Rediseño completo del sitio institucional con:

- Next.js + React + TypeScript + Tailwind CSS
- Neon PostgreSQL para contenidos
- Cloudinary para archivos e imágenes
- Panel privado con login por credenciales y cookie segura
- Deploy listo para Netlify

## Stack

- Next.js App Router
- React 19
- TypeScript
- Tailwind CSS v4
- Neon
- Cloudinary
- Netlify + `@netlify/plugin-nextjs`

## Instalación

```bash
npm install
cp .env.example .env.local
```

Completar `.env.local`:

```env
DATABASE_URL=postgresql://...
CLOUDINARY_CLOUD_NAME=...
CLOUDINARY_API_KEY=...
CLOUDINARY_API_SECRET=...
ADMIN_EMAIL=admin@tu-dominio.com
ADMIN_PASSWORD=tu-clave-segura
AUTH_SECRET=una-clave-larga-y-segura
NEXT_PUBLIC_SITE_URL=https://tu-dominio.netlify.app
```

Luego iniciar:

```bash
npm run dev
```

## Migración

Para crear la tabla en Neon desde este proyecto:

```bash
npm run db:migrate
```

El comando toma `DATABASE_URL` desde `.env.local` o `.env` y ejecuta [neon/schema.sql](./neon/schema.sql).

## Configuración de Neon

1. Crear una base en Neon.
2. Ejecutar [neon/schema.sql](./neon/schema.sql).
3. Copiar el connection string en `DATABASE_URL`.

## Configuración de Cloudinary

1. Crear cuenta o usar una existente.
2. Copiar:
   - cloud name
   - api key
   - api secret
3. Guardarlos en `.env.local`.

Los archivos principales se suben como recurso `raw` y las imágenes como recurso `image`.

## Login administrador

El admin usa credenciales definidas por variables de entorno:

- `ADMIN_EMAIL`
- `ADMIN_PASSWORD`
- `AUTH_SECRET`

Se crea una cookie HTTP-only firmada con `jose`, compatible con despliegue serverless.

## Estructura

- `src/app`: rutas públicas, admin y APIs
- `src/components`: componentes reutilizables
- `src/lib`: auth, db, cloudinary y utilidades
- `src/services`: contenido institucional base
- `src/types`: tipos compartidos
- `neon/schema.sql`: estructura de tabla

## Panel admin

Rutas:

- `/admin/login`: login
- `/admin`: dashboard privado con CRUD

Cada contenido permite cargar:

- título
- descripción
- categoría
- fecha
- archivo principal
- imagen opcional
- estado `published` o `draft`

Los archivos se suben a Cloudinary y las URLs quedan guardadas en la tabla `class_contents` de Neon.

## Descargas públicas

Ruta:

- `/downloads`

Muestra únicamente materiales `published` con:

- título
- descripción
- categoría
- fecha
- botón de descarga
- filtros por categoría
- buscador simple

## Formulario de contacto

El formulario público usa Netlify Forms. En deploy, Netlify detecta el formulario `contacto` automáticamente.

## Deploy en Netlify

1. Conectar el repo a Netlify.
2. Verificar:
   - build command: `npm run build`
   - plugin: `@netlify/plugin-nextjs`
3. Configurar variables de entorno:
   - `DATABASE_URL`
   - `CLOUDINARY_CLOUD_NAME`
   - `CLOUDINARY_API_KEY`
   - `CLOUDINARY_API_SECRET`
   - `ADMIN_EMAIL`
   - `ADMIN_PASSWORD`
   - `AUTH_SECRET`
   - `NEXT_PUBLIC_SITE_URL`
4. Deploy.

Archivo incluido:

- [netlify.toml](./netlify.toml)

## Notas

- El contenido institucional del sitio original fue reorganizado en una landing moderna.
- Se priorizó mobile-first, performance y claridad visual.
- Si Neon no está configurado, la web pública muestra materiales de ejemplo.
- Si el stack privado no está configurado, el admin informa qué variables faltan.
