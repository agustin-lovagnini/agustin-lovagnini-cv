# Plan de desarrollo — Portfolio V2

## Objetivo

Completar v2.0.0 con contenido simplificado, español e inglés mediante i18next y rediseño visual con ayuda temporal de Impeccable. Conservar la información profesional y las funcionalidades existentes, incluido Formspree. Desarrollar y probar los cambios por etapas sin afectar la versión publicada.

## Versiones y orden acordado

- **v1.0.0:** versión anterior, conservada en el historial y su tag.
- **v2.0.0:** publicada el 2026-12-01 según confirmación del propietario. Simplificación del contenido, idiomas y rediseño. El formulario continúa utilizando Formspree; tag local `v2.0.0` comprobado al iniciar v2.1.0, subida confirmada por el propietario.
- **v2.1.0:** backend propio del formulario, como funcionalidad nueva compatible con el portfolio existente. Se comienza después de publicar v2.0.0; en v2.0.0 se conserva el formulario actual con Formspree.
- Idiomas y rediseño integrados en `main` y publicados en Vercel. Verificar integración y existencia de `develop-v2` antes de eliminarla; no recrear ramas de etapas cerradas.

```text
develop-v2
  → feature/i18next → terminada e integrada
  → feature/rediseno (desde develop-v2 actualizada) → revisión y merge a develop-v2
  → revisión final de v2.0.0 → publicación autorizada en main → tag v2.0.0
  → desarrollo posterior desde v2.0.0 → feature/formulario-backend
  → revisión y publicación autorizada de v2.1.0
```

Integrar una funcionalidad a `develop-v2` no significa publicarla. Los push a `main` despliegan producción; no integrar ni subir allí trabajo incompleto. No cambiar la identificación de la versión publicada ni crear tags de v2 antes del cierre aprobado.

## Estado actual — 2026-12-01

Este estado prevalece sobre los registros históricos de continuidad que aparecen más abajo.

- Diseño de las cuatro páginas terminado y aprobado por el propietario; idiomas y rediseño integrados en `main`. El propietario confirmó push y despliegue de V2 en https://agustinlovagnini.com/. Al actualizar estos documentos, Git mostró `main...origin/main` limpia; consultar Git para identificar el commit exacto antes de crear un tag.
- El propietario confirmó botones/enlaces, pausa al redimensionar, inglés en las cuatro páginas y formulario con envío y recepción. Conservar el alcance manual de estas pruebas.
- Lint 0 errores y 93 advertencias en scripts de Impeccable, TypeScript y build correctos. Rutas ES/EN, redirecciones, robots, sitemap y 404 comprobados localmente.
- Lighthouse móvil local ES: Inicio 95, Sobre mí 94, Proyectos 91 y Contacto 95; las otras tres categorías en 100 y CLS 0. Resultados y contexto en README. Una ejecución previa de Inicio dio 82; no ocultar la variación ni atribuirla a una causa no comprobada.
- `SITE_URL` de Production confirmada visualmente por el propietario como `https://agustinlovagnini.com`. Comprobación independiente de canónicas/sitemap del despliegue público pendiente.
- Lighthouse móvil público ES, en capturas del 2026-12-01: Inicio 97, Sobre mí 95, Proyectos 97 y Contacto 97; accesibilidad/buenas prácticas/SEO 100, LCP 2,3 s y CLS 0 en todas. README muestra estos resultados como referencia pública, separados de las mediciones locales previas. Escritorio pendiente; no declarar auditoría exhaustiva por estos resultados automáticos.
- Próximos pasos de cierre: medir escritorio público, comprobar canónicas/sitemap y guardar/subir esta actualización documental con autorización; identificar commit y crear/subir tag `v2.0.0` cuando se autorice. La documentación no crea tags ni modifica ramas por sí misma.
- Conservar la skill, hooks y configuración compartida de Impeccable en Git, con archivos locales/temporales ignorados. Capturas reales anteriores y V2 permanecen; maquetas retiradas a pedido del propietario.
- Solo después de verificar producción, eliminar `develop-v2` según lo autorizado y crear `feature/formulario-backend` desde `main` actualizada. V2.1.0 sigue sin implementar; alcance educativo y herramientas detallados en su sección. No crear tags ni publicar por esta actualización documental.

## Preparación

- [x] Mantener `main` como rama estable.
- [x] Crear la rama local `develop-v2` desde `main`.
- [x] Identificar la V1 con el tag `v1.0.0` y subirlo a GitHub.
- [x] Crear `CHANGELOG.md` para registrar cambios importantes entre versiones.
- [x] Actualizar `AGENTS.md` para consultar este plan y el estado de Git al iniciar una sesión.
- [x] Revisar el dominio y la documentación general en `README.md`.
- [x] Revisar los cambios de documentación y guardarlos en un commit autorizado.
- [x] Subir `develop-v2` a GitHub para continuar desde ambas computadoras.

## v2.0.0 — Etapa 1: simplificación del portfolio

- **Estado:** simplificación y rediseño terminados por confirmación del propietario; revisión de publicación según el estado actual.
- [x] Revisar Inicio: presentación simplificada, retrato ajustado y proyectos destacados en tarjetas compactas. El propietario confirmó el resultado visual en móvil y escritorio.
- [x] Simplificar textos de Sobre mí, Proyectos y Contacto y las competencias profesionales, conservando formación y tecnologías.
- [x] Mejorar la legibilidad del texto en escritorio.
- [x] Simplificar los accesos a contacto de Inicio.
- [x] Agregar las doce URLs de repositorios y los botones de GitHub junto a «Ver proyecto ↗».
- [x] Completar la revisión visual de las tarjetas y sus botones en móvil y escritorio, confirmada por el propietario.
- [x] Simplificar repeticiones y retirar el antiguo enlace de exploración junto con ScrollPrompt.
- [x] Probar las cuatro páginas según las comprobaciones técnicas y manuales registradas; mantener las verificaciones públicas pendientes.

