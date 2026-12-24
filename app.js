// Sticky header dark -> white transition on scroll
const header = document.getElementById('siteHeader');
const menuBtn = document.getElementById('menuBtn');
const mobileNav = document.getElementById('mobileNav');

function updateHeaderOnScroll() {
  if (!header) return;
  if (window.scrollY > 40) {
    header.classList.add('is-scrolled');
  } else {
    header.classList.remove('is-scrolled');
  }
}
window.addEventListener('scroll', updateHeaderOnScroll, { passive: true });
updateHeaderOnScroll();

menuBtn?.addEventListener('click', () => {
  const isOpen = !mobileNav.hidden;
  mobileNav.hidden = isOpen;
  menuBtn.setAttribute('aria-expanded', String(!isOpen));
});

mobileNav?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    mobileNav.hidden = true;
    menuBtn.setAttribute('aria-expanded', 'false');
  });
});

// Copy email button
const copyEmailBtn = document.getElementById('copyEmailBtn');
copyEmailBtn?.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText('bup346@psu.edu');
    const prev = copyEmailBtn.textContent;
    copyEmailBtn.textContent = 'Copied!';
    setTimeout(() => (copyEmailBtn.textContent = prev), 1800);
  } catch {
    copyEmailBtn.textContent = 'bup346@psu.edu';
  }
});

// Research Thrusts Tab Switcher
const RESEARCH_DATA = {
  thermoelectrics: {
    title: 'Thermal Device Application & Characterization',
    summary:
      'From nanostructured BiSbTe alloys to high-entropy half-Heusler and cascaded skutterudite modules, ECMD turns waste heat into solid-state electrical power and precision cooling.',
    bullets: [
      'High-entropy half-Heusler thermoelectric generators targeting ~15% conversion efficiency.',
      'Transient liquid phase sintering for cascaded skutterudite/half-Heusler modules.',
      'Prototype exhaust waste-heat recovery systems for automotive and rotorcraft engines.',
      'Hot-extruded BiSeTe microstructures for enhanced Peltier cooling.',
    ],
    focusLabel: 'Core Systems & Methods',
    tags: ['BiSbTe', 'Half-Heusler', 'Skutterudite', 'SPS', 'Hot Extrusion', 'WHR'],
    metric: 'ZT ≈ 1.4+ (BiSbTe) · ~15% TEG eff.',
  },
  solar: {
    title: 'Solar Module Application & Characterization',
    summary:
      'Interdisciplinary photovoltaics research spanning scalable perovskite synthesis, lead-free absorbers, device stability, and bio/semiconductor interfaces.',
    bullets: [
      'Simultaneous mechanical and chemical synthesis of long-range-ordered perovskites.',
      'Module-level reliability, encapsulation, and high-efficiency tandem architectures.',
      'Semiconductor interfaces enabling artificial retinas and energy-efficient memristors.',
    ],
    focusLabel: 'Key Focus Areas',
    tags: ['Perovskites', 'Lead-Free PV', 'Tandem Cells', 'Memristors', 'Stability'],
    metric: 'Nature Synthesis (2025) & scalable processing',
  },
  m3f: {
    title: 'Multifunctional Materials Manufacturing (M3F)',
    summary:
      'Structure–property–processing–performance studies of dielectric, piezoelectric, magnetic, and electrocaloric materials across bulk ceramics and thick/thin films.',
    bullets: [
      'Textured piezoelectric ceramics for high-coupling actuators and transducers.',
      'Dielectric and electrocaloric materials for solid-state thermal management.',
      'Integrated magnetic–piezoelectric heterostructures for sensor platforms.',
    ],
    focusLabel: 'Materials Platforms',
    tags: ['Piezoelectrics', 'Dielectrics', 'Electrocaloric', 'Textured Ceramics', 'Thin Films'],
    metric: 'Bulk ceramics to thick/thin-film devices',
  },
  harvesting: {
    title: 'Ambient Energy Harvesting',
    summary:
      'Device architectures designed to capture ambient vibrations, stray magnetic fields, waste heat, and light to power autonomous sensors and embedded electronics.',
    bullets: [
      'Magneto-mechano-electric (MME) and piezoelectric vibration harvesters.',
      'Hybrid thermal–solar harvesting concepts for low-power wireless nodes.',
      'Compact packaging and power-conditioning integration.',
    ],
    focusLabel: 'Energy Sources',
    tags: ['Vibrations', 'Magnetic Fields', 'Thermal', 'Solar', 'Autonomous Sensors'],
    metric: 'Self-powered sensing & IoT applications',
  },
  biosensing: {
    title: 'Biosensing & Bio-Hybrid Electronics',
    summary:
      'Bridging biology, materials science, and data science to create responsive bio-hybrid memory, sensing interfaces, and diagnostic platforms.',
    bullets: [
      'Synthetic DNA integration with perovskite semiconductor platforms.',
      'High-sensitivity, low-power bio-electronic transduction interfaces.',
      'Data-driven signal interpretation for diagnostic sensing.',
    ],
    focusLabel: 'Interdisciplinary Pillars',
    tags: ['Bio-Hybrid', 'DNA–Perovskite', 'Sensors', 'Neuromorphic', 'Data Science'],
    metric: 'Convergence of biology & semiconductors',
  },
};

