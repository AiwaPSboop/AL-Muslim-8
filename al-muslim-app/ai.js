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
  const HIST_KEY = 'am:ai:history';
  const history = [];
  try {
    const saved = JSON.parse(localStorage.getItem(HIST_KEY) || '[]');
    if (Array.isArray(saved)) saved.filter((m) => m && (m.role === 'user' || m.role === 'assistant') && typeof m.content === 'string').slice(-40).forEach((m) => history.push(m));
  } catch {}
  const saveHistory = () => {
    try { localStorage.setItem(HIST_KEY, JSON.stringify(history.slice(-40))); } catch {}
  };
  const renderSavedHistory = () => {
    const chat = document.getElementById('aiChat');
    if (!chat || chat.children.length > 0 || !history.length) return;
    history.forEach((item) => {
      if (item.role === 'user') {
        appendMsg(`<p>${esc(item.content)}</p>`, 'user');
      } else {
        const b = appendMsg(`<p class="ai-ans-body">${formatMd(item.content)}</p><div class="ai-msg-acts"><button type="button" class="ai-spk-btn" aria-label="Listen">${SPK_ICO}<span>Listen</span></button></div>`, 'bot');
        const btn = b?.querySelector('.ai-spk-btn');
        btn?.addEventListener('click', () => {
          if (speaking && activeSpkBtn === btn) stopSpeak();
          else speakText(item.content, detectLang(item.content), btn);
        });
      }
    });
    chat.scrollTop = chat.scrollHeight;
  };
  window.amClearAI = () => {
    stopSpeak();
    history.length = 0;
    try { localStorage.removeItem(HIST_KEY); } catch {}
    const chat = document.getElementById('aiChat');
    if (chat) chat.innerHTML = '';
    window.amHostAI?.(true, history);
  };

  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const withTimeout = (prom, ms = 25000) => Promise.race([
    prom,
    new Promise((_, rej) => setTimeout(() => rej(new Error('Timeout')), ms))
  ]);

  const formatMd = (raw) => {
    const safe = esc(String(raw || '').replace(/<\/?(?:quran|hadith)_(?:start|end)>/gi, ''));
    return safe
      .replace(/^&gt;\s?(.*)$/gm, '<blockquote class="ai-quote">$1</blockquote>')
      .replace(/\*\*(.+?)\*\*/g, '<b>$1</b>')
      .replace(/\*([^*]+?)\*/g, '<em>$1</em>')
      .replace(/\n/g, '<br>');
  };

  const detectLang = (text) => {
    const t = String(text || '');
    if (/[\u0980-\u09FF]/.test(t)) return 'bn-BD';
    if (/[\u0900-\u097F]/.test(t)) return 'hi-IN';
    if (/[\u0B80-\u0BFF]/.test(t)) return 'ta-IN';
    if (/[\u0C00-\u0C7F]/.test(t)) return 'te-IN';
    if (/[\u0D00-\u0D7F]/.test(t)) return 'ml-IN';
    if (/[\u0A80-\u0AFF]/.test(t)) return 'gu-IN';
    if (/[\u0A00-\u0A7F]/.test(t)) return 'pa-IN';
    if (/[\u0679\u0688\u0691\u06BA\u06BE\u06C1\u06D2]/.test(t)) return 'ur-PK';
    if (/[\u067E\u0686\u0698\u06AF]/.test(t)) return 'fa-IR';
    if (/[\u0600-\u06FF]/.test(t)) return 'ar-SA';
    if (/[\u0400-\u04FF]/.test(t)) return 'ru-RU';
    if (/[\u3040-\u30FF]/.test(t)) return 'ja-JP';
    if (/[\uAC00-\uD7AF]/.test(t)) return 'ko-KR';
    if (/[\u4E00-\u9FFF]/.test(t)) return 'zh-CN';
    if (/[ğüşöçıİĞÜŞÖÇ]/.test(t)) return 'tr-TR';
    if (/\b(apa|tidak|saya|kamu|dengan|yang|untuk|boleh|shalat)\b/i.test(t)) return 'id-ID';
    if (/\b(bonjour|merci|comment|pourquoi|est-ce)\b/i.test(t)) return 'fr-FR';
    if (/\b(hola|gracias|por\s+favor|buenos\s+dias|como\s+estas|quiero\s+saber)\b/i.test(t)) return 'es-ES';
    if (/\b(hallo|danke|warum|bitte|guten\s+tag)\b/i.test(t)) return 'de-DE';
    return 'en-US';
  };

  const MALE_HINTS = /male|guy|ryan|andrew|brian|christopher|eric|davis|daniel|alex|aaron|arthur|george|david|mark|james|liam|noah|oliver|william|hamed|shakir|maged|tarik|naayf|bassel|jamal|omar|fahed|hamdan|laith|rami|asad|pradeep|salman|madhur|bashkar/i;
  const FEMALE_HINTS = /female|woman|girl|zira|jenny|aria|samantha|victoria|karen|moira|tessa|fiona|sonia|libby|natasha|neerja|zariyah|salma|laila|layla|hoda|mariam|amina|fatima|noura|rana|samira|nabanita|tanisha|uzma|swara|kalpana|heera|hazel|susan|catherine|martha|nicky|shelley|sandy|google us english$|google العربية|google বাংলা|google हिन्दी/i;

  const pickMaleVoice = (lang) => {
    const voices = window.speechSynthesis?.getVoices?.() || [];
    if (!voices.length) return null;
    const base = (lang || 'en').split('-')[0].toLowerCase();
    const isFemale = (v) => FEMALE_HINTS.test(`${v.name} ${v.voiceURI}`);
    const isMale = (v) => MALE_HINTS.test(`${v.name} ${v.voiceURI}`);
    const score = (v) => {
      const n = `${v.name} ${v.voiceURI}`;
      let s = 0;
      if (isMale(v)) s += 80;
      if (/natural|neural|online|premium|enhanced|google/i.test(n)) s += 30;
      if (!v.localService) s += 10;
      return s;
    };
    const langMales = voices.filter((v) => (v.lang || '').toLowerCase().startsWith(base) && !isFemale(v));
    if (langMales.length) return [...langMales].sort((a, b) => score(b) - score(a))[0];
    const anyMales = voices.filter((v) => isMale(v) && !isFemale(v));
    if (anyMales.length) return [...anyMales].sort((a, b) => score(b) - score(a))[0];
    return null;
  };

  let voiceOn = false;
  let speaking = false;
  const SPK_ICO = '<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.8 5.2a9.5 9.5 0 0 1 0 13.6"/></svg>';
  const STOP_ICO = '<svg viewBox="0 0 24 24" width="13" height="13" fill="currentColor" aria-hidden="true"><rect x="6" y="6" width="12" height="12" rx="2.5"/></svg>';
  const WAVE_DOTS = '<span class="ai-wave" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i><i></i></span>';
  let activeSpkBtn = null;

  const stopSpeak = (fromSync = false) => {
    try { window.speechSynthesis?.cancel(); } catch {}
    speaking = false;
    if (activeSpkBtn) {
      activeSpkBtn.classList.remove('playing');
      activeSpkBtn.innerHTML = `${SPK_ICO}<span>Listen</span>`;
      activeSpkBtn = null;
    }
    document.querySelector('.ai-box')?.classList.remove('siri-active');
    if (!fromSync) window.amHostAISay?.({ n: Date.now(), stop: true });
  };
  const speakText = (text, lang, btn = null, fromSync = false) => {
    if (!('speechSynthesis' in window) || !text) return;
    stopSpeak(true);
    const clean = text.replace(/[*_>#`]/g, '').trim();
    if (!clean) return;
    const targetLang = lang || detectLang(clean);
    const u = new SpeechSynthesisUtterance(clean);
    u.lang = targetLang;
    const maleV = pickMaleVoice(targetLang);
    if (maleV) u.voice = maleV;
    u.rate = 0.94;
    u.pitch = 0.88;
    u.onstart = () => {
      speaking = true;
      activeSpkBtn = btn;
      if (btn) {
        btn.classList.add('playing');
        btn.innerHTML = `${STOP_ICO}${WAVE_DOTS}<span>Speaking</span>`;
      }
      document.querySelector('.ai-box')?.classList.add('siri-active');
    };
    u.onend = u.onerror = () => stopSpeak(true);
    try { window.speechSynthesis.speak(u); } catch {}
    if (!fromSync) window.amHostAISay?.({ n: Date.now(), text: clean, lang: targetLang });
  };
  if ('speechSynthesis' in window) {
    try { window.speechSynthesis.getVoices(); } catch {}
  }

  const callFanarAI = async (question) => {
    const modelsOrder = ['Fanar', 'Islamic-RAG'];
    const sysPrompt = 'You are AL Muslim Ai, a warm Islamic assistant. CRITICAL RULE: Automatically detect the exact language AND script of the user\'s message (ANY language in the world — English, Arabic, Bengali, Urdu, Hindi, Roman Urdu/Hinglish, Banglish, Arabizi, Turkish, Indonesian, Malay, French, Spanish, German, Russian, Somali, Swahili, Bosnian, Pashto, Persian, Chinese, etc.) and reply ONLY in that exact same language and script. Never switch languages. Be direct and short (2-3 crisp sentences max) to save tokens, while citing exact Quran (Surah:Ayah) or Sahih Hadith evidence. Only write longer if the user explicitly asks for detail.';
    const recent = history.slice(-4);
    const userMsg = `${question}\n\n[Reply ONLY in the exact same language and script as my message above.]`;
    const messages = [
      { role: 'system', content: sysPrompt },
      ...recent,
      { role: 'user', content: userMsg }
    ];

    for (let attempt = 0; attempt < 2; attempt++) {
      for (let i = 0; i < modelsOrder.length; i++) {
        const model = modelsOrder[i];
        try {
          const r = await withTimeout(fetch(FANAR_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              model,
              messages,
              temperature: 0.35,
              max_tokens: 240,
              stream: false
            })
          }), 25000);
          if (r.status === 429 || r.status >= 500) continue;
          if (!r.ok) continue;
          const d = await r.json();
          const msg = d?.choices?.[0]?.message;
          const txt = (msg?.content || '').trim();
          if (txt) return { text: txt, via: `AL Muslim Ai · ${model}` };
        } catch {}
      }
      if (attempt === 0) await wait(2000);
    }
    return null;
  };

  const typeText = (el, text, onDone) => {
    const chat = document.getElementById('aiChat');
    const tokens = text.split(/(\s+)/).filter(Boolean);
    const wordSteps = Math.max(1, tokens.length);
    // Fast, crisp iOS 27 typing reveal (~2.2s)
    const stepMs = Math.min(34, Math.max(10, Math.round(2200 / wordSteps)));
    let idx = 0;
    let built = '';
    el.classList.add('ai-typing');
    const step = () => {
      built += tokens[idx++];
      el.innerHTML = formatMd(built);
      if (chat) chat.scrollTop = chat.scrollHeight;
      if (idx < tokens.length) {
        setTimeout(step, stepMs);
      } else {
        el.classList.remove('ai-typing');
        onDone?.();
      }
    };
    step();
  };

  const CC_GLYPHS = ['·', '✢', '✳', '✶', '✻', '✽', '✻', '✶', '✳', '✢'];
  const STAGES = [
    { at: 0,    label: 'Understanding question & language…' },
    { at: 450,  label: 'Searching Quran verses…' },
    { at: 900,  label: 'Collecting Sahih Hadith & scholarly evidence…' }
  ];

  let busy = false;
  const localGreetingReply = (q) => {
    const low = q.trim().toLowerCase();
    if (/^(hi|hello|hey|yo)[!.?\s]*$/.test(low)) return 'Assalamu Alaikum! How can I help you today?';
    if (/^(salam|salaam|assalamu\s*alaikum|as-salamu\s*alaykum|aoa)[!.?\s]*$/.test(low)) return 'Wa Alaikum Assalam wa Rahmatullahi wa Barakatuh! How can I help you today?';
    return null;
  };

  const ask = async (rawQ, fromVoice = false) => {
    const q = (rawQ || '').trim();
    if (!q || busy) return;
    busy = true;
    stopSpeak();
    const box = document.querySelector('.ai-box');
    const sendBtn = document.getElementById('aiSendBtn');
    if (box) box.classList.add('siri-active');
    if (sendBtn) sendBtn.disabled = true;

    appendMsg(`<p>${esc(q)}</p>`, 'user');

    const localGreet = localGreetingReply(q);
    if (localGreet) {
      const bubble = appendMsg(`<p class="ai-ans-body ai-type-target"></p>`, 'bot');
      const target = bubble?.querySelector('.ai-type-target');
      typeText(target, localGreet, () => {
        busy = false;
        if (sendBtn) sendBtn.disabled = false;
        if (box) box.classList.remove('siri-active');
        if (voiceOn || fromVoice) speakText(localGreet, 'en-US');
      });
      return;
    }

    const loader = appendMsg(
      `<div class="cc-think-wrap">
        <div class="cc-think"><span class="cc-spin" aria-hidden="true">✳</span><span class="cc-shimmer">Thinking…</span><span class="cc-sec">(0.0s)</span></div>
        <div class="cc-stage">${STAGES[0].label}</div>
      </div>`,
      'bot'
    );
    const spinEl = loader?.querySelector('.cc-spin');
    const secEl = loader?.querySelector('.cc-sec');
    const stageEl = loader?.querySelector('.cc-stage');
    const t0 = performance.now();
    let gIdx = 0;
    const spinTimer = setInterval(() => {
      const elapsed = performance.now() - t0;
      gIdx = (gIdx + 1) % CC_GLYPHS.length;
      if (spinEl) spinEl.textContent = CC_GLYPHS[gIdx];
      if (secEl) secEl.textContent = `(${(elapsed / 1000).toFixed(1)}s)`;
      if (stageEl) {
        let cur = STAGES[0].label;
        for (const st of STAGES) if (elapsed >= st.at) cur = st.label;
        if (stageEl.textContent !== cur) stageEl.textContent = cur;
      }
    }, 110);

    // Fetch Fanar in parallel with a fast 1.4s iOS 27 thinking animation
    const [aiRes] = await Promise.all([
      callFanarAI(q),
      wait(1400)
    ]);
    clearInterval(spinTimer);

    const mainText = aiRes?.text || 'AL Muslim Ai is currently busy. Please try again in a moment.';
    const lang = detectLang(q);

    history.push({ role: 'user', content: q });
    history.push({ role: 'assistant', content: mainText });
    if (history.length > 40) history.splice(0, history.length - 40);
    saveHistory();

    if (loader) {
      loader.innerHTML = `<p class="ai-ans-body ai-type-target"></p><div class="ai-msg-acts" hidden><button type="button" class="ai-spk-btn" aria-label="Listen">${SPK_ICO}<span>Listen</span></button></div>`;
      const target = loader.querySelector('.ai-type-target');
      const acts = loader.querySelector('.ai-msg-acts');
      const spkBtn = loader.querySelector('.ai-spk-btn');
      spkBtn?.addEventListener('click', () => {
        if (speaking && activeSpkBtn === spkBtn) stopSpeak();
        else speakText(mainText, lang, spkBtn);
      });
      typeText(target, mainText, () => {
        if (acts) acts.hidden = false;
        busy = false;
        if (sendBtn) sendBtn.disabled = false;
        if (box) box.classList.remove('siri-active');
        window.amHostAI?.(true, history);
        if (voiceOn || fromVoice) speakText(mainText, lang, spkBtn);
        const chat = document.getElementById('aiChat');
        if (chat) chat.scrollTop = chat.scrollHeight;
      });
    } else {
      busy = false;
      if (sendBtn) sendBtn.disabled = false;
      if (box) box.classList.remove('siri-active');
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
    const sendNow = (fromVoice = false) => {
      const val = inp?.value || '';
      if (!val.trim()) return;
      if (inp) inp.value = '';
      ask(val, fromVoice);
    };
    sendBtn?.addEventListener('click', () => sendNow(false));
    inp?.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        sendNow(false);
      }
    });

    // About AL Muslim Ai toggle
    const aboutToggle = document.getElementById('aiAboutBtn');
    const aboutPanel = document.getElementById('aiAboutPanel');
    aboutToggle?.addEventListener('click', () => {
      if (aboutPanel) aboutPanel.hidden = !aboutPanel.hidden;
    });

    // Auto-speak voice toggle
    const voiceBtn = document.getElementById('aiVoiceBtn');
    voiceBtn?.addEventListener('click', () => {
      voiceOn = !voiceOn;
      if (!voiceOn) stopSpeak();
      voiceBtn.classList.toggle('on', voiceOn);
      voiceBtn.setAttribute('aria-pressed', String(voiceOn));
      voiceBtn.textContent = voiceOn ? '🔊 Voice On' : '🔇 Voice';
    });

    document.getElementById('aiClose')?.addEventListener('click', stopSpeak);
  };

  let lastSyncSig = '';
  window.amOpenAI = (fromSync = false) => {
    renderSavedHistory();
    const m = document.getElementById('aiModal');
    if (m) {
      m.hidden = false;
      if (!fromSync) {
        window.amHostAI?.(true, history);
        setTimeout(() => document.getElementById('aiInput')?.focus(), 80);
      }
    }
  };
  window.amCloseAI = (fromSync = false) => {
    stopSpeak();
    const m = document.getElementById('aiModal');
    if (m) m.hidden = true;
    if (!fromSync) window.amHostAI?.(false, history);
  };
  let lastSayN = 0;
  window.amSyncAI = (st) => {
    if (!st) return;
    const m = document.getElementById('aiModal');
    if (m) m.hidden = !st.open;
    if (!st.open) { stopSpeak(true); return; }
    if (st.say && st.say.n && st.say.n > lastSayN) {
      lastSayN = st.say.n;
      if (st.say.stop) stopSpeak(true);
      else if (st.say.text && (Date.now() - st.say.n) < 8000) speakText(st.say.text, st.say.lang || detectLang(st.say.text), null, true);
    }
    const msgs = Array.isArray(st.msgs) ? st.msgs : [];
    const sig = JSON.stringify(msgs);
    if (sig === lastSyncSig) return;
    lastSyncSig = sig;
    const chat = document.getElementById('aiChat');
    if (!chat || !msgs.length) return;
    chat.innerHTML = '';
    msgs.forEach((item) => {
      if (item.role === 'user') {
        appendMsg(`<p>${esc(item.content)}</p>`, 'user');
      } else {
        const b = appendMsg(`<p class="ai-ans-body">${formatMd(item.content)}</p><div class="ai-msg-acts"><button type="button" class="ai-spk-btn" aria-label="Listen">${SPK_ICO}<span>Listen</span></button></div>`, 'bot');
        const btn = b?.querySelector('.ai-spk-btn');
        btn?.addEventListener('click', () => {
          if (speaking && activeSpkBtn === btn) stopSpeak();
          else speakText(item.content, detectLang(item.content), btn);
        });
      }
    });
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
