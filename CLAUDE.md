# CLAUDE.md - Clínica Dental Sonrisa

---

## 1. Identidad del Proyecto

**Clínica Dental Sonrisa** es el sitio web de una clínica dental ficticia ubicada en Madrid, dirigida por la Dra. María González. Su propósito es presentar los servicios de la clínica, generar confianza en potenciales pacientes y captar citas a través del formulario de contacto.

- **Audiencia principal:** Familias de Madrid que buscan un dentista de confianza, cercano y con precios accesibles.
- **Objetivo principal:** Que el visitante solicite una cita o contacte con la clínica.
- **Hosting:** Netlify (formulario de contacto procesado vía Netlify Forms).
- **Dominio previsto:** clinicadentalsonrisa.es

---

## 2. Stack Tecnico

### Usar
- **HTML5** semantico (lang="es")
- **CSS3** puro con custom properties (variables en `:root`)
- **JavaScript vanilla** (ES6+, un solo archivo `script.js`)
- **Google Fonts** (Inter para cuerpo, Montserrat para titulares)
- **Font Awesome 6.5** para iconografia
- **JSON** para datos dinamicos de precios (`precios.json`)
- **Netlify Forms** para procesamiento del formulario de contacto

### NO usar
- Frameworks JS (React, Vue, Angular, etc.)
- Preprocesadores CSS (Sass, Less, etc.)
- Bundlers ni herramientas de build (Webpack, Vite, etc.)
- jQuery ni librerias JS externas
- CSS frameworks (Bootstrap, Tailwind, etc.)
- Node.js ni dependencias npm (no hay package.json)

Este es un proyecto estatico puro: HTML + CSS + JS vanilla. Debe permanecer asi.

---

## 3. Preferencias de Diseno

### Paleta de colores (variables CSS)
| Variable         | Valor     | Uso                              |
|------------------|-----------|----------------------------------|
| `--blue`         | `#2563EB` | Color principal, CTAs, enlaces   |
| `--blue-dark`    | `#1D4ED8` | Hover de botones primarios       |
| `--cyan`         | `#06B6D4` | Acentos, highlights, lineas      |
| `--cyan-dark`    | `#0891B2` | Hover de botones cyan            |
| `--text-dark`    | `#1E293B` | Texto principal, footer bg       |
| `--text-muted`   | `#475569` | Texto secundario, descripciones  |
| `--gray-light`   | `#F8FAFC` | Fondo de secciones alternadas    |
| `--gray`         | `#E2E8F0` | Bordes, separadores              |
| `--white`        | `#FFFFFF` | Fondo principal                  |

### Tipografia
- **Titulares (h1-h6):** Montserrat, weight 600-800, line-height 1.2
- **Cuerpo:** Inter, weight 400-700, line-height 1.6
- **Tamanos base:** Hero h1 = 56px (desktop) / 2.2rem (tablet) / 1.8rem (mobile)

### Estilo visual
- Diseno limpio, moderno, profesional con toques acogedores
- Esquinas redondeadas: `--radius: 12px` para cards, `8px` para botones e inputs
- Sombras suaves de 3 niveles: `--shadow-sm`, `--shadow-md`, `--shadow-lg`
- Transiciones suaves: `--transition: .3s ease`
- Hover con `translateY(-2px)` o `translateY(-4px)` en cards y botones
- Hero y CTA sections con gradientes: `linear-gradient(135deg, #1E3A5F 0%, #2563EB 100%)`
- Iconos dentro de circulos con fondo `#EFF6FF` y color `--blue`

### Espaciados
- Container: `max-width: 1200px`, padding `0 24px`
- Secciones: `padding: 100px 0` (desktop), `60px 0` (mobile)
- Grids con `gap: 28px-32px`
- Cards con `padding: 36px-40px`

### Responsive breakpoints
- `1024px`: Grids de 2 columnas pasan a 1 columna
- `768px`: Menu hamburguesa, grids de 1 columna, tipografia reducida
- `480px`: Ajustes finales de hero y botones

---

## 4. Guia de Contenido

### Idioma
- Todo el contenido en **espanol de Espana** (es-ES)
- Atributo `lang="es"` en todas las paginas