const researchPanel = document.getElementById('researchPanel');
const tabBtns = document.querySelectorAll('.tab-btn');

function renderResearchTab(key) {
  const d = RESEARCH_DATA[key];
  if (!d || !researchPanel) return;
  researchPanel.innerHTML = `
    <div>
      <h3>${d.title}</h3>
      <p>${d.summary}</p>
      <ul class="tab-bullets">
        ${d.bullets.map((b) => `<li>${b}</li>`).join('')}
      </ul>
    </div>
    <div class="tab-meta-box">
      <h4>${d.focusLabel}</h4>
      <p style="margin-bottom:0.4rem;color:#0f172a;font-weight:600;">${d.metric}</p>
      <div class="tag-row">
        ${d.tags.map((t) => `<span>${t}</span>`).join('')}
      </div>
    </div>
  `;
}

tabBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    tabBtns.forEach((b) => {
      b.classList.remove('is-active');
      b.setAttribute('aria-selected', 'false');
    });
    btn.classList.add('is-active');
    btn.setAttribute('aria-selected', 'true');
    renderResearchTab(btn.dataset.tab);
  });
});
renderResearchTab('thermoelectrics');

// ------------------------------------------------------------
// 1. Hero Canvas: Scroll-driven Thermal Lattice & Phonon Scatter
// ------------------------------------------------------------
const heroCanvas = document.getElementById('heroCanvas');
const heroCtx = heroCanvas?.getContext('2d');
const heroScrollReadout = document.getElementById('heroScrollReadout');
const heroHotTemp = document.getElementById('heroHotTemp');

const heroParticles = Array.from({ length: 42 }, (_, i) => ({
  x: Math.random(),
  y: (i % 7) / 6.5 + 0.06 + (Math.random() - 0.5) * 0.05,
  speed: 0.0018 + Math.random() * 0.0025,
  size: 2.2 + Math.random() * 2.4,
  phase: Math.random() * Math.PI * 2,
}));

let scrollRatio = 0;
window.addEventListener(
  'scroll',
  () => {
    scrollRatio = Math.min(1, Math.max(0, window.scrollY / 520));
    const hotK = Math.round(420 + scrollRatio * 380);
    const deltaT = hotK - 300;
    if (heroHotTemp) heroHotTemp.textContent = `${hotK} K`;
    if (heroScrollReadout) {
      heroScrollReadout.textContent = `ΔT ${deltaT} K · ${scrollRatio > 0.45 ? 'high carrier flux' : 'phonon scatter'}`;
    }
  },
  { passive: true }
);

