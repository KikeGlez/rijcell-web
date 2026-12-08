/* =========================================================================
   RIJCELL · Catálogo de productos            [ARCHIVO NUEVO]
   -------------------------------------------------------------------------
   Aquí están todos los productos que aparecen en catalogo.html.
   Para agregar un producto, copia un bloque { ... } completo, pégalo
   debajo del último y cambia sus datos. Separa cada bloque con una coma.

   Campos de cada producto:
     id              Nombre corto único, sin espacios ni acentos (ej. 'cable-usb-c-60w').
     categoria       Debe ser una de las categorías de la lista de abajo.
     marca           Marca del producto (se usa en el filtro de marcas).
                     Opcional: deja '' si no tiene marca; se muestra la categoría.
     nombre          Nombre que se muestra en grande.
     modelo          Código del modelo (opcional: deja '' si no tiene).
     resumen         Una frase corta que se ve en la tarjeta.
     destacados      2 a 4 datos clave que se ven en la tarjeta.
     especificaciones Lista completa que se ve en "Ver especificaciones".
     foto            Imagen principal (carpeta img/productos/).
     colores         Opcional. Lista de colores disponibles:
                       nombre: cómo se llama el color
                       muestra: color del circulito (código hexadecimal)
                       foto: foto de ese color (opcional; si no hay, se usa la principal)
     nuevo           true = muestra la etiqueta amarilla "Nuevo".

   No hay precios a propósito: cada producto tiene su botón
   "Cotizar por WhatsApp", que manda el nombre, el modelo y el color.
   ========================================================================= */

/* ----- Categorías del filtro (en el orden en que aparecen) ----- */
const RIJCELL_CATEGORIAS = [
  'Audífonos',
  'Fundas',              // [NUEVO]
  'Micas',               // [NUEVO]
  'Baterías portátiles',
  'Cables',
  'Cargadores',
  'Smartwatches',        // [NUEVO]
  'Nintendo Switch'      // [NUEVO]
];

