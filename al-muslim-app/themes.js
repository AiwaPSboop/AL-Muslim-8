(() => {
  'use strict';

  // 52 curated iOS 27 Liquid Glass themes: [id, name, bgDark, bgMid, accent, mode?]
  const THEMES = [
    ['emerald',     'Emerald Sanctuary', '#071513', '#0e2c26', '#e2b857'],
    ['deepdark',    'Deep Dark (OLED)',  '#000000', '#0a0a0c', '#e5e7eb'],
    ['clearglass',  'Clear Glass',       '#0d1117', '#1a202c', '#f8fafc', 'glass'],
    ['madinah',     'Madinah Green',     '#061710', '#0c3324', '#4ade80'],
    ['forest',      'Deep Forest',       '#08160d', '#12311d', '#86efac'],
    ['teal',        'Midnight Teal',     '#061619', '#0c3037', '#2dd4bf'],
    ['ocean',       'Ocean Abyss',       '#06131c', '#0c293c', '#38bdf8'],
    ['sapphire',    'Royal Sapphire',    '#081120', '#122444', '#60a5fa'],
    ['cobalt',      'Cobalt Night',      '#0a1024', '#16234d', '#818cf8'],
    ['indigo',      'Indigo Dusk',       '#0e0e24', '#1e1e4b', '#a5b4fc'],
    ['violet',      'Cosmic Violet',     '#130d24', '#291b4c', '#c084fc'],
    ['amethyst',    'Amethyst Silk',     '#180d22', '#341b48', '#d8b4fe'],
    ['plum',        'Plum Velvet',       '#1c0c1e', '#3c1940', '#e879f9'],
    ['orchid',      'Orchid Night',      '#1f0c1a', '#421836', '#f472b6'],
    ['rosewood',    'Rosewood',          '#1f0d14', '#421b2a', '#fb7185'],
    ['crimson',     'Crimson Ruby',      '#1e0c0f', '#40181f', '#f87171'],
    ['burgundy',    'Burgundy Wine',     '#1b0c10', '#3a1821', '#fda4af'],
    ['terracotta',  'Terracotta Warm',   '#1c100b', '#3b2116', '#fb923c'],
    ['amber',       'Amber Gold',        '#1a1308', '#382810', '#fbbf24'],
    ['saffron',     'Saffron Glow',      '#191408', '#362b11', '#facc15'],
    ['bronze',      'Bronze Desert',     '#17120c', '#322619', '#e2b857'],
    ['espresso',    'Espresso Dark',     '#140f0c', '#2b201a', '#d6b28d'],
    ['obsidian',    'Obsidian Black',    '#090b0d', '#161b20', '#e2b857'],
    ['graphite',    'Graphite Slate',    '#0d1014', '#1d242c', '#94a3b8'],
    ['titanium',    'Titanium Mist',     '#111417', '#242b31', '#cbd5e1'],
    ['arctic',      'Arctic Cyan',       '#06171b', '#0d333b', '#22d3ee'],
    ['turquoise',   'Turquoise Mist',    '#061816', '#0d3530', '#5eead4'],
    ['mint',        'Mint Jade',         '#071813', '#0f362a', '#6ee7b7'],
    ['olive',       'Olive Grove',       '#11160b', '#242f17', '#a3e635'],
    ['pine',        'Pine Shadow',       '#071510', '#102e23', '#34d399'],
    ['lagoon',      'Lagoon Deep',       '#06151a', '#0c2e38', '#67e8f9'],
    ['marine',      'Marine Blue',       '#07121e', '#0e263f', '#7dd3fc'],
    ['twilight',    'Twilight Navy',     '#09101f', '#132242', '#93c5fd'],
    ['starlight',   'Starlight Indigo',  '#0c0f22', '#1a2048', '#c7d2fe'],
    ['lavender',    'Lavender Dusk',     '#141024', '#2b224c', '#ddd6fe'],
    ['mulberry',    'Mulberry',          '#1b0e1f', '#391d42', '#f0abfc'],
    ['berry',       'Berry Noir',        '#1e0c17', '#401931', '#f9a8d4'],
    ['garnet',      'Garnet Deep',       '#1d0b0d', '#3e171b', '#fca5a5'],
    ['mahogany',    'Mahogany',          '#1b0f0c', '#3a1f18', '#fdba74'],
    ['cinnamon',    'Cinnamon',          '#1a110a', '#382414', '#fcd34d'],
    ['honey',       'Honey Brass',       '#181307', '#34290f', '#fde047'],
    ['sandstone',   'Sandstone',         '#16140f', '#2f2b20', '#e7d5a8'],
    ['charcoal',    'Charcoal Ink',      '#0b0c0e', '#191c20', '#f5d98c'],
    ['steel',       'Steel Blue',        '#0b1218', '#172633', '#bae6fd'],
    ['peacock',     'Peacock Teal',      '#061618', '#0c3135', '#34d399'],
    ['malachite',   'Malachite',         '#061811', '#0c3626', '#10b981'],
    ['viridian',    'Viridian',          '#071714', '#0e332c', '#2dd4bf'],
    ['cerulean',    'Cerulean',          '#071420', '#0e2b44', '#38bdf8'],
    ['periwinkle',  'Periwinkle Dark',   '#0d1024', '#1c224c', '#a5b4fc'],
    ['aurora',      'Aurora Green',      '#061914', '#0c382c', '#a7f3d0'],
    ['desertgold',  'Desert Gold',       '#171209', '#312613', '#f5d98c'],
    ['kaaba',       'Kiswah Gold',       '#09090a', '#181714', '#f2c96b']
  ];

  const KEY = 'am:theme50';

  const hexToRgb = (hex) => {
    const h = hex.replace('#', '');
    return `${parseInt(h.slice(0, 2), 16)},${parseInt(h.slice(2, 4), 16)},${parseInt(h.slice(4, 6), 16)}`;
  };

  const playCircleReveal = (x, y, bg2, accent, isGlass) => {
    let rip = document.getElementById('themeRipple');
    if (!rip) {
      rip = document.createElement('div');
      rip.id = 'themeRipple';
      rip.setAttribute('aria-hidden', 'true');
      document.body.appendChild(rip);
    }
    const maxR = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    );
    const size = Math.ceil(maxR * 2.15);
    rip.classList.remove('go');
    rip.style.width = `${size}px`;
    rip.style.height = `${size}px`;
    rip.style.left = `${x - size / 2}px`;
    rip.style.top = `${y - size / 2}px`;
    rip.style.background = isGlass
      ? 'radial-gradient(circle, rgba(255,255,255,.32) 0%, rgba(255,255,255,.12) 55%, rgba(255,255,255,.45) 96%, transparent 100%)'
      : `radial-gradient(circle, ${bg2}e8 0%, ${bg2}cc 62%, ${accent}aa 96%, transparent 100%)`;
    void rip.offsetWidth;
    rip.classList.add('go');
  };

  const applyTheme = (id, save = true, origin = null) => {
    const t = THEMES.find((x) => x[0] === id) || THEMES[0];
    const [tid, name, bg, bg2, accent, mode] = t;
    const isGlass = mode === 'glass';
    const bgRgb = hexToRgb(bg);
    const bg2Rgb = hexToRgb(bg2);
    const accRgb = hexToRgb(accent);

    if (origin) {
      playCircleReveal(origin.x, origin.y, bg2, accent, isGlass);
    }

    const commit = () => {
      const root = document.documentElement;
      document.body.classList.toggle('theme-glass', isGlass);
      document.body.classList.toggle('theme-oled', tid === 'deepdark');
      root.style.setProperty('--bg', bg);
      root.style.setProperty('--bg-2', bg2);
      root.style.setProperty('--surface', bg2);
      root.style.setProperty('--surface-2', bg);
      root.style.setProperty('--brass', accent);
      root.style.setProperty('--line-gold', `rgba(${accRgb},.38)`);
      root.style.setProperty('--th-bg-rgb', bgRgb);
      root.style.setProperty('--th-bg2-rgb', bg2Rgb);
      root.style.setProperty('--th-acc-rgb', accRgb);
      if (isGlass) {
        root.style.setProperty('--th-card', 'linear-gradient(160deg,rgba(255,255,255,.11),rgba(255,255,255,.04))');
        root.style.setProperty('--th-pill', 'linear-gradient(180deg,rgba(255,255,255,.14),rgba(255,255,255,.06))');
        document.body.style.background = 'radial-gradient(circle at 18% 0%, #242b38 0%, #10141c 56%, #080a0f 100%)';
      } else if (tid === 'deepdark') {
        root.style.setProperty('--th-card', 'linear-gradient(160deg,rgba(14,14,17,.96),rgba(0,0,0,.99))');
        root.style.setProperty('--th-pill', 'linear-gradient(180deg,rgba(18,18,22,.94),rgba(4,4,6,.98))');
        document.body.style.background = '#000000';
      } else {
        root.style.setProperty('--th-card', `linear-gradient(160deg,rgba(${bg2Rgb},.92),rgba(${bgRgb},.97))`);
        root.style.setProperty('--th-pill', `linear-gradient(180deg,rgba(${bg2Rgb},.88),rgba(${bgRgb},.95))`);
        document.body.style.background = `radial-gradient(circle at 20% 0%, ${bg2} 0%, ${bg} 62%, #040808 100%)`;
      }
      const meta = document.querySelector('meta[name="theme-color"]');
      if (meta) meta.setAttribute('content', bg);

      if (save) {
        try { localStorage.setItem(KEY, tid); } catch {}
      }

      ['themeCurName', 'themeModalCurName'].forEach((elId) => {
        const lbl = document.getElementById(elId);
        if (lbl) lbl.textContent = name;
      });
      const orb = document.getElementById('themeMiniOrb');
      if (orb) {
        orb.style.background = isGlass
          ? 'linear-gradient(145deg, rgba(255,255,255,.45), rgba(255,255,255,.08))'
          : `linear-gradient(145deg, ${bg2} 0%, ${bg} 55%, ${accent} 100%)`;
      }

      document.querySelectorAll('#themeGrid .th-item').forEach((btn) => {
        const on = btn.dataset.tid === tid;
        btn.classList.toggle('active', on);
        btn.setAttribute('aria-pressed', String(on));
      });
    };

    if (origin) setTimeout(commit, 180);
    else commit();
  };

  const renderGrid = () => {
    const grid = document.getElementById('themeGrid');
    if (!grid) return;
    let saved = 'emerald';
    try { saved = localStorage.getItem(KEY) || 'emerald'; } catch {}

    const frag = document.createDocumentFragment();
    THEMES.forEach(([id, name, bg, bg2, accent, mode]) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'th-item' + (id === saved ? ' active' : '');
      btn.dataset.tid = id;
      btn.setAttribute('aria-label', `${name} theme`);
      btn.setAttribute('aria-pressed', String(id === saved));
      const swBg = mode === 'glass'
        ? 'linear-gradient(145deg,rgba(255,255,255,.48) 0%,rgba(255,255,255,.10) 55%,rgba(255,255,255,.32) 100%)'
        : `linear-gradient(145deg,${bg2} 0%,${bg} 52%,${accent} 100%)`;
      btn.innerHTML = `<span class="th-swatch" style="background:${swBg}"></span><span class="th-label">${name}</span><span class="th-chk" aria-hidden="true">✓</span>`;
      btn.addEventListener('click', (e) => {
        const r = btn.getBoundingClientRect();
        const x = e.clientX || (r.left + r.width / 2);
        const y = e.clientY || (r.top + r.height / 2);
        applyTheme(id, true, { x, y });
      });
      frag.appendChild(btn);
    });
    grid.replaceChildren(frag);
    applyTheme(saved, false);

    document.getElementById('themeResetBtn')?.addEventListener('click', (e) => {
      applyTheme('emerald', true, { x: e.clientX || window.innerWidth / 2, y: e.clientY || 80 });
    });
  };

  window.AM_THEMES = THEMES;
  window.amApplyTheme = applyTheme;

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', renderGrid);
  else renderGrid();
})();
