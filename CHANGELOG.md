# Registro de cambios

Los cambios importantes del portfolio se registran aquí por versión.

## Sin publicar — v2.0.0

Rediseño terminado por confirmación del propietario, integrado en `develop-v2` y pendiente de publicación. Registro actualizado el 1 de diciembre de 2026.

- Rediseño de Inicio, Sobre mí, Proyectos y Contacto conservando la identidad negra y dorada, Inter y Space Grotesk.
- Tarjetas de proyectos compartidas con variantes compacta y completa, filas alternadas y mayor separación del fondo.
- Carrusel de proyectos con Embla y AutoScroll en todos los tamaños, controles compartidos y conservación de la pausa manual al redimensionar, confirmada por el propietario.
- Encabezados de certificaciones académicas y complementarias con franja gris y línea dorada; conservación del desplegable.
- Revisión de tipografía, lectura móvil, botón Compartir y limpieza de código y traducciones sin uso.
- Capturas anteriores y V2 conservadas para comparación en README.
- Inglés y formulario, incluido envío y recepción, confirmados manualmente por el propietario.
- Lint con 0 errores y 93 advertencias en scripts de Impeccable, TypeScript y build correctos. Lighthouse móvil local: rendimiento 91–95, otras categorías 100 y CLS 0 en las cuatro páginas ES; no equivale a auditoría exhaustiva.
- Pendientes antes/después de publicar según corresponda: verificar `SITE_URL` de producción, integración y despliegue de V2, comprobación pública y mediciones finales de Lighthouse móvil/escritorio.

- Preparación de la organización y documentación para el desarrollo de la V2.
- Simplificación del encabezado y los textos de Sobre mí, conservando las secciones de formación y tecnologías.
- Simplificación de textos en Inicio, Proyectos y Contacto.
- Incorporación de español e inglés con i18next, rutas con prefijo de idioma y traducciones de las páginas, certificados, proyectos y textos accesibles.
- Adaptación de los metadatos de las cuatro páginas y sus alternativas por idioma.
- Selector ES / EN en el encabezado, preferencia manual mediante cookie y redirección inicial según preferencia o idioma del navegador.

## Planificado — v2.1.0

- API propia `POST /api/contacto` con Next.js Route Handlers y TypeScript; conexión mediante `fetch()` y estados accesibles ES/EN.
- Validación manual como etapa de aprendizaje y posterior adopción de Zod; Resend para correo, Turnstile para protección contra bots y Upstash Redis para contadores de límites.
- Sin base de datos para mensajes ni servidor independiente. Conservar Formspree hasta comprobar el reemplazo.
- Comenzar después de publicar y verificar v2.0.0, en `feature/formulario-backend` desde `main` actualizada. Estas funcionalidades todavía no están implementadas.

## v1.0.0

- Primera versión pública del portfolio, con Inicio, Sobre mí, Proyectos y Contacto.
- Formulario de contacto integrado con Formspree.
- Presentación de proyectos, tecnologías, formación y certificaciones.