## v2.0.0 — Etapa 2: español e inglés con i18next

- **Estado:** terminada e integrada en `develop-v2`. El propietario confirmó el cierre de todo lo relacionado con idiomas el 2026-11-26. Esta actualización documental no incluye nuevas pruebas técnicas.
- [x] Acordar rutas con prefijo de idioma, español de respaldo y estructura de traducciones.
- [x] Trabajar en la rama `feature/i18next` con i18next y su proveedor de traducción.
- [x] Conectar traducciones de las cuatro páginas, componentes, textos accesibles y campos del formulario.
- [x] Incorporar el selector ES / EN y la preferencia manual mediante cookie. El propietario confirmó el cambio de idioma y la preferencia en el navegador.
- [x] Adaptar metadatos, idioma del documento, canónicas, alternativas por idioma y sitemap; comprobar localmente el sitemap y las redirecciones permanentes de las tres rutas antiguas.
- [x] Ejecutar lint, TypeScript y build de producción correctamente; el build requirió acceso a Google Fonts.
- [x] Confirmar un envío del formulario en inglés mediante Formspree y la recepción del mensaje; comprobado por el propietario.
- [x] Organizar las traducciones por idioma, páginas y componentes, y comprobar ambos idiomas, lint, TypeScript y build.
- [x] Comprobar localmente los metadatos generados de las ocho rutas y conservar la consulta en la redirección inicial y al cambiar el idioma.
- [x] Integrar `feature/i18next` a `develop-v2` mediante avance directo y subir `develop-v2` a GitHub.
- [x] Cerrar la etapa de idiomas por confirmación del propietario el 2026-11-26; los pendientes anteriores de esta etapa quedan superados. Mantener las comprobaciones generales posteriores al rediseño en la revisión final de V2.

## v2.0.0 — Etapa 3: rediseño con Impeccable

- [x] Crear `feature/rediseno`; comprobada como rama activa el 2026-11-27. No se verificó de nuevo su ascendencia ni se hizo fetch en esta actualización.
- [x] Preparar el uso temporal de Impeccable, explicando y autorizando su incorporación: skill 4.11.1 y hooks locales al proyecto; contexto aprobado en `PRODUCT.md`.
- [x] Aprobar e implementar Inicio, Sobre mí A1 ajustado, Proyectos D ajustado y Contacto A. Maquetas históricas retiradas; capturas reales en `docs/screenshots-v2/`.
- [x] Trabajar Inicio, Sobre mí, Proyectos y Contacto de a una página por vez.
- [x] Conservar proyectos destacados y secundarios, certificados, tecnologías, enlaces y funcionalidades existentes.
- [ ] Mantener ambos idiomas, accesibilidad, responsive y SEO.
- [x] Conservar Formspree y comprobar que continúa enviando mensajes, confirmado por el propietario en ambos idiomas.
- [x] Integrar el rediseño a `develop-v2` con autorización; revisión pública final pendiente.

### Punto de continuidad — 2026-11-30: commit de rediseño, limpieza y lectura

El propietario autorizó finalmente commit y push de este avance en feature/rediseno, sin merge/tags/publicación. Consultar Git para resultado real; no extender autorización a operaciones futuras. Incluye Contacto A con CTA a Proyectos, Embla compartido en todos los tamaños y limpieza de código/traducciones sin uso. Sobre mí simplifica contenido repetido en frase dorada. Compartir tiene target48px y color dorado; pausa manual se restaura tras reInit de Embla (pendiente confirmación manual posterior al fix).

Typeset revisado con dos evaluaciones y detector sin hallazgos. Se aumentaron a16px los textos principales móviles de Inicio y destacados de Proyectos y se limitó lectura de Inicio/Sobre mí a70ch; fuentes/distribución conservadas. Capturas actuales funcionan con permisos ampliados, ES/EN escritorio/móvil inspeccionados durante revisión. ESLint, TypeScript, detector tipo, diff --check y build final correctos, ocho rutas. Los avisos de desarrollo visibles en capturas no fueron diagnosticados aquí. Audit técnico integral sigue pendiente.

README actualizado con rutas ES/EN, funcionalidades y capturas antiguas conservadas. Creada docs/screenshots-v2/ con ocho capturas reales PNG copiadas de .impeccable/review/ y comparaciones anteriores/V2 en README. Se explicó que no son los nuevos WebP del propietario (no localizados), ni maquetas generadas. Pendiente aclarar alcance de eliminación de imágenes de Impeccable antes de borrarlas. No volver a proponer pulidos de Contacto rechazados (placeholder, privacidad, pestañas).

Próximo paso: verificar commit/push solicitado, confirmar pausa al redimensionar y terminar revisión transversal antes de integración/publicación. Maquetas retiradas con confirmación explícita; README compara ocho capturas anteriores y ocho capturas V2 reales. Consultar AGENTS.md y Git para continuidad real.

### Registro anterior — 2026-11-30: Contacto implementado, revisión transversal siguiente

