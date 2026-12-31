/* Visor 3D: muestra un .glb, lo gira y, si trae animación, la barra lo desarma. */
window.crearVisor = (el, { modelo, piezas, cerca = 1, barra, selector }) => {
  const escena = new THREE.Scene(), camara = new THREE.PerspectiveCamera(38, 1, 0.05, 200);
  const render = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  render.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
  el.append(render.domElement);
  escena.add(new THREE.AmbientLight(0xffffff, 0.6));
  [[0xffffff, 1.1, 5, 8, 6], [0xdceadd, 0.5, -6, 3, -4], [0xbfd8d4, 0.35, 4, -2, -6]].forEach(([c, i, x, y, z]) => {
    const l = new THREE.DirectionalLight(c, i); l.position.set(x, y, z); escena.add(l);
  });

  let giroX = 0.42, giroY = -0.68, dist = 8.2 * cerca, subida = 0, arrastrando = false, vivo = true, visible = true, mixer = null, dur = 0, acciones = [];
  const mallas = [];

  new THREE.GLTFLoader().load(modelo, g => {
    if (!vivo) return;
    const m = g.scene, caja = new THREE.Box3().setFromObject(m), tam = caja.getSize(new THREE.Vector3()), centro = caja.getCenter(new THREE.Vector3());
    const esc = 3.2 / (Math.max(tam.x, tam.y, tam.z) || 1);
    m.scale.setScalar(esc); m.position.sub(centro.multiplyScalar(esc));
    m.traverse(o => {
      if (!o.isMesh) return;
      const n = (o.name || '').toLowerCase();
      if (/plane|light/.test(n)) { o.visible = false; return; }
      const i = piezas.findIndex(z => (z.malla || []).some(x => n.includes(x)));
      o.material = new THREE.MeshStandardMaterial({ color: i < 0 ? 0x8a938c : piezas[i].color || o.material.color.clone().convertLinearToSRGB(), roughness: 0.65, metalness: 0.25, flatShading: true });
      mallas.push([o, i]);
    });
    escena.add(m);
    if (g.animations.length) {
      mixer = new THREE.AnimationMixer(m);
      acciones = g.animations.map(c => { dur = Math.max(dur, c.duration); const a = mixer.clipAction(c); a.play(); a.paused = true; return a; });
      entrada.value = 100; desarmar(); m.updateMatrixWorld(true); // cuánto sube el centro al desarmar, para que no se salga del cuadro
      subida = new THREE.Box3().setFromObject(m).getCenter(new THREE.Vector3()).y; entrada.value = 0;
      desarmar();
    } else barra.hidden = true;
  }, undefined, () => { el.closest('section').hidden = true; });

  const entrada = barra.querySelector('input');
  function desarmar() {
    if (!mixer) return;
    acciones.forEach(a => { a.time = Math.min(entrada.value / 100 * dur, Math.max(0, a.getClip().duration - 0.001)); });
    mixer.update(0);
  }
  entrada.addEventListener('input', desarmar);
  if (selector) selector.addEventListener('change', e => mallas.forEach(([o, i]) => {
    const on = +e.target.value < 0 || i === +e.target.value;
    o.material.transparent = !on; o.material.opacity = on ? 1 : 0.15; o.material.depthWrite = on; o.material.needsUpdate = true;
  }));

  // Un dedo o el mouse gira. Dos dedos, o Ctrl + rueda, acercan. La rueda sola sigue moviendo la página.
  const dedos = new Map(); let pellizco = 0;
  const acercar = f => { dist = Math.max(3, Math.min(16, dist * f)); };
  const separacion = () => { const [a, b] = [...dedos.values()]; return Math.hypot(a.x - b.x, a.y - b.y); };
  el.addEventListener('pointerdown', e => { dedos.set(e.pointerId, { x: e.clientX, y: e.clientY }); el.setPointerCapture(e.pointerId); arrastrando = true; if (dedos.size === 2) pellizco = separacion(); });
  el.addEventListener('pointermove', e => {
    const p = dedos.get(e.pointerId); if (!p) return;
    dedos.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (dedos.size === 1) { giroY -= (e.clientX - p.x) * 0.008; giroX = Math.max(-1.1, Math.min(1.2, giroX + (e.clientY - p.y) * 0.008)); }
    else if (dedos.size === 2) { const d = separacion(); if (pellizco > 5 && d > 5) acercar(pellizco / d); pellizco = d; }
  });
  const soltar = e => { dedos.delete(e.pointerId); arrastrando = dedos.size > 0; };
  el.addEventListener('pointerup', soltar); el.addEventListener('pointercancel', soltar);
  el.addEventListener('wheel', e => { if (e.ctrlKey) { e.preventDefault(); acercar(Math.exp(e.deltaY * 0.004)); } }, { passive: false });
  el.addEventListener('touchmove', e => { if (e.touches.length > 1) e.preventDefault(); }, { passive: false });

  const medir = () => { const w = el.clientWidth, h = el.clientHeight; if (!w || !h) return; camara.aspect = w / h; camara.updateProjectionMatrix(); render.setSize(w, h); };
  const ro = new ResizeObserver(medir); ro.observe(el); medir();
  const io = new IntersectionObserver(e => { visible = e[e.length - 1].isIntersecting; }); io.observe(el);
  const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
  (function cuadro() {
    if (!vivo) return;
    requestAnimationFrame(cuadro);
    if (!visible) return;
    if (!arrastrando && !quieto) giroY += 0.0015;
    const d = dist * Math.max(1, 1.15 / camara.aspect) * (mixer ? 1 + entrada.value / 400 : 1); // se aleja al desarmar
    const alto = subida * entrada.value / 100;
    camara.position.set(d * Math.sin(giroY) * Math.cos(giroX), d * Math.sin(giroX) + alto, d * Math.cos(giroY) * Math.cos(giroX));
    camara.lookAt(0, alto, 0); render.render(escena, camara);
  })();

  return () => { vivo = false; ro.disconnect(); io.disconnect(); render.dispose(); render.domElement.remove(); };
};
