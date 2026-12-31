(() => {
  'use strict';

  // 100% Free, Open-Source, Zero-API-Key Islamic Q&A Engine
  // Grounded in:
  // 1) Verified Authentic Islamic Knowledge Base (Quran & Sahih Hadith references)
  // 2) Live Quran.com v4 Search API (https://api.quran.com/api/v4/search)
  // 3) Live Open-Source Sunnah.com 40 Nawawi & 40 Qudsi Hadith Search (jsDelivr CDN)

  const KB = [
    {
      keys: ['pillar', 'pillars', 'five pillars', '5 pillars', 'basics of islam'],
      title: 'The Five Pillars of Islam',
      answer: 'Islam is built upon five pillars: (1) Shahadah — testifying that none has the right to be worshipped except Allah and Muhammad ﷺ is His Messenger, (2) Salah — establishing the five daily prayers, (3) Zakah — giving obligatory charity to those in need, (4) Sawm — fasting the month of Ramadan, and (5) Hajj — performing pilgrimage to Makkah once in a lifetime if able.',
      ref: 'Sahih al-Bukhari 8 · Sahih Muslim 16',
      qTerm: 'establish prayer zakah'
    },
    {
      keys: ['wudu', 'ablution', 'wash before prayer', 'how to make wudu'],
      title: 'How to Perform Wudu (Ablution)',
      answer: '1. Make intention (niyyah) in your heart and say Bismillah.\n2. Wash both hands up to the wrists (3×).\n3. Rinse the mouth and nose, then blow water out (3×).\n4. Wash the entire face from hairline to chin and ear to ear (3×).\n5. Wash the right arm then left arm up to and including the elbows (3×).\n6. Wipe over the head once with wet hands, then wipe the inside and outside of the ears.\n7. Wash the right foot then left foot up to and including the ankles (3×).',
      ref: 'Surah Al-Ma’idah 5:6 · Sahih al-Bukhari 159',
      qTerm: 'wash your faces'
    },
    {
      keys: ['anxiety', 'stress', 'sad', 'depress', 'worry', 'worried', 'peace', 'heart', 'calm'],
      title: 'Finding Peace & Relief from Anxiety',
      answer: 'Turn to Allah through remembrance (dhikr), calm prayer, and heartfelt dua. A powerful prophetic dua for anxiety is: “Allahumma inni a’udhu bika minal-hammi wal-hazan” (O Allah, I seek refuge in You from anxiety and grief). Remember that Allah never burdens a soul beyond what it can bear, and ease always follows hardship.',
      ref: 'Surah Ar-Ra’d 13:28 · Surah Ash-Sharh 94:5-6 · Sahih al-Bukhari 6369',
      qTerm: 'remembrance of Allah hearts find rest'
    },
    {
      keys: ['forgive', 'forgiveness', 'tawbah', 'repent', 'sin', 'sins', 'istighfar'],
      title: 'Seeking Allah’s Forgiveness (Tawbah)',
      answer: 'No matter how great a sin feels, Allah’s mercy is infinitely greater. Sincere repentance (Tawbah) has three steps: stop the sin immediately, feel genuine regret, and firmly resolve not to return to it (and restore rights if another person was wronged). Say “Astaghfirullaha wa atubu ilayh” often — Allah loves those who constantly return to Him.',
      ref: 'Surah Az-Zumar 39:53 · Sahih Muslim 2702',
      qTerm: 'despair of the mercy of Allah'
    },
    {
      keys: ['patience', 'sabr', 'hardship', 'test', 'trial', 'difficult'],
      title: 'Patience (Sabr) in Hardship',
      answer: 'True patience is holding steady with trust in Allah at the very first moment of hardship. Every fatigue, worry, or pain a believer endures with patience wipes away sins and raises their rank. Keep praying and saying “Inna lillahi wa inna ilayhi raji’un” and “HasbunAllahu wa ni’mal Wakil.”',
      ref: 'Surah Al-Baqarah 2:153 · Sahih al-Bukhari 5641',
      qTerm: 'Allah is with the patient'
    },
    {
      keys: ['parent', 'parents', 'mother', 'father', 'mom', 'dad'],
      title: 'Honoring Your Parents',
      answer: 'Right after worshipping Allah alone, the Quran commands kindness and gentleness toward parents. Speak to them softly, never say even “uff” in annoyance, serve them with humility, and continually make the Quranic dua: “Rabbir-hamhuma kama rabbayani saghira” (My Lord, have mercy upon them as they raised me when I was small).',
      ref: 'Surah Al-Isra 17:23-24 · Sahih al-Bukhari 5971',
      qTerm: 'kindness to parents'
    },
    {
      keys: ['salah', 'prayer', 'pray', 'namaz', 'fajr', 'dhuhr', 'asr', 'maghrib', 'isha'],
      title: 'Establishing the Five Daily Prayers',
      answer: 'Salah is the direct connection between you and Allah, performed five times daily: Fajr (2), Dhuhr (4), Asr (4), Maghrib (3), and Isha (4). Praying on time with calm presence (khushu) purifies the heart, washes away daily sins, and brings barakah into your entire schedule.',
      ref: 'Surah Al-Ankabut 29:45 · Sahih al-Bukhari 527',
      qTerm: 'establish prayer'
    },
    {
      keys: ['adhkar', 'morning', 'evening', 'dhikr', 'protection', 'ayat al kursi', 'kursi'],
      title: 'Morning & Evening Adhkar',
      answer: 'Guard your mornings (after Fajr) and evenings (after Asr) with Ayat al-Kursi (2:255), Surah Al-Ikhlas, Al-Falaq, and An-Nas (3× each), Sayyidul Istighfar, and “Bismillahilladhi la yadurru ma’as-mihi shay’un fil-ardi wa la fis-sama’i wa huwas-Sami’ul-Alim” (3×). These bring serenity and Allah’s protection all day and night.',
      ref: 'Sahih al-Bukhari 6306 · Sunan Abi Dawud 5088',
      qTerm: 'remember Allah morning evening'
    },
    {
      keys: ['jumuah', 'friday', 'kahf', 'salawat', 'durood'],
      title: 'Sunnahs of Jumu’ah (Friday)',
      answer: 'Friday is the best day of the week. Recommended Sunnahs include: performing Ghusl, wearing clean clothes, reciting Surah Al-Kahf (which brings light between the two Fridays), sending abundant Salawat upon the Prophet ﷺ, arriving early for Jumu’ah prayer, and making heartfelt dua in the final hour before Maghrib.',
      ref: 'Sahih Muslim 854 · Sunan an-Nasa’i 1384',
      qTerm: 'Friday prayer'
    },
    {
      keys: ['charity', 'sadaqah', 'zakat', 'zakah', 'donate', 'poor'],
      title: 'Charity (Sadaqah) & Zakah',
      answer: 'Charity never decreases wealth — it purifies it and multiplies barakah. Even a kind word, a sincere smile, or removing harm from the road is counted as Sadaqah. Zakah is the obligatory 2.5% annual charity on eligible savings held for a lunar year.',
      ref: 'Surah Al-Baqarah 2:261 · Sahih Muslim 2588',
      qTerm: 'spend in the way of Allah'
    },
    {
      keys: ['tahajjud', 'night prayer', 'qiyam', 'last third'],
      title: 'Tahajjud (Night Prayer)',
      answer: 'Tahajjud is prayed after sleeping in the last third of the night, in sets of 2 rak’ahs followed by Witr. In the last third of every night, Allah’s mercy descends in a special way to answer those who call upon Him, grant those who ask, and forgive those who seek forgiveness.',
      ref: 'Surah Al-Isra 17:79 · Sahih al-Bukhari 1145',
      qTerm: 'night prayer'
    },
    {
      keys: ['istikhara', 'decision', 'confused', 'choice'],
      title: 'Salat al-Istikhara (Seeking Guidance)',
      answer: 'When facing an important permissible decision, pray two voluntary rak’ahs outside forbidden times, then recite Dua al-Istikhara asking Allah to make the matter easy and blessed if it is good for your faith and life, or turn it away and guide you to what is better. Then proceed with trust in Allah.',
      ref: 'Sahih al-Bukhari 1162',
      qTerm: 'put your trust in Allah'
    },
    {
      keys: ['ramadan', 'fast', 'fasting', 'sawm', 'suhoor', 'iftar'],
      title: 'Fasting (Sawm) & Ramadan',
      answer: 'Fasting teaches taqwa (God-consciousness), self-restraint, and compassion. Eat Suhoor for its blessing, guard your tongue and eyes from harm, break your fast promptly at Maghrib with dates or water, and increase Quran recitation and charity.',
      ref: 'Surah Al-Baqarah 2:183 · Sahih al-Bukhari 1901',
      qTerm: 'fasting prescribed'
    },
    {
      keys: ['gratitude', 'grateful', 'shukr', 'thank', 'alhamdulillah'],
      title: 'Gratitude (Shukr)',
      answer: 'Gratitude is recognizing every blessing comes from Allah, praising Him with “Alhamdulillah,” and using His blessings in ways that please Him. Allah promises in the Quran: “If you are grateful, I will surely increase you [in favor].”',
      ref: 'Surah Ibrahim 14:7 · Sahih Muslim 2999',
      qTerm: 'grateful I will increase'
    },
    {
      keys: ['anger', 'angry', 'mad', 'temper'],
      title: 'Controlling Anger in Islam',
      answer: 'The Prophet ﷺ advised: “Do not get angry.” When anger rises: say “A’udhu billahi minash-Shaytanir-rajim,” stay silent, change your posture (sit if standing, lie down if sitting), and make cool wudu. True strength is restraining yourself in anger.',
      ref: 'Surah Ali ‘Imran 3:134 · Sahih al-Bukhari 6114',
      qTerm: 'restrain anger'
    }
  ];

  const SUGGESTIONS = [
    'Anxiety & Peace',
    'How to make Wudu',
    'Seeking Forgiveness',
    'Patience in hardship',
    'Morning Adhkar',
    'Jumu’ah Sunnahs'
  ];

  let miniHadiths = null;
  const loadMiniHadiths = async () => {
    if (miniHadiths) return miniHadiths;
    try {
      const [n, q] = await Promise.all([
        fetch('https://cdn.jsdelivr.net/gh/fawazahmed0/hadith-api@1/editions/eng-nawawi/sections/1.min.json').then((r) => r.ok ? r.json() : null).catch(() => null),
        fetch('https://cdn.jsdelivr.net/gh/fawazahmed0/hadith-api@1/editions/eng-qudsi/sections/1.min.json').then((r) => r.ok ? r.json() : null).catch(() => null)
      ]);
      miniHadiths = [
        ...(n?.hadiths || []).map((h) => ({ book: '40 Hadith an-Nawawi', num: h.hadithnumber, text: (h.text || '').trim() })),
        ...(q?.hadiths || []).map((h) => ({ book: '40 Hadith Qudsi', num: h.hadithnumber, text: (h.text || '').trim() }))
      ].filter((x) => x.text);
    } catch { miniHadiths = []; }
    return miniHadiths;
  };

  const esc = (s) => String(s || '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const stripHtml = (s) => String(s || '').replace(/<[^>]+>/g, '');

  const searchQuran = async (query) => {
    const clean = query.replace(/[^\w\s'-]/g, ' ').trim();
    if (!clean) return [];
    const url = `https://api.quran.com/api/v4/search?q=${encodeURIComponent(clean)}&size=3&language=en`;
    const r = await fetch(url);
    if (!r.ok) return [];
    const data = await r.json();
    return (data?.search?.results || []).slice(0, 3).map((v) => ({
      key: v.verse_key,
      ar: v.text || '',
      en: stripHtml(v.translations?.[0]?.text || '')
    })).filter((v) => v.en || v.ar);
  };

  const findKb = (q) => {
    const low = q.toLowerCase();
    for (const item of KB) {
      if (item.keys.some((k) => low.includes(k))) return item;
    }
    return null;
  };

  const extractKeywords = (q) => {
    const stop = new Set(['what', 'does', 'islam', 'say', 'about', 'how', 'to', 'in', 'the', 'of', 'for', 'a', 'an', 'is', 'are', 'can', 'i', 'my', 'me', 'tell', 'please', 'quran', 'hadith', 'allah', 'do', 'we', 'should']);
    const words = q.toLowerCase().replace(/[^a-z0-9\s]/g, ' ').split(/\s+/).filter((w) => w.length > 2 && !stop.has(w));
    return words.length ? words.slice(0, 4).join(' ') : q.trim();
  };

  const appendMsg = (html, role = 'bot') => {
    const chat = document.getElementById('aiChat');
    if (!chat) return null;
    const div = document.createElement('div');
    div.className = `ai-msg ai-${role}`;
    div.innerHTML = html;
    chat.appendChild(div);
    chat.scrollTop = chat.scrollHeight;
    return div;
  };

  const FANAR_URL = 'https://fanar-proxy.islamdhormo407.workers.dev';
  const FANAR_MODELS = ['Islamic-RAG', 'Fanar'];
  const history = [];

  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const withTimeout = (prom, ms = 25000) => Promise.race([
    prom,
    new Promise((_, rej) => setTimeout(() => rej(new Error('Timeout')), ms))
  ]);

  const formatMd = (raw) => {
    const safe = esc(raw || '');
    return safe
      .replace(/\*\*(.+?)\*\*/g, '<b>$1</b>')
      .replace(/\n/g, '<br>');
  };

  const callFanarAI = async (question, setThinking) => {
    const sysPrompt = 'You are AL Muslim Ai, a warm, knowledgeable, respectful Islamic assistant powered by Fanar Islamic AI. Answer the user clearly, thoroughly, and kindly in easy-to-understand language grounded in authentic Islam. Do not cut your answer short; give a complete, helpful response. For simple greetings like hi or salam, greet back warmly with Assalamu Alaikum and ask how you can help. For specific personal fiqh rulings, kindly advise consulting a qualified scholar.';
    const recent = history.slice(-6);
    const messages = [
      { role: 'system', content: sysPrompt },
      ...recent,
      { role: 'user', content: question }
    ];

    for (let attempt = 0; attempt < 2; attempt++) {
      for (let i = 0; i < FANAR_MODELS.length; i++) {
        const model = FANAR_MODELS[i];
        setThinking('AL Muslim Ai is thinking…');
        try {
          const r = await withTimeout(fetch(FANAR_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              model,
              messages,
              temperature: 0.4,
              stream: false
            })
          }), 25000);
          if (r.status === 429 || r.status >= 500) {
            setThinking('AL Muslim Ai is thinking…');
            continue;
          }
          if (!r.ok) continue;
          const d = await r.json();
          const msg = d?.choices?.[0]?.message;
          const txt = (msg?.content || '').trim();
          if (txt) {
            const refs = Array.isArray(msg?.references) ? msg.references : [];
            return { text: txt, via: `AL Muslim Ai · ${model}`, refs };
          }
        } catch {
          setThinking('AL Muslim Ai is thinking…');
        }
      }
      if (attempt === 0) {
        setThinking('AL Muslim Ai is thinking…');
        await wait(2000);
      }
    }
    return null;
  };

  const typeText = (el, text, onDone) => {
    const chat = document.getElementById('aiChat');
    const words = text.split(/(\s+)/);
    let idx = 0;
    let built = '';
    el.classList.add('ai-typing');
    const step = () => {
      const chunk = words.slice(idx, idx + 3).join('');
      idx += 3;
      built += chunk;
      el.innerHTML = formatMd(built);
      if (chat) chat.scrollTop = chat.scrollHeight;
      if (idx < words.length) {
        setTimeout(step, 20);
      } else {
        el.classList.remove('ai-typing');
        onDone?.();
      }
    };
    step();
  };

  const isGreeting = (q) => /^(hi|hello|hey|salam|salaam|assalamu\s*alaikum|as-salamu\s*alaykum|aoa|yo)\b[!.?\s]*$/i.test(q.trim());

  const CC_GLYPHS = ['·', '✢', '✳', '✶', '✻', '✽', '✻', '✶', '✳', '✢'];

  const ask = async (rawQ) => {
    const q = (rawQ || '').trim();
    if (!q) return;
    appendMsg(`<p>${esc(q)}</p>`, 'user');

    const loader = appendMsg(
      `<div class="cc-think"><span class="cc-spin" aria-hidden="true">✳</span><span class="cc-shimmer">Thinking…</span><span class="cc-sec">(0.0s)</span></div>`,
      'bot'
    );
    const spinEl = loader?.querySelector('.cc-spin');
    const secEl = loader?.querySelector('.cc-sec');
    const t0 = performance.now();
    let gIdx = 0;
    const spinTimer = setInterval(() => {
      gIdx = (gIdx + 1) % CC_GLYPHS.length;
      if (spinEl) spinEl.textContent = CC_GLYPHS[gIdx];
      if (secEl) secEl.textContent = `(${((performance.now() - t0) / 1000).toFixed(1)}s)`;
    }, 110);

    const setThinking = (msg) => {
      const lbl = loader?.querySelector('.cc-shimmer');
      if (lbl && msg) lbl.textContent = msg;
    };

    const aiRes = await callFanarAI(q, setThinking);
    clearInterval(spinTimer);
    const mainText = aiRes?.text || 'AL Muslim Ai is currently busy. Please try again in a moment.';

    history.push({ role: 'user', content: q });
    history.push({ role: 'assistant', content: mainText });
    if (history.length > 12) history.splice(0, history.length - 12);

    if (loader) {
      loader.innerHTML = `<p class="ai-ans-body ai-type-target"></p>`;
      const target = loader.querySelector('.ai-type-target');
      typeText(target, mainText);
    }
  };

  const init = () => {
    const sugWrap = document.getElementById('aiSugs');
    if (sugWrap) {
      sugWrap.innerHTML = SUGGESTIONS.map((s) => `<button type="button" class="ai-sug">${esc(s)}</button>`).join('');
      sugWrap.querySelectorAll('.ai-sug').forEach((b) => {
        b.addEventListener('click', () => ask(b.textContent));
      });
    }
    const inp = document.getElementById('aiInput');
    const sendBtn = document.getElementById('aiSendBtn');
    const sendNow = () => {
      const val = inp?.value || '';
      if (!val.trim()) return;
      if (inp) inp.value = '';
      ask(val);
    };
    sendBtn?.addEventListener('click', sendNow);
    inp?.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        sendNow();
      }
    });

    // About AL Muslim Ai toggle
    const aboutToggle = document.getElementById('aiAboutBtn');
    const aboutPanel = document.getElementById('aiAboutPanel');
    aboutToggle?.addEventListener('click', () => {
      if (aboutPanel) aboutPanel.hidden = !aboutPanel.hidden;
    });
  };

  window.amOpenAI = () => {
    const m = document.getElementById('aiModal');
    if (m) {
      m.hidden = false;
      loadMiniHadiths();
      setTimeout(() => document.getElementById('aiInput')?.focus(), 80);
    }
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
