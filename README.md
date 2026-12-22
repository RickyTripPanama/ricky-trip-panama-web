# Ricky Trip Panamá — nueva web

Starter de la nueva web de Ricky Trip Panamá, creado con React + Vite.

## Incluye
- Diseño responsive con identidad tropical premium.
- Selector de idioma: español, inglés y portugués.
- Catálogo inicial de cuatro experiencias.
- Enlaces de cotización por WhatsApp con mensaje prellenado.
- Botón flotante de WhatsApp.
- Metadatos básicos para buscadores.

## Ejecutar localmente
```bash
npm install
npm run dev
```

## Preparar para producción
```bash
npm run build
```
Vite genera el sitio final en `dist`.

## Publicar en Netlify
- Build command: `npm run build`
- Publish directory: `dist`
- Base directory: dejar vacío.

## Ajustes pendientes antes de publicar
1. Confirmar el teléfono de WhatsApp en `src/App.jsx`, constante `PHONE`.
2. Sustituir imágenes de referencia por fotografías propias autorizadas.
3. Confirmar tours, descripciones, precios, inclusiones y horarios.
4. Incorporar el logotipo final en SVG/PNG cuando esté aprobado.
5. Añadir políticas de privacidad y condiciones comerciales si se recopilan datos.