Contacto opción A implementado por el propietario: formulario izquierda y tarjetas de disponibilidad/canales/forma de trabajar derecha, todo apilado en móvil, encabezado y superficies coherentes con las otras páginas. Formspree, campos, validaciones, honeypot, privacidad y enlaces conservados. Se agregó por pedido expreso CTA a Proyectos al final con textos ES/EN. Maqueta hist?rica retirada a pedido del propietario; capturas reales en docs/screenshots-v2/.

El propietario confirmó vista y pruebas manuales de formulario, teclado, validación de correo/obligatorios, envío/recepción y ambos idiomas. Impeccable con dos evaluaciones independientes: detector estático sin hallazgos y evaluación de fuentes25/32, sin bloqueos P0/P1 demostrados. Detalle menor: ejemplo de correo tu@email.com sin traducir; opcionales: privacidad antes de Enviar y aviso consistente de pestaña nueva en canales. No aplicar automáticamente ni confundir pulidos con incumplimientos demostrados.

Las capturas actuales ES/EN escritorio/móvil fallaron por Chromium/CDP10054, servidor HTTP200; no hubo verificación visual automática/overlay, contraste calculado, lector de pantalla ni prueba de caída de red. Lint --quiet (oculta advertencias), TypeScript y build pasaron tras Contacto/CTA con ocho rutas; diff --check sin hallazgos.

Próximo paso: decidir pulidos de Contacto y completar revisión transversal de V2 antes de cualquier integración/publicación. Backend queda v2.1. Documentación actualizada con autorización, sin nuevo commit/push/merge/publicación. Continuar mentoría por archivo y línea, el propietario programa.

### Registro anterior — 2026-11-30: continuar con Contacto

Proyectos: sizes adaptado a Inicio/Proyectos; Embla y AutoScroll unificados para todos los tamaños con loop:true. Retirada lógica móvil duplicada y CSS de scroll nativo/indicadores. Controles compartidos, pausa manual conservada, reanudación tras arrastrar con espera3000ms y comprobaciones de foco/hover/movimiento reducido; flechas con salto instantáneo cuando se solicita reducir movimiento.

El propietario confirmó las pruebas guiadas de pausa manual, teclado/foco móvil, movimiento reducido, recorrido infinito móvil y reanudación/pausa tras arrastrar. Hidratación no reproducida en el recorrido probado de carga directa en incógnito y cambio ES/EN; no se confirmó causa. No se ejecutó auditoría exhaustiva ni nuevas capturas/critique en este cierre de avance.

Lint con --quiet (oculta advertencias), TypeScript y build pasaron tras los últimos cambios; ocho rutas de idioma. El primer build falló por descarga de Google Fonts y pasó al repetir con acceso de red autorizado. La revisión transversal final de V2 continúa pendiente.

**Retomar Contacto con preview antes del código**, misma identidad y componentes reutilizables donde corresponda. Mantener formulario/campos, privacidad, enlaces, textos reales y Formspree; no implementar backend v2.1. Mentoría por archivo/línea/reemplazo/motivo; el propietario programa y aprueba. Documentación actualizada con autorización; código y registro sin nuevo commit/push, no realizar operaciones Git ni publicar sin autorización concreta. Detalle en el primer registro de AGENTS.md.

### Registro anterior — 2026-11-28: traslado a otra PC

Últimos cambios de ProjectMarquee ya escritos y revisados en fuentes: pausa móvil mientras hay foco dentro de las tarjetas; flechas de escritorio conservan pausa manual y no reanudan con movimiento reducido. No están verificados en interacción. Antes del traslado pasaron npm.cmd run lint -- --quiet (omite advertencias), npx.cmd tsc --noEmit --incremental false y npm.cmd run build, con ocho rutas de idioma, después de estos últimos ajustes. Repetir controles pertinentes cuando se modifique código.

Retomar en este orden:

1. Confirmar pruebas de pausa manual con ambas flechas y navegación por teclado/foco en móvil.
2. Comprobar movimiento reducido y flechas de escritorio; usar salto instantáneo si corresponde.
3. Ajustar sizes de FeaturedProjectCard al ancho real, conservando imágenes de dimensiones uniformes.
4. Completar recorrido infinito móvil: actualmente se detiene al final.
5. Diagnosticar hidratación lang es/en y clases de fuentes; probar incógnito, carga directa y selector.
6. Repetir controles pertinentes tras los cambios y actualizar seguimiento con autorización.

Modo de trabajo: Impeccable con preview previa y aprobación; el propietario escribe código mediante guía en español por archivo/línea actual/reemplazo/motivo, pocos cambios por paso y revisión tras «listo». Leer skill, PRODUCT.md y continuidad de AGENTS.md. Mantener el modelo D ajustado y el estilo compartido de Inicio/Sobre mí, sin inventar textos. Las maquetas hist?ricas se retiraron el 30 de noviembre; usar las capturas reales de docs/screenshots-v2/. Critique con evaluaciones independientes y limitaciones explícitas del navegador. Proyectos no está cerrado, Contacto queda después.

El propietario autorizó commit y push de este avance en feature/rediseno para continuar desde otra computadora; no merge, main, tags ni publicación. Consultar Git para conocer el resultado del push. La autorización no se extiende a futuras operaciones.

### Registro anterior — 2026-11-28: Proyectos en revisión