function drawHeroCanvas(t) {
  if (!heroCtx || !heroCanvas) return;
  const w = heroCanvas.width;
  const h = heroCanvas.height;
  heroCtx.clearRect(0, 0, w, h);

  // Gradient background (cold blue left -> hot orange right)
  const bg = heroCtx.createLinearGradient(0, 0, w, 0);
  bg.addColorStop(0, 'rgba(14, 165, 233, 0.16)');
  bg.addColorStop(0.5, 'rgba(15, 23, 42, 0.92)');
  bg.addColorStop(1, `rgba(249, 115, 22, ${0.22 + scrollRatio * 0.22})`);
  heroCtx.fillStyle = bg;
  heroCtx.fillRect(0, 0, w, h);

  // Subtle nanostructured grain grid
  const cols = 10;
  const rows = 6;
  heroCtx.strokeStyle = 'rgba(148, 163, 184, 0.11)';
  heroCtx.lineWidth = 1;
  for (let c = 1; c < cols; c++) {
    const x = (c / cols) * w;
    heroCtx.beginPath();
    heroCtx.moveTo(x, 0);
    heroCtx.lineTo(x, h);
    heroCtx.stroke();
  }
  for (let r = 1; r < rows; r++) {
    const y = (r / rows) * h;
    heroCtx.beginPath();
    heroCtx.moveTo(0, y);
    heroCtx.lineTo(w, y);
    heroCtx.stroke();
  }

  // Lattice nodes vibrating hotter on the right
  for (let c = 0; c <= cols; c++) {
    for (let r = 0; r <= rows; r++) {
      const heat = c / cols;
      const amp = (1 + scrollRatio * 2.2) * heat * 3.6;
      const nx = (c / cols) * w + Math.sin(t * 0.004 + c * 1.7 + r) * amp;
      const ny = (r / rows) * h + Math.cos(t * 0.0045 + r * 1.3 + c) * amp;
      heroCtx.beginPath();
      heroCtx.arc(nx, ny, 2.2, 0, Math.PI * 2);
      heroCtx.fillStyle = `rgba(${Math.round(56 + heat * 193)}, ${Math.round(189 - heat * 74)}, ${Math.round(248 - heat * 226)}, 0.45)`;
      heroCtx.fill();
    }
  }

  // Flowing charge carriers from hot (right) -> cold (left)
  heroParticles.forEach((p) => {
    const fluxBoost = 1 + scrollRatio * 1.8;
    p.x -= p.speed * fluxBoost;
    if (p.x < 0) p.x = 1;
    const px = p.x * w;
    const py = p.y * h + Math.sin(t * 0.003 + p.phase) * (5 + scrollRatio * 5);

    const mix = p.x;
    const r = Math.round(56 + mix * 193);
    const g = Math.round(189 - mix * 60);
    const b = Math.round(248 - mix * 210);
    heroCtx.beginPath();
    heroCtx.arc(px, py, p.size, 0, Math.PI * 2);
    heroCtx.fillStyle = `rgb(${r},${g},${b})`;
    heroCtx.shadowColor = `rgb(${r},${g},${b})`;
    heroCtx.shadowBlur = 10;
    heroCtx.fill();
    heroCtx.shadowBlur = 0;
  });

  if (heroCanvas) {
  requestAnimationFrame(drawHeroCanvas);
}
}
if (heroCanvas) {
  requestAnimationFrame(drawHeroCanvas);
}

// ------------------------------------------------------------
// 2. Interactive Thermoelectric Couple & ZT Explorer
// ------------------------------------------------------------
const MATERIALS = {
  hehh: {
    name: 'Half-Heusler (High-Entropy)',
    defaultTh: 700,
    defaultTc: 300,
    ztFn: (tAvg) => Math.max(0.35, Math.min(1.55, 0.55 + (tAvg - 300) * 0.0028)),
    accent: '#3b82f6',
  },
  bisbte: {
    name: 'BiSbTe Nanocomposite',
    defaultTh: 430,
    defaultTc: 300,
    ztFn: (tAvg) => {
      const peak = 1.4;
      const dist = (tAvg - 375) / 140;
      return Math.max(0.4, peak * Math.exp(-dist * dist));
    },
    accent: '#38bdf8',
  },
  cascade: {
    name: 'Skutterudite / HH Cascade',
    defaultTh: 820,
    defaultTc: 300,
    ztFn: (tAvg) => Math.max(0.5, Math.min(1.65, 0.72 + (tAvg - 320) * 0.0026)),
    accent: '#60a5fa',
  },
};

