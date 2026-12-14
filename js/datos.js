/* =========================================================================
   RIJCELL · Contenido editable del sitio
   -------------------------------------------------------------------------
   Aquí está todo el texto que cambia con frecuencia: servicios, accesorios,
   tiendas, preguntas frecuentes y las ventanas de los botones "+".
   [NUEVO] También el aviso de bienvenida y el filtro de palabras del buscador.
   [NUEVO] Y las preguntas del formulario "¿Quieres vender o cambiar tu iPhone?".
   Para editar, cambia solo el texto entre comillas. No borres las comas
   ni los corchetes.
   ========================================================================= */

const RIJCELL = {

  /* ----- Configuración general ----- */

  // Número de WhatsApp con lada de país (52 = México), sin espacios ni "+".
  whatsapp: '523312200002',

  // Google Analytics 4. Pega tu ID entre las comillas (ejemplo: 'G-ABC123XYZ').
  // Mientras esté vacío, no se carga Analytics ni aparece el aviso de cookies.
  googleAnalyticsId: '',


  /* ----- [NUEVO] Aviso de "No hacemos envíos" -----
     Se muestra en la franja superior, en cada producto del catálogo,
     en la sección de cotización y en el pie de página. */
  avisoEnvios: {
    // Texto corto para la franja superior y las tarjetas de producto.
    corto: 'No hacemos envíos. Compra y recoge en nuestras tiendas de Tlaquepaque.',
    // Texto completo para la sección de cotización y el pie de página.
    completo: 'No hacemos envíos: todas las compras son en tienda. Visítanos en Tlaquepaque Centro (Locales 10 y 11, frente al Parián) o en Las Huertas (Calle Capulín 209). Lunes a sábado de 10:00 a.m. a 8:00 p.m. y domingo de 10:00 a.m. a 6:00 p.m.'
  },


  /* ----- Servicios de reparación (sección "Reparación") -----
     titulo:      nombre del servicio
     descripcion: explicación corta
     icono:       dibujo del ícono (trazo SVG). No es necesario cambiarlo. */
  servicios: [
    {
      titulo: 'Pantalla rota',
      descripcion: '¿Estrellada, con rayas o no responde al tacto? La cambiamos.',
      icono: 'M7 2h10a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zM10 8l3 3-2 2 3 3'
    },
    {
      titulo: 'La pila no dura',
      descripcion: 'Si ya no llega al final del día, le cambiamos la pila.',
      icono: 'M6 7h11a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2zM21 10v4M7 10v4'
    },
    {
      titulo: 'Ya no carga',
      descripcion: 'Arreglamos la entrada de carga para que vuelva a cargar bien.',
      icono: 'M13 2 4 14h7l-1 8 9-12h-7z'
    },
    {
      titulo: 'Cámara',
      descripcion: 'Fotos borrosas, manchas o cámara que no abre.',
      icono: 'M4 7h3l2-2h6l2 2h3a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1zM12 16a3 3 0 1 0 0-6 3 3 0 0 0 0 6z'
    },
    {
      titulo: 'Bocina o micrófono',
      descripcion: 'Si no te escuchan o no se oye bien en llamadas.',
      icono: 'M5 9v6h4l5 4V5L9 9zM17 9a4 4 0 0 1 0 6'
    },
    {
      titulo: '¿Otra falla?',
      descripcion: 'Cuéntanos qué le pasa y te decimos si tiene arreglo.',
      icono: 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.7v.5M12 17h.01'
    }
  ],


  /* ----- Accesorios (carrusel "Accesorios") -----
     Para poner foto, agrega la propiedad  foto: 'img/accesorios/nombre-de-la-foto.webp'  */
  // [AJUSTE] Cada accesorio ahora tiene "foto" (imagen en img/accesorios/).
  // Si quitas la línea "foto", la tarjeta vuelve a mostrar el recuadro punteado.
  accesorios: [
    { titulo: 'Fundas', descripcion: 'Para cualquier modelo de celular.', foto: 'img/accesorios/fundas.webp' },
    { titulo: 'Micas', descripcion: 'Mica de hidrogel a la medida de tu celular. Te la ponemos en tienda.', foto: 'img/accesorios/micas.webp' }, // [AJUSTE] ahora dice hidrogel
    // [AJUSTE] Antes decía "EarPods"; ahora muestra los audífonos inalámbricos 1Hora.
    { titulo: 'Audífonos', descripcion: 'Audífonos inalámbricos en varios colores.', foto: 'img/accesorios/audifonos.webp' },
    { titulo: 'Cables y cargadores', descripcion: 'USB y cargadores para que nunca te quedes sin pila.', foto: 'img/accesorios/cables-cargadores.webp' },
    // [AJUSTE] Se agrega el estuche verde a la tarjeta de Nintendo Switch.
    { titulo: 'Nintendo Switch', descripcion: 'Estuches y micas para tu consola.', foto: 'img/accesorios/switch.webp' }
  ],


  /* ----- Tiendas (sección "Nuestras tiendas") -----
     comoLlegar: enlace de Google Maps que abre la ruta a la tienda. */
  // [AJUSTE] Son dos tiendas: los Locales 10 y 11 están en el mismo domicilio
  // y se muestran como una sola tienda. "comoLlegar" usa los enlaces de
  // Google Maps que envió el cliente.
  tiendas: [
    {
      nombre: 'Tlaquepaque Centro · Locales 10 y 11',
      direccion: 'Locales 10 y 11, frente al Parián, Centro de Tlaquepaque.',
      horario: 'Lunes a sábado: 10:00 a.m. a 8:00 p.m. · Domingo: 10:00 a.m. a 6:00 p.m.',
      comoLlegar: 'https://share.google/6pkMgc5OmBz1Pb5Sz'
    },
    {
      nombre: 'Las Huertas',
      direccion: 'Calle Capulín 209, Col. Las Huertas, San Pedro Tlaquepaque, Jal.',
      horario: 'Lunes a sábado: 10:00 a.m. a 8:00 p.m. · Domingo: 10:00 a.m. a 6:00 p.m.',
      comoLlegar: 'https://share.google/AFwEuU8vO6MRym3yQ'
    }
  ],


  /* ----- Preguntas frecuentes ----- */
  preguntas: [
    {
      pregunta: '¿Cuánto cuesta reparar mi celular?',
      respuesta: 'Depende del modelo y de la falla. Escríbenos por WhatsApp o llena el formulario y te damos el precio antes de arreglarlo. Cotizar no tiene costo.'
    },
    {
      pregunta: '¿Cuánto tiempo tarda la reparación?',
      respuesta: 'Depende de la falla y de la pieza. Al revisar tu celular te decimos cuándo estará listo.'
    },
    {
      pregunta: '¿Tienen garantía?',
      respuesta: 'Sí. Las reparaciones y los seminuevos tienen garantía de 30 días.'
    },
    {
      pregunta: '¿Los seminuevos están revisados?',
      respuesta: 'Sí. Nuestros técnicos revisan cada celular uno por uno antes de venderlo. Hay seminuevos desde $3,999.'
    },
    {
      pregunta: '¿Reparan Nintendo Switch?',
      respuesta: 'Solo reparamos celulares. Para tu Switch tenemos fundas y micas.'
    },
    {
      pregunta: '¿Dónde están y en qué horario?',
      respuesta: 'Tenemos dos tiendas: una en Tlaquepaque Centro, en los Locales 10 y 11 frente al Parián, y otra en Las Huertas (Calle Capulín 209). Abrimos de lunes a sábado de 10:00 a.m. a 8:00 p.m., y los domingos de 10:00 a.m. a 6:00 p.m.'
    }
  ],


  /* ----- Ventanas de los botones "+" (sección "Solo en Rijcell") -----
     La clave (garantia, diagnostico…) debe coincidir con el atributo
     data-more del botón en index.html.
     mensaje: texto que se escribe solo en WhatsApp al tocar el botón. */
  masInformacion: {
    garantia: {
      titulo: 'Garantía de 30 días',
      texto: 'Todas nuestras reparaciones y seminuevos tienen 30 días de garantía por escrito. Si tienes algún problema dentro de ese tiempo, tráelo a cualquiera de nuestras tiendas y lo revisamos.',
      mensaje: 'Hola Rijcell, quiero saber más sobre la garantía.'
    },
    diagnostico: {
      titulo: 'Precio claro, sin sorpresas',
      texto: 'Revisamos tu celular, te explicamos qué tiene con palabras sencillas y te damos el precio. Solo lo arreglamos si tú estás de acuerdo.',
      mensaje: 'Hola Rijcell, quiero que revisen mi celular.'
    },
    whatsapp: {
      titulo: 'Cotiza desde tu casa',
      texto: 'Mándanos una foto de tu celular y cuéntanos qué le pasa. Te respondemos por WhatsApp con el precio y te decimos en qué tienda puedes dejarlo.',
      mensaje: 'Hola Rijcell, quiero cotizar una reparación.'
    },
    asesoria: {
      titulo: 'Asesoría en tienda',
      texto: '¿No sabes qué celular te conviene? En cualquiera de nuestras tiendas te ayudamos a comparar modelos nuevos y seminuevos según lo que necesitas y tu presupuesto.',
      mensaje: 'Hola Rijcell, quiero que me ayuden a elegir un celular.'
    },
    seminuevos: {
      titulo: 'Seminuevos desde $3,999',
      texto: 'Cada seminuevo pasa por la revisión de nuestros técnicos antes de venderse, y lo entregamos con garantía de 30 días.',
      mensaje: 'Hola Rijcell, quiero ver los seminuevos disponibles.'
    },
    micas: {
      titulo: 'Micas sin burbujas',
      texto: 'Cortamos tu mica de hidrogel a la medida de tu celular y te la ponemos en tienda, limpia y bien alineada.', // [AJUSTE] hidrogel
      mensaje: 'Hola Rijcell, quiero una mica para mi celular.'
    },
    tiendas: {
      titulo: 'Nuestras tiendas',
      texto: 'Tlaquepaque Centro, en los Locales 10 y 11 frente al Parián, y Las Huertas, en Calle Capulín 209. Lunes a sábado de 10:00 a.m. a 8:00 p.m. y domingo de 10:00 a.m. a 6:00 p.m.',
      mensaje: 'Hola Rijcell, ¿qué tienda me queda más cerca?'
    }
  },


  /* ----- [NUEVO] Aviso de bienvenida "¿Qué estás buscando?" -----
     Tarjeta pequeña que aparece una sola vez al abrir la página principal.
     activa:          true = se muestra · false = no se muestra nunca
     retrasoSegundos: cuánto espera antes de aparecer (para no interrumpir)
     version:         súbela (1, 2, 3…) si cambias las opciones y quieres que
                      la vean otra vez quienes ya la cerraron
     opciones:        botones rápidos. Cada uno lleva:
                        texto:  lo que dice el botón
                        detalle: línea pequeña debajo (opcional)
                        enlace: a dónde lleva (sección '#cotiza', página 'catalogo.html')
                                o 'whatsapp' para abrir WhatsApp con "mensaje"
                        icono:  dibujo del ícono (trazo SVG, igual que en servicios)
     Para agregar una opción, copia un bloque { ... } y cambia sus datos. */
  bienvenida: {
    activa: true,
    retrasoSegundos: 2,
    // [NUEVO] Cada cuándo aparece:
    //   'visita'  = una vez cada que alguien abre el sitio (recomendado)
    //   'siempre' = cada vez que se carga la página principal
    //   'una-vez' = solo la primera vez; si la cierran, no vuelve a salir
    mostrar: 'visita',
    version: 1,
    titulo: '¿Qué estás buscando?',
    opciones: [
      {
        texto: 'Reparar mi celular',
        detalle: 'Cotiza gratis',
        enlace: '#cotiza',
        icono: 'M7 2h10a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zM10 8l3 3-2 2 3 3'
      },
      {
        texto: 'Un celular nuevo',
        detalle: 'iPhone y más marcas',
        enlace: '#celulares',
        icono: 'M8 2h8a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zM11 18h2'
      },
      {
        texto: 'Un seminuevo',
        detalle: 'Desde $3,999',
        enlace: '#seminuevos',
        icono: 'M20 12a8 8 0 1 1-2.3-5.6M20 4v5h-5'
      },
      {
        texto: 'Accesorios',
        detalle: 'Fundas, micas y más',
        enlace: 'catalogo.html',
        icono: 'M4 14v-2a8 8 0 0 1 16 0v2M4 14h3v6H5a1 1 0 0 1-1-1zM20 14h-3v6h2a1 1 0 0 0 1-1z'
      },
      // [NUEVO] Lleva al formulario para vender o cambiar el iPhone
      {
        texto: 'Vender mi iPhone',
        detalle: 'Te hacemos una oferta',
        enlace: '#vender',
        icono: 'M12 2v20M17 6H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6'
      }
    ],
    // Buscador de la tarjeta: lleva al catálogo con lo que se escribió.
    buscador: 'Buscar en el catálogo…'
  },


  /* ----- [NUEVO] Filtro de palabras del buscador del catálogo -----
     Si lo que se escribe contiene alguna de estas palabras, el buscador no
     la repite en pantalla ni la manda en el mensaje de WhatsApp.
     Funciona aunque se escriba con mayúsculas, acentos, letras repetidas
     o números en lugar de letras (ej. "p3nd3jo", "veeerga").
     Se compara el INICIO de cada palabra: 'pendej' detecta "pendejo",
     "pendejada", etc., sin afectar palabras normales como "computadora".
     Para agregar una palabra, escríbela en minúsculas y sin acentos.
     No agregues palabras que también sean productos (ej. "cristal", por la
     mica de cristal templado), porque esos productos ya no se encontrarían. */
  filtroBusqueda: {
    largoMaximo: 60, // Máximo de letras que se pueden escribir en el buscador
    palabras: [
      // Groserías comunes
      'pendej', 'ching', 'verg', 'culer', 'cabron', 'puto', 'puta', 'putit', 'pinche',
      'mamon', 'mamad', 'ojete', 'joto', 'maricon', 'marica', 'mierd', 'cagad', 'pedorr',
      'idiot', 'imbecil', 'estupid', 'naco', 'zorra', 'perra', 'baboso', 'menso',
      // Contenido sexual
      'sexo', 'sexual', 'sexy', 'porno', 'porn', 'xxx', 'desnud', 'encuer', 'tetas', 'teta',
      'nalga', 'pene', 'vagina', 'panocha', 'pito', 'pucha', 'coger', 'cogid', 'follar',
      'orgasm', 'masturb', 'erotic', 'prostitut', 'escort', 'onlyfans', 'nude', 'nudes',
      // Inglés
      'fuck', 'shit', 'bitch', 'dick', 'pussy', 'cock', 'asshole', 'whore', 'slut',
      // Drogas y mal uso
      'droga', 'mota', 'marihuana', 'cocaina', 'perico', 'pistola'
    ]
  },


  /* ----- [NUEVO] Formulario "¿Quieres vender o cambiar tu iPhone?" -----
     Las preguntas se dibujan solas en la página principal (sección #vender)
     y las respuestas llegan ordenadas al WhatsApp de la tienda.

     modelos: lista del menú "Modelo". Para agregar uno nuevo (ej. iPhone 19),
              escríbelo al final.
     preguntas: cada bloque { ... } es una pregunta. Sus partes:
       id:          nombre interno, sin espacios ni acentos
       etiqueta:    lo que se lee en la página
       enMensaje:   cómo aparece en el mensaje de WhatsApp
       tipo:        'opciones' = botones, se elige uno
                    'varias'   = botones, se pueden elegir varios
                    'modelos'  = menú con la lista de modelos de arriba
                    'numero'   = número (ej. % de batería)
                    'texto'    = texto libre
       opciones:    botones para elegir (en 'opciones' y 'varias')
       unica:       en 'varias', la opción que quita las demás (ej. 'Nada')
       ayuda:       texto pequeño debajo de la pregunta (opcional)
       obligatoria: true = no se puede enviar sin contestarla
     Para agregar, quitar o reordenar preguntas, mueve los bloques. */
  ventaIphone: {
    modelos: [
      'iPhone X', 'iPhone XR', 'iPhone XS', 'iPhone XS Max',
      'iPhone 11', 'iPhone 11 Pro', 'iPhone 11 Pro Max', 'iPhone SE (2.ª generación)',
      'iPhone 12 mini', 'iPhone 12', 'iPhone 12 Pro', 'iPhone 12 Pro Max',
      'iPhone 13 mini', 'iPhone 13', 'iPhone 13 Pro', 'iPhone 13 Pro Max', 'iPhone SE (3.ª generación)',
      'iPhone 14', 'iPhone 14 Plus', 'iPhone 14 Pro', 'iPhone 14 Pro Max',
      'iPhone 15', 'iPhone 15 Plus', 'iPhone 15 Pro', 'iPhone 15 Pro Max',
      'iPhone 16', 'iPhone 16 Plus', 'iPhone 16 Pro', 'iPhone 16 Pro Max', 'iPhone 16e',
      'iPhone 17', 'iPhone Air', 'iPhone 17 Pro', 'iPhone 17 Pro Max',
      'iPhone 18 Pro', 'iPhone 18 Pro Max'
    ],
    preguntas: [
      {
        id: 'accion', etiqueta: '¿Qué quieres hacer?', enMensaje: 'Quiero',
        tipo: 'opciones', opciones: ['Venderlo', 'Cambiarlo por otro'], obligatoria: true
      },
      {
        id: 'modelo', etiqueta: 'Modelo', enMensaje: 'Modelo',
        tipo: 'modelos', obligatoria: true
      },
      {
        id: 'capacidad', etiqueta: 'Capacidad', enMensaje: 'Capacidad',
        tipo: 'opciones', opciones: ['64 GB', '128 GB', '256 GB', '512 GB', '1 TB'], obligatoria: true
      },
      {
        id: 'bateria', etiqueta: 'Estado de la batería (%)', enMensaje: 'Batería',
        tipo: 'numero', ayuda: 'Lo ves en Ajustes › Batería › Estado de la batería.'
      },
      {
        id: 'liberado', etiqueta: '¿Está liberado de fábrica?', enMensaje: 'Liberado de fábrica',
        tipo: 'opciones', opciones: ['Sí', 'No', 'No sé'], obligatoria: true
      },
      {
        id: 'icloud', etiqueta: '¿Puedes cerrar tu cuenta de iCloud?', enMensaje: 'iCloud',
        tipo: 'opciones', opciones: ['Sí, la puedo cerrar', 'No'], obligatoria: true,
        ayuda: 'Para comprar un iPhone necesitamos que no tenga tu cuenta.'
      },
      {
        id: 'estado', etiqueta: '¿Cómo está la pantalla y el cuerpo?', enMensaje: 'Estado',
        tipo: 'opciones', opciones: ['Como nuevo', 'Detalles leves', 'Golpes o estrellado'], obligatoria: true
      },
      {
        id: 'cambios', etiqueta: '¿Le han cambiado alguna pieza?', enMensaje: 'Piezas cambiadas',
        tipo: 'varias', opciones: ['Pila', 'Pantalla', 'Centro de carga', 'Cámara', 'Nada'], unica: 'Nada'
      },
      {
        id: 'faceid', etiqueta: '¿Funciona Face ID o Touch ID?', enMensaje: 'Face ID / Touch ID',
        tipo: 'opciones', opciones: ['Sí', 'No']
      },
      {
        id: 'caja', etiqueta: '¿Tienes la caja?', enMensaje: 'Caja',
        tipo: 'opciones', opciones: ['Sí', 'No']
      },
      {
        id: 'nombre', etiqueta: 'Tu nombre (opcional)', enMensaje: 'Nombre',
        tipo: 'texto'
      }
    ]
  }
};