El propietario implementó el modelo D ajustado de Proyectos con guía: destacados alternados en escritorio e imagen primero en móvil, proporción uniforme 600/233, año bajo el título, etiquetas discretas y GitHub con texto. Secundarios con imagen, título, descripción y botones Ver página/GitHub traducidos; controles móviles de flechas y pausa, cursor de mano y ocultación de pausa con movimiento reducido. Se conserva el catálogo único de tres destacados y nueve secundarios cronológicos. La variante compacta de Inicio se conserva. Referencia local y detalle en el registro más reciente de AGENTS.md.

Lint pasó con 0 errores y 93 advertencias en scripts de Impeccable; TypeScript y build pasaron con ocho rutas. Critique con dos evaluaciones independientes, detector estático sin hallazgos en los tres TSX, puntuación provisional de fuentes 20/28. Capturas ES/EN escritorio/móvil y detector URL fallaron por conexión Chromium/CDP cerrada (10054); servidor HTTP 200. No se comprobó interacción ni aspecto actual mediante navegador automatizado. La confirmación manual general del propietario no acredita pruebas específicas de accesibilidad.

**Antes de cerrar Proyectos:** detener el avance móvil durante foco de teclado dentro de las tarjetas (P1); conservar pausa manual de escritorio tras usar flechas (P2); comprobar navegación de Embla con movimiento reducido, sizes de imágenes y continuidad infinita móvil (actualmente se detiene al final). Revisar responsive, teclado, foco y ambos idiomas tras los ajustes. Pendiente diagnóstico de hidratación lang es/en y fuentes distintas mostrado por el propietario; no se confirmó causa ni resultado de prueba en incógnito. Espacios finales en líneas vacías de Proyectos y Sobre mí pendientes de limpieza por el propietario.

Próximo paso: corregir estos puntos guiando al propietario por líneas, repetir los controles pertinentes y después pasar a Contacto. Registro autorizado; no hacer commit, push, merge ni publicación sin nueva autorización.

### Registro anterior — 2026-11-28: Sobre mí

Sobre mí está implementado según A1 con encabezado ajustado: perfil abierto, retrato con nombre/rol a la derecha en escritorio y primero en móvil, datos en franja completa, tecnologías compactas, certificados en dos columnas y enlaces secundarios, competencias con descripciones y cierre consistente con Inicio. El control de certificados muestra la cantidad real en ambos idiomas. Ver CV reutiliza el estilo social de LinkedIn/GitHub.

Se revisaron fuentes con dos asistentes independientes, detector sobre cuatro TSX sin hallazgos y capturas de Sobre mí ES/EN en 1440×900 y 390×844. El propietario confirmó de forma general haber revisado las pruebas manuales propuestas; no se realizó auditoría exhaustiva ni automatización de interacciones. Lint: 0 errores y 93 advertencias de Impeccable; TypeScript y build correctos con ocho rutas. En Inicio el propietario confirmó específicamente teclado, pausa y movimiento reducido; Proyectos ES se revisó en capturas de escritorio/móvil, inglés pendiente de confirmación específica.

Pendientes de diagnóstico: recarga continua en desarrollo (prueba en incógnito/logs sin resultado confirmado) y aviso de imágenes lazy aun teniendo dimensiones y proporción; grabación local con CLS=0, sin causa de aviso demostrada. Mantener las revisiones finales de V2. No reabrir estilos aprobados solo para silenciar avisos.

**Próximo paso: Proyectos con Impeccable, preview antes del código**, conservando tres destacados, nueve secundarios y orden cronológico desde el catálogo único. Después Contacto. Mantener español/inglés y enseñanza paso a paso. Cambios todavía sin commit; no hacer commit, push, merge ni publicación sin nueva autorización. Detalle y referencia A1 local en el registro más reciente de `AGENTS.md`.

### Registro anterior — 2026-11-28: Inicio

Inicio recibió tarjetas compactas sin año ni tecnologías, líneas doradas bajo los títulos, cierre de contacto simplificado y marquesina horizontal con iconos de 28 px y altura `py-5`. El propietario eligió mantener el botón de pausa debajo. La versión completa de las tarjetas conserva año y tecnologías según el código.

El propietario confirmó el recorrido en inglés, los enlaces de Inicio y la vista móvil antes del último cambio de altura; después aprobó visualmente Inicio tras los últimos ajustes. Se revisaron capturas de Inicio con Impeccable a 1440×900 y 390×844, incluida la marquesina estática. Queda comprobar su movimiento y Proyectos tras los cambios compartidos. Las capturas mostraron dos avisos de desarrollo cuyo contenido no se inspeccionó. Lint terminó con 0 errores y 93 advertencias en scripts de Impeccable; TypeScript y build de producción pasaron. El detector de Impeccable no informó advertencias en los archivos de Inicio revisados; la crítica independiente completa quedó limitada por falta de herramientas en los subagentes y de revisión interactiva. Accesibilidad, movimiento reducido, responsive, SEO y rendimiento siguen pendientes de revisión específica.

Próximo paso: preparar el rediseño de Sobre mí con Impeccable y conservar las comprobaciones específicas pendientes. La rama es `feature/rediseno`; no hacer commit, push, merge ni publicación sin autorización. Ver el registro del 28 de noviembre en `AGENTS.md`.

### Registro anterior — 2026-11-27

El propietario implementa personalmente Inicio con guía por archivo y línea. Están adaptados presentación, retrato, acciones, orden de secciones, tarjetas compactas y parte del cierre de contacto. El botón Pausar/Reanudar está traducido y el propietario confirmó su funcionamiento visual, incluido el estado dorado persistente de pausa.