const materialSelect = document.getElementById('materialSelect');
const hotSlider = document.getElementById('hotTempSlider');
const coldSlider = document.getElementById('coldTempSlider');
const resetLabBtn = document.getElementById('resetLabBtn');

const outDeltaT = document.getElementById('outDeltaT');
const outZT = document.getElementById('outZT');
const outEff = document.getElementById('outEff');
const outCarnot = document.getElementById('outCarnot');
const hotTempVal = document.getElementById('hotTempVal');
const coldTempVal = document.getElementById('coldTempVal');
const labMaterialBadge = document.getElementById('labMaterialBadge');

const teCanvas = document.getElementById('teCanvas');
const teCtx = teCanvas?.getContext('2d');
const curveCanvas = document.getElementById('curveCanvas');
const curveCtx = curveCanvas?.getContext('2d');

const carriers = Array.from({ length: 28 }, (_, i) => ({
  leg: i % 2 === 0 ? 'p' : 'n',
  pos: Math.random(),
  lane: 0.25 + (i % 7) * 0.08,
}));

function calcTE(th, tc, matKey) {
  const safeTh = Math.max(th, tc + 10);
  const dt = safeTh - tc;
  const tAvg = (safeTh + tc) / 2;
  const zt = MATERIALS[matKey].ztFn(tAvg);
  const carnot = dt / safeTh;
  const root = Math.sqrt(1 + zt);
  const eff = carnot * ((root - 1) / (root + tc / safeTh));
  return { th: safeTh, tc, dt, zt, carnot: carnot * 100, eff: eff * 100 };
}

function drawCurve(matKey, th, tc) {
  if (!curveCtx || !curveCanvas) return;
  const w = curveCanvas.width;
  const h = curveCanvas.height;
  const pad = { l: 42, r: 16, t: 16, b: 26 };
  const pw = w - pad.l - pad.r;
  const ph = h - pad.t - pad.b;

  curveCtx.clearRect(0, 0, w, h);
  curveCtx.fillStyle = '#07090d';
  curveCtx.fillRect(0, 0, w, h);

  const maxDt = 650;
  const maxEff = 70;

  // Grid
  curveCtx.strokeStyle = 'rgba(255,255,255,0.08)';
  curveCtx.lineWidth = 1;
  [20, 40, 60].forEach((val) => {
    const y = pad.t + ph - (val / maxEff) * ph;
    curveCtx.beginPath();
    curveCtx.moveTo(pad.l, y);
    curveCtx.lineTo(w - pad.r, y);
    curveCtx.stroke();
    curveCtx.fillStyle = '#8290a8';
    curveCtx.font = '10px JetBrains Mono, monospace';
    curveCtx.fillText(`${val}%`, 6, y + 3);
  });

  // Carnot curve
  curveCtx.strokeStyle = 'rgba(148, 163, 184, 0.45)';
  curveCtx.setLineDash([4, 4]);
  curveCtx.lineWidth = 1.5;
  curveCtx.beginPath();
  for (let dt = 0; dt <= maxDt; dt += 15) {
    const res = calcTE(tc + dt, tc, matKey);
    const x = pad.l + (dt / maxDt) * pw;
    const y = pad.t + ph - (Math.min(maxEff, res.carnot) / maxEff) * ph;
    if (dt === 0) curveCtx.moveTo(x, y);
    else curveCtx.lineTo(x, y);
  }
  curveCtx.stroke();
  curveCtx.setLineDash([]);

  // TE efficiency curve
  curveCtx.strokeStyle = MATERIALS[matKey].accent;
  curveCtx.lineWidth = 2.4;
  curveCtx.beginPath();
  for (let dt = 0; dt <= maxDt; dt += 15) {
    const res = calcTE(tc + dt, tc, matKey);
    const x = pad.l + (dt / maxDt) * pw;
    const y = pad.t + ph - (Math.min(maxEff, res.eff) / maxEff) * ph;
    if (dt === 0) curveCtx.moveTo(x, y);
    else curveCtx.lineTo(x, y);
  }
  curveCtx.stroke();

  // Current operating point dot
  const cur = calcTE(th, tc, matKey);
  const cx = pad.l + (Math.min(maxDt, cur.dt) / maxDt) * pw;
  const cy = pad.t + ph - (Math.min(maxEff, cur.eff) / maxEff) * ph;
  curveCtx.beginPath();
  curveCtx.arc(cx, cy, 5, 0, Math.PI * 2);
  curveCtx.fillStyle = '#f97316';
  curveCtx.fill();
  curveCtx.strokeStyle = '#fff';
  curveCtx.lineWidth = 1.5;
  curveCtx.stroke();

  curveCtx.fillStyle = '#94a3b8';
  curveCtx.font = '10px JetBrains Mono, monospace';
  curveCtx.fillText('0 K', pad.l, h - 8);
  curveCtx.fillText('ΔT = 300 K', pad.l + pw * 0.43, h - 8);
  curveCtx.fillText('650 K', w - 42, h - 8);
}

