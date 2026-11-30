
import './style.css';

const API_BASE = 'https://robot-inspector-api.mejmija1.workers.dev';
const app = document.querySelector('#app');

app.innerHTML = `
<div class="layout">
  <aside class="sidebar">
    <div class="brand">
      <div class="brand-mark">RI</div>
      <div><strong>ROBOT INSPECTOR</strong><small>CONTROL CENTER</small></div>
    </div>
    <div class="nav-label">MENÚ PRINCIPAL</div>
    <a class="nav active" href="#resumen">◫ &nbsp; Resumen</a>
    <a class="nav" href="#sensores">⌁ &nbsp; Sensores</a>
    <a class="nav" href="#inspecciones">▤ &nbsp; Inspecciones</a>
    <a class="nav" href="#alertas">⚠ &nbsp; Alertas</a>
    <div class="sidebar-bottom">
      <div class="robot-mini">
        <span class="pulse"></span>
        <div><b>ROBOT-01</b><small id="side-status">Comprobando conexión...</small></div>
      </div>
      <small class="muted">PROTOTIPO DE MONITOREO</small>
    </div>
  </aside>

  <main class="main" id="resumen">
    <header class="topbar">
      <div>
        <div class="eyebrow">SISTEMA DE SUPERVISIÓN</div>
        <h1>Centro de monitoreo</h1>
        <p>Panel de control y telemetría del robot inspector</p>
      </div>
      <div class="top-actions">
        <span class="live-pill"><i></i><span id="connection-label">Verificando API</span></span>
        <button id="refresh" class="refresh">↻ Actualizar</button>
      </div>
    </header>

    <section class="welcome">
      <div>
        <div class="eyebrow green">UNIDAD DE INSPECCIÓN · ROBOT-01</div>
        <h2>Resumen del sistema</h2>
        <p>Supervisa las condiciones registradas durante las inspecciones.</p>
      </div>
      <div class="welcome-icon">⌁</div>
    </section>

    <section class="metrics" id="sensores">
      <article class="metric">
        <div class="metric-top"><span>TEMPERATURA</span><span class="metric-icon orange">♨</span></div>
        <div class="metric-value">27.5<span> °C</span></div>
        <div class="metric-foot">Dato de demostración</div>
      </article>
      <article class="metric">
        <div class="metric-top"><span>HUMEDAD</span><span class="metric-icon blue">◌</span></div>
        <div class="metric-value">60<span> %</span></div>
        <div class="metric-foot">Dato de demostración</div>
      </article>
      <article class="metric">
        <div class="metric-top"><span>DISTANCIA FRONTAL</span><span class="metric-icon green">⌖</span></div>
        <div class="metric-value">45<span> cm</span></div>
        <div class="metric-foot">Dato de demostración</div>
      </article>
      <article class="metric">
        <div class="metric-top"><span>LECTURA MQ-2</span><span class="metric-icon orange">⌁</span></div>
        <div class="metric-value">350</div>
        <div class="metric-foot">Valor de prueba · no es ppm</div>
      </article>
    </section>

    <section class="content-grid">
      <article class="panel">
        <div class="panel-heading">
          <div><div class="eyebrow">ESTADO OPERATIVO</div><h3>Conectividad</h3></div>
          <span class="status-dot" id="status-dot"></span>
        </div>
        <div class="connection-state">
          <div class="connection-symbol">⌁</div>
          <div>
            <strong id="connection-title">Comprobando API...</strong>
            <p id="connection-detail">Consultando el servidor de Robot Inspector</p>
          </div>
        </div>
        <div class="status-list">
          <div><span>Servidor API</span><b id="server-status">Verificando</b></div>
          <div><span>Base de datos</span><b id="database-status">Verificando</b></div>
          <div><span>Última comprobación</span><b id="last-check">—</b></div>
        </div>
      </article>

      <article class="panel" id="inspecciones">
        <div class="panel-heading">
          <div><div class="eyebrow">REGISTRO Y SEGUIMIENTO</div><h3>Inspecciones</h3></div>
          <span class="tag">HISTORIAL</span>
        </div>

        <form id="inspection-form" class="inspection-form">
          <label for="inspection-name">Nombre de inspección</label>
          <input id="inspection-name" name="nombre" required maxlength="100"
            placeholder="Ej. Inspección de tanque 01">

          <label for="inspection-place">Lugar</label>
          <input id="inspection-place" name="lugar" required maxlength="150"
            placeholder="Ej. Tanque de almacenamiento">

          <label for="inspection-notes">Observaciones (opcional)</label>
          <textarea id="inspection-notes" name="observaciones" maxlength="500"
            placeholder="Detalles iniciales de la inspección"></textarea>

          <button class="refresh inspection-submit" id="create-inspection" type="submit">
            + Registrar inspección
          </button>
          <p id="inspection-message" class="form-message" role="status"></p>
        </form>

        <div class="history-heading">
          <h3>Historial registrado</h3>
          <button type="button" id="reload-inspections" class="small-button">Actualizar</button>
        </div>
        <div id="inspection-history" class="inspection-history">
          <p class="muted-text">Cargando inspecciones...</p>
        </div>
      </article>

      <article class="panel" id="alertas">
        <div class="panel-heading">
          <div><div class="eyebrow">SEGURIDAD Y EVENTOS</div><h3>Alertas recientes</h3></div>
          <span class="tag orange-tag">REGISTRO</span>
        </div>
        <div class="empty-state">
          <div class="empty-icon warning">⚠</div>
          <strong>Visualización pendiente</strong>
          <p>Las alertas se conectarán cuando integremos los sensores y el registro automático.</p>
        </div>
      </article>

      <article class="panel">
        <div class="panel-heading">
          <div><div class="eyebrow">NOTA IMPORTANTE</div><h3>Uso del prototipo</h3></div>
          <span class="tag orange-tag">PRECAUCIÓN</span>
        </div>
        <p class="note">
          Las lecturas mostradas son datos de demostración. Este prototipo no certifica
          que un espacio confinado sea seguro ni sustituye instrumentos profesionales
          ni los protocolos de seguridad.
        </p>
      </article>
    </section>

    <footer>ROBOT INSPECTOR <span>·</span> Panel web v1.2 <span>·</span> Prototipo académico</footer>
  </main>
</div>
`;