**Retomar aquí:** terminar el aspecto compacto de `components/ui/TechnologiesMarquee.tsx`. Solo cambió el contenedor exterior a `bg-surface px-4 py-3`; faltan tecnologías en horizontal sin tarjetas individuales, iconos de 28px y nombres `text-sm font-medium`, aplicados igual a ambas listas. La última propuesta no se completó; no asumirla realizada. También sigue presente la etiqueta «Contacto» del cierre que se propuso quitar.

Controles del avance antes del commit autorizado: TypeScript pasó (`npx.cmd tsc --noEmit --incremental false`); lint terminó con 0 errores y 93 advertencias en scripts de terceros de Impeccable. No se ejecutó build. Pendiente comparar el sitio real con las previews, revisar móvil/escritorio y ambos idiomas, verificar Proyectos por el componente compartido, y completar controles técnicos al finalizar el rediseño. No hay revisión visual completa confirmada. Los resultados de idiomas anteriores no certifican estos cambios nuevos. Sobre mí, Proyectos y Contacto todavía no fueron rediseñados. El propietario autorizó commit y push del avance a `feature/rediseno`; no autorizó integración ni publicación. Ver el registro del 27 de noviembre en `AGENTS.md` para el detalle y la continuidad entre computadoras.

## v2.0.0 — Revisión final y publicación

- [ ] Revisar responsive, accesibilidad, SEO, rendimiento y seguridad básica.
- [x] Probar ambos idiomas, formulario con Formspree, enlaces, navegación, CV y certificados según las confirmaciones manuales registradas.
- [x] Ejecutar lint, TypeScript y compilación de producción; registrar advertencias de terceros, no confundirlas con errores.
- [x] Verificar `SITE_URL` de producción, confirmado por el propietario.
- [ ] Comprobar canónicas y sitemap del dominio público tras el despliegue.
- [x] Registrar Lighthouse móvil público de las cuatro páginas ES en README, a partir de las capturas aportadas.
- [ ] Medir Lighthouse de V2 en escritorio sobre el dominio público y completar README.
- [x] Actualizar README, CHANGELOG, AGENTS y este plan con publicación y resultados móviles; guardar/subir esta actualización todavía pendiente.
- [x] Integrar V2 a `main` y publicarla; push y actualización de Vercel confirmados por el propietario.
- [ ] Confirmar el commit de publicación y autorizar la creación del tag `v2.0.0`.
- [ ] Comprobar la versión publicada antes de comenzar v2.1.0.

## v2.1.0 — Formulario con backend propio (versión futura)

### Continuidad de aprendizaje — 2026-12-05: formulario único integrado y prueba móvil pendiente

Este registro prevalece sobre los anteriores. Formulario nuevo integrado visualmente en feature/formulario-backend: retirado formulario original de la página, conservados título/tarjeta, eliminado aviso viejo de traducciones y permiso Formspree en form-action. No implica despliegue ni eliminación del servicio externo. Documentación histórica de Formspree debe reconciliarse antes de publicación.

- Campos con estilo aprobado, ayudas de máximos traducidas (nombre 100, correo 254, mensaje 5.000) y aria-describedby a ayuda/error; asunto inicial vacío obligatorio; botón dorado con estado de espera y aviso accesible. Nuevo texto privacyBackend con Trans/enlaces y explicación de servicios. Propietario confirmó aviso traducido, enlaces y foco.
- TypeScript, ESLint app/components y build posteriores a integración aportados correctos; 20 páginas y API dinámica. diff --check limpio. Capturas móviles disponibles, sin atribuir verificación exhaustiva de 320 px, ambos idiomas, teclado ni envío posterior a integración.
- **Retomar aquí:** Turnstile en celular por IP LAN devuelve 110200 (hostname no autorizado), incluso Chrome directo. La web sí carga con --hostname 0.0.0.0; localhost usa otra dirección. Propuesto usar temporalmente en entorno local la pareja oficial de claves de prueba Always passes para continuar revisión móvil; el propietario aún NO confirmó cambios. Debe conservar claves reales en privado, reiniciar Next y luego probar widget real con hostname autorizado en Preview. Nunca leer .env.local. Test keys no comprueban bots y no deben usarse en producción; Resend sigue enviando correos reales si se completa el recorrido.
- Pendientes: revisión móvil/idiomas/teclado y estados, Preview con IP confiable y dominios/variables correctos, cuotas gratuitas compartidas y dependencias; no merge a main, publicación ni tag autorizados. Propietario pidió seguimiento y comandos para guardar/subir personalmente; comprobar resultado de Git al retomar, no asumir commit/push.

### Continuidad histórica — 2026-12-05: backend revisado e integración visual siguiente

Este registro prevalece sobre los anteriores. Actualización documental autorizada, sin commit/push/publicación. La rama continúa siendo feature/formulario-backend; el propietario programa con orientación paso a paso.

- Lectura del cuerpo por bloques con máximo 65.536 bytes, cancelación/413 al superarlo y JSON.parse antes de Zod. Pruebas aportadas: contenido de 70.000 letras -> 413; JSON mal escrito -> 400 de lectura; JSON {} -> 400 de campos. Es un límite del contenido acumulado en la aplicación, no protección exhaustiva de recursos o transporte.
- Consulta Turnstile con timeout 10 s, control HTTP y esquema Zod de success booleano. Simulaciones HTTP fallida y success como texto mostraron respuesta específica de indisponibilidad. Cancelación inmediata con AbortSignal.abort produjo 502 de conexión; no se midió vencimiento real de diez segundos. Todos los bloques simulados retirados; fetch/timeout reales restaurados. Rechazo de Resend simulado mostró aviso ES, sin confirmación aportada de respuesta HTTP de ese intento; llamada real restaurada.
- Cambio ES/EN y recarga en ambos idiomas confirmados por el propietario sin reproducir hidratación; causa anterior no diagnosticada ni corregida por código.
- TypeScript y ESLint de API/ContactForm aportados correctos tras validación de Turnstile; diff --check limpio en última inspección. Build posterior aportado correcto: 20 páginas y API dinámica. No acreditar pruebas de Preview ni auditoría completa.