function updateLabReadouts() {
  if (!materialSelect || !hotSlider || !coldSlider) return;
  const matKey = materialSelect.value;
  let th = Number(hotSlider.value);
  const tc = Number(coldSlider.value);
  if (th <= tc + 10) {
    th = tc + 10;
    hotSlider.value = String(th);
  }
  const r = calcTE(th, tc, matKey);
  hotTempVal.textContent = `${r.th} K`;
  coldTempVal.textContent = `${r.tc} K`;
  outDeltaT.textContent = `${r.dt} K`;
  outZT.textContent = r.zt.toFixed(2);
  outEff.textContent = `${r.eff.toFixed(1)}%`;
  outCarnot.textContent = `${r.carnot.toFixed(1)}%`;
  labMaterialBadge.textContent = MATERIALS[matKey].name;
  drawCurve(matKey, r.th, r.tc);
}

materialSelect?.addEventListener('change', () => {
  const m = MATERIALS[materialSelect.value];
  hotSlider.value = String(m.defaultTh);
  coldSlider.value = String(m.defaultTc);
  updateLabReadouts();
});
hotSlider?.addEventListener('input', updateLabReadouts);
coldSlider?.addEventListener('input', updateLabReadouts);
resetLabBtn?.addEventListener('click', () => {
  materialSelect.value = 'hehh';
  hotSlider.value = '700';
  coldSlider.value = '300';
  updateLabReadouts();
});

