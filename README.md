# Rijcell · Sitio web

Sitio web de **Rijcell**: reparación de celulares, celulares nuevos y seminuevos, y accesorios.
Dos tiendas en San Pedro Tlaquepaque, Jalisco.

Diseño y desarrollo: **SmallClick**.

Es un sitio **estático** (HTML, CSS y JavaScript sin dependencias): no necesita servidor,
base de datos ni instalación. Funciona en GitHub Pages, Netlify, Vercel o cualquier hosting.

---

## Estructura del proyecto

```
.
├── index.html              Página principal (todas las secciones)
├── catalogo.html           Catálogo de productos con filtros y búsqueda
├── css/
│   └── estilos.css         Diseño completo: colores, tipografía, secciones y modo oscuro
├── js/
│   ├── datos.js            CONTENIDO EDITABLE: WhatsApp, servicios, accesorios, tiendas, preguntas
│   ├── productos.js        CONTENIDO EDITABLE: productos y categorías del catálogo
│   └── main.js             Funcionamiento del sitio (no hace falta tocarlo para cambiar textos)
├── img/
│   ├── accesorios/         Fotos del carrusel de accesorios (900 × 780)
│   ├── productos/          Fotos del catálogo (800 × 800, fondo blanco)
│   ├── logo-anim-*.webp    Animación del logo (versión clara y oscura)
│   ├── favicon.svg         Ícono de la pestaña
│   └── *.webp              Fotos de las secciones
├── robots.txt
├── .nojekyll               Indica a GitHub Pages que publique los archivos tal cual
├── .editorconfig           Formato común para cualquier editor
└── .gitignore
```

El contenido está **separado de la lógica**: para cambiar textos, productos o tiendas
solo se editan `js/datos.js` y `js/productos.js`.

---

## Ver el sitio en tu computadora

Opción rápida: abre `index.html` con doble clic.

Opción recomendada (igual que en internet), desde la carpeta del proyecto:

```bash
python3 -m http.server 8000
# luego abre http://localhost:8000
```

---

## Publicar en GitHub Pages

1. Sube el contenido de esta carpeta a un repositorio de GitHub (los archivos en la raíz).
2. En el repositorio: **Settings → Pages**.
3. En **Source** elige **Deploy from a branch**, rama `main` y carpeta `/ (root)`.
4. Guarda. En uno o dos minutos el sitio queda en `https://TU-USUARIO.github.io/NOMBRE-DEL-REPO/`.
5. Para usar un dominio propio (ej. `rijcell.com.mx`), escríbelo en **Custom domain**
   y apunta el DNS del dominio a GitHub Pages.

Todas las rutas del sitio son relativas, así que funciona igual en un subdirectorio o en un dominio propio.

---

## Importante al actualizar

Cada vez que cambies `css/estilos.css` o algún archivo de `js/`, sube el número
`?v=` en **index.html** y **catalogo.html** (por ejemplo `?v=20261214` → `?v=20261220`).
Así los navegadores descargan la versión nueva y no usan una copia vieja guardada.
Si no se cambia, algunas personas pueden ver la página "a medias" (textos nuevos
con estilos o funciones viejas).

## Cambios comunes

| Quiero cambiar…                         | Dónde                                                          |
|-----------------------------------------|----------------------------------------------------------------|
| Número de WhatsApp                      | `js/datos.js` → `whatsapp`                                     |
| Activar Google Analytics                | `js/datos.js` → `googleAnalyticsId` (ejemplo: `'G-ABC123XYZ'`) |
| Aviso de "No hacemos envíos"            | `js/datos.js` → `avisoEnvios` (`corto` y `completo`)           |
| Servicios de reparación                 | `js/datos.js` → `servicios`                                    |
| Accesorios del carrusel (y sus fotos)   | `js/datos.js` → `accesorios`                                   |
| Tiendas, direcciones, horarios y mapas  | `js/datos.js` → `tiendas`                                      |
| Preguntas frecuentes                    | `js/datos.js` → `preguntas`                                    |
| Textos de las ventanas "+"              | `js/datos.js` → `masInformacion`                               |
| Aviso de bienvenida (opciones, retraso) | `js/datos.js` → `bienvenida` (`activa: false` para apagarlo; `mostrar` para elegir cada cuándo sale) |
| Formulario "Vende o cambia tu iPhone"   | `js/datos.js` → `ventaIphone` (modelos y preguntas)            |
| Palabras bloqueadas del buscador        | `js/datos.js` → `filtroBusqueda.palabras`                      |
| Productos del catálogo                  | `js/productos.js` → `RIJCELL_PRODUCTOS`                        |
| Categorías del catálogo                 | `js/productos.js` → `RIJCELL_CATEGORIAS`                       |
| Colores de la marca                     | `css/estilos.css` → sección 1                                  |
| Títulos y textos de cada sección        | `index.html` (cada sección tiene un comentario con su nombre)  |

