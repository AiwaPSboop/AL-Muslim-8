/* Word popup: meaning + recitation (by word / by ayah) */
(() => {
  'use strict';
  const API = 'https://api.quran.com/api/v4';
  const LUHAIDAN = 'https://cdn.jsdelivr.net/gh/its3li/quran-word-timings@v1.0.0/data/muhammad-al-luhaidan/quran-com/';
  /* id = Quran.com ayah-by-ayah recitation id */
  const RECITERS = {
    luhaidan: { label: 'Al-Luhaidan' },
    alafasy: { label: 'Mishary Alafasy', id: 7 },
    sudais: { label: 'As-Sudais', id: 3 },
    shuraim: { label: 'Ash-Shuraim', id: 10 },
    basit: { label: 'Abdul Basit', id: 2 },
    husary: { label: 'Al-Husary', id: 6 },
    minshawi: { label: 'Al-Minshawi', id: 9 },
    shatri: { label: 'Ash-Shatri', id: 4 }
  };
  const $ = (s) => document.querySelector(s);

  /* Shared memory + Cache API JSON fetcher (reused by player.js to avoid duplicate downloads) */
  const memo = new Map();
  const CACHE_NAME = 'am-quran-v1';
  const json = (url) => {
    if (!memo.has(url)) {
      memo.set(url, (async () => {
        let store;
        try {
          store = await caches.open(CACHE_NAME);
          const hit = await store.match(url);
          if (hit) return await hit.json();
        } catch {}
        const r = await fetch(url);
        if (!r.ok) throw new Error(r.status);
        const d = await r.json();
        try { if (store) await store.put(url, new Response(JSON.stringify(d), { headers: { 'Content-Type': 'application/json' } })); } catch {}
        return d;
      })().catch((e) => { memo.delete(url); throw e; }));
    }
    return memo.get(url);
  };
  window.amCachedJson = json;

  const pad = (n) => String(n).padStart(3, '0');
  const pref = { speed: 1 };
  try { Object.assign(pref, JSON.parse(localStorage.getItem('am:word'))); } catch {}

  let reciter = 'luhaidan'; // always the default when the app opens

  const box = document.createElement('div');
  box.id = 'wp'; box.hidden = true; box.setAttribute('role', 'dialog'); box.setAttribute('aria-label', 'Word meaning');
  box.innerHTML = `<div class="wh" title="Drag to move"><span>✦ Word Options</span><span id="wpRef" class="wp-ref"></span><button id="wpX" class="chip" type="button" aria-label="Close">×</button></div>
    <b id="wpWord" lang="ar" dir="rtl"></b><p id="wpMean" aria-live="polite" dir="ltr"></p>
    <div class="wr wp-acts"><button id="wpOne" class="chip" type="button">▶ Word</button><button id="wpAyah" class="chip" type="button">▶ Ayah</button><button id="wpStop" class="chip" type="button">■ Stop</button><button id="wpCopy" class="chip" type="button">Copy</button></div>
    <div class="wr wp-sels"><select id="wpRec" aria-label="Reciter">${Object.entries(RECITERS).map(([k, r]) => `<option value="${k}">${r.label}</option>`).join('')}</select>
    <select id="wpSpeed" aria-label="Speed"><option value="0.5">0.5×</option><option value="0.75">0.75×</option><option value="1">1×</option><option value="1.25">1.25×</option></select></div>
    <p id="wpNote" role="status"></p>`;
  document.body.append(box);

  const audio = new Audio();
  audio.preload = 'auto';
  audio.preservesPitch = true;
  window.amMuteWord = (m) => { audio.muted = m; };

  let cur = null, stopAt = Infinity, timer = null, run = 0;
  const noteEl = $('#wpNote'), meanEl = $('#wpMean'), wordEl = $('#wpWord');
  const note = (t) => { noteEl.textContent = t; };
  function stop() {
    run++;
    clearInterval(timer);
    timer = null;
    stopAt = Infinity;
    audio.onloadedmetadata = audio.onerror = audio.onended = null;
    audio.pause();
  }

  async function meaning() {
    const at = cur;
    meanEl.textContent = '…';
    try {
      const d = await json(`${API}/verses/by_key/${at.s}:${at.a}?words=true&word_translation_language=en&word_fields=text_qpc_hafs`);
      const w = d?.verse?.words?.find((x) => x.position === at.p);
      if (at !== cur) return;
      at.wordAudio = w?.audio_url ? `https://audio.qurancdn.com/${w.audio_url}` : '';
      meanEl.textContent = w?.translation?.text || 'Meaning not available.';
    } catch {
      if (at === cur) meanEl.textContent = 'Meaning could not load.';
    }
  }

  /* Returns { url, ayah:[from,to], word:[from,to] | null } in milliseconds */
  async function track(key, s, a, p) {
    if (key === 'luhaidan') {
      const d = await json(`${LUHAIDAN}${pad(s)}.json`);
      const v = d?.verse_timings?.find((x) => x.verse_key === `${s}:${a}`);
      if (!v) return null;
      const w = (v.segments || []).find((x) => x[0] === p);
      return { url: d.audio_url, ayah: [v.timestamp_from, v.timestamp_to], word: w ? [w[1], w[2]] : null };
    }
    const d = await json(`${API}/verses/by_key/${s}:${a}?audio=${RECITERS[key].id}`);
    const au = d?.verse?.audio;
    if (!au?.url) throw new Error('missing');
    const url = /^https?:/.test(au.url) ? au.url : au.url.startsWith('//') ? `https:${au.url}` : `https://verses.quran.com/${au.url}`;
    // segment: [from, to, start, end] (word indexes) or [word, start, end]
    const g = (au.segments || []).find((x) => (x.length > 3 ? x[0] < p && p <= x[1] : x[0] === p));
    return { url, ayah: [0, null], word: g ? g.slice(-2) : null };
  }

  async function playRange(url, from, to) {
    const id = run;
    if (audio.dataset.url !== url || audio.readyState < 1) {
      audio.dataset.url = url;
      audio.src = url;
      await new Promise((ok, no) => {
        const done = (fn, arg) => {
          audio.onloadedmetadata = audio.onerror = null;
          fn(arg);
        };
        audio.onloadedmetadata = () => done(ok);
        audio.onerror = () => { delete audio.dataset.url; done(no, new Error('audio')); };
      });
    }
    if (id !== run) return;
    audio.currentTime = from / 1000;
    audio.playbackRate = pref.speed;
    stopAt = to === null ? Infinity : to / 1000;
    audio.onended = () => { if (id === run) { clearInterval(timer); timer = null; note(''); } };
    await audio.play();
    if (id !== run) { audio.pause(); return; }
    clearInterval(timer);
    if (Number.isFinite(stopAt)) {
      timer = setInterval(() => {
        if (id !== run || audio.currentTime >= stopAt || audio.ended) {
          clearInterval(timer); timer = null;
          if (id === run) { audio.pause(); note(''); }
        }
      }, 40);
    }
  }

  window.amStopWord = () => { stop(); note(''); };
  async function play(kind) {
    if (!window.amEnough?.()) { note('Recitation needs at least 2 people.'); return; }
    window.amPausePlayer?.();
    stop();
    const id = run, at = cur, key = reciter;
    if (!at) return;
    note('Loading…');
    try {
      let t = null;
      try { t = await track(key, at.s, at.a, at.p); } catch {}
      if (id !== run) return;
      const range = t && (kind === 'ayah' ? t.ayah : t.word);
      if (range) { note(RECITERS[key].label); await playRange(t.url, range[0], range[1]); return; }
      if (kind === 'word' && at.wordAudio) {
        note(`${RECITERS[key].label}: word audio not available. Playing Quran.com standard voice.`);
        audio.dataset.url = at.wordAudio;
        audio.src = at.wordAudio;
        audio.playbackRate = pref.speed;
        audio.onended = () => { if (id === run) note(''); };
        await audio.play();
        return;
      }
      note(`${RECITERS[key].label}: ayah audio could not load.`);
    } catch {
      if (id === run) note('Audio could not play. Tap again.');
    }
  }

  /* Anchored Liquid Glass Popover right on the clicked word (draggable too) */
  let pos = null, grip = null, activeWordEl = null;
  function placeAtWord(targetEl) {
    box.classList.add('float');
    document.body.classList.remove('wp-dock');
    const padX = 12, padY = 12;
    const bw = box.offsetWidth || 276;
    const bh = box.offsetHeight || 220;
    if (targetEl && targetEl.getBoundingClientRect) {
      const r = targetEl.getBoundingClientRect();
      let left = r.left + r.width / 2 - bw / 2;
      left = Math.max(padX, Math.min(left, innerWidth - bw - padX));
      let top = r.top - bh - 12;
      if (top < 62) top = r.bottom + 12;
      top = Math.max(padY, Math.min(top, innerHeight - bh - padY));
      pos = { x: Math.round(left), y: Math.round(top) };
    } else if (!pos) {
      pos = { x: Math.round((innerWidth - bw) / 2), y: Math.round(Math.max(70, (innerHeight - bh) / 2)) };
    }
    box.style.left = `${Math.max(padX, Math.min(pos.x, innerWidth - bw - padX))}px`;
    box.style.top = `${Math.max(padY, Math.min(pos.y, innerHeight - bh - padY))}px`;
  }
  const head = box.querySelector('.wh');
  head.onpointerdown = (e) => {
    if (e.target.closest('button')) return;
    const r = box.getBoundingClientRect();
    grip = { dx: e.clientX - r.left, dy: e.clientY - r.top };
    head.setPointerCapture(e.pointerId);
  };
  head.onpointermove = (e) => {
    if (!grip) return;
    pos = { x: e.clientX - grip.dx, y: e.clientY - grip.dy };
    placeAtWord(null);
  };
  head.onpointerup = head.onpointercancel = () => { grip = null; };
  addEventListener('resize', () => { if (!box.hidden) placeAtWord(activeWordEl); }, { passive: true });

  const clearWordHl = () => {
    if (activeWordEl) { activeWordEl.classList.remove('w-active'); activeWordEl = null; }
  };
  const close = () => { stop(); clearWordHl(); box.hidden = true; document.body.classList.remove('wp-dock'); };

  window.amWord = (s, a, p, text, targetEl) => {
    stop(); note('');
    clearWordHl();
    cur = { s, a, p, text, wordAudio: '' };
    wordEl.textContent = text;
    const refEl = $('#wpRef');
    if (refEl) refEl.textContent = `${s}:${a}`;
    if (targetEl) { activeWordEl = targetEl; activeWordEl.classList.add('w-active'); }
    box.hidden = false;
    box.classList.remove('wp-pop');
    void box.offsetWidth;
    box.classList.add('wp-pop');
    placeAtWord(targetEl);
    meaning();
    track(reciter, s, a, p).catch(() => {}); // warm up
  };
  $('#wpRec').value = reciter; $('#wpSpeed').value = pref.speed;
  const save = () => { try { localStorage.setItem('am:word', JSON.stringify(pref)); } catch {} };
  $('#wpRec').onchange = (e) => { reciter = e.target.value; stop(); note(''); };
  $('#wpSpeed').onchange = (e) => { pref.speed = Number(e.target.value); audio.playbackRate = pref.speed; save(); };
  $('#wpOne').onclick = () => play('word');
  $('#wpAyah').onclick = () => play('ayah');
  $('#wpStop').onclick = () => { stop(); note(''); };
  $('#wpCopy').onclick = async () => {
    if (!cur) return;
    const str = `${cur.text} — ${meanEl.textContent} (${cur.s}:${cur.a})`;
    try { await navigator.clipboard.writeText(str); note('Copied!'); setTimeout(() => { if (noteEl.textContent === 'Copied!') note(''); }, 1200); } catch { note('Copy unavailable'); }
  };
  $('#wpX').onclick = close;
  document.addEventListener('pointerdown', (e) => {
    if (box.hidden) return;
    if (e.target.closest('#wp') || e.target.closest('#qText span[data-k]')) return;
    close();
  });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !box.hidden) close(); });
})();
