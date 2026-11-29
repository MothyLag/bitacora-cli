// Bitácora — landing. JS mínimo: descarga por plataforma, versión desde GitHub Releases,
// botones «Copiar» y la regata de la sección «Publica otra versión».

const CONFIG = {
  repo: 'MothyLag/bitacora-cli',
  installUrl: 'https://raw.githubusercontent.com/MothyLag/bitacora-cli/main/install.sh',
};

const RELEASES = `https://github.com/${CONFIG.repo}/releases`;

const PLATFORMS = {
  'linux-amd64': { label: 'Linux x86_64', ext: 'tar.gz' },
  'linux-arm64': { label: 'Linux ARM64', ext: 'tar.gz' },
  'darwin-arm64': { label: 'macOS Apple Silicon', ext: 'tar.gz' },
  'darwin-amd64': { label: 'macOS Intel', ext: 'tar.gz' },
};
// Windows todavía no tiene binario publicado: se detecta para orientar, no para descargar.

/* ---------- Copiar ---------- */

const timers = new WeakMap();
let lastMessage = '';

function report(button, ok) {
  const tip = button.nextElementSibling;
  clearTimeout(timers.get(button));
  button.removeAttribute('data-copied');
  button.removeAttribute('data-failed');
  let message = ok ? 'Copiado' : 'No se pudo copiar';
  if (message === lastMessage) message += ' ';
  lastMessage = message;
  tip.textContent = '';
  void button.offsetWidth;
  button.setAttribute(ok ? 'data-copied' : 'data-failed', '');
  requestAnimationFrame(() => (tip.textContent = message));
  timers.set(button, setTimeout(() => {
    button.removeAttribute('data-copied');
    button.removeAttribute('data-failed');
    tip.textContent = '';
  }, 2000));
}

async function copy(button, target) {
  const text = target.dataset.copy ?? target.innerText.trim();
  if (!text) return;
  try {
    await navigator.clipboard.writeText(text);
    report(button, true);
  } catch {
    report(button, false);
  }
}

if ('CommandEvent' in window) {
  document.addEventListener('command', (event) => {
    if (event.command === '--copy') copy(event.source, event.target);
  }, true);
} else {
  document.addEventListener('click', (event) => {
    if (event.defaultPrevented) return;
    const button = event.target.closest('button[command="--copy"]');
    if (!button) return;
    const target = document.getElementById(button.getAttribute('commandfor'));
    if (target) copy(button, target);
  });
}

/* ---------- Plataforma ---------- */

async function detectPlatform() {
  const ua = navigator.userAgent;
  const uad = navigator.userAgentData;
  let os = null;
  let arch = 'amd64';
  let mobile = /Android|iPhone|iPad|iPod/i.test(ua) || uad?.mobile === true;

  if (uad?.platform) {
    const p = uad.platform.toLowerCase();
    if (p.includes('win')) os = 'windows';
    else if (p.includes('mac')) os = 'darwin';
    else if (p.includes('linux') || p.includes('chrome os')) os = 'linux';
    if (p.includes('android')) mobile = true;
    try {
      const v = await uad.getHighEntropyValues(['architecture']);
      if (v.architecture === 'arm') arch = 'arm64';
    } catch { /* sin datos de arquitectura: x86_64 */ }
  }
  if (!os) {
    if (/Windows/i.test(ua)) os = 'windows';
    else if (/Macintosh|Mac OS X/i.test(ua)) os = 'darwin';
    else if (/Linux|X11|CrOS/i.test(ua)) os = 'linux';
    if (/aarch64|arm64/i.test(ua)) arch = 'arm64';
  }
  // Safari en Mac no expone la arquitectura: la mayoría de las Mac actuales son Apple Silicon.
  if (os === 'darwin' && !uad) arch = 'arm64';
  if (mobile || !os) return null;
  if (os === 'windows') return 'windows';
  return `${os}-${arch}`;
}

/* ---------- Release ---------- */

async function fetchRelease() {
  try {
    const res = await fetch(`https://api.github.com/repos/${CONFIG.repo}/releases/latest`, {
      headers: { Accept: 'application/vnd.github+json' },
    });
    if (res.status === 404) return { state: 'none' };
    if (!res.ok) return { state: 'unknown' };
    const data = await res.json();
    return { state: 'ok', tag: data.tag_name, assets: data.assets ?? [] };
  } catch {
    return { state: 'unknown' };
  }
}

function assetFor(release, key) {
  const [os, arch] = key.split('-');
  const { ext } = PLATFORMS[key];
  const ver = release.tag.replace(/^v/, '');
  const name = `bita_${ver}_${os}_${arch}.${ext}`;
  const asset = release.assets.find((a) => a.name === name)
    ?? release.assets.find((a) => new RegExp(`_${os}_${arch}\\.${ext.replace('.', '\\.')}$`).test(a.name));
  return {
    name: asset?.name ?? name,
    url: asset?.browser_download_url ?? `${RELEASES}/latest/download/${name}`,
    size: asset?.size,
  };
}

