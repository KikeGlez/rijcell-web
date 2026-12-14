/* =========================================================================
   RIJCELL · Funcionamiento del sitio
   -------------------------------------------------------------------------
   Este archivo no tiene texto para editar: el contenido está en js/datos.js.

   Índice:
     1. Herramientas generales
     2. Medición con Google Analytics (opcional, con permiso de cookies)
     3. Contenido generado desde datos.js (servicios, tiendas, preguntas, accesorios)
     4. Enlaces de WhatsApp
     5. Logo animado del encabezado
     6. Modo oscuro
     7. Carrusel de accesorios
     8. Ventanas emergentes ("+" y aviso de privacidad)
     9. Formulario de cotización
    10. [NUEVO] Aviso de "No hacemos envíos"
    11. [NUEVO] Catálogo de productos (solo en catalogo.html)
    12. [NUEVO] Menú en celular (botón ☰)
    13. [NUEVO] Aviso de bienvenida "¿Qué estás buscando?" (solo en index.html)
    14. [NUEVO] Formulario "¿Quieres vender o cambiar tu iPhone?" (solo en index.html)

   [AJUSTE] Este mismo archivo ahora se usa en index.html y en catalogo.html.
   Cada bloque revisa primero si su sección existe en la página
   ("if (elemento)") para no fallar en la página que no la tiene.
   ========================================================================= */