### Tono de voz
- **Cercano y profesional:** Como un amigo que ademas es un excelente dentista
- **Tranquilizador:** Quitar el miedo al dentista, transmitir confianza
- **Claro y directo:** Sin jerga medica innecesaria, lenguaje accesible
- **Orientado a la accion:** Siempre invitar a pedir cita o contactar

### Terminologia
- Usar "paciente", no "cliente"
- Usar "tratamiento", no "procedimiento" (salvo contexto tecnico especifico)
- Usar "pedir cita", no "reservar turno"
- Usar "consulta", no "visita" (excepto en "primera visita gratis")
- La doctora se referencia como "Dra. Maria Gonzalez" o "la Dra. Gonzalez"
- La clinica es "Clinica Dental Sonrisa", nunca abreviada como "CDS"

### Datos de la clinica (usar siempre estos valores)
- **Direccion:** Calle Gran Via 45, 2 A, 28013 Madrid
- **Telefono:** 91 555 12 34
- **Email:** info@clinicasonrisa.es
- **Horario:** L-V 9:00-20:00, Sabados 9:00-14:00, Domingos cerrado
- **Antiguedad:** Mas de 15 anos (fundada en 2010)
- **Pacientes:** Mas de 5.000 tratados

---

## 5. Reglas Especificas

### SIEMPRE hacer
- Mantener el header, footer y navegacion consistentes en todas las paginas
- Incluir meta tags SEO (title, description, og:title, og:description, og:type, og:url) en cada pagina
- Incluir el favicon SVG de emoji diente en cada pagina
- Marcar el enlace activo de navegacion con la clase `active`
- Usar las variables CSS definidas en `:root` en vez de valores hardcodeados
- Los precios se cargan dinamicamente desde `precios.json` via JavaScript
- El formulario de contacto debe funcionar con Netlify Forms (`data-netlify="true"`)
- Mantener el sitio 100% responsive (mobile-first no es obligatorio, pero si responsive)
- Cada pagina debe cargar `styles.css` y `script.js`

### NUNCA hacer
- No agregar dependencias npm ni package.json
- No introducir frameworks o librerias JS/CSS
- No hardcodear precios en el HTML de servicios (se leen de `precios.json`)
- No modificar los datos de contacto sin instruccion explicita
- No cambiar la paleta de colores ni las tipografias sin instruccion explicita
- No eliminar la funcionalidad responsive existente
- No usar `!important` en CSS salvo en `.nav-cta` (excepcion necesaria por especificidad)
- No agregar paginas nuevas sin instruccion explicita

---

## 6. Estructura del Proyecto

```
clinica-sonrisa/
├── index.html          # Pagina principal (hero, fortalezas, servicios, testimonios, CTA)
├── servicios.html      # Pagina de servicios con cards detalladas y precios dinamicos
├── nosotros.html       # Historia, perfil de la Dra. Gonzalez, valores, instalaciones
├── contacto.html       # Formulario de contacto (Netlify Forms) + info de contacto
├── blog.html           # Blog con articulos sobre salud dental
├── gracias.html        # Pagina de agradecimiento tras envio del formulario de contacto
├── styles.css          # Hoja de estilos unica (variables, componentes, responsive)
├── script.js           # JS unico (menu hamburguesa, carga de precios, scroll header, form)
├── precios.json        # Datos de precios de servicios (formato, vigencia, IDs)
├── images/             # Carpeta para imagenes (actualmente vacia, se usan placeholders)
├── .gitignore          # Exclusiones de git
└── CLAUDE.md           # Este archivo
```

### Convenciones de nombres
- **Archivos HTML:** minusculas, sin espacios, nombres descriptivos en espanol (`servicios.html`, `nosotros.html`)
- **Clases CSS:** kebab-case, descriptivas (`service-card`, `hero-buttons`, `section-alt`)
- **IDs HTML:** kebab-case (`contact-form`, `form-success`)
- **Data attributes:** `data-servicio` con el ID del servicio en `precios.json`
- **Precios JSON:** IDs en kebab-case que coinciden con `data-servicio` en el HTML