const mb = (bytes) => `${Math.max(1, Math.round(bytes / 1e6))} MB`;

function setDownloadButtons({ href, label, platform }) {
  for (const a of document.querySelectorAll('#hero-download, #close-download')) {
    a.href = href;
    a.querySelector('[data-dl-label]').innerHTML = label;
    a.querySelector('[data-dl-platform]').textContent = platform;
  }
}

async function initDownloads() {
  const [key, release] = await Promise.all([detectPlatform(), fetchRelease()]);
  const rows = document.querySelectorAll('#dl-rows tr');
  const scriptCmd = `curl -fsSL ${CONFIG.installUrl} | sh`;
  for (const el of document.querySelectorAll('[data-script-cmd]')) el.textContent = scriptCmd;

  if (key) {
    for (const row of rows) {
      const k = row.dataset.os === 'windows' ? 'windows' : `${row.dataset.os}-${row.dataset.arch}`;
      row.classList.toggle('is-you', k === key);
    }
  }

  if (release.state === 'none') {
    // Honesto: todavía no hay release publicado. Se compila desde el código.
    setDownloadButtons({
      href: '#instalacion',
      label: 'Compilar desde el código',
      platform: 'Aún no hay release publicado',
    });
    const hero = document.querySelector('[data-hero-cmd]');
    hero.textContent = 'git clone https://github.com/MothyLag/bitacora-cli.git && cd bitacora-cli && go build -o bita ./cmd/bita';
    hero.closest('.oneliner').querySelector('.copy-button').setAttribute('aria-label', 'Copiar comandos para compilar desde el código');
    document.querySelector('[data-release-note]').innerHTML =
      'Los binarios llegan con el primer release. Requiere <strong>git</strong> y <strong>Go</strong>. <a href="#instalacion">Ver instalación</a>.';
    document.querySelector('[data-dl-lede]').innerHTML =
      'Todavía no hay un release publicado. Cuando exista, aquí estarán los binarios de cada plataforma; mientras tanto, <a href="#instalacion">compila desde el código</a>.';
    for (const cell of document.querySelectorAll('.dl-link')) {
      const soon = document.createElement('span');
      soon.className = 'badge-soon';
      soon.textContent = 'Próximamente';
      cell.replaceWith(soon);
    }
    document.getElementById('dl-meta').textContent = 'Los checksums SHA-256 (checksums.txt) y el tamaño de cada binario se publican con el primer release.';
    document.getElementById('acc-script').open = false;
    document.getElementById('acc-source').open = true;
    document.getElementById('foot-ver').textContent = 'sin publicar';
    return;
  }

  if (release.state === 'unknown') {
    // Sin respuesta de la API: se manda a la página del último release.
    setDownloadButtons({
      href: `${RELEASES}/latest`,
      label: 'Descargar <code>bita</code>',
      platform: PLATFORMS[key] ? `${PLATFORMS[key].label} · en GitHub Releases` : 'Linux y macOS',
    });
    return;
  }

  const ver = release.tag.replace(/^v/, '');
  document.getElementById('foot-ver').textContent = release.tag;

  for (const row of rows) {
    const k = `${row.dataset.os}-${row.dataset.arch}`;
    if (!PLATFORMS[k]) continue;
    const a = assetFor(release, k);
    row.querySelector('[data-file]').textContent = a.name;
    row.querySelector('.dl-link').href = a.url;
  }
  const manual = document.querySelector('[data-manual-cmd]');
  if (manual) manual.textContent = manual.textContent.replaceAll('<ver>', ver);

  const sums = release.assets.find((a) => a.name === 'checksums.txt');
  document.getElementById('checksums').href = sums?.browser_download_url ?? `${RELEASES}/latest/download/checksums.txt`;

  if (key === 'windows') {
    setDownloadButtons({ href: '#instalacion', label: 'Instalar <code>bita</code>', platform: `Windows: vía WSL o desde el código · ${release.tag}` });
  } else if (key) {
    const a = assetFor(release, key);
    setDownloadButtons({
      href: a.url,
      label: 'Descargar <code>bita</code>',
      platform: `${PLATFORMS[key].label} · ${release.tag}${a.size ? ` · ${mb(a.size)}` : ''}`,
    });
    if (a.size) document.querySelector('[data-dl-size]').textContent = `Tu archivo pesa ${mb(a.size)}.`;
  } else {
    setDownloadButtons({ href: '#descarga', label: 'Descargar <code>bita</code>', platform: `Linux y macOS · ${release.tag}` });
  }
}

/* ---------- Regata ---------- */

const RACE = [
  { v: '1.1.0', inc: 'menor' },
  { v: '1.2.0', inc: 'menor' },
  { v: '2.0.0', inc: 'mayor' },
  { v: '2.0.1', inc: 'parche' },
  { v: '2.1.0', inc: 'menor' },
];
const SAILS = ['sail-a-sun', 'sail-a-rose', 'sail-a-mint', 'sail-a-sky'];
const MAX_BOATS = 5;

