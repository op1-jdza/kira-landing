# Kira Landing

Landing page comercial y estática para **Kira**, una plataforma self-hosted de orquestación de agentes de código por etapas.

La página presenta la propuesta de valor de Kira para equipos de ingeniería y founders técnicos: flujo por etapas (**Planear → Construir → Revisar**), sandboxes aislados, contexto compartido, biblioteca de skills/reglas/MCPs e integración con GitHub (ramas y PRs automáticos).

## Contenido de la landing

La página incluye, en este orden:

1. **Header sticky** con logo, navegación y CTA principal (menú responsive en móvil).
2. **Hero** con propuesta de valor, CTAs primario/secundario y vista visual del tablero.
3. **Recorrido por etapas** interactivo (tabs accesibles): Planear, Construir y Revisar.
4. **Integraciones**: GitHub, Claude Code, Codex y OpenCode.
5. **Capacidades**: sandboxes aislados, contexto compartido, biblioteca de skills/reglas/MCPs, trazabilidad, revisión humana y enfoque self-hosted.
6. **Casos de uso** para equipos de ingeniería, founders técnicos y plataforma/DevOps.
7. **FAQ** en acordeón accesible (6 preguntas).
8. **CTA final** de conversión.
9. **Footer** con enlaces y aviso.

## Estructura del proyecto

```text
.
├── index.html      # Markup semántico y contenido de la landing
├── styles.css      # Estilos, tokens (variables CSS) y responsive
├── app.js          # Interacciones: tema, menú, tabs, acordeón y scroll suave
├── favicon.svg     # Favicon SVG
├── og-image.svg    # Imagen Open Graph / Twitter
└── README.md       # Este archivo
```

## Stack y decisiones

- **HTML5 + CSS3 + JavaScript vanilla** (sin frameworks, sin bundlers, sin dependencias npm).
- **Estático y autocontenido**: se puede abrir `index.html` directamente en el navegador.
- **Tipografía**: Inter cargada desde Google Fonts, con fallback a tipografía de sistema.
- **Iconos**: SVG inline.
- **Imágenes**: assets locales en SVG (`favicon.svg`, `og-image.svg`).
- **Tema claro/oscuro**:
  - toggle manual en la interfaz,
  - preferencia persistida en `localStorage`,
  - respeto a `prefers-color-scheme` cuando no hay preferencia guardada,
  - script temprano en `<head>` para evitar flash de tema incorrecto (FOUC).
- **Accesibilidad**:
  - HTML semántico (`header`, `main`, `section`, `nav`, `footer`),
  - skip link,
  - estados de foco visibles,
  - tabs con patrón ARIA (`tablist`, `tab`, `tabpanel`) y navegación por teclado,
  - acordeón con botones, `aria-expanded` y `aria-controls`,
  - soporte de `prefers-reduced-motion`.
- **SEO básico**: `title`, meta description, canonical, Open Graph y Twitter Card.

## Cómo previsualizar en local

### Opción 1: abrir el archivo directamente (más simple)

Como el proyecto no usa build ni rutas absolutas, puedes abrir:

- `index.html`

directamente con doble clic o arrastrándolo al navegador.

> Nota: algunas funciones del navegador son más estrictas en `file://` (por ejemplo, comportamiento de historial en ciertos casos). La página funciona, pero para una prueba más fiel se recomienda un servidor estático local.

### Opción 2: servidor estático local (recomendado)

Desde la raíz del proyecto:

#### Con Python 3

```bash
python3 -m http.server 8000
```

Luego abre:

```text
http://localhost:8000
```

#### Con Node.js (npx)

```bash
npx serve .
```

#### Con PHP

```bash
php -S localhost:8000
```

## Verificación manual recomendada

- Abrir la página en `360px`, `768px` y `1440px` y confirmar que no hay scroll horizontal.
- Probar el toggle de tema y recargar para confirmar que persiste.
- Probar teclado:
  - Tabs: `Tab` para enfocar, `Flechas`, `Home`, `End`, `Enter`/`Espacio`.
  - FAQ: `Enter`/`Espacio` para abrir/cerrar, `Flechas`, `Home`, `End` entre preguntas.
  - Menú móvil: abrir/cerrar con botón, cerrar con `Escape`.
- Verificar que los enlaces del nav hacen scroll a la sección correcta.
- Revisar la consola del navegador (no debería haber errores).

## Deploy en hosting estático

No hay paso de build. Despliega el contenido de la raíz tal cual.

### GitHub Pages

1. Sube el repositorio a GitHub.
2. En GitHub, ve a **Settings → Pages**.
3. En **Build and deployment**, elige **Deploy from a branch**.
4. Selecciona la rama (por ejemplo `main`) y la carpeta `/ (root)`.
5. Guarda. GitHub publicará la página.

### Cloudflare Pages

1. Entra a Cloudflare Pages y crea un proyecto desde el repositorio.
2. Configura el deploy:
   - **Framework preset**: `None`
   - **Build command**: *(vacío)*
   - **Build output directory**: `/` (o la raíz del repo)
3. Despliega.

### Netlify

1. Importa el repositorio en Netlify (o arrastra la carpeta en un deploy manual).
2. Configura:
   - **Build command**: *(vacío)*
   - **Publish directory**: `.` / raíz
3. Publica.

### Vercel

1. Importa el repositorio.
2. Como no hay framework/build:
   - **Build Command**: *(vacío / None)*
   - **Output Directory**: raíz del proyecto
3. Despliega.

## Personalización rápida

- **Colores y tokens**: editar variables en `:root` y `html[data-theme="dark"]` dentro de `styles.css`.
- **Contenido**: editar secciones en `index.html`.
- **Comportamiento**: editar `app.js`.
- **CTA principal**: actualmente apunta al repositorio `https://github.com/op1-jdza/kira-landing`; cámbialo por la URL real de producto/contacto cuando esté disponible.

## Notas

- La imagen Open Graph es un SVG (`og-image.svg`) para mantener el proyecto sin binarios pesados. Algunas redes sociales prefieren PNG/JPG para previews; si necesitas máxima compatibilidad social, genera una versión PNG de 1200×630 y actualiza las meta tags.
- No se incluyen dependencias externas de runtime. La única carga externa opcional son las fuentes de Google Fonts.

## Verificación E2E

- Verificación E2E del flujo de Kira completada correctamente.
