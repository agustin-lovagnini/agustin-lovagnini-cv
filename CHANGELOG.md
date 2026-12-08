# Registro de cambios

Los cambios importantes del portfolio se registran aquí por versión.

## v2.0.0 — 2026-12-01

Rediseño e idiomas integrados en `main` y desplegados en Vercel en https://agustinlovagnini.com/, según confirmación del propietario y capturas de Lighthouse del dominio público. El tag `v2.0.0` todavía no se creó en este cierre documental.

- Rediseño de Inicio, Sobre mí, Proyectos y Contacto conservando la identidad negra y dorada, Inter y Space Grotesk.
- Tarjetas de proyectos compartidas con variantes compacta y completa, filas alternadas y mayor separación del fondo.
- Carrusel de proyectos con Embla y AutoScroll en todos los tamaños, controles compartidos y conservación de la pausa manual al redimensionar, confirmada por el propietario.
- Encabezados de certificaciones académicas y complementarias con franja gris y línea dorada; conservación del desplegable.
- Revisión de tipografía, lectura móvil, botón Compartir y limpieza de código y traducciones sin uso.
- Capturas anteriores y V2 conservadas para comparación en README.
- Inglés y formulario, incluido envío y recepción, confirmados manualmente por el propietario.
- Lint con 0 errores y 93 advertencias en scripts de Impeccable, TypeScript y build correctos. Lighthouse móvil local: rendimiento 91–95, otras categorías 100 y CLS 0 en las cuatro páginas ES; no equivale a auditoría exhaustiva.
- `SITE_URL` de Production confirmada por el propietario como `https://agustinlovagnini.com`.
- Lighthouse móvil sobre el dominio público: Inicio 97, Sobre mí 95, Proyectos 97, Contacto 97; accesibilidad, buenas prácticas y SEO 100, LCP 2,3 s y CLS 0 en las cuatro páginas ES. Mediciones individuales aportadas en capturas; escritorio pendiente.
- Pendientes de cierre: completar Lighthouse de escritorio, comprobar canónicas/sitemap públicos y registrar el tag y la limpieza de ramas cuando se realicen con autorización.

- Preparación de la organización y documentación para el desarrollo de la V2.
- Simplificación del encabezado y los textos de Sobre mí, conservando las secciones de formación y tecnologías.
- Simplificación de textos en Inicio, Proyectos y Contacto.
- Incorporación de español e inglés con i18next, rutas con prefijo de idioma y traducciones de las páginas, certificados, proyectos y textos accesibles.
- Adaptación de los metadatos de las cuatro páginas y sus alternativas por idioma.
- Selector ES / EN en el encabezado, preferencia manual mediante cookie y redirección inicial según preferencia o idioma del navegador.

## v2.1.0 — En preparación

Formulario propio implementado en `feature/formulario-backend` y probado en Preview. La publicación en producción y el tag de esta versión están pendientes; el sitio público continúa utilizando Formspree.

- API `POST /api/contacto` con Next.js y TypeScript, conectada al formulario mediante `fetch()` y avisos en español e inglés.
- Validación con Zod, comprobación de origen y tipo de contenido, límite de tamaño de solicitud y campo honeypot.
- Verificación de Cloudflare Turnstile desde el servidor y límites de solicitudes con Upstash Redis. Los mensajes no se almacenan en Redis.
- Envío mediante Resend y aviso específico cuando no se puede confirmar el resultado.
- Manejo de errores en la inicialización de los limitadores y de respuestas inesperadas sin JSON.
- Formspree retirado del formulario en esta rama; el reemplazo todavía no se publicó en producción.
- Pruebas manuales en Preview de envío y recepción, límite por IP y rechazo de tokens inventados, vencidos y reutilizados. Los casos de fallo de servicios se probaron mediante simulaciones locales, con el alcance de cada prueba.
- TypeScript, ESLint de los archivos modificados y build correctos después de los últimos ajustes del formulario.

## v1.0.0

- Primera versión pública del portfolio, con Inicio, Sobre mí, Proyectos y Contacto.
- Formulario de contacto integrado con Formspree.
- Presentación de proyectos, tecnologías, formación y certificaciones.