/* ----- Productos ----- */
const RIJCELL_PRODUCTOS = [

  /* --- Audífonos ---------------------------------------------------- */
  {
    id: 'audifonos-1hora-aut119',
    categoria: 'Audífonos',
    marca: '1Hora',
    nombre: 'Audífonos inalámbricos 1Hora',
    modelo: 'AUT119',
    resumen: 'Ligeros, con controles táctiles y estuche de carga.',
    destacados: [
      'Hasta 17 h con el estuche de carga',
      'Hasta 5 h con una sola carga',
      'Bluetooth 5.1'
    ],
    especificaciones: [
      'Bluetooth 5.1, alcance de hasta 20 metros',
      'Hasta 5 horas de música con una carga',
      'Hasta 17 horas en total con el estuche de carga',
      'Batería del estuche: 200 mAh',
      'Carga por Micro USB',
      'Controles táctiles: contestar llamadas, música y volumen',
      'Compatibles con iPhone y Android'
    ],
    foto: 'img/productos/audifonos-aut119-magenta.webp',
    colores: [
      { nombre: 'Magenta',    muestra: '#d0279e', foto: 'img/productos/audifonos-aut119-magenta.webp' },
      { nombre: 'Rosa',       muestra: '#f4c6cf', foto: 'img/productos/audifonos-aut119-rosa.webp' },
      { nombre: 'Azul cielo', muestra: '#9fd9ea', foto: 'img/productos/audifonos-aut119-azul-cielo.webp' },
      { nombre: 'Lila',       muestra: '#8a4fd8', foto: 'img/productos/audifonos-aut119-lila.webp' },
      { nombre: 'Negro',      muestra: '#1d1d1f' },
      { nombre: 'Rojo',       muestra: '#d7262e' }
    ],
    nuevo: true
  },

  /* --- [NUEVO] Fundas ----------------------------------------------- */
  {
    id: 'funda-silicon-iphone',
    categoria: 'Fundas',
    marca: '',
    nombre: 'Funda de silicón para iPhone',
    modelo: '',
    resumen: 'Suave al tacto y en colores vivos. Pregúntanos por tu modelo de iPhone.',
    destacados: [
      'Silicón suave al tacto',
      '5 colores',
      'Disponible para varios modelos de iPhone'
    ],
    especificaciones: [
      'Material: silicón',
      'Protege contra rayones y el desgaste diario',
      'Deja libres la cámara, los botones y el puerto de carga',
      'Colores: negro, rojo, amarillo, morado y verde',
      'Pregúntanos por WhatsApp si la tenemos para tu modelo de iPhone'
    ],
    foto: 'img/productos/funda-silicon-negro.webp',
    colores: [
      { nombre: 'Negro',    muestra: '#2b2d2f', foto: 'img/productos/funda-silicon-negro.webp' },
      { nombre: 'Rojo',     muestra: '#d4213a', foto: 'img/productos/funda-silicon-rojo.webp' },
      { nombre: 'Amarillo', muestra: '#f9bf3b', foto: 'img/productos/funda-silicon-amarillo.webp' },
      { nombre: 'Morado',   muestra: '#4b3550', foto: 'img/productos/funda-silicon-morado.webp' },
      { nombre: 'Verde',    muestra: '#3f7d45', foto: 'img/productos/funda-silicon-verde.webp' }
    ],
    nuevo: true
  },

  /* --- [NUEVO] Micas -------------------------------------------------- */
  {
    id: 'mica-hidrogel',
    categoria: 'Micas',
    marca: '',
    nombre: 'Mica de hidrogel a la medida',
    modelo: '',
    resumen: 'La cortamos a la medida de tu celular y te la ponemos en tienda, sin burbujas.',
    destacados: [
      'Para cualquier modelo de celular',
      'Cortada a la medida de tu pantalla',
      'Te la instalamos en tienda'
    ],
    especificaciones: [
      'Material de hidrogel flexible que se adapta a los bordes de la pantalla',
      'Protege contra rayones y el desgaste diario',
      'Transparente: mantiene la imagen nítida',
      'Conserva la sensibilidad original de la pantalla táctil',
      'Capa oleofóbica que reduce las marcas de huellas',
      'Instalación en tienda, sin burbujas'
    ],
    foto: 'img/productos/mica-hidrogel.webp',
    nuevo: true
  },

  /* --- Baterías portátiles ------------------------------------------ */
  {
    id: 'power-bank-1hora-gar264',
    categoria: 'Baterías portátiles',
    marca: '1Hora',
    nombre: 'Power bank 1Hora 10,000 mAh',
    modelo: 'GAR264',
    resumen: 'Carga rápida de 22.5 W, tres salidas y pantalla de batería.',
    destacados: [
      '10,000 mAh',
      'Carga rápida de 22.5 W',
      '3 salidas: 2 USB-C y 1 USB-A'
    ],
    especificaciones: [
      'Capacidad: 10,000 mAh',
      'Carga rápida de 22.5 W',
      'Salidas: USB-C 1, USB-C 2 y USB-A',
      'Entradas: USB-C 1 y USB-C 2',
      'Pantalla LED con el nivel de batería',
      'Linterna LED incorporada',
      'Incluye cable USB-C de 30 cm (3 A)',
      'Peso: 235 g'
    ],
    foto: 'img/productos/power-bank-gar264.webp',
    nuevo: true
  },
  {
    id: 'power-bank-magnetico-1hora-gar276',
    categoria: 'Baterías portátiles',
    marca: '1Hora',
    nombre: 'Power bank magnético 1Hora 5,000 mAh',
    modelo: 'GAR276',
    resumen: 'Se pega magnéticamente a tu celular y lo carga sin cables.',
    destacados: [
      'Carga inalámbrica de hasta 10 W',
      '5,000 mAh',
      'Pesa solo 120 g'
    ],
    especificaciones: [
      'Capacidad: 5,000 mAh (3.7 V / 18.5 Wh)',
      'Carga inalámbrica: 5 W, 7.5 W o 10 W',
      'Entrada USB-C: 5 V / 2 A',
      'Salida USB-C: 5 V / 2 A',
      'Salida total máxima: 10 W',
      'Incluye cable USB-C',
      'Peso: 120 g',
      'Rinde aprox. 1 carga en celulares de menos de 3,000 mAh',
      'Rinde aprox. 0.8 cargas en celulares de 3,000 a 5,000 mAh',
      'Compatible con celulares, tabletas y audífonos con carga inalámbrica'
    ],
    foto: 'img/productos/power-bank-magnetico-gar276.webp',
    nuevo: true
  },

  /* --- Cables -------------------------------------------------------- */
  {
    id: 'cable-usb-c-60w-1m',
    categoria: 'Cables',
    marca: 'Apple',
    nombre: 'Cable de carga USB-C de 60 W (1 m)',
    modelo: '',
    resumen: 'Cable trenzado USB-C a USB-C para cargar y pasar datos.',
    destacados: [
      'Hasta 60 W',
      'USB-C en ambos extremos',
      'Diseño trenzado de 1 metro'
    ],
    especificaciones: [
      'Conectores USB-C en ambos extremos',
      'Admite hasta 60 W de carga',
      'Transferencia de datos a velocidad USB 2',
      'Diseño trenzado, 1 metro de largo',
      'Para cargar, sincronizar y pasar datos entre equipos USB-C',
      'El adaptador de corriente se vende por separado'
    ],
    foto: 'img/productos/cable-usb-c-60w.webp',
    nuevo: true
  },

  /* --- Cargadores ---------------------------------------------------- */
  {
    id: 'adaptador-usb-c-20w',
    categoria: 'Cargadores',
    marca: 'Apple',
    nombre: 'Adaptador de corriente USB-C de 20 W',
    modelo: '',
    resumen: 'Carga rápida y compacta para iPhone, iPad y AirPods.',
    destacados: [
      '20 W',
      'Entrada USB-C',
      'Compacto'
    ],
    especificaciones: [
      'Potencia: 20 W',
      'Puerto USB-C',
      'Compatible con carga rápida de iPhone',
      'Funciona con iPhone, iPad y AirPods',
      'El cable se vende por separado'
    ],
    foto: 'img/productos/adaptador-usb-c-20w.webp',
    nuevo: true
  },

  /* --- [NUEVO] Smartwatches -------------------------------------------
     Los datos de salud (ritmo cardiaco, sueño, oxígeno, presión) son de
     referencia, como indica el fabricante: no se anuncian como uso médico. */
  {
    id: 'smartwatch-gtide-power',
    categoria: 'Smartwatches',
    marca: 'G-Tide',
    nombre: 'Smartwatch G-Tide Power',
    modelo: 'POWER',
    resumen: 'Reloj redondo con pantalla AMOLED, llamadas por Bluetooth y modos deportivos.',
    destacados: [
      'Pantalla AMOLED de 1.43"',
      'Batería de hasta 7 días',
      'Resistente al agua IP68'
    ],
    especificaciones: [
      'Pantalla AMOLED HD de 1.43" (466 × 466), táctil',
      'Llamadas por Bluetooth con micrófono y bocina integrados',
      'Notificaciones de WhatsApp, Facebook y mensajes',
      'Batería de 300 mAh: de 3 a 7 días según el uso; carga en 2 horas',
      'Resistente al agua y al polvo IP68',
      'Modos deportivos, pasos, calorías y monitoreo de sueño',
      'Ritmo cardiaco, oxígeno y estrés (datos de referencia, no de uso médico)',
      'Asistente de voz, control de música y de la cámara del celular',
      'Más de 100 carátulas; puedes poner tu propia foto',
      'Compatible con iPhone (iOS 9 o más reciente) y Android (4.4 o más reciente) con la app CO-FIT',
      'Incluye: reloj, cable de carga magnético y manual' // [AJUSTE] sin correas extra
    ],
    foto: 'img/productos/smartwatch-gtide-power-negro.webp',
    colores: [
      { nombre: 'Negro', muestra: '#1d1d1f', foto: 'img/productos/smartwatch-gtide-power-negro.webp' },
      { nombre: 'Plata', muestra: '#c7c7cc' }
    ],
    nuevo: true
  },
  {
    id: 'smartwatch-gtide-q1',
    categoria: 'Smartwatches',
    marca: 'G-Tide',
    nombre: 'Smartwatch G-Tide Q1',
    modelo: 'Q1',
    resumen: 'Pantalla grande, llamadas por Bluetooth y 50 modos deportivos.',
    destacados: [
      'Pantalla de 1.83"',
      'Batería de hasta 7 días',
      '50 modos deportivos'
    ],
    especificaciones: [
      'Pantalla IPS de 1.83" (240 × 284), táctil',
      'Llamadas por Bluetooth y hasta 10 contactos frecuentes',
      'Notificaciones de WhatsApp, Facebook y mensajes',
      'Batería de 300 mAh: hasta 7 días de uso; carga en 2 horas',
      'Resistente al agua IP68 (el fabricante no recomienda meterlo al agua)',
      '50 modos deportivos, pasos y monitoreo de sueño',
      'Ritmo cardiaco (dato de referencia, no de uso médico)',
      'Control de música y de la cámara, linterna, alarma y clima',
      'Más de 100 carátulas; puedes poner tu propia foto',
      'Compatible con iPhone y Android',
      'Incluye: reloj, cable de carga y manual' // [AJUSTE] sin correas ni regalo
    ],
    foto: 'img/productos/smartwatch-gtide-q1.webp',
    colores: [
      { nombre: 'Rosa',   muestra: '#e9a0a6' },
      { nombre: 'Morado', muestra: '#b9a3e3' },
      { nombre: 'Azul',   muestra: '#3d7bd9' },
      { nombre: 'Negro',  muestra: '#1d1d1f' }
    ],
    nuevo: true
  },
  {
    id: 'smartwatch-gtide-elegance',
    categoria: 'Smartwatches',
    marca: 'G-Tide',
    nombre: 'Smartwatch G-Tide Elegance',
    modelo: 'ELEGANCE',
    resumen: 'Pantalla AMOLED, marco de aluminio y NFC.', // [AJUSTE] sin regalo
    destacados: [
      'Pantalla AMOLED de 1.75"',
      'Marco de aluminio',
      'NFC y llamadas'
    ],
    especificaciones: [
      'Pantalla AMOLED de 1.75" (390 × 450), táctil, con modo siempre encendida',
      'Llamadas por Bluetooth y notificaciones de mensajes',
      'NFC, control de música y de la cámara del celular',
      'Batería de 300 mAh',
      'Resistente al agua IP68',
      'Marco de aluminio resistente a rayones',
      'Más de 100 modos de ejercicio y monitoreo de sueño',
      'Ritmo cardiaco y registro de ciclo menstrual (datos de referencia, no de uso médico)',
      'Asistente de voz, linterna, alarmas, cronómetro y minijuegos',
      'Compatible con iPhone y Android',
      'Incluye: reloj, cargador y manual' // [AJUSTE] sin correas, pulseras ni espejo
    ],
    foto: 'img/productos/smartwatch-gtide-elegance-rosa.webp',
    colores: [
      { nombre: 'Rosa',  muestra: '#f1b8c0', foto: 'img/productos/smartwatch-gtide-elegance-rosa.webp' },
      { nombre: 'Verde', muestra: '#3f6b55', foto: 'img/productos/smartwatch-gtide-elegance-verde.webp' }
    ],
    nuevo: true
  },

  /* --- [NUEVO] Nintendo Switch ----------------------------------------
     Cada diseño del estuche es un "color" para que el cliente elija cuál
     quiere y su elección llegue en el mensaje de WhatsApp. */
  {
    id: 'estuche-nintendo-switch',
    categoria: 'Nintendo Switch',
    marca: '',
    nombre: 'Estuche rígido para Nintendo Switch',
    modelo: '',
    resumen: 'Guarda y lleva tu consola protegida. Varios diseños.',
    destacados: [
      'Estuche rígido con cierre',
      'Protege de rayones y del día a día',
      '6 diseños'                          // [AJUSTE] antes 3
    ],
    especificaciones: [
      'Estuche rígido con cierre alrededor',
      'Para guardar y transportar tu consola',
      'Protege de rayones y del uso diario',
      'Pregúntanos por WhatsApp si es para tu modelo de Switch',
      'También tenemos micas para tu consola'
    ],
    foto: 'img/productos/estuche-switch-rojo.webp',
    colores: [
      { nombre: 'Rojo',             muestra: '#e0262e', foto: 'img/productos/estuche-switch-rojo.webp' },
      { nombre: 'Negro',            muestra: '#1d1d1f', foto: 'img/productos/estuche-switch-negro.webp' },        // [NUEVO]
      { nombre: 'Rojo con overol',  muestra: '#2f5fb3', foto: 'img/productos/estuche-switch-overol.webp' },
      { nombre: 'Rojo con hongo',   muestra: '#f2d2b0', foto: 'img/productos/estuche-switch-rojo-hongo.webp' },   // [NUEVO]
      { nombre: 'Azul con espada',  muestra: '#2c3444', foto: 'img/productos/estuche-switch-azul-espada.webp' },  // [NUEVO]
      { nombre: 'Verde de bloques', muestra: '#2fb84f', foto: 'img/productos/estuche-switch-verde.webp' }         // [AJUSTE] foto nueva
    ],
    nuevo: true
  }

];