(() => {
  'use strict';

  const root = document.documentElement;


  /* =======================================================================
     1. HERRAMIENTAS GENERALES
     ======================================================================= */

  // Convierte texto en texto seguro para insertarlo en HTML.
  const escapeHtml = (text) =>
    String(text).replace(/[&<>"']/g, (char) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[char]));

  // Arma el enlace de WhatsApp con un mensaje ya escrito.
  const whatsappUrl = (message) =>
    `https://wa.me/${RIJCELL.whatsapp}?text=${encodeURIComponent(message)}`;

  // Lee y guarda preferencias del visitante (modo oscuro, cookies).
  // Algunos navegadores bloquean el almacenamiento; por eso el try/catch.
  const storage = {
    get(key) { try { return localStorage.getItem(key); } catch (e) { return null; } },
    set(key, value) { try { localStorage.setItem(key, value); } catch (e) { /* sin almacenamiento */ } }
  };

  // Abre y cierra ventanas <dialog> con respaldo para navegadores antiguos.
  const openDialog = (dialog) => {
    try { dialog.showModal(); } catch (e) { dialog.setAttribute('open', ''); }
  };
  const closeDialog = (dialog) => {
    if (dialog.close) dialog.close(); else dialog.removeAttribute('open');
  };

  // [NUEVO] Busca un elemento por su id (devuelve null si no existe en esta página).
  const byId = (id) => document.getElementById(id);

  // [NUEVO] Filtro de palabras del buscador (lista en datos.js → filtroBusqueda).
  // Devuelve true si el texto tiene groserías, contenido sexual o de mal uso.
  // Antes de comparar: minúsculas, sin acentos y números cambiados por letras
  // ("p3nd3jo" → "pendejo"). También se compara sin letras repetidas
  // ("veeerga" → "verga"). Solo se revisa el INICIO de cada palabra, para no
  // bloquear palabras normales que contengan otra adentro ("computadora").
  const LEET = { 0: 'o', 1: 'i', 3: 'e', 4: 'a', 5: 's', 7: 't', '@': 'a', $: 's' };
  const cleanForCheck = (text) => String(text)
    .toLowerCase()
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/[013457@$]/g, (c) => LEET[c]);
  const squeeze = (word) => word.replace(/(.)\1+/g, '$1'); // "veeerga" → "verga"
  const blockedRoots = ((RIJCELL.filtroBusqueda && RIJCELL.filtroBusqueda.palabras) || [])
    .map(cleanForCheck);

  const hasBlockedWord = (text) => {
    const words = cleanForCheck(text).split(/[^a-z]+/).filter(Boolean);
    return words.some((word) => blockedRoots.some((root) =>
      word.startsWith(root) ||
      // Sin letras repetidas (solo si la raíz no queda demasiado corta, ej. "xxx")
      (squeeze(root).length >= 3 && squeeze(word).startsWith(squeeze(root)))
    ));
  };


  /* =======================================================================
     2. GOOGLE ANALYTICS
     Solo se carga si hay un ID en datos.js y el visitante acepta cookies.
     Eventos que se miden (aparecen en Analytics con estos nombres):
       whatsapp_*            clic en cualquier botón de WhatsApp
       cta_*                 clic en botones de "Cotiza" y similares
       como_llegar           clic en "Cómo llegar" de una tienda
       cotizacion_enviada    formulario de cotización enviado
       mas_info              clic en un botón "+"
       logo_click            clic en el logo
       modo_dark / modo_light cambio de modo
       [NUEVO] whatsapp_producto    "Cotizar por WhatsApp" de un producto del catálogo
       [NUEVO] ver_especificaciones "Ver especificaciones" de un producto
       [NUEVO] filtro_catalogo      uso de los filtros del catálogo
     ======================================================================= */

  // Envía un evento a Analytics (si está activo).
  const track = (eventName, params = {}) => {
    try { if (window.gtag) window.gtag('event', eventName, params); } catch (e) { /* sin Analytics */ }
  };

  const loadAnalytics = () => {
    const id = RIJCELL.googleAnalyticsId;
    if (!id || window.gtag) return;
    const script = document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`;
    document.head.appendChild(script);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', id);
  };

  const cookieBanner = byId('cookie');
  const COOKIE_KEY = 'rijcell-cookies'; // 'si' o 'no'

  if (cookieBanner) { // [AJUSTE] solo si la página tiene el aviso de cookies
    if (RIJCELL.googleAnalyticsId) {
      const consent = storage.get(COOKIE_KEY);
      if (consent === 'si') loadAnalytics();
      else if (consent !== 'no') cookieBanner.classList.add('is-visible');
    }

    byId('cookie-yes').addEventListener('click', () => {
      storage.set(COOKIE_KEY, 'si');
      cookieBanner.classList.remove('is-visible');
      loadAnalytics();
    });
    byId('cookie-no').addEventListener('click', () => {
      storage.set(COOKIE_KEY, 'no');
      cookieBanner.classList.remove('is-visible');
    });
  }

  // Cualquier elemento con data-ev="nombre" envía ese evento al tocarlo.
  document.addEventListener('click', (event) => {
    const el = event.target.closest('[data-ev]');
    if (el) track(el.dataset.ev, { link_url: el.href || '' });
  });


  /* =======================================================================
     3. CONTENIDO GENERADO DESDE datos.js
     ======================================================================= */

  // --- Servicios de reparación ---
  const serviceIcon = (path) =>
    `<span class="icon"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${escapeHtml(path)}"/></svg></span>`;

  const servicesEl = byId('services');
  if (servicesEl) { // [AJUSTE] solo en la página principal
    servicesEl.innerHTML = RIJCELL.servicios.map((s) => {
      const name = s.titulo.replace(/[¿?]/g, '');
      // [AJUSTE] El botón ahora dice "Cotizar por WhatsApp" (antes "Cotizar").
      // [AJUSTE] En celular se oculta "por WhatsApp" (.more-extra) para que quepa en 2 columnas.
      return `
        <div class="card">
          ${serviceIcon(s.icono)}
          <h3>${escapeHtml(s.titulo)}</h3>
          <p>${escapeHtml(s.descripcion)}</p>
          <a class="more wa" href="#" data-msg="Hola Rijcell, quiero cotizar: ${escapeHtml(name)}." data-ev="whatsapp_servicio">Cotizar<span class="more-extra"> por WhatsApp</span> ›</a>
        </div>`;
    }).join('');
  }

  // --- Tiendas (con mapa ilustrado decorativo) ---
  const storeMap = `
    <svg viewBox="0 0 360 170" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <rect width="360" height="170" fill="var(--soft)"/>
      <g stroke="var(--line)" stroke-width="10" fill="none">
        <path d="M-10 120 L380 60"/><path d="M80 -10 L130 190"/><path d="M240 -10 L210 190"/>
      </g>
      <g stroke="var(--line)" stroke-width="4" fill="none">
        <path d="M-10 30 L380 150"/><path d="M300 -10 L340 190"/>
      </g>
      <g transform="translate(180 84)">
        <circle r="26" fill="var(--red)" opacity=".15"/>
        <path d="M0 12 C-12 -2 -14 -8 -14 -14 a14 14 0 0 1 28 0 c0 6 -2 12 -14 26z" fill="var(--red)" transform="translate(0 -10)"/>
        <circle cy="-24" r="5" fill="#fff"/>
      </g>
    </svg>`;

  const storesEl = byId('stores');
  if (storesEl) { // [AJUSTE] solo si la página tiene la sección de tiendas
    storesEl.innerHTML = RIJCELL.tiendas.map((t) => `
      <article class="store">
        <div class="store-map">${storeMap}</div>
        <div class="store-body">
          <h3>${escapeHtml(t.nombre)}</h3>
          <p class="mute">${escapeHtml(t.direccion)}</p>
          <p class="mute small">${escapeHtml(t.horario)}</p>
          <a class="btn" href="${escapeHtml(t.comoLlegar)}" data-ev="como_llegar">Cómo llegar</a>
        </div>
      </article>`).join('');
  }

  // --- Preguntas frecuentes ---
  const faqsEl = byId('faqs');
  if (faqsEl) { // [AJUSTE] solo en la página principal
    faqsEl.innerHTML = RIJCELL.preguntas.map((q) => `
      <details>
        <summary>${escapeHtml(q.pregunta)}</summary>
        <p>${escapeHtml(q.respuesta)}</p>
      </details>`).join('');
  }

  // --- Accesorios (tarjetas del carrusel) ---
  const carousel = byId('carousel');
  if (carousel) { // [AJUSTE] solo en la página principal
    carousel.innerHTML = RIJCELL.accesorios.map((a) => {
      const picture = a.foto
        ? `<img class="photo" src="${escapeHtml(a.foto)}" alt="${escapeHtml(a.titulo)}" loading="lazy">`
        : `<div class="photo">Foto de ${escapeHtml(a.titulo.toLowerCase())}</div>`;
      return `
        <article class="carousel-card">
          <h3>${escapeHtml(a.titulo)}</h3>
          <p>${escapeHtml(a.descripcion)}</p>
          ${picture}
          <a class="plus wa" href="#" data-msg="Hola Rijcell, me interesan: ${escapeHtml(a.titulo)}." data-ev="whatsapp_accesorio" aria-label="Preguntar por ${escapeHtml(a.titulo)}">+</a>
        </article>`;
    }).join('');
  }


  /* =======================================================================
     4. ENLACES DE WHATSAPP
     Todo elemento con la clase "wa" abre WhatsApp con el mensaje de su
     atributo data-msg. Así se sabe desde qué parte de la página escribió
     el cliente.
     ======================================================================= */
  document.querySelectorAll('.wa').forEach((link) => {
    link.href = whatsappUrl(link.dataset.msg || 'Hola Rijcell');
  });

  // Todos los enlaces a otros sitios se abren en una pestaña nueva.
  document.querySelectorAll('a[href^="https://"]').forEach((link) => {
    link.target = '_blank';
    link.rel = 'noopener';
  });


  /* =======================================================================
     5. LOGO ANIMADO DEL ENCABEZADO
     - Al abrir la página se reproduce la animación una vez (unos 4.5 s)
       y después queda el logo normal.
     - Al tocar el logo se repite la animación y la página sube al inicio
       (eso último lo hace el enlace href="#inicio").
     - Si el visitante tiene desactivadas las animaciones en su sistema,
       se muestra directo el logo normal.
     ======================================================================= */
  const logoWrap = byId('logo-wrap');
  const logoAnim = byId('logo-anim');
  const LOGO_ANIM_MS = 4500;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let logoTimer = 0;

  const stopLogo = () => {
    clearTimeout(logoTimer);
    if (logoWrap) logoWrap.classList.remove('is-playing');
  };

  const playLogo = () => {
    if (reduceMotion || !logoWrap || !logoAnim) return;
    stopLogo();
    // Versión con letras negras (modo claro) o blancas (modo oscuro).
    const version = root.dataset.mode === 'dark' ? 'oscuro' : 'claro';
    logoAnim.onload = () => {
      logoWrap.classList.add('is-playing');
      logoTimer = setTimeout(stopLogo, LOGO_ANIM_MS);
    };
    // El parámetro ?r= obliga al navegador a reiniciar la animación.
    logoAnim.src = `img/logo-anim-${version}.webp?r=${Date.now()}`;
  };

  const brandLink = byId('brand');
  if (brandLink) {
    brandLink.addEventListener('click', () => {
      playLogo();
      track('logo_click');
    });
  }


  /* =======================================================================
     6. MODO OSCURO
     El sitio abre siempre en modo claro (como la marca). El botón de la
     luna cambia a modo oscuro y se recuerda la elección del visitante.
     ======================================================================= */
  const modeButton = byId('mode-toggle');
  const MODE_KEY = 'rijcell-modo'; // 'dark' o 'light'

  const setMode = (mode) => {
    root.dataset.mode = mode;
    if (!modeButton) return;
    const isDark = mode === 'dark';
    modeButton.setAttribute('aria-pressed', String(isDark));
    modeButton.setAttribute('aria-label', isDark ? 'Activar modo claro' : 'Activar modo oscuro');
  };

  setMode(storage.get(MODE_KEY) === 'dark' ? 'dark' : 'light');
  playLogo(); // Se llama después de fijar el modo para usar la versión correcta.

  if (modeButton) {
    modeButton.addEventListener('click', () => {
      const next = root.dataset.mode === 'dark' ? 'light' : 'dark';
      root.classList.add('is-switching');            // activa la transición suave
      setMode(next);
      stopLogo();                                    // muestra el logo normal del nuevo modo
      setTimeout(() => root.classList.remove('is-switching'), 400);
      storage.set(MODE_KEY, next);
      track(`modo_${next}`);
    });
  }


  /* =======================================================================
     7. CARRUSEL DE ACCESORIOS
     Se mueve con las flechas, deslizando el dedo o con el teclado.
     ======================================================================= */
  if (carousel) { // [AJUSTE] solo en la página principal
    const scrollCarousel = (direction) => {
      const card = carousel.querySelector('.carousel-card');
      if (!card) return;
      carousel.scrollBy({ left: direction * (card.offsetWidth + 16), behavior: 'smooth' });
    };

    byId('carousel-prev').addEventListener('click', () => scrollCarousel(-1));
    byId('carousel-next').addEventListener('click', () => scrollCarousel(1));
    carousel.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowRight') { event.preventDefault(); scrollCarousel(1); }
      if (event.key === 'ArrowLeft') { event.preventDefault(); scrollCarousel(-1); }
    });
  }


  /* =======================================================================
     8. VENTANAS EMERGENTES
     ======================================================================= */

  // --- Botones "+" de "Solo en Rijcell" ---
  const moreDialog = byId('more');
  if (moreDialog) { // [AJUSTE] solo en la página principal
    const moreTitle = byId('more-title');
    const moreText = byId('more-text');
    const moreCta = byId('more-cta');

    document.querySelectorAll('[data-more]').forEach((button) => {
      button.addEventListener('click', () => {
        const info = RIJCELL.masInformacion[button.dataset.more];
        if (!info) return;
        moreTitle.textContent = info.titulo;
        moreText.textContent = info.texto;
        moreCta.href = whatsappUrl(info.mensaje);
        openDialog(moreDialog);
        track('mas_info', { tema: info.titulo });
      });
    });
  }

  // --- Aviso de privacidad ---
  const privacyDialog = byId('privacy');
  if (privacyDialog) {
    document.querySelectorAll('[data-open="privacy"]').forEach((button) => {
      button.addEventListener('click', () => openDialog(privacyDialog));
    });
  }

  // Botones "Cerrar" / "Entendido" de cualquier ventana.
  document.querySelectorAll('dialog [data-close]').forEach((button) => {
    button.addEventListener('click', () => closeDialog(button.closest('dialog')));
  });


  /* =======================================================================
     9. FORMULARIO DE COTIZACIÓN
     No envía datos a ningún servidor: arma un mensaje y abre WhatsApp
     para que el cliente lo mande directo a la tienda.
     ======================================================================= */
  const form = byId('quote-form');
  if (form) { // [AJUSTE] solo en la página principal
    const formError = byId('quote-error');
    const formDone = byId('quote-done');
    const fieldValue = (id) => byId(id).value.trim();

    form.addEventListener('submit', (event) => {
      event.preventDefault();

      // Validación: nombre, modelo y aceptar el aviso de privacidad.
      if (!fieldValue('q-name') || !fieldValue('q-model')) {
        formError.textContent = 'Escribe tu nombre y el modelo de tu celular.';
        return;
      }
      if (!byId('q-privacy').checked) {
        formError.textContent = 'Acepta el aviso de privacidad para continuar.';
        return;
      }
      formError.textContent = '';

      // Mensaje que llegará al WhatsApp de la tienda.
      const lines = [
        'Hola Rijcell, quiero cotizar una reparación.',
        `Nombre: ${fieldValue('q-name')}`,
        `Celular: ${fieldValue('q-model')}`,
        `Falla: ${fieldValue('q-issue')}`,
        `Tienda: ${fieldValue('q-store')}`
      ];
      if (fieldValue('q-details')) lines.push(`Detalles: ${fieldValue('q-details')}`);
      const url = whatsappUrl(lines.join('\n'));

      track('cotizacion_enviada', { falla: fieldValue('q-issue'), tienda: fieldValue('q-store') });

      // Botón de respaldo por si el navegador no abre WhatsApp solo.
      formDone.innerHTML = `Tu mensaje está listo. <a class="btn" href="${escapeHtml(url)}" target="_blank" rel="noopener">Abrir WhatsApp y enviar</a>`;
      formDone.classList.add('is-visible');

      try { window.open(url, '_blank', 'noopener'); } catch (e) { /* se usa el botón de respaldo */ }
    });
  }


  /* =======================================================================
     10. [NUEVO] AVISO DE "NO HACEMOS ENVÍOS"
     Todo elemento con data-aviso="corto" o data-aviso="completo" recibe
     el texto que está en datos.js → avisoEnvios. Así el aviso se cambia
     en un solo lugar y se actualiza en toda la página.
     ======================================================================= */
  if (RIJCELL.avisoEnvios) {
    document.querySelectorAll('[data-aviso]').forEach((el) => {
      const text = RIJCELL.avisoEnvios[el.dataset.aviso];
      if (text) el.textContent = text;
    });
  }


  /* =======================================================================
     11. [NUEVO] CATÁLOGO DE PRODUCTOS (solo en catalogo.html)
     Lee los productos de js/productos.js y arma:
       - los filtros por categoría y por marca, y el buscador
       - una tarjeta por producto, con foto, datos clave, colores,
         botón "Cotizar por WhatsApp" y botón "Ver especificaciones"
     El mensaje de WhatsApp incluye el nombre, el modelo y el color elegido.
     ======================================================================= */
  const catalogGrid = byId('catalog-grid');

  if (catalogGrid && typeof RIJCELL_PRODUCTOS !== 'undefined') {
    const ALL = 'Todos';
    const filters = { categoria: ALL, marca: ALL, texto: '' }; // Filtros activos

    const categoryBox = byId('filter-category');
    const brandBox = byId('filter-brand');
    const searchInput = byId('catalog-search');
    const countEl = byId('catalog-count');
    const emptyEl = byId('catalog-empty');
    // [NUEVO] Partes del aviso "sin resultados" que cambian según lo que se buscó.
    const emptyTitle = byId('empty-title');
    const emptyCta = byId('empty-cta');
    const detailDialog = byId('product-detail');

    // Color elegido en cada tarjeta (id del producto → índice del color).
    const chosenColor = {};

    // Texto que se escribe solo en WhatsApp para un producto.
    const productMessage = (p) => {
      const color = p.colores && p.colores[chosenColor[p.id] || 0];
      const model = p.modelo ? ` (${p.modelo})` : '';
      const colorText = color ? `, color ${color.nombre}` : '';
      return `Hola Rijcell, quiero cotizar: ${p.nombre}${model}${colorText}. ¿Qué precio tiene y en qué tienda lo encuentro?`;
    };

    // Busca sin importar mayúsculas ni acentos ("audifonos" encuentra "Audífonos").
    const normalize = (text) =>
      String(text).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');

    // --- Botones de filtro (píldoras) ---
    const chip = (group, value, active) =>
      `<button type="button" class="chip${active ? ' is-active' : ''}" data-group="${group}" data-value="${escapeHtml(value)}" aria-pressed="${active}">${escapeHtml(value)}</button>`;

    // [AJUSTE] Solo marcas escritas: los productos sin marca no crean un filtro vacío.
    const brands = [...new Set(RIJCELL_PRODUCTOS.map((p) => p.marca).filter(Boolean))].sort();

    const renderFilters = () => {
      categoryBox.innerHTML = [ALL, ...RIJCELL_CATEGORIAS]
        .map((c) => chip('categoria', c, filters.categoria === c)).join('');
      brandBox.innerHTML = [ALL, ...brands]
        .map((b) => chip('marca', b, filters.marca === b)).join('');
    };

    // --- Tarjeta de un producto ---
    // [AJUSTE] Si el producto no tiene marca, en su lugar se muestra la categoría.
    const productCard = (p) => {
      const colorIndex = chosenColor[p.id] || 0;
      const color = p.colores && p.colores[colorIndex];
      const photo = (color && color.foto) || p.foto;

      const swatches = p.colores ? `
        <div class="product-colors">
          <p class="product-color-name">Color: <b>${escapeHtml(color.nombre)}</b></p>
          <div class="swatches" role="group" aria-label="Colores disponibles">
            ${p.colores.map((c, i) => `
              <button type="button" class="swatch${i === colorIndex ? ' is-active' : ''}" style="--swatch:${escapeHtml(c.muestra)}"
                data-product="${escapeHtml(p.id)}" data-color="${i}" aria-label="${escapeHtml(c.nombre)}" aria-pressed="${i === colorIndex}" title="${escapeHtml(c.nombre)}"></button>`).join('')}
          </div>
        </div>` : '';

      return `
        <article class="product-card" id="producto-${escapeHtml(p.id)}">
          <div class="product-photo">
            ${p.nuevo ? '<span class="tag">Nuevo</span>' : ''}
            <img src="${escapeHtml(photo)}" alt="${escapeHtml(p.nombre)}${color ? ' color ' + escapeHtml(color.nombre) : ''}" width="800" height="800" loading="lazy">
          </div>
          <div class="product-body">
            <p class="product-brand">${escapeHtml(p.marca || p.categoria)}${p.modelo ? ' · ' + escapeHtml(p.modelo) : ''}</p>
            <h3>${escapeHtml(p.nombre)}</h3>
            <p class="product-summary">${escapeHtml(p.resumen)}</p>
            <ul class="product-highlights">
              ${p.destacados.map((d) => `<li>${escapeHtml(d)}</li>`).join('')}
            </ul>
            ${swatches}
            <div class="product-actions">
              <a class="btn" href="${escapeHtml(whatsappUrl(productMessage(p)))}" target="_blank" rel="noopener" data-ev="whatsapp_producto">Cotizar por WhatsApp</a>
              <button type="button" class="btn ghost" data-detail="${escapeHtml(p.id)}">Ver especificaciones ›</button>
            </div>
            <p class="product-shipping">${escapeHtml(RIJCELL.avisoEnvios ? RIJCELL.avisoEnvios.corto : 'Solo venta en tienda.')}</p>
          </div>
        </article>`;
    };

    // --- Pintar la lista según los filtros ---
    const renderCatalog = () => {
      // [NUEVO] Si lo escrito tiene palabras bloqueadas, no se busca ni se repite.
      const blocked = hasBlockedWord(filters.texto);
      const query = normalize(filters.texto);
      const list = blocked ? [] : RIJCELL_PRODUCTOS.filter((p) =>
        (filters.categoria === ALL || p.categoria === filters.categoria) &&
        (filters.marca === ALL || p.marca === filters.marca) &&
        (!query || normalize(`${p.nombre} ${p.modelo} ${p.marca} ${p.categoria} ${p.resumen}`).includes(query))
      );

      catalogGrid.innerHTML = list.map(productCard).join('');
      countEl.textContent = list.length === 1 ? '1 producto' : `${list.length} productos`;
      emptyEl.hidden = list.length > 0;
      if (!list.length) updateEmptyMessage(blocked);
    };

    // [NUEVO] Cuando no hay resultados, prepara el título y el botón de WhatsApp
    // con lo que la persona buscó, para que solo tenga que tocar "Enviar".
    //   · Con texto en el buscador:  "Hola Rijcell, busco: funda para Xiaomi. ¿Lo tienen?"
    //   · Solo con filtros:          "Hola Rijcell, busco: Fundas de Apple. ¿Lo tienen?"
    //   · Con palabras bloqueadas:   mensaje general, sin repetir lo escrito.
    const updateEmptyMessage = (blocked) => {
      const text = blocked ? '' : filters.texto.trim();
      const parts = [];
      if (filters.categoria !== ALL) parts.push(filters.categoria);
      if (filters.marca !== ALL) parts.push(`de ${filters.marca}`);
      const wanted = text || parts.join(' ') || 'un producto';

      emptyTitle.textContent = blocked
        ? 'Busca un producto, por ejemplo: funda, cargador o audífonos.'
        : text
          ? `¿Buscas "${text}"? Pregúntanos, puede estar en tienda.`
          : '¿No lo encontraste? Puede estar en tienda.';
      emptyCta.textContent = text ? `Preguntar por "${text}"` : 'Pregúntanos por WhatsApp';
      emptyCta.href = whatsappUrl(`Hola Rijcell, busco: ${wanted}. ¿Lo tienen y en qué tienda?`);
    };

    // --- Eventos ---
    // Clic en un filtro de categoría o marca.
    document.querySelectorAll('.filter-chips').forEach((box) => {
      box.addEventListener('click', (event) => {
        const button = event.target.closest('.chip');
        if (!button) return;
        filters[button.dataset.group] = button.dataset.value;
        renderFilters();
        renderCatalog();
        track('filtro_catalogo', { [button.dataset.group]: button.dataset.value });
      });
    });

    // Escribir en el buscador.
    searchInput.addEventListener('input', () => {
      filters.texto = searchInput.value;
      renderCatalog();
    });

    // Dentro de las tarjetas: elegir color o abrir especificaciones.
    catalogGrid.addEventListener('click', (event) => {
      const swatch = event.target.closest('.swatch');
      if (swatch) {
        chosenColor[swatch.dataset.product] = Number(swatch.dataset.color);
        const product = RIJCELL_PRODUCTOS.find((p) => p.id === swatch.dataset.product);
        const oldCard = byId(`producto-${product.id}`);
        oldCard.outerHTML = productCard(product); // Vuelve a pintar solo esa tarjeta
        return;
      }

      const detailButton = event.target.closest('[data-detail]');
      if (detailButton) {
        const product = RIJCELL_PRODUCTOS.find((p) => p.id === detailButton.dataset.detail);
        byId('detail-title').textContent = product.nombre;
        byId('detail-model').textContent = `${product.marca || product.categoria}${product.modelo ? ' · Modelo ' + product.modelo : ''}`;
        byId('detail-specs').innerHTML = product.especificaciones.map((s) => `<li>${escapeHtml(s)}</li>`).join('');
        byId('detail-cta').href = whatsappUrl(productMessage(product));
        openDialog(detailDialog);
        track('ver_especificaciones', { producto: product.nombre });
      }
    });

    // [NUEVO] Largo máximo del buscador (datos.js → filtroBusqueda.largoMaximo).
    if (RIJCELL.filtroBusqueda) searchInput.maxLength = RIJCELL.filtroBusqueda.largoMaximo;

    // [NUEVO] Si se llega desde el aviso de bienvenida con ?q=texto,
    // el buscador ya aparece con ese texto.
    const initialQuery = new URLSearchParams(location.search).get('q');
    if (initialQuery) {
      searchInput.value = initialQuery.slice(0, searchInput.maxLength > 0 ? searchInput.maxLength : 60);
      filters.texto = searchInput.value;
    }

    // Primera vez que se muestra la página.
    renderFilters();
    renderCatalog();
  }

  /* =======================================================================
     12. [NUEVO] MENÚ EN CELULAR (BOTÓN ☰)
     En pantallas chicas el menú se oculta y aparece el botón ☰.
     Al tocarlo se abre un panel debajo del encabezado con las secciones.
     Se cierra al elegir una sección, al tocar de nuevo el botón o con Esc.
     ======================================================================= */
  const menuToggle = byId('menu-toggle');
  const siteHeader = document.querySelector('header');
  if (menuToggle && siteHeader) {
    // Abre o cierra el menú y actualiza el texto para lectores de pantalla.
    const setMenu = (open) => {
      siteHeader.classList.toggle('is-menu-open', open);
      menuToggle.setAttribute('aria-expanded', String(open));
      menuToggle.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
    };

    menuToggle.addEventListener('click', () => {
      setMenu(!siteHeader.classList.contains('is-menu-open'));
    });

    // Al elegir una sección, el menú se cierra solo.
    byId('main-nav').addEventListener('click', (event) => {
      if (event.target.closest('a')) setMenu(false);
    });

    // La tecla Esc también lo cierra.
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') setMenu(false);
    });
  }

  /* =======================================================================
     13. [NUEVO] AVISO DE BIENVENIDA "¿QUÉ ESTÁS BUSCANDO?"
     Tarjeta pequeña con botones rápidos y un buscador. Todo su contenido
     está en datos.js → bienvenida.
     · Aparece unos segundos después de abrir la página.
       [AJUSTE] Cada cuándo sale se elige en datos.js → bienvenida.mostrar
       ('visita', 'siempre' o 'una-vez'). Antes salía una sola vez para siempre.
     · No aparece si la persona llegó a una sección específica (#cotiza, etc.).
     · Si está visible el aviso de cookies, espera a que se cierre.
     · Se cierra con la X, con Esc o al elegir una opción.
     · No bloquea la página: se puede seguir navegando con ella abierta.
     ======================================================================= */
  const welcome = byId('welcome');
  const welcomeData = RIJCELL.bienvenida;
  const WELCOME_KEY = 'rijcell-bienvenida';

  // [NUEVO] Dónde se recuerda que ya se cerró, según datos.js → bienvenida.mostrar:
  //   'visita'  → sessionStorage: se olvida al cerrar el navegador o la pestaña
  //   'una-vez' → localStorage: se recuerda para siempre (hasta subir "version")
  //   'siempre' → no se recuerda
  const welcomeMode = (welcomeData && welcomeData.mostrar) || 'visita';
  const welcomeMemory = {
    get() {
      try {
        if (welcomeMode === 'siempre') return null;
        return (welcomeMode === 'una-vez' ? localStorage : sessionStorage).getItem(WELCOME_KEY);
      } catch (e) { return null; }
    },
    set(value) {
      try {
        if (welcomeMode === 'siempre') return;
        (welcomeMode === 'una-vez' ? localStorage : sessionStorage).setItem(WELCOME_KEY, value);
      } catch (e) { /* sin almacenamiento */ }
    }
  };

  if (welcome && welcomeData && welcomeData.activa &&
      welcomeMemory.get() !== String(welcomeData.version) && !location.hash) {

    // Llena título, opciones y buscador desde datos.js.
    byId('welcome-title').textContent = welcomeData.titulo;
    byId('welcome-options').innerHTML = welcomeData.opciones.map((o) => {
      const isWhatsapp = o.enlace === 'whatsapp';
      const href = isWhatsapp ? whatsappUrl(o.mensaje || 'Hola Rijcell') : o.enlace;
      const extra = isWhatsapp ? ' target="_blank" rel="noopener"' : '';
      return `
        <a class="welcome-option" href="${escapeHtml(href)}"${extra} data-ev="bienvenida_opcion">
          ${serviceIcon(o.icono)}
          <span><b>${escapeHtml(o.texto)}</b>${o.detalle ? `<small>${escapeHtml(o.detalle)}</small>` : ''}</span>
        </a>`;
    }).join('');
    const welcomeInput = byId('welcome-input');
    welcomeInput.placeholder = welcomeData.buscador;
    if (RIJCELL.filtroBusqueda) welcomeInput.maxLength = RIJCELL.filtroBusqueda.largoMaximo;

    // Cerrar: guarda que ya la vio para no volver a mostrarla.
    const closeWelcome = () => {
      welcome.classList.remove('is-visible');
      document.body.classList.remove('welcome-open');
      welcomeMemory.set(String(welcomeData.version)); // [AJUSTE] según "mostrar"
      setTimeout(() => { welcome.hidden = true; }, 300); // Espera la animación de salida
    };
    const showWelcome = () => {
      welcome.hidden = false;
      document.body.classList.add('welcome-open');
      requestAnimationFrame(() => welcome.classList.add('is-visible'));
    };

    byId('welcome-close').addEventListener('click', closeWelcome);
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && !welcome.hidden) closeWelcome();
    });
    // Al elegir una opción también se cierra.
    welcome.addEventListener('click', (event) => {
      if (event.target.closest('.welcome-option')) closeWelcome();
    });

    // Buscador: lleva al catálogo con lo escrito (?q=). Si lo escrito tiene
    // palabras bloqueadas, abre el catálogo sin búsqueda.
    byId('welcome-search').addEventListener('submit', (event) => {
      event.preventDefault();
      const text = welcomeInput.value.trim();
      closeWelcome();
      location.href = text && !hasBlockedWord(text)
        ? `catalogo.html?q=${encodeURIComponent(text)}`
        : 'catalogo.html';
    });

    // Espera unos segundos; si el aviso de cookies está abierto, espera a que se cierre.
    setTimeout(() => {
      const banner = byId('cookie');
      if (banner && banner.classList.contains('is-visible')) {
        const watcher = new MutationObserver(() => {
          if (!banner.classList.contains('is-visible')) { watcher.disconnect(); showWelcome(); }
        });
        watcher.observe(banner, { attributes: true, attributeFilter: ['class'] });
      } else {
        showWelcome();
      }
    }, (welcomeData.retrasoSegundos || 0) * 1000);
  }

  /* =======================================================================
     14. [NUEVO] FORMULARIO "¿QUIERES VENDER O CAMBIAR TU iPHONE?"
     Dibuja las preguntas que están en datos.js → ventaIphone, guarda lo que
     se elige y, al enviar, abre WhatsApp con las respuestas ordenadas.
     Tipos de pregunta: 'opciones' (uno), 'varias' (varios), 'modelos' (menú),
     'numero' y 'texto'.
     ======================================================================= */
  const sellForm = byId('sell-form');
  const sellData = RIJCELL.ventaIphone;

  if (sellForm && sellData) {
    const answers = {};               // Respuestas elegidas: { id: 'valor' o ['a','b'] }
    const fieldId = (q) => `sell-${q.id}`;

    // --- Dibuja cada pregunta según su tipo ---
    const chipsHtml = (q) => `
      <div class="sell-chips" role="group" aria-labelledby="${fieldId(q)}-label" data-question="${escapeHtml(q.id)}">
        ${q.opciones.map((o) => `<button class="chip" type="button" aria-pressed="false" data-value="${escapeHtml(o)}">${escapeHtml(o)}</button>`).join('')}
      </div>`;

    const questionHtml = (q) => {
      const help = q.ayuda ? `<small class="sell-help">${escapeHtml(q.ayuda)}</small>` : '';
      if (q.tipo === 'opciones' || q.tipo === 'varias') {
        return `<div class="sell-question">
            <span class="sell-label" id="${fieldId(q)}-label">${escapeHtml(q.etiqueta)}</span>
            ${chipsHtml(q)}${help}
          </div>`;
      }
      let input = '';
      if (q.tipo === 'modelos') {
        input = `<select id="${fieldId(q)}" data-question="${escapeHtml(q.id)}">
            <option value="">Elige tu modelo</option>
            ${sellData.modelos.map((m) => `<option>${escapeHtml(m)}</option>`).join('')}
          </select>`;
      } else if (q.tipo === 'numero') {
        input = `<input id="${fieldId(q)}" data-question="${escapeHtml(q.id)}" type="number" inputmode="numeric" min="1" max="100" placeholder="Ej. 87">`;
      } else {
        input = `<input id="${fieldId(q)}" data-question="${escapeHtml(q.id)}" maxlength="40" autocomplete="name">`;
      }
      return `<label class="sell-question">
          <span class="sell-label" id="${fieldId(q)}-label">${escapeHtml(q.etiqueta)}</span>
          ${input}${help}
        </label>`;
    };

    byId('sell-questions').innerHTML = sellData.preguntas.map(questionHtml).join('');

    // --- Botones de opciones: se marcan y desmarcan ---
    sellForm.addEventListener('click', (event) => {
      const chip = event.target.closest('.sell-chips .chip');
      if (!chip) return;
      const group = chip.parentElement;
      const q = sellData.preguntas.find((item) => item.id === group.dataset.question);
      const chips = [...group.querySelectorAll('.chip')];
      const setPressed = (el, on) => { el.classList.toggle('is-active', on); el.setAttribute('aria-pressed', String(on)); };

      if (q.tipo === 'opciones') {
        // Se elige solo uno
        chips.forEach((el) => setPressed(el, el === chip));
        answers[q.id] = chip.dataset.value;
      } else {
        // Se eligen varios; la opción "única" (ej. "Nada") quita las demás
        const turnOn = chip.getAttribute('aria-pressed') !== 'true';
        setPressed(chip, turnOn);
        if (turnOn && q.unica) {
          chips.forEach((el) => {
            const isUnique = el.dataset.value === q.unica;
            if (el !== chip && (chip.dataset.value === q.unica || isUnique)) setPressed(el, false);
          });
        }
        answers[q.id] = chips.filter((el) => el.classList.contains('is-active')).map((el) => el.dataset.value);
      }
    });

    // --- Menú, número y texto: se guardan al escribir ---
    sellForm.addEventListener('input', (event) => {
      const id = event.target.dataset.question;
      if (id) answers[id] = event.target.value.trim();
    });

    // --- Enviar: revisa las obligatorias y abre WhatsApp ---
    const sellError = byId('sell-error');
    const sellDone = byId('sell-done');
    const hasAnswer = (value) => Array.isArray(value) ? value.length > 0 : Boolean(value);

    sellForm.addEventListener('submit', (event) => {
      event.preventDefault();

      const missing = sellData.preguntas.filter((q) => q.obligatoria && !hasAnswer(answers[q.id]));
      if (missing.length) {
        sellError.textContent = `Te falta contestar: ${missing.map((q) => q.etiqueta.replace(/[¿?]/g, '')).join(', ')}.`;
        const first = byId(`${fieldId(missing[0])}-label`);
        if (first) first.scrollIntoView({ behavior: 'smooth', block: 'center' });
        return;
      }
      sellError.textContent = '';

      // Mensaje: primera línea según lo que quiere hacer; luego cada respuesta.
      const wants = answers.accion === 'Cambiarlo por otro' ? 'cambiar' : 'vender';
      const lines = [`Hola Rijcell, quiero ${wants} mi iPhone:`];
      sellData.preguntas.forEach((q) => {
        if (q.id === 'accion') return;
        const value = answers[q.id];
        if (!hasAnswer(value)) return;
        let text = Array.isArray(value) ? value.join(', ') : value;
        if (q.tipo === 'numero') text = `${Math.min(100, Math.max(1, parseInt(text, 10) || 0))} %`;
        lines.push(`• ${q.enMensaje}: ${text}`);
      });
      lines.push('¿Cuánto me ofrecen?');
      const url = whatsappUrl(lines.join('\n'));

      track('vender_iphone_enviado', { accion: wants, modelo: answers.modelo });

      // Botón de respaldo por si el navegador no abre WhatsApp solo (igual que en Cotiza).
      sellDone.innerHTML = `Tu mensaje está listo. <a class="btn" href="${escapeHtml(url)}" target="_blank" rel="noopener">Abrir WhatsApp y enviar</a>`;
      sellDone.classList.add('is-visible');

      try { window.open(url, '_blank', 'noopener'); } catch (e) { /* se usa el botón de respaldo */ }
    });
  }
})();