function sessionId() {
  const bytes = crypto.getRandomValues(new Uint8Array(8));
  return `ses_${Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('')}`;
}

function boatHTML(ver, sail) {
  return `<svg class="boat" viewBox="0 0 200 240" aria-hidden="true"><path class="mast" d="M98 8h5v176h-5z"/><path class="${sail}" d="M100 12C40 30 18 110 44 176h112c26-66 4-146-56-164Z"/><path class="sail-white" d="M86 16c-14 40-18 110-12 160h52c6-50 2-120-12-160-8-4-20-4-28 0Z"/><circle class="sail-disc" cx="100" cy="104" r="42"/><text class="sail-num" x="100" y="112" text-anchor="middle" textLength="66" lengthAdjust="spacingAndGlyphs">${ver}</text><path class="hull" d="M22 182h156q-8 34-40 40H60q-30-8-38-40Z"/></svg>`;
}

function initRace() {
  const btn = document.getElementById('approve-btn');
  const fleet = document.getElementById('fleet');
  const log = document.getElementById('race-log').firstElementChild;
  const latest = document.getElementById('latest-ver');
  const race = fleet.closest('.race');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  let step = 0;
  let prev = '1.0.0';

  btn.addEventListener('click', () => {
    if (step >= RACE.length) {
      // Reinicia la simulación
      step = 0;
      prev = '1.0.0';
      fleet.querySelectorAll('.boat-item:nth-child(n+3)').forEach((b) => b.remove());
      latest.textContent = '1.0.0';
      log.textContent = 'Versión publicada: 1.0.0 (incremento menor; anterior: ninguna)';
      btn.innerHTML = '<code>bita approve</code>';
      return;
    }
    const { v, inc } = RACE[step];
    log.textContent = `Versión publicada: ${v} (incremento ${inc}; anterior: ${prev})\n\nLas sesiones nuevas de la API y el MCP ya usan la versión ${v}; las abiertas siguen en su versión fijada.`;
    latest.textContent = v;

    const li = document.createElement('li');
    li.className = 'boat-item is-new';
    li.dataset.ver = v;
    li.innerHTML = `${boatHTML(v, SAILS[(step + 2) % SAILS.length])}<span class="boat-cap"><code>${sessionId()}</code> fijada a <span class="digits">${v}</span></span>`;
    fleet.append(li);
    li.addEventListener('animationend', () => li.classList.remove('is-new'), { once: true });

    const boats = fleet.querySelectorAll('.boat-item');
    if (boats.length > MAX_BOATS) {
      const oldest = boats[0];
      if (reduce.matches) oldest.remove();
      else {
        oldest.classList.add('is-leaving');
        oldest.addEventListener('animationend', () => oldest.remove(), { once: true });
      }
    }
    fleet.scrollTo({ left: fleet.scrollWidth, behavior: reduce.matches ? 'auto' : 'smooth' });

    // Anillos en el agua donde entra el barco nuevo
    if (!reduce.matches) {
      const raceBox = race.getBoundingClientRect();
      const box = li.getBoundingClientRect();
      const x = Math.min(box.left + box.width / 2, raceBox.right - 40) - raceBox.left;
      const rings = document.createElement('span');
      rings.setAttribute('aria-hidden', 'true');
      rings.innerHTML = '<span class="ripple"></span><span class="ripple"></span><span class="ripple"></span>';
      rings.querySelectorAll('.ripple').forEach((r) => (r.style.insetInlineStart = `${x}px`));
      race.append(rings);
      setTimeout(() => rings.remove(), 2400);
    }

    prev = v;
    step += 1;
    if (step >= RACE.length) btn.textContent = 'Reiniciar la regata';
  });
}

/* ---------- Notas ancladas a la línea que explican ---------- */

function layoutNotes() {
  const wide = matchMedia('(min-width: 60.01rem)').matches;
  for (const block of document.querySelectorAll('.annotated')) {
    const notes = block.querySelectorAll('.notes li');
    const lines = block.querySelectorAll('.ln[data-note]');
    const list = block.querySelector('.notes');
    if (!wide) { list.style.minBlockSize = ''; continue; }
    const base = block.querySelector('.term').getBoundingClientRect().top;
    let floor = 0;
    notes.forEach((note, i) => {
      const line = lines[i];
      if (!line) return;
      const r = line.getBoundingClientRect();
      const top = Math.max(r.top - base + r.height / 2 - 13, floor);
      note.style.setProperty('--top', `${top}px`);
      floor = top + note.offsetHeight + 12;
    });
    list.style.minBlockSize = `${floor}px`;
  }
}

initDownloads();
initRace();
layoutNotes();
addEventListener('resize', layoutNotes);
document.fonts?.ready.then(layoutNotes);
