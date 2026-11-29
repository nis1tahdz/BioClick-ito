const catalogoBioClick = [
  typeof categoriaDespensa !== 'undefined' ? categoriaDespensa : null,
  typeof categoriaSnacks !== 'undefined' ? categoriaSnacks : null,
  typeof categoriaHigiene !== 'undefined' ? categoriaHigiene : null,
  typeof categoriaLimpieza !== 'undefined' ? categoriaLimpieza : null
].filter(Boolean);

const $ = id => document.getElementById(id);
const posiciones = {
  1: "Opción #1 en evaluación",
  2: "Opción #2 en evaluación",
  3: "Opción #3 en evaluación"
};
let productoActual = null;

function inicio() {
  $('v-detalle').classList.add('hide');
  $('v-inicio').classList.remove('hide');
  window.scrollTo(0, 0);
}

if (catalogoBioClick.length === 0) {
  $('grid').innerHTML = `<p style="color:#c4572f;font-weight:700;">No se cargaron los archivos de datos. Revisa en la consola (F12) cuál archivo en la carpeta datos/ tiene un error de sintaxis.</p>`;
} else {
  $('grid').innerHTML = catalogoBioClick.map(c => `
    <div class="cat" onclick="abrir('${c.id}', 0)">
      <div class="img" style="background-image:url('img/${c.id}.jpg')"></div>
      <div class="t">
        <h3>${c.nombre}</h3>
        <p>${c.descripcion}</p>
        <small>${c.productos.length} productos evaluados · Ver Top 3 →</small>
      </div>
    </div>
  `).join('');
}

function abrir(id, i) {
  const c = catalogoBioClick.find(x => x.id === id);
  if (!c) return;
  const p = c.productos[i];
  productoActual = p;

  $('d-titulo').textContent = c.nombre;
  $('d-desc').textContent = c.descripcion;
  $('tabs').innerHTML = c.productos.map((q, j) =>
    `<button class="tab ${j === i ? 'on' : ''}" onclick="abrir('${id}', ${j})">${q.nombre}</button>`
  ).join('');

  $('p-img').style.backgroundImage = `url('${p.imagen || "img/" + c.id + ".jpg"}')`;
  $('p-nombre').textContent = p.nombre;
  $('p-nota').textContent = p.notaGeneral;
  $('p-fuente').textContent = 'Respaldo: ' + p.fuenteRespaldo;

  $('top').innerHTML = p.top3.map((t, idx) => `
    <div class="card ${t.puesto === 1 ? 'p1' : ''}" onclick="abrirDetalleMarca(${idx})">
      <div>
        <div class="num">${t.puesto}</div>
        <div class="card-img" style="background-image:url('${t.imagen || p.imagen || "img/" + c.id + ".jpg"}')"></div>
        <h3>${t.marca}</h3>
      </div>
      <button type="button" class="btn-ver-mas">Ver más</button>
    </div>
  `).join('');

  $('v-inicio').classList.add('hide');
  $('v-detalle').classList.remove('hide');
  window.scrollTo(0, 0);
}

function abrirDetalleMarca(idx) {
  const t = productoActual.top3[idx];
  $('m-medalla').textContent = posiciones[t.puesto];
  $('m-marca').textContent = t.marca;
  $('m-contamina').textContent = t.impactoAmbiental || t.porqueContaminaMenos;
  $('m-trabajadores').textContent = t.tratoTrabajadores;
  $('m-donde').textContent = t.dondeConseguir;

  const listaFuentes = t.fuentes || [productoActual.fuenteRespaldo];
  $('m-fuentes').innerHTML = listaFuentes.map(f => `<li>${f}</li>`).join('');

  $('modal-bg').classList.remove('hide');
}

function cerrarModal() {
  $('modal-bg').classList.add('hide');
}

function filtrarChecks() {
  const marcados = [...document.querySelectorAll('.checks input:checked')].map(x => x.value);
  const box = $('resultados'), res = $('res');
  if (marcados.length === 0) { box.classList.add('hide'); return; }

  let html = '';
  catalogoBioClick.forEach(c => c.productos.forEach((p, i) => {
    p.top3.forEach((t, idx) => {
      if (marcados.every(m => t.tags && t.tags.includes(m))) {
        html += `<button onclick="abrir('${c.id}', ${i}); abrirDetalleMarca(${idx})">
          <small>${c.nombre} · ${p.nombre}</small>
          <b>#${t.puesto} ${t.marca}</b>
          <span>Ver más →</span>
        </button>`;
      }
    });
  }));

  res.innerHTML = html || `<p>No hay opciones que combinen todos esos filtros a la vez. Prueba desmarcando uno.</p>`;
  box.classList.remove('hide');
}