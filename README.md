# Portfolio profesional · Agustín Lovagnini

![Portada del portfolio de Agustín Lovagnini](public/images/og/og-agustin-lovagnini.jpg)

Soy **Agustín Lovagnini, desarrollador Full Stack**, con especial interés en frontend, diseño de interfaces y experiencia de usuario. Este portfolio reúne mi perfil, formación y proyectos, y facilita el contacto por oportunidades laborales y colaboraciones.

Desarrollado con Next.js, React, TypeScript y Tailwind CSS, está disponible en español e inglés y se adapta a celulares, tablets y escritorio.

[Ver portfolio](https://agustinlovagnini.com/) · [Capturas](#capturas) · [Instalación](#instalación-local) · [Contacto](#contacto)

> **Estado:** la versión pública es V2. Esta rama incorpora un formulario con API propia para v2.1.0, actualmente en desarrollo y pruebas. El sitio publicado continúa utilizando Formspree hasta que se publique el reemplazo.

## Funcionalidades

- Cuatro páginas: Inicio, Sobre mí, Proyectos y Contacto, con navegación compartida y menú móvil.
- Contenido en español e inglés, con selector de idioma.
- Proyectos destacados y carrusel de proyectos anteriores con controles, pausa y arrastre.
- Perfil profesional, tecnologías, formación y certificaciones.
- Formulario de contacto y enlaces a canales profesionales.
- Diseño responsive, navegación por teclado y soporte para movimiento reducido.
- Metadatos por página y portada para compartir en redes.

En esta rama, el formulario utiliza una API de Next.js con validación de datos, verificación mediante Cloudflare Turnstile, límites de solicitudes con Upstash Redis y envío de correo mediante Resend.

## Capturas

Capturas del rediseño V2 en español. La página de Contacto puede diferir del formulario en desarrollo de esta rama.

### Escritorio

[![Inicio en escritorio](docs/screenshots-v2/desktop-home.png)](docs/screenshots-v2/desktop-home.png)

<details>
<summary>Ver las demás páginas en escritorio</summary>

![Sobre mí en escritorio](docs/screenshots-v2/desktop-sobre-mi.png)

![Proyectos en escritorio](docs/screenshots-v2/desktop-proyectos.png)

![Contacto en escritorio](docs/screenshots-v2/desktop-contacto.png)

</details>

### Móvil

| Inicio | Sobre mí | Proyectos | Contacto |
| :---: | :---: | :---: | :---: |
| <img src="docs/screenshots-v2/mobile-home.png" alt="Inicio en móvil" width="200"> | <img src="docs/screenshots-v2/mobile-sobre-mi.png" alt="Sobre mí en móvil" width="200"> | <img src="docs/screenshots-v2/mobile-proyectos.png" alt="Proyectos en móvil" width="200"> | <img src="docs/screenshots-v2/mobile-contactos.png" alt="Contacto en móvil" width="200"> |

## Tecnologías

| Tecnología | Uso |
| --- | --- |
| Next.js · App Router | Páginas, API, metadatos y renderizado. |
| React y TypeScript | Componentes, interacciones y tipos. |
| Tailwind CSS v4 y CSS | Estilos y diseño responsive. |
| i18next y react-i18next | Contenido en español e inglés. |
| Embla Carousel | Carrusel de proyectos. |
| Zod | Validación de los datos del formulario. |
| Resend, Cloudflare Turnstile y Upstash | Envío de correo, verificación y límites de solicitudes en la rama de desarrollo. |

## Instalación local

Requisitos: **Node.js 20.9 o superior** y npm. Se recomienda una versión LTS compatible.

```bash
git clone https://github.com/agustin-lovagnini/agustin-lovagnini-cv.git
cd agustin-lovagnini-cv
npm ci
npm run dev
```

Abrí [http://localhost:3000](http://localhost:3000). Para detener el servidor, presioná `Ctrl + C`. En Windows, si PowerShell bloquea `npm.ps1`, usá `npm.cmd ci` y `npm.cmd run dev`.

El formulario de esta rama necesita configuración local de los servicios de correo, Turnstile y Redis. Las credenciales se mantienen en variables de entorno locales y no se incluyen en el repositorio. `SITE_URL` permite configurar la URL pública utilizada en los metadatos; en desarrollo usa `http://localhost:3000` como respaldo.

| Comando | Función |
| --- | --- |
| `npm run dev` | Inicia el servidor de desarrollo. |
| `npm run lint` | Ejecuta ESLint. |
| `npm run build` | Genera la compilación de producción. |
| `npm run start` | Inicia la compilación de producción. |

## Calidad y rendimiento

El proyecto contempla diseño responsive, foco visible, textos alternativos y la preferencia de movimiento reducido. También se realizaron pruebas manuales de navegación, idiomas y formulario.

En mediciones Lighthouse móviles de la V2 pública realizadas el **1 de diciembre de 2026**, las cuatro páginas en español obtuvieron entre **95 y 97 en rendimiento** y **100 en accesibilidad, buenas prácticas y SEO**. Son resultados de laboratorio de esas ejecuciones y pueden variar; no sustituyen las pruebas manuales.

El historial de cambios está en [CHANGELOG.md](CHANGELOG.md) y el seguimiento del desarrollo en [PLAN-V2.md](docs/PLAN-V2.md).

## Contacto

**Agustín Lovagnini · Full Stack Developer · CABA, Argentina**

- [Portfolio](https://agustinlovagnini.com/)
- [LinkedIn](https://www.linkedin.com/in/agustinlovagnini/)
- [GitHub](https://github.com/agustin-lovagnini)
- [Correo electrónico](mailto:agustin.lovagnini.a@gmail.com)
