/* =========================================================================
   RIJCELL · Contenido editable del sitio
   -------------------------------------------------------------------------
   Aquí está todo el texto que cambia con frecuencia: servicios, accesorios,
   tiendas, preguntas frecuentes y las ventanas de los botones "+".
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
  }
};