function animateTECouple() {
  if (!teCtx || !teCanvas) return;
  const w = teCanvas.width;
  const h = teCanvas.height;
  const th = Number(hotSlider?.value || 700);
  const tc = Number(coldSlider?.value || 300);
  const dt = Math.max(10, th - tc);
  const speed = 0.002 + (dt / 650) * 0.011;

  teCtx.clearRect(0, 0, w, h);
  teCtx.fillStyle = '#07090d';
  teCtx.fillRect(0, 0, w, h);

  // Hot top plate
  const hotGrad = teCtx.createLinearGradient(120, 32, 520, 32);
  hotGrad.addColorStop(0, '#ea580c');
  hotGrad.addColorStop(1, '#f97316');
  teCtx.fillStyle = hotGrad;
  teCtx.fillRect(110, 28, 420, 32);
  teCtx.fillStyle = '#fff';
  teCtx.font = 'bold 12px JetBrains Mono, monospace';
  teCtx.fillText(`HOT SIDE · ${th} K`, 245, 48);

  // Copper interconnect
  teCtx.fillStyle = '#d97706';
  teCtx.fillRect(150, 60, 340, 14);

  // P-type leg (left) and N-type leg (right)
  const pX = 165;
  const nX = 365;
  const legW = 110;
  const legY = 74;
  const legH = 152;

  const legGrad = teCtx.createLinearGradient(0, legY, 0, legY + legH);
  legGrad.addColorStop(0, 'rgba(249, 115, 22, 0.35)');
  legGrad.addColorStop(1, 'rgba(56, 189, 248, 0.25)');
  teCtx.fillStyle = legGrad;
  teCtx.fillRect(pX, legY, legW, legH);
  teCtx.fillRect(nX, legY, legW, legH);

  teCtx.strokeStyle = 'rgba(255,255,255,0.22)';
  teCtx.lineWidth = 1.2;
  teCtx.strokeRect(pX, legY, legW, legH);
  teCtx.strokeRect(nX, legY, legW, legH);

  // Leg labels
  teCtx.fillStyle = '#e2e8f0';
  teCtx.font = 'bold 13px Inter, sans-serif';
  teCtx.fillText('P-type', pX + 34, legY + legH / 2 + 5);
  teCtx.fillText('N-type', nX + 34, legY + legH / 2 + 5);

  // Animate holes (P) & electrons (N) moving hot -> cold
  carriers.forEach((c) => {
    c.pos = (c.pos + speed) % 1;
    const isP = c.leg === 'p';
    const x = (isP ? pX : nX) + legW * c.lane;
    const y = legY + 10 + c.pos * (legH - 20);
    teCtx.beginPath();
    teCtx.arc(x, y, 4.2, 0, Math.PI * 2);
    teCtx.fillStyle = isP ? '#fb923c' : '#38bdf8';
    teCtx.shadowColor = teCtx.fillStyle;
    teCtx.shadowBlur = 8;
    teCtx.fill();
    teCtx.shadowBlur = 0;

    teCtx.fillStyle = '#090b10';
    teCtx.font = 'bold 8px JetBrains Mono, monospace';
    teCtx.fillText(isP ? '+' : '−', x - 2.3, y + 2.8);
  });

  // Cold bottom plates + load indicator
  teCtx.fillStyle = '#0284c7';
  teCtx.fillRect(110, 226, 175, 30);
  teCtx.fillRect(355, 226, 175, 30);
  teCtx.fillStyle = '#e0f2fe';
  teCtx.font = 'bold 11px JetBrains Mono, monospace';
  teCtx.fillText(`COLD · ${tc} K`, 150, 245);
  teCtx.fillText(`COLD · ${tc} K`, 395, 245);

  // External load wire & pill
  teCtx.strokeStyle = '#60a5fa';
  teCtx.lineWidth = 2;
  teCtx.beginPath();
  teCtx.moveTo(285, 241);
  teCtx.lineTo(355, 241);
  teCtx.stroke();
  teCtx.fillStyle = '#1e3a8a';
  teCtx.fillRect(300, 229, 40, 24);
  teCtx.strokeRect(300, 229, 40, 24);
  teCtx.fillStyle = '#fff';
  teCtx.font = 'bold 10px JetBrains Mono, monospace';
  teCtx.fillText('LOAD', 307, 245);

  requestAnimationFrame(animateTECouple);
}

if (materialSelect) {
  updateLabReadouts();
}
if (teCanvas) {
  requestAnimationFrame(animateTECouple);
}

// ------------------------------------------------------------
// 3. Publications Loader, Search & Filter
// ------------------------------------------------------------
const topCitedList = document.getElementById('topCitedList');
const pubList = document.getElementById('pubList');
const pubSearch = document.getElementById('pubSearch');
const pubYearFilter = document.getElementById('pubYearFilter');
const catChips = document.querySelectorAll('.chip');

let allPubs = [];
let activeCategory = 'All';

function buildPubCard(p, showCitation = false) {
  return `
    <article class="pub-card">
      <div>
        <div class="pub-meta">
          <span class="pub-year-tag">${p.year}</span>
          <span class="pub-venue">${p.venue}</span>
          ${showCitation && p.citationLabel ? `<span class="pub-badge" style="background:#041e42;color:#f5cc42;border-color:#041e42;font-weight:700;">${p.citationLabel}</span>` : ''}
          ${p.badge ? `<span class="pub-badge">${p.badge}</span>` : ''}
        </div>
        <h3>
          <a href="${p.url}" target="_blank" rel="noopener">${p.title}</a>
        </h3>
        <p class="pub-authors">${p.authors}</p>
        <p class="pub-highlight">${p.highlight}</p>
      </div>
      <div class="pub-actions">
        <a class="btn btn-outline btn-sm" href="${p.url}" target="_blank" rel="noopener">View ↗</a>
        <button class="btn btn-outline btn-sm copy-cite-btn" type="button" data-cite="${p.authors} (${p.year}). ${p.title}. ${p.venue}.">
          Copy cite
        </button>
      </div>
    </article>
  `;
}

