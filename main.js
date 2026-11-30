import './style.css';

const API_BASE = 'https://robot-inspector-api.mejmija1.workers.dev';
const app = document.querySelector('#app');

app.innerHTML = `
<div class="layout">
  <aside class="sidebar">
    <div class="brand"><div class="brand-mark">RI</div><div><strong>ROBOT INSPECTOR</strong><small>CONTROL CENTER</small></div></div>
    <div class="nav-label">MENÚ PRINCIPAL</div>
    <a class="nav active" href="#resumen">◫ &nbsp; Resumen</a><a class="nav" href="#sensores">⌁ &nbsp; Sensores</a><a class="nav" href="#inspecciones">▤ &nbsp; Inspecciones</a><a class="nav" href="#alertas">⚠ &nbsp; Alertas</a>
    <div class="sidebar-bottom"><div class="robot-mini"><span class="pulse"></span><div><b>ROBOT-01</b><small id="side-status">Comprobando conexión...</small></div></div><small class="muted">PROTOTIPO DE MONITOREO</small></div>
  </aside>
  <main class="main" id="resumen">
    <header class="topbar"><div><div class="eyebrow">SISTEMA DE SUPERVISIÓN</div><h1>Centro de monitoreo</h1><p>Panel de control y telemetría del robot inspector</p></div><div class="top-actions"><span class="live-pill"><i></i><span id="connection-label">Verificando API</span></span><button id="refresh" class="refresh">↻ Actualizar</button></div></header>
    <section class="welcome"><div><div class="eyebrow green">UNIDAD DE INSPECCIÓN · ROBOT-01</div><h2>Resumen del sistema</h2><p>Supervisa las condiciones registradas durante las inspecciones.</p></div><div class="welcome-icon">⌁</div></section>
    <section class="metrics" id="sensores">
      <article class="metric"><div class="metric-top"><span>TEMPERATURA</span><span class="metric-icon orange">♨</span></div><div class="metric-value">27.5<span> °C</span></div><div class="metric-foot">Último dato de prueba</div></article>
      <article class="metric"><div class="metric-top"><span>HUMEDAD</span><span class="metric-icon blue">◌</span></div><div class="metric-value">60<span> %</span></div><div class="metric-foot">Humedad relativa</div></article>
      <article class="metric"><div class="metric-top"><span>DISTANCIA FRONTAL</span><span class="metric-icon green">⌖</span></div><div class="metric-value">45<span> cm</span></div><div class="metric-foot">Medición ultrasónica de prueba</div></article>
      <article class="metric"><div class="metric-top"><span>LECTURA MQ-2</span><span class="metric-icon orange">⌁</span></div><div class="metric-value">350</div><div class="metric-foot">Valor bruto del sensor · no es ppm</div></article>
    </section>
    <section class="content-grid">
      <article class="panel"><div class="panel-heading"><div><div class="eyebrow">ESTADO OPERATIVO</div><h3>Conectividad</h3></div><span class="status-dot" id="status-dot"></span></div><div class="connection-state"><div class="connection-symbol">⌁</div><div><strong id="connection-title">Comprobando API...</strong><p id="connection-detail">Consultando el servidor de Robot Inspector</p></div></div><div class="status-list"><div><span>Servidor API</span><b id="server-status">Verificando</b></div><div><span>Base de datos</span><b id="database-status">Verificando</b></div><div><span>Última comprobación</span><b id="last-check">—</b></div></div></article>
      <article class="panel" id="inspecciones"><div class="panel-heading"><div><div class="eyebrow">ACTIVIDAD</div><h3>Inspecciones</h3></div><span class="tag">MÓDULO</span></div><div class="empty-state"><div class="empty-icon">▤</div><strong>Preparado para inspeccionar</strong><p>La gestión de inicio, cierre e historial se habilitará en la siguiente etapa.</p></div></article>
      <article class="panel" id="alertas"><div class="panel-heading"><div><div class="eyebrow">SEGURIDAD Y EVENTOS</div><h3>Alertas recientes</h3></div><span class="tag orange-tag">REGISTRO</span></div><div class="empty-state"><div class="empty-icon warning">⚠</div><strong>Sin alertas cargadas en este panel</strong><p>La visualización del historial se conectará en la siguiente etapa.</p></div></article>
      <article class="panel"><div class="panel-heading"><div><div class="eyebrow">NOTA IMPORTANTE</div><h3>Uso del prototipo</h3></div><span class="tag orange-tag">PRECAUCIÓN</span></div><p class="note">Este panel es una herramienta de demostración y supervisión. Las lecturas de ejemplo no son datos en tiempo real. El prototipo no certifica que un espacio confinado sea seguro ni sustituye instrumentos profesionales ni los protocolos de seguridad.</p></article>
    </section>
    <footer>ROBOT INSPECTOR <span>·</span> Panel web v1.0 <span>·</span> Prototipo académico</footer>
  </main>
</div>`;

async function checkApi() {
  const button = document.querySelector('#refresh');
  button.disabled = true; button.textContent = 'Consultando...';
  let data = null, ok = false;
  try {
    const response = await fetch(`${API_BASE}/api/estado`);
    data = await response.json();
    ok = response.ok && data.servidor === 'Activo' && data.baseDatos === 'Conectada';
  } catch (_) {}
  document.querySelector('#connection-label').textContent = ok ? 'API conectada' : 'API sin conexión';
  document.querySelector('#connection-title').textContent = ok ? 'Comunicación establecida' : 'No se pudo conectar';
  document.querySelector('#connection-detail').textContent = ok ? 'La API respondió correctamente.' : 'Revisa la conexión o vuelve a intentarlo.';
  document.querySelector('#server-status').textContent = data?.servidor ?? 'Sin respuesta';
  document.querySelector('#database-status').textContent = data?.baseDatos ?? 'No disponible';
  document.querySelector('#last-check').textContent = new Date().toLocaleTimeString('es-PE');
  document.querySelector('#side-status').textContent = ok ? 'API conectada' : 'Sin conexión con API';
  document.querySelector('#status-dot').classList.toggle('offline', !ok);
  document.querySelector('#connection-label').classList.toggle('offline-text', !ok);
  button.disabled = false; button.textContent = '↻ Actualizar';
}
document.querySelector('#refresh').addEventListener('click', checkApi);
checkApi();