---

## Catálogo de productos

Todo el catálogo vive en **`js/productos.js`**. No hace falta tocar `catalogo.html` ni `js/main.js`.

### Agregar un producto

1. Guarda la foto en `img/productos/` (cuadrada, fondo blanco, `.webp`, 800 × 800).
2. En `js/productos.js`, copia un bloque `{ ... }` completo y pégalo debajo del último.
3. Cambia sus datos. Cada bloque se separa del siguiente con una coma `},`.

```js
{
  id: 'funda-iphone-15-negra',          // único, sin espacios ni acentos
  categoria: 'Fundas',                  // debe existir en RIJCELL_CATEGORIAS
  marca: '',                            // opcional: si va vacío se muestra la categoría
  nombre: 'Funda para iPhone 15',
  modelo: '',                           // opcional
  resumen: 'Protección delgada con bordes elevados.',
  destacados: ['Bordes elevados', 'Compatible con MagSafe'],
  especificaciones: ['Material: silicón', 'Compatible con iPhone 15'],
  foto: 'img/productos/funda-iphone-15-negra.webp',
  colores: [                            // opcional
    { nombre: 'Negro', muestra: '#1d1d1f', foto: 'img/productos/funda-iphone-15-negra.webp' },
    { nombre: 'Rojo',  muestra: '#d7262e' }   // sin foto: se usa la principal
  ],
  nuevo: true                           // muestra la etiqueta amarilla "Nuevo"
},
```

- **Quitar un producto:** borra su bloque `{ ... }` completo, con su coma.
- **Quitar un color agotado:** borra su línea dentro de `colores`.
- **Categoría nueva:** agrégala a `RIJCELL_CATEGORIAS`; aparece sola como filtro.
- **Precios:** por decisión del negocio no se muestran. Cada producto tiene
  **"Cotizar por WhatsApp"**, que envía nombre, modelo y color elegido.

---

## Fotos

- Formato **`.webp`** (pesa mucho menos que `.jpg` o `.png` con la misma calidad).
- Productos: 800 × 800 px, fondo blanco. Fotos de secciones: máximo 1400 px de ancho.
- Nombres en minúsculas, sin espacios ni acentos: `funda-silicon-rojo.webp`.
- Usa solo fotos con permiso de uso (propias o del proveedor).

---

## Google Analytics (opcional)

Al poner el ID en `js/datos.js`, el sitio muestra un aviso de cookies y **solo mide si el visitante acepta**.
Eventos que registra:

| Evento                 | Cuándo                                              |
|------------------------|-----------------------------------------------------|
| `whatsapp_*`           | Clic en cualquier botón de WhatsApp                 |
| `cta_*`                | Clic en botones de "Cotiza" y similares             |
| `cotizacion_enviada`   | Envío del formulario de cotización                  |
| `como_llegar`          | Clic en "Cómo llegar" de una tienda                 |
| `mas_info`             | Clic en un botón "+"                                |
| `ver_especificaciones` | Clic en "Ver especificaciones" de un producto       |

---

## Convenciones del código

- Comentarios en **español** que explican cada sección y cada bloque.
- `css/estilos.css` y `js/main.js` tienen un **índice numerado** al inicio; cada sección
  del archivo lleva su número.
- Las marcas **`[NUEVO]`** y **`[AJUSTE]`** señalan lo agregado o cambiado durante el desarrollo.
- Nombres de clases, ids y variables descriptivos y en minúsculas con guiones (`product-card`, `catalog-grid`).
- Diseño **responsive, celular primero**, y modo oscuro con el botón de la luna.

---

## Pendientes antes de publicar

- [ ] Revisar el aviso de privacidad con un asesor legal.
- [ ] Poner el ID de Google Analytics en `js/datos.js`.
- [ ] Conectar el dominio propio.
- [ ] Cuando haya reseñas en Google, agregarlas en la sección "Tu opinión cuenta".

---

© Rijcell. Todos los derechos reservados.