const $ = (selector) => document.querySelector(selector);

function escapeHTML(value) {
  return String(value ?? '').replace(/[&<>"']/g, (char) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  }[char]));
}

function formatDate(value) {
  if (!value) return 'Fecha no disponible';

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return 'Fecha no disponible';
  }

  return date.toLocaleString('es-PE');
}

// ============================================
// COMPROBAR CONEXIÓN CON LA API
// ============================================

async function checkApi() {
  const button = $('#refresh');
  button.disabled = true;
  button.textContent = 'Consultando...';

  let data = null;
  let ok = false;

  try {
    const response = await fetch(`${API_BASE}/api/estado`);
    data = await response.json();

    ok = response.ok &&
      data.servidor === 'Activo' &&
      data.baseDatos === 'Conectada';
  } catch (_) {}

  $('#connection-label').textContent = ok ? 'API conectada' : 'API sin conexión';
  $('#connection-title').textContent = ok ? 'Comunicación establecida' : 'No se pudo conectar';
  $('#connection-detail').textContent = ok
    ? 'La API respondió correctamente.'
    : 'Revisa la conexión o vuelve a intentarlo.';
  $('#server-status').textContent = data?.servidor ?? 'Sin respuesta';
  $('#database-status').textContent = data?.baseDatos ?? 'No disponible';
  $('#last-check').textContent = new Date().toLocaleTimeString('es-PE');
  $('#side-status').textContent = ok ? 'API conectada' : 'Sin conexión con API';
  $('#status-dot').classList.toggle('offline', !ok);
  $('#connection-label').classList.toggle('offline-text', !ok);

  button.disabled = false;
  button.textContent = '↻ Actualizar';
}

// ============================================
// CARGAR HISTORIAL DE INSPECCIONES
// ============================================

async function loadInspections() {
  const history = $('#inspection-history');

  history.innerHTML = '<p class="muted-text">Consultando historial...</p>';

  try {
    const response = await fetch(`${API_BASE}/api/inspecciones`);
    const inspections = await response.json();

    if (!response.ok || !Array.isArray(inspections)) {
      throw new Error('No se pudo cargar el historial');
    }

    if (inspections.length === 0) {
      history.innerHTML = `
        <div class="empty-history">
          <strong>Aún no hay inspecciones</strong>
          <p>Registra la primera inspección usando el formulario.</p>
        </div>`;
      return;
    }

    history.innerHTML = inspections.map((item) => {
      const estado = item.estado || 'Registrada';
      const enCurso = estado.toLowerCase() === 'en curso';

      const botonFinalizar = enCurso
        ? `
          <button
            type="button"
            class="small-button finish-inspection"
            data-id="${escapeHTML(item.id)}"
          >
            Finalizar inspección
          </button>
        `
        : '';

      return `
        <div class="inspection-item">
          <div class="inspection-item-top">
            <strong>${escapeHTML(item.nombre || 'Inspección')}</strong>
            <span class="inspection-status">${escapeHTML(estado)}</span>
          </div>

          <p class="inspection-place">
            ${escapeHTML(item.lugar || 'Lugar no especificado')}
          </p>

          <p class="inspection-date">
            <strong>Inicio:</strong>
            ${escapeHTML(formatDate(item.fecha_inicio))}
          </p>

          <p class="inspection-date">
            <strong>Finalización:</strong>
            ${escapeHTML(formatDate(item.fecha_fin))}
          </p>

          ${item.observaciones
            ? `<p class="inspection-notes">${escapeHTML(item.observaciones)}</p>`
            : ''}

          <div class="inspection-actions">
            ${botonFinalizar}
          </div>
        </div>
      `;
    }).join('');

  } catch (error) {
    console.error('Error al cargar inspecciones:', error);

    history.innerHTML = `
      <p class="form-error">
        No se pudo cargar el historial. Comprueba la conexión y actualiza.
      </p>`;
  }
}

// ============================================
// REGISTRAR NUEVA INSPECCIÓN
// ============================================

$('#inspection-form').addEventListener('submit', async (event) => {
  event.preventDefault();

  const button = $('#create-inspection');
  const message = $('#inspection-message');
  const form = event.currentTarget;

  const datos = {
    nombre: $('#inspection-name').value.trim(),
    lugar: $('#inspection-place').value.trim(),
    observaciones: $('#inspection-notes').value.trim() || null
  };

  if (!datos.nombre || !datos.lugar) {
    message.textContent = 'Completa el nombre y el lugar.';
    message.className = 'form-message form-error';
    return;
  }

  button.disabled = true;
  button.textContent = 'Registrando...';
  message.textContent = '';

  try {
    const response = await fetch(`${API_BASE}/api/inspecciones`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(datos)
    });

    const result = await response.json();

    if (!response.ok || !result.correcto) {
      throw new Error(
        result.detalle?.message ||
        result.error ||
        result.mensaje ||
        'No se pudo registrar'
      );
    }

    message.textContent = '¡Inspección registrada correctamente!';
    message.className = 'form-message form-success';

    form.reset();

    await loadInspections();

  } catch (error) {
    console.error('Error al registrar inspección:', error);

    message.textContent = `Error: ${error.message}`;
    message.className = 'form-message form-error';

  } finally {
    button.disabled = false;
    button.textContent = '+ Registrar inspección';
  }
});