function wireCopyCiteButtons(scope) {
  scope?.querySelectorAll('.copy-cite-btn').forEach((btn) => {
    btn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(btn.dataset.cite);
        btn.textContent = 'Copied!';
        setTimeout(() => (btn.textContent = 'Copy cite'), 1500);
      } catch {
        btn.textContent = 'Error';
      }
    });
  });
}

function renderTopCited() {
  if (!topCitedList) return;
  const topItems = allPubs
    .filter((p) => p.topCited)
    .sort((a, b) => (a.citationRank || 99) - (b.citationRank || 99));
  topCitedList.innerHTML = topItems.map((p) => buildPubCard(p, true)).join('');
  wireCopyCiteButtons(topCitedList);
}

function renderPubs() {
  if (!pubList) return;
  const q = (pubSearch?.value || '').trim().toLowerCase();
  const yr = pubYearFilter?.value || 'All';

  const filtered = allPubs.filter((p) => {
    const matchCat = activeCategory === 'All' || p.category === activeCategory;
    const matchYr = yr === 'All' || String(p.year) === yr;
    const matchQ =
      !q ||
      p.title.toLowerCase().includes(q) ||
      p.authors.toLowerCase().includes(q) ||
      p.venue.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q);
    return matchCat && matchYr && matchQ;
  });

  if (filtered.length === 0) {
    pubList.innerHTML = `<p style="color:#525c68;padding:1rem 0;font-family:var(--sans);">No publications match your search filters.</p>`;
    return;
  }

  const FIELD_ORDER = [
    { key: 'Thermoelectrics', label: 'Thermoelectrics & Waste Heat Recovery — Most Recent First' },
    { key: 'Solar & Perovskites', label: 'Solar Modules & Perovskites — Most Recent First' },
    { key: 'M3F Ceramics', label: 'Multifunctional Materials & Ceramics (M3F) — Most Recent First' },
    { key: 'Energy Harvesting & Biosensing', label: 'Energy Harvesting & Biosensing — Most Recent First' },
  ];

  const groups = FIELD_ORDER.map((f) => ({
    label: f.label,
    items: filtered
      .filter((p) => p.category === f.key)
      .sort((a, b) => b.year - a.year || (a.citationRank || 99) - (b.citationRank || 99)),
  })).filter((g) => g.items.length > 0);

  pubList.innerHTML = groups
    .map(
      (g) => `
        <div class="pub-group-head">
          <span>${g.label}</span>
          <span>${g.items.length}</span>
        </div>
        ${g.items.map((p) => buildPubCard(p, false)).join('')}
      `
    )
    .join('');

  wireCopyCiteButtons(pubList);
}

async function loadPublications() {
  try {
    const res = await fetch('data/publications.json');
    allPubs = await res.json();
    const years = [...new Set(allPubs.map((p) => p.year))].sort((a, b) => b - a);
    years.forEach((y) => {
      const opt = document.createElement('option');
      opt.value = String(y);
      opt.textContent = String(y);
      pubYearFilter?.appendChild(opt);
    });
    renderTopCited();
    renderPubs();
  } catch {
    if (pubList) {
      pubList.innerHTML = `<p style="color:#525c68;">Unable to load <code>data/publications.json</code> when opened via <code>file://</code>. Run a local server (or deploy to Vercel) to view publications.</p>`;
    }
  }
}

pubSearch?.addEventListener('input', renderPubs);
pubYearFilter?.addEventListener('change', renderPubs);
catChips.forEach((chip) => {
  chip.addEventListener('click', () => {
    catChips.forEach((c) => c.classList.remove('is-active'));
    chip.classList.add('is-active');
    activeCategory = chip.dataset.cat;
    renderPubs();
  });
});

if (pubList) {
  loadPublications();
}
