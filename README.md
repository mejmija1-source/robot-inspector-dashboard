# Robot Inspector Dashboard

Panel web inicial del prototipo Robot Inspector, creado con Vite.

## Subir a GitHub
Descomprime este ZIP y sube **el contenido** de la carpeta `robot-inspector-dashboard` a la raíz del repositorio GitHub `robot-inspector-dashboard`. Deben quedar visibles `package.json`, `index.html`, `src/` y `README.md`.

## Configuración Cloudflare Pages
- Framework preset: Vite
- Build command: `npm run build`
- Build output directory: `dist`
- Root directory: `/`
- Deploy command: dejar vacío para integración Git de Cloudflare Pages.

## API
El panel consulta `https://robot-inspector-api.mejmija1.workers.dev/api/estado` para comprobar API y conexión con Supabase. Las tarjetas de sensores muestran valores de la prueba de integración como demostración; aún no cargan automáticamente los últimos registros. La lectura de datos, historial de alertas e inspecciones se conectará en una siguiente etapa.

No coloques claves secretas de Supabase en el navegador ni en GitHub. La clave privilegiada debe permanecer como secreto del Worker.