**Próximo paso:** integrar ContactForm al diseño existente, conservando Formspree hasta comprobar el reemplazo. Mostrar límites (nombre 100, correo 254, mensaje 5.000), agregar atributos de controles y mantener asunto como selector de tres opciones. Revisar ES/EN, teclado/foco, mensajes accesibles, móvil, estado de envío, widget y privacidad antes de retirar formulario viejo. Después Preview (variables privadas, Turnstile, confianza en IP, envío/errores reales), dependencias, cuotas compartidas y revisión final. No leer secretos ni enviar correos sin avisar; no publicar ni activar gastos.

### Continuidad histórica — 2026-12-05: HMAC y límite global implementados

Este registro prevalece sobre la continuidad histórica siguiente. La rama sigue siendo `feature/formulario-backend`. Actualización documental autorizada; no se autorizó ni realizó commit, push, merge, tag o publicación en este paso.

- **Privacidad del contador por IP:** HMAC SHA-256 con `RATE_LIMIT_SECRET`; Redis recibe la huella como identificador, no la IP directa. Ausencia del secreto devuelve 503. El servidor sigue recibiendo la IP; queda pendiente verificar cabeceras confiables en Preview y revisar privacidad/retención. Nunca leer `.env.local` ni imprimir claves, IP o huellas.
- **Límite compartido:** `fixedWindow(80, "1 d")`, prefix `contacto:limite-global`, identificador `todos`, después de validaciones/Turnstile y comprobación de clave de correo, antes de Resend. Reinicio 00:00 UTC (21:00 en Argentina), no según la ubicación del visitante. Cuenta reservas de intento incluso si Resend falla después. Timeout/excepción devuelve 503 y frena; agotamiento devuelve 429. Revisar cuotas diarias/mensuales compartidas del proveedor; esta protección sola no las garantiza.
- **Avisos:** códigos `IP_RATE_LIMIT` y `DAILY_RATE_LIMIT` distinguidos en API/ContactForm; traducción diaria ES/EN agregada. Quitados los console.log temporales de errores de validación y frontend.
- **Pruebas aportadas por el propietario:** HMAC con tres solicitudes inválidas permitidas (400) y cuarta limitada (429); contador Redis aislado de límite 2 con true/true/false; otro de límite 1 con dos consultas concurrentes y true/false. No enviaron correos ni usaron el contador real de 80. Aviso diario simulado confirmado en ES/EN y fallo global simulado con 503/alternativa de contacto en ES. Respuestas y throw temporales eliminados e inspeccionados. No atribuir pruebas integrales del límite real de 80, reinicio diario, cuota mensual ni caída real de Upstash.
- **Controles finales locales aportados:** TypeScript, ESLint de API/ContactForm, diff --check y build correctos; 20 páginas y API dinámica incluidas. npm ci restauró dependencias en esta PC; no se leyeron variables privadas. Auditoría consultada: 7 avisos bajos relacionados con minimatch/typescript-eslint; no se aplicaron correcciones automáticas.

**Retomar:** diagnosticar hidratación de idiomas observada al alternar ES/EN (html lang y textos del Header). Carga directa en inglés permitió la prueba del aviso, pero no demuestra corrección; traducción automática/extensiones no confirmadas como causa. Continuar manejo de rechazo de Resend/fallos de servicios, revisión del widget, límites/cuotas y Preview (confianza de IP, variables, consumo). Revisar privacidad, accesibilidad, responsive y tamaño de solicitudes antes de integrar visualmente y reemplazar Formspree. El formulario experimental puede mandar correos reales: avisar antes de probar. Mantener mentoría paso a paso, sin publicar ni activar gastos.

### Continuidad histórica — 2026-12-05: límite global pendiente

El propietario implementó el transporte y rechazo del honeypot, Turnstile con verificación de servidor y reinicio del widget, y un límite experimental Upstash de 3 intentos por IP cada 15 minutos. Probó rechazo 429 y avisos en ES/EN; también confirmó dos envíos reales sin recargar, reintento tras error, navegación, espera de más de cinco minutos y recuperación tras desconexión. Se probó el aviso de indisponibilidad ES/EN con error provocado; la línea temporal ya se quitó. No asumir cobertura exhaustiva ni pruebas finales de producción.

**Próximo paso:** diseñar e implementar el límite general de 80 envíos por día, considerando concurrencia y cuota compartida de Resend. Si Upstash falla o agota su cuota, frenar y mostrar correo/LinkedIn; ante rechazo de Resend mostrar el mismo aviso. Verificar identificación de IP y fallos en Preview; no se publicará ni reemplazará Formspree hasta completar la revisión. Continuar mentoría con explicaciones sencillas, propietario escribe paso a paso.

