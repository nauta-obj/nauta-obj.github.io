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

  let idioma = 'es';
  try { idioma = localStorage.getItem('nauta_lang') === 'en' ? 'en' : 'es'; } catch (_) {}
  let abierto = null, desmontarVisor = null, opcion = -1, plano = 0;

  const L = v => v == null ? '' : typeof v === 'string' ? v : (v[idioma] || v.es || '');
  const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
  const T = v => esc(L(v));
  const t = k => L(C.textos[k]);
  const ruta = r => (borrador && borrador.archivos[r]) || r;
  const R = r => esc(ruta(r));
  const lista = a => Array.isArray(a) ? a : [];

  const whatsapp = msj => `https://wa.me/${C.contacto.whatsapp.replace(/\D/g, '')}?text=${encodeURIComponent(msj)}`;
  const mail = msj => `mailto:${C.contacto.email}?subject=${encodeURIComponent('NAUTA')}&body=${encodeURIComponent(msj)}`;

  const tarjeta = p => `<a class="trabajo" href="#/proyecto/${esc(p.id)}">
    <img src="${R(p.portada)}" alt="${T(p.titulo)}" width="600" height="600" loading="lazy">
    <div><p class="tipo">${T(p.etiqueta)}</p><h3>${T(p.titulo)}</h3><p class="resumen">${T(p.resumen)}</p><span class="enlace">${esc(t('trabajos_ver'))}</span></div></a>`;

  function pintar() {
    document.documentElement.lang = idioma;
    document.querySelectorAll('[data-t]').forEach(e => { e.textContent = t(e.dataset.t); });
    $('#idioma').textContent = idioma === 'es' ? 'EN' : 'ES';
    $('#idioma').setAttribute('aria-label', idioma === 'es' ? 'Switch to English' : 'Cambiar a español');

    $('#listaServicios').innerHTML = C.servicios.map((s, i) => `<a class="servicio" href="#contacto" data-servicio="${i}">
      <h3>${T(s.tenes)}</h3><p><strong>${esc(t('servicios_recibis'))}: ${T(s.recibis)}</strong>${T(s.detalle)}</p><span class="enlace">${esc(t('servicios_boton'))}</span></a>`).join('');
    $('#listaTrabajos').innerHTML = PROYECTOS.map(tarjeta).join('');
    $('#listaPasos').innerHTML = C.pasos.map(p => `<li><h3>${T(p.titulo)}</h3><p>${T(p.texto)}</p></li>`).join('');

    const replicas = PROYECTOS.filter(p => p.makerworld);
    $('#replicaTexto').textContent = t(replicas.length ? 'replica_texto' : 'replica_vacio');
    $('#listaReplica').innerHTML = replicas.map(tarjeta).join('');
    $('#listaReplica').hidden = !replicas.length;
    $('#replicaPerfil').href = C.contacto.makerworld;

    $('#opciones').innerHTML = [...C.servicios.map(s => s.tenes), C.textos.contacto_otro].map((o, i) =>
      `<label><input type="radio" name="tengo" value="${i}"${i === opcion ? ' checked' : ''}><span>${T(o)}</span></label>`).join('');
    $('#detalle').placeholder = t('contacto_ejemplo');
    $('#mailDirecto').textContent = C.contacto.email;
    $('#mailDirecto').href = `mailto:${C.contacto.email}`;
    $('[data-red=whatsapp]').href = whatsapp(t('mensaje_saludo'));
    $('[data-red=email]').href = `mailto:${C.contacto.email}`;
    $('[data-red=linkedin]').href = C.contacto.linkedin;
    if (abierto) pintarProyecto();
  }

  const seccion = (titulo, html) => html ? `<section>${titulo ? `<h2>${esc(t(titulo))}</h2>` : ''}${html}</section>` : '';

  function pintarProyecto() {
    const p = abierto;
    if (desmontarVisor) { desmontarVisor(); desmontarVisor = null; }
    const piezas = lista(p.piezas), msj = `${t('mensaje_saludo')} ${t('proyecto_cta')} (${L(p.titulo)})`;
    $('#proyecto').innerHTML = `
      <a class="enlace" href="#trabajos">${esc(t('proyecto_volver'))}</a>
      <h1>${T(p.titulo)}</h1>
      <p class="intro">${T(p.resumen)}</p>
      ${p.video ? `<video class="principal" src="${R(p.video)}" poster="${R(p.videoPortada || p.portada)}" autoplay muted loop playsinline controls></video>`
        : `<img class="principal" src="${R(p.portada)}" alt="${T(p.titulo)}">`}
      ${lista(p.ficha).length ? `<dl class="ficha">${p.ficha.map(f => `<div><dt>${T(f.nombre)}</dt><dd>${T(f.valor)}</dd></div>`).join('')}</dl>` : ''}
      ${seccion('', lista(p.fotos).length ? `<div class="fotos">${(p.video ? [p.portada, ...p.fotos] : p.fotos).map(f => `<img src="${R(f)}" alt="${T(p.titulo)}" loading="lazy">`).join('')}</div>` : '')}
      ${seccion('proyecto_modelo', p.modelo ? `<p class="modelo-ayuda">${esc(t('proyecto_modelo_ayuda'))}</p><div class="lienzo" id="lienzo"></div>
        <div class="barra" id="barra"><span>${esc(t('proyecto_armado'))}</span><input type="range" min="0" max="100" value="0" aria-label="${esc(t('proyecto_desarmado'))}"><span>${esc(t('proyecto_desarmado'))}</span></div>
        ${piezas.length ? `<div class="opciones" id="piezas">${[null, ...piezas].map((z, i) => `<label><input type="radio" name="pieza" value="${i - 1}"${i ? '' : ' checked'}><span>${z ? T(z.nombre) : esc(t('proyecto_todas'))}</span></label>`).join('')}</div>` : ''}` : '')}
      ${seccion('proyecto_planos', lista(p.planos).length ? `<div class="planos">${p.planos.map((x, i) => `<button type="button" data-abrir="${i}"><img src="${R(x.img)}" alt="" loading="lazy">${T(x.titulo)}</button>`).join('')}</div>` : '')}
      ${seccion('proyecto_decisiones', lista(p.decisiones).length ? `<div class="decisiones">${p.decisiones.map(d => `<div><h3>${T(d.titulo)}</h3><p>${T(d.texto)}</p></div>`).join('')}</div>` : '')}
      ${seccion('proyecto_descargas', lista(p.descargas).length || p.makerworld ? lista(p.descargas).map(d => `<a class="descarga" href="${R(d.archivo)}" download><span>${T(d.nombre)}<small>${esc(d.formato || '')}</small></span><b>${esc(t('proyecto_descargar'))}</b></a>`).join('')
        + (p.makerworld ? `<a class="boton mw" href="${esc(p.makerworld)}" target="_blank" rel="noopener">${esc(t('proyecto_makerworld'))}</a>` : '') : '')}
      <section class="cierre"><div><h2>${esc(t('proyecto_cta'))}</h2><p>${esc(t('proyecto_cta_texto'))}</p></div>
        <div class="acciones"><a class="boton" href="${esc(whatsapp(msj))}" target="_blank" rel="noopener">WhatsApp</a><a class="boton claro" href="${esc(mail(msj))}">Email</a></div></section>`;
    // El atributo muted puesto por innerHTML no siempre alcanza para que el navegador lo deje arrancar solo
    const v = $('#proyecto video');
    if (v) { v.muted = true; v.play().catch(() => {}); }
    if (p.modelo) montarVisor(p);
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
        await cargar('vendor/three.min.js'); await cargar('vendor/GLTFLoader.js'); await cargar('visor.js');
        if (!cancelado) quitar = window.crearVisor(el, { modelo: ruta(p.modelo), piezas: lista(p.piezas), barra: $('#barra'), selector: $('#piezas') });
      } catch (_) { el.closest('section').hidden = true; }
    }, { rootMargin: '400px' });
    ob.observe(el);
    desmontarVisor = () => { cancelado = true; ob.disconnect(); if (quitar) quitar(); };
  }

  function navegar() {
    const h = location.hash, id = h.startsWith('#/proyecto/') ? decodeURIComponent(h.slice(11)) : null;
    const antes = abierto;
    abierto = id ? PROYECTOS.find(p => p.id === id) || null : null;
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
    document.title = abierto ? `${L(abierto.titulo)} | NAUTA` : tituloBase;
    marcarNav();
  }
  const tituloBase = document.title;

  function iniciarHero() {
    const v = $('#heroVideo');
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { v.removeAttribute('autoplay'); v.pause(); } else v.play().catch(() => {});
  }
  const marcarNav = () => $('.nav').classList.toggle('solida', !!abierto || scrollY > 20);

  function mensaje() {
    const s = C.servicios[opcion], det = $('#detalle').value.trim();
    return [t('mensaje_saludo'), s ? `${t('contacto_pregunta')}: ${L(s.tenes).toLowerCase()} (${L(s.recibis).toLowerCase()}).` : '', det].filter(Boolean).join('\n');
  }

  function mostrarPlano(i) {
    const ps = abierto.planos; plano = (i + ps.length) % ps.length;
    $('#planoTitulo').textContent = L(ps[plano].titulo);
    $('#planoImg').src = ruta(ps[plano].img); $('#planoImg').alt = L(ps[plano].titulo);
    $('#planoImg').classList.remove('grande');
  }

  document.addEventListener('click', e => {
    const serv = e.target.closest('[data-servicio]'), abrir = e.target.closest('[data-abrir]'), ctrl = e.target.closest('[data-plano]');
    if (serv) { opcion = +serv.dataset.servicio; $(`#opciones input[value="${opcion}"]`).checked = true; }
    if (abrir) { mostrarPlano(+abrir.dataset.abrir); $('#visorPlano').showModal(); }
    if (ctrl) {
      const a = ctrl.dataset.plano;
      if (a === 'x') $('#visorPlano').close(); else if (a === 'zoom') $('#planoImg').classList.toggle('grande'); else mostrarPlano(plano + +a);
    }
    // Volver a tocar un enlace a la sección en la que ya estás también tiene que llevarte
    const a = e.target.closest('a[href^="#"]');
    if (a && a.getAttribute('href') === location.hash) navegar();
  });
  $('#visorPlano').addEventListener('click', e => { if (e.target.id === 'visorPlano') e.target.close(); });
  $('#visorPlano').addEventListener('keydown', e => { if (e.key === 'ArrowRight') mostrarPlano(plano + 1); if (e.key === 'ArrowLeft') mostrarPlano(plano - 1); });
  $('#planoImg').addEventListener('click', e => e.target.classList.toggle('grande'));
  $('#opciones').addEventListener('change', e => { opcion = +e.target.value; });
  $('#formulario').addEventListener('submit', e => e.preventDefault());
  $('#porWhatsapp').addEventListener('click', () => open(whatsapp(mensaje()), '_blank', 'noopener'));
  $('#porMail').addEventListener('click', () => { location.href = mail(mensaje()); });
  $('#idioma').addEventListener('click', () => {
    idioma = idioma === 'es' ? 'en' : 'es';
    try { localStorage.setItem('nauta_lang', idioma); } catch (_) {}
    pintar();
  });
  addEventListener('hashchange', navegar);
  addEventListener('scroll', marcarNav, { passive: true });
  pintar(); navegar();
})();