// ============================================
// FINALIZAR INSPECCIÓN
// ============================================

$('#inspection-history').addEventListener('click', async (event) => {
  const button = event.target.closest('.finish-inspection');

  if (!button) return;

  const inspeccionId = button.dataset.id;

  if (!inspeccionId) {
    alert('No se encontró el ID de la inspección.');
    return;
  }

  const confirmar = confirm(
    '¿Deseas finalizar esta inspección? Esta acción registrará la fecha de finalización.'
  );

  if (!confirmar) return;

  button.disabled = true;
  button.textContent = 'Finalizando...';

  try {
    const response = await fetch(
      `${API_BASE}/api/inspecciones/${encodeURIComponent(inspeccionId)}/finalizar`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        }
      }
    );

    const result = await response.json();

    if (!response.ok || !result.correcto) {
      throw new Error(
        result.error ||
        result.mensaje ||
        'No se pudo finalizar la inspección'
      );
    }

    alert(result.mensaje || 'Inspección finalizada correctamente.');

    await loadInspections();

  } catch (error) {
    console.error('Error al finalizar inspección:', error);

    alert(`Error: ${error.message}`);

    button.disabled = false;
    button.textContent = 'Finalizar inspección';
  }
});

// ============================================
// BOTONES DE ACTUALIZACIÓN
// ============================================

$('#refresh').addEventListener('click', async () => {
  await checkApi();
  await loadInspections();
});

$('#reload-inspections').addEventListener('click', loadInspections);

// ============================================
// INICIAR DASHBOARD
// ============================================

checkApi();
loadInspections();
