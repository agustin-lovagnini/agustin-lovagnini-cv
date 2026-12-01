# Portfolio profesional · Agustín Lovagnini

![Portada del portfolio de Agustín Lovagnini, Full Stack Developer](public/images/og/og-agustin-lovagnini.jpg)

Soy **Agustín Lovagnini, desarrollador Full Stack con especial interés en Frontend, diseño de interfaces y experiencia de usuario**. Este portfolio es mi presentación profesional: un espacio para conocer mi perfil, explorar mis proyectos, consultar mi formación y contactarme por oportunidades laborales o colaboraciones.

Desarrollado con **Next.js, React, TypeScript y Tailwind CSS**, reúne mi trabajo en cuatro páginas, disponibles en español e inglés, con una identidad visual oscura y detalles dorados. También documenta mi aprendizaje y la evolución de mis primeras prácticas hacia aplicaciones con componentes reutilizables.

[Ver portfolio](https://agustinlovagnini.com/) · [Capturas](#capturas-de-pantalla) · [Instalación](#instalación-y-ejecución-local) · [Contacto](#contacto)

> **Disponible online:** [Visitá mi portfolio](https://agustinlovagnini.com/).

**Estado:** V2 publicada en [agustinlovagnini.com](https://agustinlovagnini.com/) el 1 de diciembre de 2026, tras integrar el rediseño y los idiomas en `main`. El formulario conserva Formspree; el backend propio está planificado para v2.1.0.

## Sobre el proyecto

Soy Agustín Lovagnini, desarrollador Full Stack con especial interés en el Frontend, el diseño y la experiencia de usuario. Este portfolio presenta mi trabajo a equipos de desarrollo, reclutadores y personas interesadas en colaborar.

También representa la evolución de mi [portfolio anterior con HTML, CSS y Sass](https://github.com/agustin-lovagnini/agustin-lovagnini-cv-web) y mi aprendizaje práctico de React, Next.js y TypeScript.

Durante el rediseño utilicé Impeccable como apoyo para explorar y revisar la interfaz, y Codex como mentor técnico y asistencia de desarrollo. La configuración compartida de Impeccable se conserva para continuar desde dos computadoras; sus estados y resultados temporales permanecen fuera de Git.

La próxima etapa, **v2.1.0**, incorporará una API de contacto propia dentro de Next.js, conservando el diseño y ambos idiomas. Se desarrollará después de publicar V2; actualmente el formulario utiliza Formspree. El alcance y el orden de aprendizaje están en [PLAN-V2.md](docs/PLAN-V2.md).

## Funcionalidades

- Cuatro páginas con navegación compartida y menú móvil.
- Contenido en español e inglés, con selector de idioma y rutas `/es` y `/en`.
- Perfil profesional, tecnologías, competencias y certificaciones desplegables.
- Catálogo de 12 proyectos: tres destacados y nueve prácticas ordenadas cronológicamente.
- Carrusel infinito de proyectos con controles para avanzar, retroceder, pausar y reanudar en móvil, tablet y escritorio, y arrastre táctil.
- Formulario de contacto integrado con Formspree y canales de contacto directos.
- Acceso al CV en PDF desde Inicio para consultarlo en Google Drive.
- Botón para compartir el portfolio o copiar su enlace, según las funciones del navegador.
- Metadatos por página y portada para compartir mediante Open Graph y Twitter Cards.
- Diseño responsive, imágenes con `next/image` y reglas para respetar la preferencia de movimiento reducido.

## Páginas

| Página | Ruta | Contenido |
| --- | --- | --- |
| Inicio | `/es` · `/en` | Presentación, proyectos destacados, stack principal y accesos a CV y contacto. |
| Sobre mí | `/es/sobre-mi` · `/en/sobre-mi` | Perfil, formación, certificaciones, tecnologías y competencias. |
| Proyectos | `/es/proyectos` · `/en/proyectos` | Proyectos destacados y recorrido por mis primeras prácticas. |
| Contacto | `/es/contacto` · `/en/contacto` | Formulario, disponibilidad, redes profesionales y acceso a Proyectos. |

La entrada `/` elige el idioma según la preferencia guardada o el navegador, con español como respaldo. Las rutas antiguas sin prefijo de las páginas interiores redirigen a español.

## Capturas de pantalla

Se conserva el diseño anterior para compararlo con el rediseño de V2. Las capturas representan etapas de desarrollo, no garantizan que esa versión esté publicada. Los indicadores de Next.js y las barras del navegador visibles en algunas imágenes pertenecen al entorno de captura.

### Diseño anterior · Escritorio

Vista de Inicio. Abrí la imagen para verla en tamaño completo.

[![Página de Inicio en escritorio](docs/screenshots/desktop-home.webp)](docs/screenshots/desktop-home.webp)

<details>
<summary>Ver Sobre mí, Proyectos y Contacto en escritorio</summary>

#### Sobre mí

![Página Sobre mí en escritorio](docs/screenshots/desktop-sobre-mi.webp)

#### Proyectos

![Página de Proyectos en escritorio](docs/screenshots/desktop-proyectos.webp)

#### Contacto

![Página de Contacto en escritorio](docs/screenshots/desktop-contacto.webp)

</details>

### Diseño anterior · Móvil

| Inicio | Sobre mí |
| :---: | :---: |
| <img src="docs/screenshots/mobile-home.webp" alt="Página de Inicio en móvil" width="280"> | <img src="docs/screenshots/mobile-sobre-mi.webp" alt="Perfil y enfoque de desarrollo en móvil" width="280"> |

| Proyectos | Contacto |
| :---: | :---: |
| <img src="docs/screenshots/mobile-proyectos.webp" alt="Página de Proyectos en móvil" width="280"> | <img src="docs/screenshots/mobile-contactos.webp" alt="Página de Contacto en móvil" width="280"> |

### Rediseño V2

La V2 conserva la identidad negra y dorada, simplifica las superficies y la lectura, incorpora ambos idiomas y unifica los controles del carrusel en todos los tamaños.

Capturas reales del rediseño en español, tomadas en escritorio (1440 px) y móvil (390 px). Se guardan en `docs/screenshots-v2/` en PNG; no son maquetas generadas. Abrí cada imagen para verla completa.

<details>
<summary>Comparar diseño anterior y V2 · Escritorio</summary>

| Página | Diseño anterior | Rediseño V2 |
| --- | --- | --- |
| Inicio | [![Inicio anterior en escritorio](docs/screenshots/desktop-home.webp)](docs/screenshots/desktop-home.webp) | [![Inicio V2 en escritorio](docs/screenshots-v2/desktop-home.png)](docs/screenshots-v2/desktop-home.png) |
| Sobre mí | [![Sobre mí anterior en escritorio](docs/screenshots/desktop-sobre-mi.webp)](docs/screenshots/desktop-sobre-mi.webp) | [![Sobre mí V2 en escritorio](docs/screenshots-v2/desktop-sobre-mi.png)](docs/screenshots-v2/desktop-sobre-mi.png) |
| Proyectos | [![Proyectos anterior en escritorio](docs/screenshots/desktop-proyectos.webp)](docs/screenshots/desktop-proyectos.webp) | [![Proyectos V2 en escritorio](docs/screenshots-v2/desktop-proyectos.png)](docs/screenshots-v2/desktop-proyectos.png) |
| Contacto | [![Contacto anterior en escritorio](docs/screenshots/desktop-contacto.webp)](docs/screenshots/desktop-contacto.webp) | [![Contacto V2 en escritorio](docs/screenshots-v2/desktop-contacto.png)](docs/screenshots-v2/desktop-contacto.png) |

</details>

<details>
<summary>Comparar diseño anterior y V2 · Móvil</summary>

| Página | Diseño anterior | Rediseño V2 |
| --- | --- | --- |
| Inicio | <img src="docs/screenshots/mobile-home.webp" alt="Inicio anterior en móvil" width="280"> | <img src="docs/screenshots-v2/mobile-home.png" alt="Inicio V2 en móvil" width="280"> |
| Sobre mí | <img src="docs/screenshots/mobile-sobre-mi.webp" alt="Sobre mí anterior en móvil" width="280"> | <img src="docs/screenshots-v2/mobile-sobre-mi.png" alt="Sobre mí V2 en móvil" width="280"> |
| Proyectos | <img src="docs/screenshots/mobile-proyectos.webp" alt="Proyectos anterior en móvil" width="280"> | <img src="docs/screenshots-v2/mobile-proyectos.png" alt="Proyectos V2 en móvil" width="280"> |
| Contacto | <img src="docs/screenshots/mobile-contactos.webp" alt="Contacto anterior en móvil" width="280"> | <img src="docs/screenshots-v2/mobile-contactos.png" alt="Contacto V2 en móvil" width="280"> |

</details>

## Tecnologías

| Tecnología | Uso |
| --- | --- |
| Next.js · App Router | Rutas, layout compartido, metadatos y generación de páginas. |
| React | Componentes e interacciones. |
| TypeScript | Tipado de componentes y catálogos de datos. |
| Tailwind CSS v4 y CSS | Diseño responsive, estilos compartidos y animaciones. |
| Embla Carousel | Carrusel infinito de proyectos, arrastre y desplazamiento automático en todos los tamaños. |
| i18next y react-i18next | Textos y metadatos en español e inglés. |
| Lucide React y React Icons | Iconografía. |
| Formspree | Procesamiento del formulario de contacto, sin backend propio. |
| Git, GitHub y npm | Versionado y gestión de dependencias. |

La identidad visual combina **Inter** para textos y **Space Grotesk** para títulos, fondo `#0D0D0D` y dorado principal `#E9B767`.

## Instalación y ejecución local

Requisitos: **Node.js 20.9 o superior**, según el requisito de Next.js instalado, y **npm**. Para un entorno nuevo, usar una versión LTS compatible.

```bash
git clone https://github.com/agustin-lovagnini/agustin-lovagnini-cv.git
cd agustin-lovagnini-cv
npm ci
npm run dev
```

Abrir **http://localhost:3000**. Para detener el servidor, presionar `Ctrl + C`.

En Windows, si PowerShell bloquea `npm.ps1`, ejecutar los comandos con `npm.cmd`, por ejemplo `npm.cmd run dev`.

### Comandos disponibles

| Comando | Función |
| --- | --- |
| `npm ci` | Instala las dependencias a partir de `package-lock.json`. |
| `npm run dev` | Inicia el entorno de desarrollo. |
| `npm run lint` | Ejecuta ESLint. |
| `npm run build` | Compila la aplicación para producción y comprueba TypeScript. |
| `npm run start` | Sirve la compilación de producción; requiere un build previo. |

### Ver desde el celular

Conectar la computadora y el celular a la misma red Wi-Fi e iniciar:

```bash
npm run dev -- --hostname 0.0.0.0
```

Abrir desde el celular la dirección **Network** que indique Next.js. Si se bloquean los recursos de desarrollo, revisar que la IP actual esté incluida en `allowedDevOrigins` en `next.config.ts` y reiniciar el servidor. Esto permite acceso desde la red local; no publica el sitio en Internet.

### URL pública y metadatos

El layout lee la variable de entorno `SITE_URL` para construir las URL absolutas de los metadatos y de la portada para compartir. En desarrollo utiliza `http://localhost:3000` si no está configurada.

Antes de desplegar, configurar `SITE_URL` en el hosting con la dirección pública completa, incluyendo `https://`, y generar un nuevo build. El valor debe corresponder al dominio real del sitio.

Para probarla localmente, puede definirse en `.env.local`. Los archivos `.env*` están excluidos de Git.

## Estructura del repositorio

```text
app/                    Páginas, layout, metadatos, estilos base e iconos
components/
├── layout/             Header, Footer y navegación móvil
├── projects/           Tarjetas y marquesina de proyectos
├── certifications/     Tarjetas y listado de certificaciones
├── providers/          Proveedor de traducciones para componentes cliente
└── ui/                 Componentes compartidos de interfaz
data/                   Catálogos de proyectos, tecnologías y certificaciones
styles/                 Estilos compartidos y animaciones
translations/           Configuración de idiomas y textos ES/EN
public/images/          Retratos, logo, portada Open Graph y proyectos
docs/screenshots/       Capturas del diseño anterior
docs/screenshots-v2/    Capturas reales del rediseño V2
```

Los catálogos se mantienen separados de la presentación. Los componentes con CSS propio lo guardan junto a su TSX; las hojas se importan desde `app/globals.css` y conservan clases globales.

## Calidad y experiencia de uso

El portfolio combina navegación por teclado, estados de foco, textos alternativos y soporte para la preferencia de movimiento reducido. Durante la revisión se realizaron pruebas manuales de navegación, formulario, enlaces, lector de pantalla y visualización responsive, incluida la orientación horizontal en celular.

### Diseño anterior · Lighthouse

Las mediciones de Lighthouse del **17 de noviembre de 2026**, realizadas sobre el sitio público en incógnito, registraron:

| Categoría | Móvil | Escritorio |
| --- | --- | --- |
| Rendimiento | 97–98 | 100 |
| Accesibilidad | 100 | 100 |
| Buenas prácticas | 100 | 100 |
| SEO | 100 | 100 |

Los resultados corresponden a las cuatro páginas en esas ejecuciones de laboratorio del diseño anterior; no son mediciones del rediseño V2. Pueden variar según el dispositivo, la conexión y la versión del sitio. No sustituyen las pruebas manuales de accesibilidad.

### V2 publicada · Lighthouse móvil

Mediciones del **1 de diciembre de 2026** sobre **https://agustinlovagnini.com**, en las cuatro páginas en español y modo móvil. Resultados de las capturas de Lighthouse aportadas por el propietario después del despliegue en Vercel:

| Página | Rendimiento | Accesibilidad | Buenas prácticas | SEO | LCP | CLS |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Inicio (`/es`) | 97 | 100 | 100 | 100 | 2,3 s | 0 |
| Sobre mí (`/es/sobre-mi`) | 95 | 100 | 100 | 100 | 2,3 s | 0 |
| Proyectos (`/es/proyectos`) | 97 | 100 | 100 | 100 | 2,3 s | 0 |
| Contacto (`/es/contacto`) | 97 | 100 | 100 | 100 | 2,3 s | 0 |

Son resultados individuales de laboratorio, no datos de usuarios reales ni una garantía para todas las ejecuciones. Un 100 en las categorías automáticas no certifica accesibilidad completa ni seguridad y no reemplaza las pruebas manuales. Las mediciones de V2 en escritorio todavía están pendientes.

<details>
<summary>Mediciones locales previas a la publicación de V2</summary>

El **1 de diciembre de 2026** se realizaron mediciones con Lighthouse en modo móvil sobre la compilación de producción local (`npm run build` y `npm run start`, en `http://localhost:3100`), en las cuatro páginas en español. Los resultados siguientes corresponden a las capturas de los informes aportadas por el propietario:

| Página | Rendimiento | Accesibilidad | Buenas prácticas | SEO | LCP | CLS |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Inicio (`/es`) | 95 | 100 | 100 | 100 | 2,9 s | 0 |
| Sobre mí (`/es/sobre-mi`) | 94 | 100 | 100 | 100 | 3,0 s | 0 |
| Proyectos (`/es/proyectos`) | 91 | 100 | 100 | 100 | 3,2 s | 0 |
| Contacto (`/es/contacto`) | 95 | 100 | 100 | 100 | 2,7 s | 0 |

Una ejecución anterior de Inicio móvil registró 82 en rendimiento; la repetición mostrada en la tabla registró 95 sin cambios de código entre ambas. Son mediciones individuales de laboratorio y no garantizan el mismo resultado en cada ejecución ni representan datos de usuarios reales. Los resultados locales de V2 y los del sitio público anterior se obtuvieron en entornos distintos y no constituyen una comparación directa de rendimiento.

Estas mediciones locales se conservan como antecedente; los resultados móviles del dominio público figuran en la tabla principal de V2.

</details>

El proyecto continúa evolucionando. Las instrucciones de desarrollo están en [AGENTS.md](AGENTS.md), el seguimiento de la V2 en [PLAN-V2.md](docs/PLAN-V2.md) y los cambios por versión en [CHANGELOG.md](CHANGELOG.md).

## Contacto

**Agustín Lovagnini · Full Stack Developer · CABA, Argentina**

- [LinkedIn](https://www.linkedin.com/in/agustinlovagnini/)
- [GitHub](https://github.com/agustin-lovagnini)
- [agustin.lovagnini.a@gmail.com](mailto:agustin.lovagnini.a@gmail.com)

Proyecto personal desarrollado como parte de mi formación y crecimiento profesional.