Upstash Redis Free creado en N. Virginia; dependencias instaladas por el propietario y credenciales locales privadas. Nunca leer `.env.local` ni mostrar secretos. npm indicó una vulnerabilidad baja pendiente de revisión. Falta revisar privacidad, accesibilidad, idiomas, responsive, widget, lint/TypeScript/build, y configurar Vercel para Preview. Planes gratuitos; ningún gasto sin autorización. El propietario solicitó commit local; comprobar Git, sin asumir commit ni autorizar push, merge o publicación.

### Continuidad histórica — 2026-12-04: retomar en otra PC

Zod ya valida los cuatro campos; validaciones manuales duplicadas retiradas, lectura JSON con try/catch conservada. Errores agrupados con z.flattenError y enviados al formulario experimental, que los muestra traducidos ES/EN con labels y asociaciones aria. El propietario confirmó errores simultáneos y limpieza al corregir; falta revisión integral de accesibilidad/responsive y pruebas de regresión de límites bajo Zod. El formulario original sigue usando Formspree.

Resend instalado y subdominio contacto.agustinlovagnini.com verificado mediante DNS en Vercel. API configura cliente con process.env.RESEND_API_KEY, remitente de ese subdominio, destinatario fijo en Gmail y replyTo validado. Maneja clave ausente (500) y fallos de envío (502), devuelve éxito sin datos personales. El propietario comprobó un envío REAL recibido en Gmail y el destinatario de Responder. Avisos ES/EN actualizados a sending/sendSuccess/sendError. Cualquier POST válido ahora intenta enviar un correo real; no repetir pruebas de éxito sin avisar.

**Punto exacto:** input oculto _gotcha escrito en ContactForm; falta leerlo de FormData, incluirlo en JSON y comprobarlo en API antes de Resend. Aún no hay protección efectiva por ese campo. Guiar de a un paso, considerando que z.object no conserva claves no declaradas en su resultado. Después continuar Turnstile y límites con Upstash, revisión de privacidad (todavía menciona Formspree en original), integración visual y Preview antes de reemplazar el formulario original. Servicios futuros no configurados.

Requisito: opciones gratuitas, sin activar gastos sin autorización. La clave real solo la gestiona el propietario: NO leer .env.local ni imprimir su contenido; ejemplos con EjApiKey. .env.local ignorado por Git; configurarlo manualmente en la otra PC y más adelante en Vercel, sin NEXT_PUBLIC_. Se explicaron la retención y los límites Free de Resend; no prometer cero almacenamiento ni costos sin revisar límites vigentes.

Traslado: actualizar seguimiento y guiar commit/push solo en feature/formulario-backend; verificar Git para resultado real. Sin merge/publicación/tag nuevo. Controles previos y alcance en AGENTS; no declarar pruebas no realizadas. Mantener enseñanza con comparación Express/Next, propietario programa y Codex revisa.

### Registro anterior — 2026-12-02

El endpoint de prueba ahora valida nombre, correo, asunto y mensaje, normaliza espacios exteriores y devuelve datos de prueba. El correo admite hasta 254 caracteres, el nombre hasta 100 y el mensaje hasta 5000; el formato del correo es una comprobación básica y asunto debe coincidir con las opciones del formulario. Se probaron con curl casos válidos e inválidos y los límites de correo 254/255 y mensaje 5000/5001; no asumir cobertura exhaustiva.

Se agregó `components/contact/ContactForm.tsx` como formulario experimental, visible debajo del formulario original. Envía los cuatro campos a la API con FormData y fetch, maneja éxito/error, muestra avisos ES/EN y deshabilita el botón mientras espera. El propietario probó ambos resultados y la deshabilitación con conexión simulada lenta; falta revisión exhaustiva de accesibilidad, idiomas y responsive. Queda pendiente el aspecto opacado del botón, por decisión del propietario. El formulario original conserva Formspree; la API no envía correos ni guarda mensajes.

Se comparó conceptualmente Zod con las validaciones manuales, incluidos `parse`, `safeParse` y versiones async. No se instaló Zod ni se configuraron servicios. Al retomar, revisar código y decidir con el propietario el siguiente paso de Zod antes de instalar; avanzar como mentor en español, con comparación Express/Next, explicación y prueba pertinente. Mantener Formspree hasta comprobar el reemplazo.

El propietario autorizó actualizar el seguimiento y hacer commit de este avance en `feature/formulario-backend`; no autorizó push, merge ni publicación. Consultar Git para conocer el resultado real. Los pendientes de V2 incluyen Lighthouse público de escritorio y comprobación de canónicas/sitemap públicos.

### Registro anterior — 2026-12-01

Etapa iniciada tras publicar V2. Rama `feature/formulario-backend` creada y vinculada al remoto; `develop-v2` retirada localmente y tag `v2.0.0` presente. No recrear develop-v2 ni crear tag v2.1.0 al comenzar. Este punto prevalece sobre pendientes históricos de preparación de ramas.

Implementado un POST de prueba en `app/api/contacto/route.ts`: lectura JSON con try/catch, validación de objeto no nulo/no array y nombre obligatorio de tipo string, trim y longitud 1–100. Devuelve datos de prueba originales, sin envío ni almacenamiento; formulario de la página aún conectado a Formspree. Pruebas manuales curl confirmadas: JSON inválido/texto suelto/nombre con solo espacios → 400; nombre válido y nombre con espacios alrededor → 200.

**Próximo paso exacto:** agregar existencia/tipo string de `email`; propuesta explicada pero todavía no escrita. Leer archivo al retomar, guiar al propietario, revisar tras «listo» y probar cada condición antes de avanzar a longitud/formato y demás campos. No instalar Zod/Resend/Turnstile/Upstash todavía. Comparaciones con Express y explicaciones sencillas de Next.js solicitadas; mantener todo en el mismo proyecto, páginas en app/[lang] y API en app/api.

