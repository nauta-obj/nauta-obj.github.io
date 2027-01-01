/* Arma la página con contenido.js y proyectos.js. Para cambiar textos o proyectos no hace falta tocar este archivo. */
(() => {
  // Vista previa: editar.html abre esta página con ?borrador y le pasa los cambios sin publicar.
  let borrador = null;
  try { if (location.search.includes('borrador') && window.opener) borrador = window.opener.BORRADOR; } catch (_) {}
  const C = borrador ? borrador.contenido : window.CONTENIDO;
  const TODOS = borrador ? borrador.proyectos : window.PROYECTOS;
  const $ = s => document.querySelector(s);

  if (!C || !TODOS) { // contenido.js o proyectos.js quedó mal escrito: al menos se ve el contacto
    $('#inicio').innerHTML = '<p class="aviso">Escribime a <a href="mailto:nauta.obj@gmail.com">nauta.obj@gmail.com</a> o por <a href="https://wa.me/5491138852115">WhatsApp</a>.</p>';
    return;
  }
  const PROYECTOS = TODOS.filter(p => !p.oculto);

  // Idioma: el que la persona eligió con el botón. Si no eligió, el primero de su navegador que sea español o inglés; si no tiene ninguno, inglés.
  // Los buscadores leen la página con un navegador en inglés: a ellos se les muestra en español, que es el idioma principal.
  let idioma = /bot|crawl|spider/i.test(navigator.userAgent) ? 'es'
    : (navigator.languages || [navigator.language || 'es']).map(l => l.slice(0, 2).toLowerCase()).find(l => l === 'es' || l === 'en') || 'en';
  try { const elegido = localStorage.getItem('nauta_lang'); if (elegido === 'es' || elegido === 'en') idioma = elegido; } catch (_) {}
  let abierto = null, esReplica = false, desmontarVisor = null;
  const elegidas = { tengo: new Set(), necesito: new Set() }; // lo marcado en el formulario

  const L = v => v == null ? '' : typeof v === 'string' ? v : (v[idioma] || v.es || '');
  const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
  const T = v => esc(L(v));
  const t = k => L(C.textos[k]);
  const ruta = r => (borrador && borrador.archivos[r]) || r;
  const R = r => esc(ruta(r));
  const lista = a => Array.isArray(a) ? a : [];

  const whatsapp = msj => `https://wa.me/${C.contacto.whatsapp.replace(/\D/g, '')}?text=${encodeURIComponent(msj)}`;
  const mail = msj => `mailto:${C.contacto.email}?subject=${encodeURIComponent('NAUTA')}&body=${encodeURIComponent(msj)}`;

  const enReplica = p => !!p.replica?.activo && !p.proximamente;
  const tarjeta = (p, replica) => {
    const dentro = `<img src="${R(p.portada || 'assets/proximamente.svg')}" alt="" width="600" height="600" loading="lazy">
      <p class="tipo">${T(p.etiqueta)}</p><h3>${T(p.titulo)}</h3><p class="resumen">${T((replica && p.replica.resumen) || p.resumen)}</p>`;
    return p.proximamente ? `<div class="trabajo">${dentro}<span class="pronto">${esc(t('trabajos_pronto'))}</span></div>`
      : `<a class="trabajo" href="#/${replica ? 'replica' : 'proyecto'}/${esc(p.id)}">${dentro}<span class="enlace">${esc(t(replica ? 'replica_ver' : 'trabajos_ver'))}</span></a>`;
  };

  /* Imágenes de a una. Flechas a los costados (o deslizar con el dedo) y vuelta completa: después de la última
     viene la primera. Para eso hay una copia de la última al principio y una de la primera al final. */
  const carrusel = (imgs, clase) => {
    const n = imgs.length, vuelta = n > 1 ? [imgs[n - 1], ...imgs, imgs[0]] : imgs;
    return `<div class="carrusel ${clase}"><div class="pista">${vuelta.map((x, i) =>
      `<button type="button" data-ampliar="${R(x.img)}" aria-label="${T(x.titulo)}"${n > 1 && (!i || i > n) ? ' tabindex="-1" aria-hidden="true"' : ''}><img src="${R(x.img)}" alt="" draggable="false"></button>`).join('')}</div>
      ${n > 1 ? '<button type="button" class="flecha izq" data-mover="-1" aria-label="←"><span>←</span></button><button type="button" class="flecha der" data-mover="1" aria-label="→"><span>→</span></button>' : ''}</div>`;
  };
  // Planos: el carrusel con número, botón de ampliar y miniaturas
  let galerias = [];
  const galeria = (imgs, titulo) => `<div class="galeria" data-galeria="${galerias.push(imgs) - 1}">
    <h2>${esc(t(titulo))}</h2><p class="leyenda" aria-live="polite"></p>
    <div class="marco">${carrusel(imgs, 'hojas')}<span class="numero"></span>
      <button type="button" class="agrandar" aria-label="${esc(t('proyecto_ampliar'))}"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 4h6v6M20 4l-7 7M10 20H4v-6M4 20l7-7"/></svg></button></div>
    ${imgs.length > 1 ? `<div class="minis">${imgs.map((x, i) => `<button type="button" data-mini="${i}" aria-label="${T(x.titulo)}"><img src="${R(x.img)}" alt="" loading="lazy"></button>`).join('')}</div>` : ''}</div>`;

  // El lugar de un plano que todavía no está cargado
  const pendiente = nombre => `<div class="pendiente"><h2>${T(nombre)}</h2><span>${esc(t('proyecto_pronto'))}</span></div>`;
  const planos = (de, titulo) => lista(de.planos).length ? galeria(de.planos, titulo) : L(de.planosPronto) ? pendiente(de.planosPronto) : '';

  const esNoche = () => document.documentElement.dataset.modo === 'noche';
  function pintarModo() { // el botón nombra el modo al que se pasa
    const nombre = t(esNoche() ? 'menu_dia' : 'menu_noche');
    $('#modo span').textContent = nombre; $('#modo').title = nombre; $('#modo').setAttribute('aria-label', nombre);
    marcarNav();
  }

  function pintar() {
    document.documentElement.lang = idioma;
    document.querySelectorAll('[data-t]').forEach(e => { e.textContent = t(e.dataset.t); });
    $('#idioma').textContent = idioma === 'es' ? 'EN' : 'ES';
    $('#idioma').setAttribute('aria-label', idioma === 'es' ? 'Switch to English' : 'Cambiar a español');

    pintarModo();

    const servicio = (grupo, s, i) => `<a class="servicio" href="#contacto" data-grupo="${grupo}" data-servicio="${i}">
      <h4>${T(s.nombre)}</h4>${s.detalle ? `<p>${T(s.detalle)}</p><span class="enlace">${esc(t('servicios_boton'))}</span>` : ''}</a>`;
    $('#listaTraer').innerHTML = C.traer.map((s, i) => servicio('tengo', s, i)).join('');
    $('#listaEntregas').innerHTML = C.entregas.map((s, i) => servicio('necesito', s, i)).join('');
    $('#listaTrabajos').innerHTML = PROYECTOS.map(p => tarjeta(p)).join('');
    $('#listaPasos').innerHTML = C.pasos.map(p => `<li><h3>${T(p.titulo)}</h3><p>${T(p.texto)}</p></li>`).join('');

    const replicas = PROYECTOS.filter(enReplica);
    $('#replicaTexto').textContent = t(replicas.some(p => p.makerworld) ? 'replica_texto' : 'replica_vacio');
    $('#listaReplica').innerHTML = replicas.map(p => tarjeta(p, true)).join('');
    $('#listaReplica').hidden = !replicas.length;
    $('#replicaPerfil').href = C.contacto.makerworld;

    const casillas = (grupo, nombres) => nombres.map((o, i) =>
      `<label><input type="checkbox" name="${grupo}" value="${i}"${elegidas[grupo].has(i) ? ' checked' : ''}><span>${T(o)}</span></label>`).join('');
    $('#opcionesTengo').innerHTML = casillas('tengo', [...C.traer.map(s => s.nombre), C.textos.contacto_otro]);
    $('#opcionesNecesito').innerHTML = casillas('necesito', C.entregas.map(s => s.nombre));
    $('#detalle').placeholder = t('contacto_ejemplo');
    $('#mailDirecto').textContent = C.contacto.email;
    $('#mailDirecto').href = `mailto:${C.contacto.email}`;
    $('[data-red=whatsapp]').href = whatsapp(t('mensaje_saludo'));
    $('[data-red=email]').href = `mailto:${C.contacto.email}`;
    $('[data-red=linkedin]').href = C.contacto.linkedin;
    if (abierto) pintarProyecto();
  }

  const seccion = (titulo, html) => html ? `<section>${titulo ? `<h2>${esc(t(titulo))}</h2>` : ''}${html}</section>` : '';

  const ficha = p => lista(p.ficha).length ? `<dl class="ficha">${p.ficha.map(f => `<div><dt>${T(f.nombre)}</dt><dd>${T(f.valor)}</dd></div>`).join('')}</dl>` : '';
  const video = (src, portada) => `<video src="${R(src)}" poster="${R(portada)}" autoplay muted loop playsinline controls></video>`;
  const cierre = p => {
    const msj = `${t('mensaje_saludo')}\n${t('mensaje_parecido')} ${L(p.titulo)}.`;
    return `<section class="cierre"><div><h2>${esc(t('proyecto_cta'))}</h2><p>${esc(t('proyecto_cta_texto'))}</p></div>
        <div class="acciones"><a class="boton" href="${esc(whatsapp(msj))}" target="_blank" rel="noopener">WhatsApp</a><a class="boton claro" href="${esc(mail(msj))}">Email</a></div></section>`;
  };
  const botonMakerworld = p => p.makerworld ? `<a class="boton" href="${esc(p.makerworld)}" target="_blank" rel="noopener">${esc(t('proyecto_makerworld'))}</a>` : '';

  /* Página de "Replicá mis proyectos". Todas tienen el mismo estilo, distinto al de "Últimos trabajos":
     portada con un render, video con los pasos, fotos en una fila, archivos y ajustes de impresión. */
  function paginaReplica(p) {
    const r = p.replica, fotos = lista(r.fotos), archivos = lista(r.archivos);
    const pasos = lista(r.pasos).length ? `<ol class="pasos">${r.pasos.map(x => `<li><h3>${T(x.titulo)}</h3><p>${T(x.texto)}</p></li>`).join('')}</ol>` : '';
    return `
      <section class="tapa">
        <div class="tapa-foto"><img src="${R(r.portada || p.portada)}" alt=""></div>
        <div class="ancho">
          <a class="enlace" href="#replica">${esc(t('proyecto_volver'))}</a>
          <div class="tapa-texto">
            <p class="antetitulo">${esc(t('replica_antetitulo'))}</p>
            <h1>${T(r.titulo) || T(p.titulo)}</h1>
            ${lista(r.datos).length ? `<dl class="datos">${r.datos.map(d => `<div><dt>${T(d.nombre)}</dt><dd>${T(d.valor)}</dd></div>`).join('')}</dl>` : ''}
            <p class="intro">${T(r.resumen || p.resumen)}</p>
            ${botonMakerworld(p)}
          </div>
        </div>
      </section>
      <div class="ancho">
        ${r.video || pasos ? `<section class="armado${r.video && pasos ? ' doble' : ''}">${r.video ? video(r.video, r.videoPortada || p.portada) : ''}
          <div><h2>${esc(t('replica_armado'))}</h2>${pasos}</div></section>` : ''}
        ${fotos.length ? `<section class="fila"><div class="fila-cab"><h2>${esc(t('replica_fotos'))}</h2>
          <div class="fila-flechas"><button type="button" data-fila="-1" aria-label="←">←</button><button type="button" data-fila="1" aria-label="→">→</button></div></div>
          <div class="fila-fotos">${fotos.map(x => `<button type="button" data-ampliar="${R(x.img)}" aria-label="${T(x.titulo)}"><img src="${R(x.img)}" alt="" draggable="false"><span>${T(x.titulo)}</span></button>`).join('')}</div></section>` : ''}
        <div class="duo">
          <section><h2>${esc(t('replica_archivos'))}</h2>
            ${archivos.length ? `<ul class="renglones">${archivos.map(a => `<li><span>${T(a.nombre)}</span><b>${esc(a.formato || '')}</b></li>`).join('')}</ul>` : ''}
            <p>${esc(t(p.makerworld ? 'replica_archivos_texto' : 'replica_archivos_pronto'))} ${T(r.licencia)}</p>
            ${botonMakerworld(p) || `<a class="boton claro" href="${esc(C.contacto.makerworld)}" target="_blank" rel="noopener">${esc(t('replica_boton'))}</a>`}</section>
          ${seccion('replica_ajustes', lista(r.ajustes).length ? `<ul class="renglones">${r.ajustes.map(a => `<li><span>${T(a.nombre)}</span><b>${T(a.valor)}</b></li>`).join('')}</ul>` : '')}
        </div>
        <p class="ir-replica"><a class="enlace" href="#/proyecto/${esc(p.id)}">${esc(t('proyecto_ir_trabajo'))}</a></p>
        ${cierre(p)}
      </div>`;
  }

  // Fila de fotos: las flechas se ven solo si no entran todas
  function seguirFila(fila) {
    const pista = fila.querySelector('.fila-fotos'), [izq, der] = fila.querySelectorAll('[data-fila]');
    const ver = () => {
      const resto = pista.scrollWidth - pista.clientWidth;
      izq.parentElement.hidden = resto < 2; izq.disabled = pista.scrollLeft < 2; der.disabled = pista.scrollLeft > resto - 2;
    };
    pista.addEventListener('scroll', ver, { passive: true });
    new ResizeObserver(ver).observe(pista); ver();
  }

  const bloques = a => lista(a).length ? `<div class="decisiones">${a.map(d => `<div><h3>${T(d.titulo)}</h3><p>${T(d.texto)}</p></div>`).join('')}</div>` : '';

  // Página de "Últimos trabajos": la documentación del proyecto
  function paginaTrabajo(p) {
    const piezas = lista(p.piezas), descargas = lista(p.descargas), replica = enReplica(p);
    return `
      <a class="enlace" href="#trabajos">${esc(t('proyecto_volver'))}</a>
      <h1>${T(p.titulo)}</h1>
      <p class="intro">${T(p.resumen)}</p>
      <div class="arriba${p.video ? ' con-video' : ''}">
        ${p.video ? video(p.video, p.videoPortada || p.portada) : ''}
        ${ficha(p)}
      </div>
      <div class="duo">
        ${seccion('', `<div class="cab"><h2>${esc(t('proyecto_fotos'))}</h2></div>` + carrusel((lista(p.fotos).includes(p.portada) ? p.fotos : [p.portada, ...lista(p.fotos)]).map(img => ({ img, titulo: p.titulo })), 'cuadrado'))}
        ${seccion('', p.modelo ? `<div class="cab"><h2>${esc(t('proyecto_modelo'))}</h2>${piezas.length ? `<div class="opciones" id="piezas">${[null, ...piezas].map((z, i) => `<label><input type="radio" name="pieza" value="${i - 1}"${i ? '' : ' checked'}><span>${z ? T(z.nombre) : esc(t('proyecto_todas'))}</span></label>`).join('')}</div>` : ''}</div>
          <div class="lienzo" id="lienzo"></div>
          <div class="barra" id="barra"><span>${esc(t('proyecto_armado'))}</span><input type="range" min="0" max="100" value="0" aria-label="${esc(t('proyecto_desarmado'))}"><span>${esc(t('proyecto_desarmado'))}</span></div>
          <p class="modelo-ayuda">${esc(t('proyecto_modelo_ayuda'))}</p>` : '')}
      </div>
      ${seccion('', planos(p, 'proyecto_planos'))}
      ${seccion('proyecto_decisiones', bloques(p.decisiones))}
      ${seccion('proyecto_descargas', descargas.length || (p.makerworld && !replica) ? descargas.map(d => `<a class="descarga" href="${R(d.archivo)}" download><span>${T(d.nombre)}<small>${esc(d.formato || '')}</small></span><b>${esc(t('proyecto_descargar'))}</b></a>`).join('')
        + (replica || !p.makerworld ? '' : `<div class="mw">${botonMakerworld(p)}</div>`) : '')}
      ${replica ? `<p class="ir-replica"><a class="enlace" href="#/replica/${esc(p.id)}">${esc(t('proyecto_ir_replica'))}</a></p>` : ''}
      ${cierre(p)}`;
  }

  function pintarProyecto() {
    const p = abierto;
    if (desmontarVisor) { desmontarVisor(); desmontarVisor = null; }
    galerias = [];
    $('#proyecto').className = esReplica ? 'replica' : 'ancho';
    $('#proyecto').innerHTML = esReplica ? paginaReplica(p) : paginaTrabajo(p);
    // El atributo muted puesto por innerHTML no siempre alcanza para que el navegador lo deje arrancar solo
    document.querySelectorAll('#proyecto .fila').forEach(seguirFila);
    const v = $('#proyecto video');
    if (v) { v.muted = true; v.play().catch(() => {}); }
    if (p.modelo && !esReplica) montarVisor(p);
    document.querySelectorAll('#proyecto .pista').forEach(pista => seguirPista(pista, pista.closest('.hojas') ? i => {
      const g = pista.closest('.galeria'), imgs = galerias[g.dataset.galeria];
      g.querySelector('.leyenda').textContent = L(imgs[i].titulo);
      g.querySelector('.numero').textContent = `${i + 1}/${imgs.length}`;
      g.querySelector('.agrandar').onclick = () => ampliar(ruta(imgs[i].img), L(imgs[i].titulo));
      g.querySelectorAll('[data-mini]').forEach((b, k) => { b.classList.toggle('activa', k === i); b.setAttribute('aria-current', k === i); });
    } : () => {}));
  }

  const cargar = src => new Promise((ok, mal) => {
    if (document.querySelector(`script[src="${src}"]`)?.dataset.listo) return ok();
    const s = document.createElement('script');
    s.src = src; s.onload = () => { s.dataset.listo = 1; ok(); }; s.onerror = mal;
    document.head.append(s);
  });

  // Three.js pesa: se baja recién cuando el visor está por aparecer en pantalla
  function montarVisor(p) {
    const el = $('#lienzo');
    let quitar = null, cancelado = false;
    const ob = new IntersectionObserver(async e => {
      if (!e.some(x => x.isIntersecting)) return;
      ob.disconnect();
      try {
        await cargar('vendor/three.min.js'); await cargar('vendor/GLTFLoader.js'); await cargar('visor.js?v=12');
        if (!cancelado) quitar = window.crearVisor(el, { modelo: ruta(p.modelo), piezas: lista(p.piezas), cerca: p.cerca, barra: $('#barra'), selector: $('#piezas') });
      } catch (_) { el.closest('section').hidden = true; }
    }, { rootMargin: '400px' });
    ob.observe(el);
    desmontarVisor = () => { cancelado = true; ob.disconnect(); if (quitar) quitar(); };
  }

  const titular = () => { document.title = abierto ? `${L(abierto.titulo)} | NAUTA` : t('menu_pestana'); };
  function navegar() {
    const h = location.hash, [, seccionUrl, idUrl] = h.match(/^#\/(proyecto|replica)\/(.+)$/) || [], id = idUrl ? decodeURIComponent(idUrl) : null;
    const antes = abierto;
    abierto = id ? PROYECTOS.find(p => p.id === id && !p.proximamente) || null : null;
    esReplica = seccionUrl === 'replica' && !!abierto && enReplica(abierto);
    $('#inicio').hidden = !!abierto; $('#proyecto').hidden = !abierto;
    if (abierto) {
      $('#heroVideo').pause();
      pintarProyecto(); scrollTo({ top: 0, behavior: 'instant' });
    } else {
      if (antes) { if (desmontarVisor) { desmontarVisor(); desmontarVisor = null; } $('#proyecto').innerHTML = ''; }
      iniciarHero();
      const destino = { '#/contacto': 'contacto' }[h] || (/^#[\w-]+$/.test(h) ? h.slice(1) : '');
      const el = destino && document.getElementById(destino);
      if (el) el.scrollIntoView({ behavior: antes ? 'instant' : 'smooth' });
      else scrollTo({ top: 0, behavior: antes ? 'instant' : 'smooth' });
    }
    titular();
    marcarNav();
  }

  function iniciarHero() {
    const v = $('#heroVideo');
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { v.removeAttribute('autoplay'); v.pause(); } else v.play().catch(() => {});
  }
  function marcarNav() { // el menú toma los colores del modo elegido recién cuando deja atrás la portada, que siempre es oscura
    const portada = $(abierto ? '#proyecto .tapa' : '.hero'), clara = !portada || scrollY > portada.offsetHeight - $('.nav').offsetHeight;
    $('.nav').classList.toggle('solida', !portada || scrollY > 20);
    $('.nav').classList.toggle('clara', clara);
    $('meta[name=theme-color]').content = clara && !esNoche() ? '#FBF9F5' : '#0D0F0D';
  }

  function mensaje() {
    const det = $('#detalle').value.trim(), minuscula = s => s[0].toLowerCase() + s.slice(1);
    const lista = (grupo, titulo, cosas) => { // "Otra cosa" no se nombra: se cuenta en el detalle
      const n = cosas.filter((c, i) => elegidas[grupo].has(i)).map(c => minuscula(L(c.nombre)));
      return n.length ? `${t(titulo)}: ${n.join(', ')}.` : '';
    };
    return [t('mensaje_saludo'), lista('tengo', 'contacto_pregunta', C.traer), lista('necesito', 'contacto_necesito', C.entregas), det].filter(Boolean).join('\n');
  }

  const paso = pista => pista.children.length > 1 ? pista.children[1].offsetLeft - pista.children[0].offsetLeft : pista.clientWidth || 1;
  function seguirPista(pista, avisar) {
    const total = pista.children.length, n = total > 1 ? total - 2 : 1;
    let destino = total > 1 ? 1 : 0, reloj; // posición contando las copias: 1 es la primera de verdad
    const saltar = i => { pista.scrollLeft = i * paso(pista); };
    const real = i => (i - 1 + n) % n;
    const asentar = () => { // si quedó en una copia, pasa a la original sin que se note
      if (total === 1 || !pista.isConnected) return; // ya se salió de la página del proyecto
      const i = Math.round(pista.scrollLeft / paso(pista));
      destino = real(i) + 1;
      if (destino !== i) saltar(destino);
      avisar(destino - 1);
    };
    pista.addEventListener('scroll', () => { clearTimeout(reloj); reloj = setTimeout(asentar, 120); }, { passive: true });
    pista.mover = d => {
      if (destino + d < 0 || destino + d > n + 1) { pista.scrollLeft -= d * n * paso(pista); destino -= d * n; }
      destino += d; avisar(real(destino));
      pista.scrollTo({ left: destino * paso(pista), behavior: 'smooth' });
    };
    pista.irA = i => { destino = i + 1; avisar(i); pista.scrollTo({ left: destino * paso(pista), behavior: 'smooth' }); };
    let ancho = 0;
    new ResizeObserver(() => { if (pista.clientWidth !== ancho) { ancho = pista.clientWidth; saltar(destino); } }).observe(pista);
    saltar(destino); avisar(0);
  }

  /* Imagen ampliada a pantalla completa: dos dedos o la rueda hacen zoom, arrastrar la mueve, tocar la cierra. */
  const caja = $('#ampliada'), foto = caja.querySelector('img');
  let z = 1, x = 0, y = 0, movio = false;
  const dedos = new Map();
  const ubicar = () => { foto.style.transform = `translate(${x}px,${y}px) scale(${z})`; };
  const acotar = () => {
    const mx = Math.max(0, (foto.offsetWidth * z - innerWidth) / 2), my = Math.max(0, (foto.offsetHeight * z - innerHeight) / 2);
    x = Math.max(-mx, Math.min(mx, x)); y = Math.max(-my, Math.min(my, y));
  };
  function zoom(f, cx, cy) { // agranda dejando quieto el punto que se está tocando
    const n = Math.max(1, Math.min(8, z * f)), k = n / z, dx = cx - innerWidth / 2, dy = cy - innerHeight / 2;
    x = dx - (dx - x) * k; y = dy - (dy - y) * k; z = n; acotar(); ubicar();
  }
  function ampliar(src, alt) {
    z = 1; x = y = 0; dedos.clear(); foto.src = src; foto.alt = alt; ubicar(); caja.showModal();
    history.pushState({ ampliada: 1 }, ''); // así el botón Atrás del celular cierra la imagen y no la página
  }
  const cerrar = () => { if (caja.open) { caja.close(); if (history.state?.ampliada) history.back(); } };
  addEventListener('popstate', () => { if (caja.open) caja.close(); });
  caja.addEventListener('cancel', e => { e.preventDefault(); cerrar(); });
  caja.addEventListener('pointerdown', e => {
    if (!dedos.size) movio = false;
    dedos.set(e.pointerId, { x: e.clientX, y: e.clientY, x0: e.clientX, y0: e.clientY });
    if (dedos.size > 1) movio = true;
    caja.setPointerCapture(e.pointerId);
  });
  caja.addEventListener('pointermove', e => {
    const d = dedos.get(e.pointerId); if (!d) return;
    const antes = [...dedos.values()].map(p => ({ ...p })), dx = e.clientX - d.x, dy = e.clientY - d.y;
    d.x = e.clientX; d.y = e.clientY;
    if (Math.hypot(d.x - d.x0, d.y - d.y0) > 8) movio = true;
    if (dedos.size === 1) { if (movio) { x += dx; y += dy; acotar(); ubicar(); } return; }
    const [a, b] = antes, [c, f] = [...dedos.values()], sep = (p, q) => Math.hypot(p.x - q.x, p.y - q.y);
    x += (c.x + f.x - a.x - b.x) / 2; y += (c.y + f.y - a.y - b.y) / 2;
    zoom(sep(c, f) / (sep(a, b) || 1), (c.x + f.x) / 2, (c.y + f.y) / 2);
  });
  caja.addEventListener('pointerup', e => {
    dedos.delete(e.pointerId);
    // Justo después de un gesto el celular a veces no manda el click: se cierra igual, con un respiro para que el toque no pase a la página
    if (!movio && !dedos.size) setTimeout(cerrar, 80);
  });
  caja.addEventListener('pointercancel', e => { dedos.delete(e.pointerId); movio = true; });
  caja.addEventListener('click', e => { if (!movio || e.detail === 0) cerrar(); });
  caja.addEventListener('wheel', e => { e.preventDefault(); zoom(Math.exp(-e.deltaY * 0.002), e.clientX, e.clientY); }, { passive: false });

  document.addEventListener('click', e => {
    const serv = e.target.closest('[data-servicio]'), amp = e.target.closest('[data-ampliar]'), mover = e.target.closest('[data-mover]'), mini = e.target.closest('[data-mini]');
    if (serv) { const { grupo, servicio } = serv.dataset; elegidas[grupo].add(+servicio); $(`#formulario input[name="${grupo}"][value="${servicio}"]`).checked = true; }
    if (amp) ampliar(amp.dataset.ampliar, amp.getAttribute('aria-label'));
    const fila = e.target.closest('[data-fila]');
    if (fila) { const f = fila.closest('.fila').querySelector('.fila-fotos'); f.scrollBy({ left: fila.dataset.fila * f.clientWidth * .8, behavior: 'smooth' }); }
    if (mover) mover.closest('.carrusel').querySelector('.pista').mover(+mover.dataset.mover);
    if (mini) mini.closest('.galeria').querySelector('.pista').irA(+mini.dataset.mini);
    // Volver a tocar un enlace a la sección en la que ya estás también tiene que llevarte
    const a = e.target.closest('a[href^="#"]');
    if (a && a.getAttribute('href') === location.hash) navegar();
  });
  $('#formulario').addEventListener('change', e => { const g = elegidas[e.target.name]; if (g) g[e.target.checked ? 'add' : 'delete'](+e.target.value); });
  $('#formulario').addEventListener('submit', e => e.preventDefault());
  $('#porWhatsapp').addEventListener('click', () => open(whatsapp(mensaje()), '_blank', 'noopener'));
  $('#porMail').addEventListener('click', () => { location.href = mail(mensaje()); });
  $('#idioma').addEventListener('click', () => {
    idioma = idioma === 'es' ? 'en' : 'es';
    try { localStorage.setItem('nauta_lang', idioma); } catch (_) {}
    pintar(); titular();
  });
  $('#modo').addEventListener('click', () => {
    document.documentElement.dataset.modo = esNoche() ? 'dia' : 'noche';
    try { localStorage.setItem('nauta_modo', document.documentElement.dataset.modo); } catch (_) {}
    pintarModo();
  });
  addEventListener('hashchange', navegar);
  addEventListener('scroll', marcarNav, { passive: true });
  pintar(); navegar();
})();
