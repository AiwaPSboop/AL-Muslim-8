(() => {
  'use strict';

  // Free, open-source Hadith API (fawazahmed0/hadith-api, Sunnah.com collections, CORS-enabled, no API key needed)
  const BASES = [
    'https://cdn.jsdelivr.net/gh/fawazahmed0/hadith-api@1',
    'https://raw.githubusercontent.com/fawazahmed0/hadith-api/1'
  ];

  const BOOKS = [
    { id: 'bukhari',  name: 'Sahih al-Bukhari',       ar: 'صحيح البخاري',       author: 'Imam al-Bukhari',         count: '7,563 Hadiths', books: '97 Chapters', theme: 'emerald', badge: 'Sahih' },
    { id: 'muslim',   name: 'Sahih Muslim',           ar: 'صحيح مسلم',          author: 'Imam Muslim',             count: '7,563 Hadiths', books: '57 Chapters', theme: 'teal',    badge: 'Sahih' },
    { id: 'abudawud', name: 'Sunan Abi Dawud',        ar: 'سنن أبي داود',       author: 'Imam Abu Dawud',          count: '5,274 Hadiths', books: '43 Chapters', theme: 'sapphire',badge: 'Sunan' },
    { id: 'tirmidhi', name: "Jami' at-Tirmidhi",      ar: 'جامع الترمذي',      author: 'Imam at-Tirmidhi',        count: '3,956 Hadiths', books: '49 Chapters', theme: 'burgundy',badge: 'Jami' },
    { id: 'nasai',    name: "Sunan an-Nasa'i",        ar: 'سنن النسائي',        author: "Imam an-Nasa'i",          count: '5,758 Hadiths', books: '51 Chapters', theme: 'bronze',  badge: 'Sunan' },
    { id: 'ibnmajah', name: 'Sunan Ibn Majah',        ar: 'سنن ابن ماجه',       author: 'Imam Ibn Majah',          count: '4,341 Hadiths', books: '38 Chapters', theme: 'indigo',  badge: 'Sunan' },
    { id: 'malik',    name: 'Muwatta Malik',          ar: 'موطأ مالك',          author: 'Imam Malik',              count: '1,858 Hadiths', books: '61 Chapters', theme: 'forest',  badge: 'Muwatta' },
    { id: 'nawawi',   name: '40 Hadith an-Nawawi',    ar: 'الأربعون النووية',   author: 'Imam an-Nawawi',          count: '42 Hadiths',    books: 'Complete',    theme: 'plum',    badge: '40 Hadith' },
    { id: 'qudsi',    name: '40 Hadith Qudsi',        ar: 'الأحاديث القدسية',   author: 'Sacred Narrations',       count: '40 Hadiths',    books: 'Complete',    theme: 'obsidian',badge: 'Qudsi' },
    { id: 'dehlawi',  name: '40 Hadith Dehlawi',      ar: 'أربعين دهلوي',       author: 'Shah Waliullah',          count: '40 Hadiths',    books: 'Complete',    theme: 'jade',    badge: '40 Hadith' }
  ];

  const mem = new Map();
  let infoData = null;
  let curBook = null;
  let curSections = [];
  let curSecIdx = 0;
  let curLang = 'both'; // 'both' | 'en' | 'ar'
  let curItems = [];
  let reqSeq = 0;

  const fetchJson = async (path) => {
    if (mem.has(path)) return mem.get(path);
    const cacheName = 'am-hadith-v2';
    if ('caches' in window) {
      try {
        const c = await caches.open(cacheName);
        for (const base of BASES) {
          const hit = await c.match(`${base}/${path}`);
          if (hit) { const data = await hit.json(); mem.set(path, data); return data; }
        }
      } catch {}
    }
    const fetchOne = async (base) => {
      const url = `${base}/${path}`;
      const r = await fetch(url);
      if (!r.ok) throw new Error(String(r.status));
      if ('caches' in window) caches.open(cacheName).then((c) => c.put(url, r.clone())).catch(() => {});
      return r.json();
    };
    const data = await Promise.any(BASES.map(fetchOne));
    mem.set(path, data);
    return data;
  };

  const getInfo = async () => {
    if (infoData) return infoData;
    infoData = await fetchJson('info.json');
    return infoData;
  };

  const esc = (s) => String(s || '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  const renderBooks = () => {
    const grid = document.getElementById('hadithGrid');
    if (!grid) return;
    getInfo().catch(() => {});
    grid.innerHTML = BOOKS.map((b, i) => `
      <button type="button" class="hb-card hb-${b.theme}" data-book="${b.id}" aria-label="Open ${esc(b.name)}">
        <div class="hb-cover hb-real-cover">
          <img class="hb-bg-img" src="${i % 2 === 0 ? 'icons/group-quran.jpg?v=95' : 'icons/solo-quran.jpg?v=95'}" alt="" loading="lazy">
          <span class="hb-spine" aria-hidden="true"></span>
          <span class="hb-pill">${esc(b.badge)}</span>
          <span class="hb-ar" dir="rtl" lang="ar">${esc(b.ar)}</span>
          <strong class="hb-en">${esc(b.name)}</strong>
          <span class="hb-author">${esc(b.author)}</span>
        </div>
        <div class="hb-meta">
          <span>${esc(b.count)}</span>
          <span>${esc(b.books)}</span>
        </div>
      </button>
    `).join('');

    grid.querySelectorAll('.hb-card').forEach((btn) => {
      btn.addEventListener('click', () => openBook(btn.dataset.book));
    });
  };

  const showShelf = () => {
    const shelf = document.getElementById('hadithShelf');
    const reader = document.getElementById('hadithReader');
    if (shelf) shelf.hidden = false;
    if (reader) reader.hidden = true;
    curBook = null;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderHadiths = (filter = '') => {
    const list = document.getElementById('hadithList');
    const status = document.getElementById('hadithStatus');
    if (!list) return;
    const q = filter.trim().toLowerCase();
    const items = q
      ? curItems.filter((h) =>
          String(h.num).includes(q) ||
          (h.en || '').toLowerCase().includes(q) ||
          (h.ar || '').includes(q)
        )
      : curItems;

    if (status) {
      const sec = curSections[curSecIdx];
      status.textContent = sec
        ? `${sec.title} · ${items.length} ${items.length === 1 ? 'Hadith' : 'Hadiths'}`
        : `${items.length} Hadiths`;
    }

    if (!items.length) {
      list.innerHTML = '<div class="hd-empty">No matching Hadiths in this chapter. Try another word or chapter.</div>';
      return;
    }

    const showAr = curLang === 'both' || curLang === 'ar';
    const showEn = curLang === 'both' || curLang === 'en';

    const frag = document.createDocumentFragment();
    const sec = curSections[curSecIdx];
    const refBook = curBook?.name || 'Hadith';
    const refSec = sec ? `Chapter ${curSecIdx + 1}: ${sec.title}` : '';
    items.forEach((h) => {
      const card = document.createElement('article');
      card.className = 'hd-card';
      const gradeHtml = h.grade ? `<span class="hd-grade">${esc(h.grade)}</span>` : '';
      const refLine = [refBook, refSec, `Hadith ${h.num}`].filter(Boolean).join(' · ');
      card.innerHTML = `
        <header class="hd-card-head">
          <span class="hd-num">Hadith #${esc(h.num)}</span>
          ${gradeHtml}
        </header>
        ${showAr && h.ar ? `<p class="hd-ar" dir="rtl" lang="ar">${esc(h.ar)}</p>` : ''}
        ${showEn && h.en ? `<p class="hd-en">${esc(h.en)}</p>` : ''}
        <footer class="hd-card-foot">
          <span class="hd-ref">${esc(refLine)}</span>
        </footer>
      `;
      frag.appendChild(card);
    });
    list.replaceChildren(frag);
  };

  const prefetchSection = (bookId, secObj) => {
    if (!bookId || !secObj) return;
    fetchJson(`editions/eng-${bookId}/sections/${secObj.id}.min.json`).catch(() => {});
    fetchJson(`editions/ara-${bookId}/sections/${secObj.id}.min.json`).catch(() => {});
  };

  const loadSection = async (idx) => {
    if (!curBook || !curSections.length) return;
    curSecIdx = Math.max(0, Math.min(curSections.length - 1, idx));
    const sec = curSections[curSecIdx];
    const mySeq = ++reqSeq;

    const sel = document.getElementById('hadithSecSel');
    const prevBtn = document.getElementById('hadithPrevSec');
    const nextBtn = document.getElementById('hadithNextSec');
    const list = document.getElementById('hadithList');
    const status = document.getElementById('hadithStatus');
    const search = document.getElementById('hadithSearch');

    if (sel) sel.value = String(curSecIdx);
    if (prevBtn) prevBtn.disabled = curSecIdx <= 0;
    if (nextBtn) nextBtn.disabled = curSecIdx >= curSections.length - 1;
    if (search) search.value = '';
    if (status) status.textContent = `Loading ${sec.title}…`;
    if (list) list.innerHTML = '<div class="hd-loading">Loading authentic Hadiths…<div class="ios-upd-indet" aria-hidden="true"><div class="ios-upd-indet-bar"></div></div></div>';

    try {
      const enProm = fetchJson(`editions/eng-${curBook.id}/sections/${sec.id}.min.json`);
      const arProm = fetchJson(`editions/ara-${curBook.id}/sections/${sec.id}.min.json`).catch(() => null);

      const enData = await enProm;
      if (mySeq !== reqSeq) return;

      curItems = (enData?.hadiths || []).map((h, i) => {
        const num = h.hadithnumber ?? (i + 1);
        const gradeObj = Array.isArray(h.grades) && h.grades.length ? h.grades[0] : null;
        return {
          num,
          en: (h.text || '').trim(),
          ar: '',
          grade: gradeObj?.grade || ''
        };
      }).filter((h) => h.en);

      // Render immediately on English arrival for ultra-fast perceived load
      renderHadiths('');
      window.scrollTo({ top: 0, behavior: 'smooth' });

      // Merge Arabic as soon as ready
      const arData = await arProm;
      if (mySeq !== reqSeq) return;
      if (arData?.hadiths?.length) {
        const arMap = new Map();
        arData.hadiths.forEach((h) => {
          if (h.hadithnumber != null) arMap.set(String(h.hadithnumber), (h.text || '').trim());
        });
        curItems.forEach((item, i) => {
          item.ar = arMap.get(String(item.num)) || (arData.hadiths[i]?.text || '').trim();
        });
        renderHadiths(search?.value || '');
      }

      // Silently prefetch next chapter so Next Chapter is instant
      if (curSecIdx + 1 < curSections.length) {
        setTimeout(() => prefetchSection(curBook?.id, curSections[curSecIdx + 1]), 150);
      }
    } catch (err) {
      if (mySeq !== reqSeq) return;
      if (status) status.textContent = 'Connection error';
      if (list) {
        list.innerHTML = `<div class="hd-empty">${esc(err.message)} <button type="button" class="chip" id="hdRetry">Retry</button></div>`;
        document.getElementById('hdRetry')?.addEventListener('click', () => loadSection(curSecIdx));
      }
    }
  };

  const openBook = async (bookId) => {
    const book = BOOKS.find((b) => b.id === bookId);
    if (!book) return;
    curBook = book;

    const shelf = document.getElementById('hadithShelf');
    const reader = document.getElementById('hadithReader');
    const titleEn = document.getElementById('hadithBookTitle');
    const titleAr = document.getElementById('hadithBookAr');
    const sel = document.getElementById('hadithSecSel');
    const list = document.getElementById('hadithList');
    const status = document.getElementById('hadithStatus');

    if (shelf) shelf.hidden = true;
    if (reader) reader.hidden = false;
    if (titleEn) titleEn.textContent = book.name;
    if (titleAr) titleAr.textContent = book.ar;
    if (status) status.textContent = 'Loading chapters…';
    if (list) list.innerHTML = '<div class="hd-loading">Opening ' + esc(book.name) + '…<div class="ios-upd-indet" aria-hidden="true"><div class="ios-upd-indet-bar"></div></div></div>';
    window.scrollTo({ top: 0, behavior: 'smooth' });

    try {
      const info = await getInfo();
      const meta = info?.[book.id]?.metadata || {};
      const secs = meta.sections || {};
      curSections = Object.entries(secs)
        .filter(([, name]) => name && String(name).trim())
        .sort((a, b) => Number(a[0]) - Number(b[0]))
        .map(([id, title]) => ({ id, title: String(title).trim() }));

      if (!curSections.length) curSections = [{ id: '1', title: book.name }];

      if (sel) {
        sel.innerHTML = curSections.map((s, idx) =>
          `<option value="${idx}">${idx + 1}. ${esc(s.title)}</option>`
        ).join('');
      }
      await loadSection(0);
    } catch (err) {
      if (status) status.textContent = 'Could not load chapters';
      if (list) list.innerHTML = `<div class="hd-empty">${esc(err.message)}</div>`;
    }
  };

  const init = () => {
    renderBooks();
    document.getElementById('hadithBackBooks')?.addEventListener('click', showShelf);
    document.getElementById('hadithSecSel')?.addEventListener('change', (e) => {
      loadSection(Number(e.target.value) || 0);
    });
    document.getElementById('hadithPrevSec')?.addEventListener('click', () => loadSection(curSecIdx - 1));
    document.getElementById('hadithNextSec')?.addEventListener('click', () => loadSection(curSecIdx + 1));
    document.getElementById('hadithSearch')?.addEventListener('input', (e) => renderHadiths(e.target.value));
    document.querySelectorAll('#hadithLangSeg button').forEach((btn) => {
      btn.addEventListener('click', () => {
        curLang = btn.dataset.hlang || 'both';
        document.querySelectorAll('#hadithLangSeg button').forEach((b) => {
          b.classList.toggle('active', b === btn);
          b.setAttribute('aria-pressed', String(b === btn));
        });
        renderHadiths(document.getElementById('hadithSearch')?.value || '');
      });
    });

    // Hadith Text Zoom In / Zoom Out (80% - 160%, saved in localStorage)
    const ZKEY = 'am:hZoom';
    let hZoom = 1;
    try { hZoom = Math.min(1.6, Math.max(0.8, parseFloat(localStorage.getItem(ZKEY) || '1') || 1)); } catch {}
    const applyHZoom = () => {
      const reader = document.getElementById('hadithReader');
      if (reader) reader.style.setProperty('--hz', String(hZoom));
      const val = document.getElementById('hZoomVal');
      if (val) val.textContent = `${Math.round(hZoom * 100)}%`;
      const zin = document.getElementById('hZoomIn');
      const zout = document.getElementById('hZoomOut');
      if (zin) zin.disabled = hZoom >= 1.6;
      if (zout) zout.disabled = hZoom <= 0.8;
      try { localStorage.setItem(ZKEY, hZoom.toFixed(2)); } catch {}
    };
    document.getElementById('hZoomIn')?.addEventListener('click', () => {
      hZoom = Math.min(1.6, Math.round((hZoom + 0.1) * 10) / 10);
      applyHZoom();
    });
    document.getElementById('hZoomOut')?.addEventListener('click', () => {
      hZoom = Math.max(0.8, Math.round((hZoom - 0.1) * 10) / 10);
      applyHZoom();
    });
    applyHZoom();
  };

  window.amShowHadithShelf = () => {
    showShelf();
    getInfo().catch(() => {}); // pre-warm book chapters metadata so clicking any book is instant
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