Guardado documental, commit y push de este ejercicio autorizados para traslado entre PCs, únicamente en esta rama; verificar resultado en Git. Sin autorización de merge, publicación ni tag nuevo. Controles de este avance se informan al completar el traslado.

**No comenzar esta versión hasta publicar v2.0.0.** Mantener su diseño y ambos idiomas. No almacenar mensajes en una base de datos; las consultas deben llegar a `agustin.lovagnini.a@gmail.com`.

Las herramientas siguientes forman el plan acordado, pero cada instalación o configuración requiere explicación y autorización. Revisar condiciones, límites gratuitos y posibles costos antes de configurar servicios.

### Enfoque y herramientas acordados — 2026-12-01

El objetivo educativo es programar y comprender un backend propio que utilice servicios externos para responsabilidades concretas. Nuestra API recibirá los datos, aplicará validaciones y límites, verificará la protección contra bots, solicitará el envío del correo y responderá al navegador manejando los errores. Usar estos servicios también es hacer backend; no implica administrar personalmente servidores de correo o almacenamiento.

| Herramienta | Responsabilidad prevista |
|---|---|
| Next.js Route Handlers + TypeScript | Implementar `app/api/contacto/route.ts`, que recibe `POST /api/contacto`, y coordinar la lógica del servidor dentro del proyecto actual. |
| `fetch()` y estado de React | Conectar el formulario con nuestra API y mostrar carga, éxito y error de forma accesible en ES/EN. |
| Zod | Validar los datos en el servidor, después de aprender a implementar esas comprobaciones manualmente con TypeScript. |
| Resend | Entregar las consultas por correo; nuestro backend decide el contenido, destinatario y manejo de fallos. |
| Cloudflare Turnstile | Ayudar a bloquear bots mediante una comprobación que el backend debe verificar. |
| Upstash Redis | Almacenar contadores temporales compartidos para limitar envíos; no guardar el contenido de los mensajes. |
| Vercel | Alojar el sitio y ejecutar nuestra API, probando primero en un Preview. |

No se prevé Express, un servidor separado ni una base de datos para mensajes. Las credenciales de los servicios deben permanecer en el servidor. La elección de herramientas es un plan, no una instalación ni una configuración ya realizadas.

**Orden de aprendizaje:** primero una API de prueba sin servicios ni correos reales; después validación manual con TypeScript, conexión del formulario y estados de respuesta; luego comparar la validación propia con Zod, incorporar el envío real y agregar las protecciones antes de publicar. Mantener la mentoría: explicar cada concepto, el propietario programa de a un paso y Codex revisa antes de avanzar.

### Pasos de implementación

- [x] Preparar la base de desarrollo desde el código publicado de v2.0.0 y crear `feature/formulario-backend`.
- [x] Aprender Route Handlers y crear un endpoint de prueba `POST /api/contacto`, sin enviar correos reales.
- [ ] Validar manualmente con TypeScript en el servidor los campos obligatorios, tipos, formato de correo, longitudes y asuntos permitidos; comprender por qué la validación del navegador no basta.
- [ ] Conectar el formulario mediante `fetch()` y comprender JSON, async/await y respuestas HTTP.
- [ ] Incorporar estados accesibles de carga, éxito y error, traducidos a ambos idiomas.
- [ ] Comparar las validaciones manuales con Zod y adoptar un esquema para los campos reales en el servidor.
- [ ] Configurar Resend, verificar el dominio y proteger las claves mediante variables de entorno.
- [ ] Configurar remitente autorizado, destinatario y `replyTo`; avisar antes de enviar correos reales.
- [ ] Integrar Cloudflare Turnstile con verificación del token en el backend.
- [ ] Completar rate limiting con Upstash: implementados 3 intentos por IP cada 15 minutos con HMAC y 80 intentos globales por día UTC. Pruebas locales y aisladas registradas arriba; pendientes verificación de IP en Preview, reinicio, integración y cuotas compartidas del proveedor.
- [ ] Revisar tamaño de solicitudes, contenido del mensaje, secretos, errores y fallos de servicios externos.
- [ ] Probar datos válidos e inválidos, bots, límites, errores del proveedor, recepción y respuesta en Gmail.
- [ ] Conservar Formspree hasta comprobar que el reemplazo funciona; retirarlo después y revisar privacidad y CSP para la integración final.
- [ ] Configurar y probar variables de entorno y servicios en un Preview de Vercel; revisar dominio, logs y consumo.
- [ ] Ejecutar lint/build, revisar móvil y actualizar documentación.
- [ ] Aprobar integración y publicación; crear el tag `v2.1.0` sobre el commit correspondiente con autorización.

## Acuerdos de trabajo

- `main` contiene la versión estable; `develop-v2` reúne las mejoras aprobadas.
- Las funcionalidades independientes se prueban en ramas `feature/...` antes de decidir su integración.
- No hacer commits, pushes, merges ni publicaciones sin autorización.
- Actualizar este documento al cerrar etapas importantes y guardar los avances autorizados en GitHub.
- Avanzar como mentor, una etapa por vez, explicando conceptos y esperando confirmación antes de continuar. No implementar soluciones completas ni modificar archivos sin autorización.
- Para continuar desde otra computadora, guardar y subir únicamente los avances autorizados; los archivos locales sin commit/push no están disponibles automáticamente en GitHub.
