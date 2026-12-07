/* LP2 – Ragnarok: The New World
   - Langue : anglais par défaut ; indonésien seulement si le visiteur est en Indonésie (?geo=ID, fuseau, IP) ou ?lang=id.
   - Boutons : même mécanisme que LP1 (lien #go2offer# remplacé par l'hébergement AFBooster,
     événement go2Offer envoyé dans dataLayer avec cta_id, page_lang et lp_version).
   - Tout le contenu reste visible si ce script ne se charge pas. */
(function () {
  'use strict';
  var LP_VERSION = 'LP2';
  var NAV_DELAY = 300;
  window.dataLayer = window.dataLayer || [];

  /* ---------- Textes : le HTML est en anglais ; indonésien seulement pour les visiteurs en Indonésie ---------- */
  var EN = {"skip": "Skip to main content", "cta": "Play free on Steam", "hero_kicker": "Open-world MMORPG · Free on PC", "hero_title": "Remember Your <span class=\"gold\">First Poring?</span>", "hero_lead": "Prontera, the music, your old party… Ragnarok is back, rebuilt as a free open-world MMORPG.", "hero_note": "Windows PC game", "phone_note": "This is a PC game. On your phone?", "share": "Send the link to your PC", "fact1": "<b>Free</b> to play", "fact2": "<b>Open world</b> to explore", "fact3": "<b>8 classes</b> from day one", "fact4": "<b>Full voice</b> in 4 languages", "mem_eyebrow": "Welcome back", "mem_title": "Your old party <span class=\"gold\">is still waiting</span>", "mem_lead": "Remember logging in every night with the same friends? Here is what changed since then.", "mem1": "Your first steps in Prontera", "mem2": "Grinding for your first job change", "mem3": "Praying your refine would not break", "mem4": "Staying up all night to farm", "mem_alt": "Clip from the official Ragnarok: The New World trailer", "newcomer": "<b>New to Ragnarok?</b> It is an anime-style MMORPG: explore the world, level up your character and adventure with other players. No need to have played the old game.", "cls_title": "Which class <span class=\"gold\">was yours?</span>", "cls_lead": "All 8 classes from day one, including the new Druid. Change jobs anytime, for free.", "r_sword": "Frontline", "r_mage": "Elemental magic", "r_archer": "Ranged attacks", "r_acolyte": "Healing and support", "r_thief": "Fast and agile", "r_merchant": "Trader", "r_gun": "Gunfire", "r_druid": "New: shapeshifter", "prev": "Previous", "next": "Next", "why_eyebrow": "What's new", "why_title": "Same Midgard. <span class=\"gold\">No more walls.</span>", "w1_t": "Explore freely", "w1_p": "Climb, swim and fly. Hidden chests and surprise encounters await.", "w2_t": "Build your way", "w2_p": "Change jobs and reset skills at no cost. Try another playstyle any time.", "w3_t": "Less grind", "w3_p": "Safe refining up to +15, auto-battle and offline rewards.", "dru_eyebrow": "New class", "dru_title": "Meet the <span class=\"gold\">Druid</span>", "dru_p": "Shift into a wolf or a raptor, or wield water, wind and earth magic.", "play_eyebrow": "Gameplay", "play_title": "Midgard, <span class=\"gold\">just like you remember</span>", "play_lead": "Busy Prontera streets, hunts with your party, your own style. Real screenshots from Steam.", "g1": "Towns full of players", "g2": "Climb, swim, fly", "g3": "Monster hunting", "g4": "Adventure as a party", "g5": "Your own character style", "play_src": "Screenshots: Ragnarok: The New World Steam page.", "st_eyebrow": "How to start", "st_title": "Back in Midgard <span class=\"gold\">in 3 steps</span>", "s1_t": "Open Steam", "s1_p": "Press \"Play free on Steam\". The game page opens on Steam.", "s2_t": "Install for free on PC", "s2_p": "Download the game on a Windows PC. It needs about 30 GB of free space.", "s3_t": "Create an account and log in", "s3_p": "Create your Gravity account in the launcher, then log in and enter Midgard.", "faq_eyebrow": "Good to know", "faq_title": "Quick <span class=\"gold\">answers</span>", "q1": "Is it really free?", "a1": "Yes. Ragnarok: The New World is free to play on Steam, with optional in-game purchases.", "q2": "Can I play on my phone?", "a2": "This page is for the PC version on Steam (Windows). If you are reading it on your phone, send the link to your PC and install from there.", "q3": "Which languages?", "a3": "According to the Steam page, the game is available in English, Indonesian, Thai and Simplified Chinese, with full voice.", "q4": "Will it run on my PC?", "a4": "Steam lists 12 GB of RAM as the minimum (16 GB recommended), 30 GB of free space and a broadband connection.", "q5": "Do I need an account?", "a5": "Yes. A Gravity account is required. You create it in the game launcher the first time you start the game.", "q6": "Is this the original Ragnarok Online?", "a6": "No. It is a new game with a familiar world and classes, rebuilt as an open world. It is not the 2002 client.", "fin_title": "Your party is back. <span class=\"gold\">Are you?</span>", "fin_p": "Install for free, log in and pick up your story in Midgard.", "fin_note": "Free on Steam · Windows PC", "disclaimer": "Independent promotional page. This page is not an official Gravity or Steam website. Ragnarok: The New World © Gravity Co., Ltd. All trademarks belong to their respective owners.", "l_privacy": "Privacy Policy", "l_terms": "Terms of Use", "l_disc": "Disclaimer", "l_cookies": "Cookie Policy", "copied": "Link copied. Open it on your PC.", "title": "Ragnarok: The New World | Play free on Steam (PC)", "mem_src": "Clip from the official trailer (Steam page).", "media_src": "Videos: official launch trailer on Steam. Screenshots: Steam page.", "mem1n": "Now: Prontera is back, in a seamless open world", "mem2n": "Now: change jobs anytime, at no cost", "mem3n": "Now: safe refine up to +15", "mem4n": "Now: auto-battle and offline rewards", "cls_eyebrow": "Choose your path", "chip1": "Wolf form", "chip2": "Raptor form", "chip3": "Water · Wind · Earth", "dru_alt": "The Druid, new class", "music_on": "Play music", "music_off": "Stop music"};
  var ID = {"hero_title": "Masih ingat <span class=\"gold\">Poring pertamamu?</span>", "fact1": "<b>Gratis</b> dimainkan", "fact2": "<b>Open world</b> tanpa batas", "fact3": "<b>8 class</b> sejak hari pertama", "fact4": "<b>Bahasa Indonesia</b> + suara", "mem_title": "Party lamamu <span class=\"gold\">masih menunggu</span>", "newcomer": "<b>Baru mengenal Ragnarok?</b> Ini MMORPG bergaya anime: jelajahi dunia, naikkan level karaktermu, dan bertualang bersama pemain lain. Kamu tidak perlu pernah memainkan versi lama.", "cls_title": "Dulu kamu <span class=\"gold\">class apa?</span>", "why_title": "Midgard yang sama. <span class=\"gold\">Kini tanpa batas.</span>", "dru_title": "Temui <span class=\"gold\">Druid</span>", "play_title": "Midgard, <span class=\"gold\">persis seperti kenanganmu</span>", "st_title": "Kembali ke Midgard <span class=\"gold\">dalam 3 langkah</span>", "faq_title": "Pertanyaan <span class=\"gold\">umum</span>", "fin_title": "Party-mu sudah kembali. <span class=\"gold\">Kamu kapan?</span>", "skip": "Langsung ke konten", "cta": "Main gratis di Steam", "hero_kicker": "MMORPG open world · Gratis di PC", "hero_lead": "Prontera, musiknya, party lamamu… Ragnarok kembali, dibangun ulang sebagai MMORPG open world gratis.", "hero_note": "Game PC Windows", "phone_note": "Ini game PC. Sedang pakai HP?", "share": "Kirim link ke PC-mu", "mem_eyebrow": "Selamat datang kembali", "mem_lead": "Ingat login setiap malam bersama teman yang sama? Ini yang berubah sejak saat itu.", "mem1": "Langkah pertamamu di Prontera", "mem2": "Grinding demi ganti job pertama", "mem3": "Berdoa refine-mu tidak gagal", "mem4": "Begadang semalaman untuk farming", "mem_src": "Cuplikan trailer resmi (halaman Steam).", "cls_lead": "8 class sejak hari pertama, termasuk Druid baru. Ganti job kapan saja, gratis.", "r_sword": "Garis depan", "r_mage": "Penyihir elemen", "r_archer": "Serangan jarak jauh", "r_acolyte": "Penyembuh dan pendukung", "r_thief": "Cepat dan lincah", "r_merchant": "Pedagang", "r_gun": "Penembak", "r_druid": "Baru: pengubah wujud", "why_eyebrow": "Yang baru", "w1_t": "Jelajahi dengan bebas", "w1_p": "Panjat, berenang, dan terbang. Peti tersembunyi dan pertemuan tak terduga menantimu.", "w2_t": "Build sesukamu", "w2_p": "Ganti job dan reset skill tanpa biaya. Coba gaya bermain lain kapan saja.", "w3_t": "Lebih santai", "w3_p": "Refine aman hingga +15, auto-battle, dan hadiah saat offline.", "dru_eyebrow": "Class baru", "dru_p": "Berubah wujud menjadi serigala atau raptor, atau gunakan sihir air, angin, dan tanah.", "play_eyebrow": "Gameplay", "play_lead": "Jalanan Prontera yang ramai, berburu bersama party, gayamu sendiri. Tangkapan layar asli dari Steam.", "g1": "Kota penuh pemain", "g2": "Panjat, berenang, terbang", "g3": "Berburu monster", "g4": "Bertualang bersama party", "g5": "Gaya karaktermu sendiri", "play_src": "Tangkapan layar: halaman Steam Ragnarok: The New World.", "st_eyebrow": "Cara mulai", "s1_t": "Buka Steam", "s1_p": "Tekan \"Main gratis di Steam\". Halaman game terbuka di Steam.", "s2_t": "Instal gratis di PC", "s2_p": "Unduh game di PC Windows. Butuh sekitar 30 GB ruang kosong.", "s3_t": "Buat akun dan login", "s3_p": "Buat akun Gravity di launcher, lalu login dan masuk ke Midgard.", "faq_eyebrow": "Perlu diketahui", "q1": "Benar-benar gratis?", "a1": "Ya. Ragnarok: The New World gratis dimainkan di Steam, dengan pembelian dalam game yang opsional.", "q2": "Bisa main di HP?", "a2": "Halaman ini untuk versi PC di Steam (Windows). Kalau kamu sedang membuka halaman ini di HP, kirim link-nya ke PC-mu lalu instal dari sana.", "q3": "Ada Bahasa Indonesia?", "a3": "Ya. Menurut halaman Steam, game ini tersedia dalam Bahasa Indonesia dengan suara penuh, juga dalam bahasa Inggris, Thailand, dan Mandarin Sederhana.", "q4": "Apakah PC-ku kuat?", "a4": "Steam mencantumkan RAM minimal 12 GB (disarankan 16 GB), ruang kosong 30 GB, dan koneksi internet broadband.", "q5": "Perlu akun?", "a5": "Ya. Akun Gravity diperlukan. Kamu membuatnya di launcher game saat pertama kali membuka game.", "q6": "Apakah ini Ragnarok Online yang lama?", "a6": "Bukan. Ini game baru dengan dunia dan class yang familiar, dibangun ulang sebagai open world. Bukan client tahun 2002.", "fin_p": "Instal gratis, login, dan lanjutkan ceritamu di Midgard.", "fin_note": "Gratis di Steam · PC Windows", "disclaimer": "Halaman promosi independen. Halaman ini bukan situs resmi Gravity atau Steam. Ragnarok: The New World © Gravity Co., Ltd. Semua merek milik pemiliknya masing-masing.", "media_src": "Video: trailer resmi peluncuran di Steam. Tangkapan layar: halaman Steam.", "l_privacy": "Kebijakan Privasi", "l_terms": "Ketentuan Penggunaan", "l_disc": "Penafian", "l_cookies": "Kebijakan Cookie", "mem_alt": "Cuplikan trailer resmi Ragnarok: The New World", "prev": "Sebelumnya", "next": "Berikutnya", "title": "Ragnarok: The New World | Main gratis di Steam (PC)", "copied": "Link disalin. Buka di PC-mu.", "mem1n": "Kini: Prontera kembali, di dunia terbuka tanpa batas", "mem2n": "Kini: ganti job kapan saja, gratis", "mem3n": "Kini: refine aman hingga +15", "mem4n": "Kini: auto-battle dan hadiah saat offline", "cls_eyebrow": "Pilih jalanmu", "chip1": "Wujud serigala", "chip2": "Wujud raptor", "chip3": "Air · Angin · Tanah", "dru_alt": "Druid, class baru", "music_on": "Putar musik", "music_off": "Hentikan musik"};
  var DICT = { en: EN, id: ID };

  /* ---------- Langue (même principe que LP1) ----------
     ?lang=id|en  >  ?geo=XX (pays transmis par le lien de campagne)  >  pays déjà détecté (session)
     >  fuseau horaire indonésien  >  anglais. Puis confirmation du pays par l'adresse IP. */
  var params = new URLSearchParams(location.search);
  var ID_TZ = ['Asia/Jakarta', 'Asia/Pontianak', 'Asia/Makassar', 'Asia/Jayapura'];
  var KEY = 'lp2_cc';
  function ss(k, v) { try { if (v === undefined) return sessionStorage.getItem(k) || ''; sessionStorage.setItem(k, v); } catch (e) { return ''; } }
  var pLang = (params.get('lang') || '').toLowerCase(); pLang = pLang === 'id' || pLang === 'en' ? pLang : '';
  var pGeo = (params.get('geo') || '').toUpperCase(); pGeo = /^[A-Z]{2}$/.test(pGeo) ? pGeo : '';
  function tzIndonesia() { try { return ID_TZ.indexOf(Intl.DateTimeFormat().resolvedOptions().timeZone) > -1; } catch (e) { return false; } }
  var country = pGeo || ss(KEY) || (tzIndonesia() ? 'ID' : '');
  var lang = pLang || (country === 'ID' ? 'id' : 'en');

  function applyLang(l) {
    lang = l; var D = DICT[l];
    document.documentElement.lang = l;
    document.querySelectorAll('[data-i18n]').forEach(function (el) { var k = el.getAttribute('data-i18n'); if (D[k] != null) el.textContent = D[k]; });
    document.querySelectorAll('[data-i18n-html]').forEach(function (el) { var k = el.getAttribute('data-i18n-html'); if (D[k] != null) el.innerHTML = D[k]; });
    document.querySelectorAll('[data-i18n-aria]').forEach(function (el) { var k = el.getAttribute('data-i18n-aria'); if (D[k] != null) el.setAttribute('aria-label', D[k]); });
    document.querySelectorAll('[data-i18n-alt]').forEach(function (el) { var k = el.getAttribute('data-i18n-alt'); if (D[k] != null) el.setAttribute('alt', D[k]); });
    document.title = D.title;
    document.querySelectorAll('[data-setlang]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-setlang') === l)); });
    document.querySelectorAll('.flinks a').forEach(function (a) { var u = a.getAttribute('href').split('?')[0]; a.setAttribute('href', l === 'en' ? u + '?lang=en' : u); });
  }
  /* Le choix ID / EN n'est proposé qu'aux visiteurs en Indonésie */
  var langSwitch = document.getElementById('langSwitch');
  function showSwitch() { if (langSwitch) langSwitch.hidden = !(country === 'ID' || pLang === 'id'); }
  document.querySelectorAll('[data-setlang]').forEach(function (b) {
    b.addEventListener('click', function () {
      var l = b.getAttribute('data-setlang'); applyLang(l);
      try { var u = new URL(location.href); u.searchParams.set('lang', l); history.replaceState(null, '', u); } catch (e) {}
    });
  });
  if (lang !== 'en') applyLang(lang);
  showSwitch();
  /* Confirmation du pays (comme LP1) quand ni ?lang, ni ?geo, ni session ne le donnent */
  function fetchText(url, ms) {
    return new Promise(function (res) {
      if (!window.fetch || !window.AbortController) return res('');
      var c = new AbortController(), t = setTimeout(function () { c.abort(); }, ms);
      fetch(url, { cache: 'no-store', signal: c.signal, credentials: 'omit', referrerPolicy: 'no-referrer' })
        .then(function (r) { return r.ok ? r.text() : ''; }).then(function (x) { clearTimeout(t); res(x); }, function () { clearTimeout(t); res(''); });
    });
  }
  if (!pLang && !pGeo && !ss(KEY)) {
    fetchText('https://www.cloudflare.com/cdn-cgi/trace', 2500).then(function (x) {
      var m = /(?:^|\n)loc=([A-Z]{2})/.exec(x); if (m) return m[1];
      return fetchText('https://api.country.is/', 2500).then(function (y) { try { var c = JSON.parse(y).country; return /^[A-Z]{2}$/.test(c) ? c : ''; } catch (e) { return ''; } });
    }).then(function (cc) {
      if (!cc) return;
      ss(KEY, cc); country = cc; showSwitch();
      var want = cc === 'ID' ? 'id' : 'en';
      if (want !== lang) applyLang(want);
    });
  }

  /* ---------- Boutons vers l'offre ----------
     Destination (consigne) : https://store.steampowered.com/app/4212480/Ragnarok_The_New_World/ (lien direct des boutons).
     Suivi : événement go2Offer envoyé dans dataLayer à chaque clic (même événement que LP1), puis ouverture de l'offre. */
  var STEAM_URL = 'https://store.steampowered.com/app/4212480/Ragnarok_The_New_World/';
  function offerUrl(a) { return (a && a.getAttribute('href')) || STEAM_URL; }
  var navigating = false;
  function go2Offer(id, ev) {
    var a = ev && ev.currentTarget, href = offerUrl(a);
    var data = { event: 'go2Offer', cta_id: id, page_lang: lang, lp_version: LP_VERSION };
    if (ev && (ev.metaKey || ev.ctrlKey || ev.shiftKey || ev.altKey || ev.button > 0)) {
      window.dataLayer.push(data);
      return;
    }
    if (ev) ev.preventDefault();
    if (navigating) return; navigating = true;
    var done = false; var go = function () { if (!done) { done = true; location.href = href; } };
    data.eventCallback = go; data.eventTimeout = NAV_DELAY;
    window.dataLayer.push(data);
    setTimeout(go, NAV_DELAY);
  }
  document.querySelectorAll('[data-cta]').forEach(function (a) {
    a.addEventListener('click', function (ev) { go2Offer(a.dataset.cta, ev); });
    a.addEventListener('auxclick', function (ev) { if (ev.button === 1) go2Offer(a.dataset.cta, ev); });
  });
  window.addEventListener('pageshow', function () { navigating = false; });
  window.dataLayer.push({ event: 'lp_view', lp_version: LP_VERSION, page_lang: lang });

  /* ---------- Envoyer le lien vers le PC (téléphone) ---------- */
  var shareBtn = document.querySelector('[data-share]'), shareOk = document.querySelector('.share-ok');
  if (shareBtn) shareBtn.addEventListener('click', function () {
    var data = { title: 'Ragnarok: The New World', url: location.href };
    window.dataLayer.push({ event: 'send_to_pc', lp_version: LP_VERSION, page_lang: lang });
    if (navigator.share) { navigator.share(data).catch(function () {}); return; }
    var msg = DICT[lang].copied;
    if (navigator.clipboard) navigator.clipboard.writeText(location.href).then(function () { shareOk.textContent = msg; }, function () {});
  });

  /* ---------- Vidéos officielles (accueil + « Welcome back ») ----------
     Lecture automatique sur ordinateur ET téléphone (version légère sur téléphone).
     Économie de données, réseau 2G ou animations réduites : image fixe (affiche). */
  var cn = navigator.connection || {};
  var lowData = cn.saveData || /(^|-)(2g)$/.test(cn.effectiveType || '') || matchMedia('(prefers-reduced-motion: reduce)').matches;
  var small = matchMedia('(max-width: 760px)').matches;
  function setupVideo(v, src, eager) {
    if (!v || lowData) return;
    var load = function () { if (!v.src) { v.src = src; } v.play().catch(function () {}); };
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) load(); else if (v.src) v.pause(); }); }, { rootMargin: eager ? '0px' : '250px 0px' }).observe(v);
    } else load();
  }
  var heroV = document.getElementById('heroVideo');
  if (heroV) { if (small) heroV.poster = 'assets/images/hero-poster-m.webp'; }
  var startHero = function () { setupVideo(heroV, small ? 'assets/video/hero-m.mp4' : 'assets/video/hero.mp4', true); };
  /* Démarre juste après le premier affichage (sans attendre la fin du chargement de la page) */
  requestAnimationFrame(function () { setTimeout(startHero, 50); });
  var startMem = function () { setupVideo(document.getElementById('memVideo'), 'assets/video/memories.mp4', false); };
  if (document.readyState === 'complete') setTimeout(startMem, 1200); else window.addEventListener('load', function () { setTimeout(startMem, 1200); });

  /* ---------- En-tête et bouton fixe ---------- */
  var top = document.getElementById('top'), sticky = document.getElementById('sticky'), hero = document.getElementById('hero'), finalSec = document.getElementById('final');
  function onScroll() {
    var y = window.scrollY, h = hero.offsetHeight;
    top.classList.toggle('solid', y > h * 0.6);
    var finalTop = finalSec.getBoundingClientRect().top;
    sticky.classList.toggle('show', y > h * 0.8 && finalTop > window.innerHeight * 0.6);
  }
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();

  /* ---------- Préchargement : les images d'une section se chargent ~1 écran avant d'y arriver ----------
     (sinon les images cachées des carrousels ne se chargent qu'au moment où elles glissent à l'écran) */
  if ('IntersectionObserver' in window) {
    var pre = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return; pre.unobserve(e.target);
        e.target.querySelectorAll('img[loading="lazy"]').forEach(function (im) { im.loading = 'eager'; if (im.decode) im.decode().catch(function () {}); });
      });
    }, { rootMargin: '700px 0px' });
    document.querySelectorAll('section').forEach(function (s) { pre.observe(s); });
  }

  /* ---------- Parallaxe des fonds de section (léger, au défilement) ---------- */
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    var secs = [].slice.call(document.querySelectorAll('.sec')), ticking = false;
    var para = function () {
      ticking = false; var vh = window.innerHeight;
      secs.forEach(function (s) {
        var r = s.getBoundingClientRect(); if (r.bottom < -100 || r.top > vh + 100) return;
        var p = (r.top + r.height / 2 - vh / 2) / vh;
        s.style.setProperty('--py', (p * -60).toFixed(1) + 'px');
      });
    };
    window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(para); } }, { passive: true });
    para();
  }

  /* ---------- Apparitions au défilement ---------- */
  var rvs = document.querySelectorAll('.rv');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }); }, { rootMargin: '0px 0px 12% 0px' });
    rvs.forEach(function (el) { io.observe(el); });
  } else rvs.forEach(function (el) { el.classList.add('in'); });

  /* ---------- Étapes qui s'allument l'une après l'autre ---------- */
  var steps = document.querySelectorAll('.step');
  if (steps.length && 'IntersectionObserver' in window) {
    var so = new IntersectionObserver(function (es) {
      if (!es[0].isIntersecting) return; so.disconnect();
      document.getElementById('stepsList').classList.add('go'); steps.forEach(function (s, i) { setTimeout(function () { s.classList.add('lit'); }, 450 * i + 300); });
    }, { threshold: 0.4 });
    so.observe(document.getElementById('stepsList'));
  }

  /* ---------- Musique officielle (thème « Title », Ragnarok Online O.S.T, fichier du site officiel) ----------
     Active par défaut : lecture tentée au chargement ; si le navigateur bloque le son automatique,
     elle démarre au premier clic / toucher / touche du visiteur (comme le site officiel).
     Volume léger (25 %) avec montée douce, boucle. Le bouton permet de la couper ; ce choix est gardé pendant la visite. */
  (function () {
    var btn = document.getElementById('musicBtn'); if (!btn) return;
    var KEY_M = 'lp2_music_off';
    var MAX = 0.25, audio = null, on = ss(KEY_M) !== '1', playing = false, fadeT;
    function fade(to, done) {
      clearInterval(fadeT);
      fadeT = setInterval(function () {
        var up = to > audio.volume, v = audio.volume + (up ? 0.02 : -0.03);
        if ((up && v >= to) || (!up && v <= to)) { audio.volume = to; clearInterval(fadeT); if (done) done(); return; }
        audio.volume = Math.max(0, Math.min(1, v));
      }, 60);
    }
    function label() {
      btn.setAttribute('aria-pressed', String(on)); btn.classList.toggle('on', on);
      var k = on ? 'music_off' : 'music_on'; btn.setAttribute('data-i18n-aria', k); btn.setAttribute('aria-label', DICT[lang][k]);
    }
    function ensure() { if (!audio) { audio = new Audio('assets/audio/theme.mp3'); audio.loop = true; audio.volume = 0; audio.preload = 'auto'; } }
    function start() {
      if (!on || playing || document.hidden) return;
      ensure();
      audio.play().then(function () { playing = true; btn.classList.add('playing'); fade(MAX); detach(); }).catch(function () {});
    }
    function stopMusic() { if (audio && playing) fade(0, function () { audio.pause(); }); playing = false; btn.classList.remove('playing'); }
    var evs = ['pointerdown', 'keydown', 'touchstart'];
    function onFirst(e) { if (btn.contains(e.target)) return; start(); }
    function detach() { evs.forEach(function (t) { document.removeEventListener(t, onFirst, true); }); }
    evs.forEach(function (t) { document.addEventListener(t, onFirst, { capture: true, passive: true }); });
    btn.addEventListener('click', function () {
      on = !on; ss(KEY_M, on ? '0' : '1'); label();
      window.dataLayer.push({ event: 'music_toggle', state: on ? 'on' : 'off', lp_version: LP_VERSION });
      on ? start() : stopMusic();
    });
    document.addEventListener('visibilitychange', function () {
      if (!audio || !on) return;
      if (document.hidden) { audio.pause(); playing = false; btn.classList.remove('playing'); } else start();
    });
    label();
    var boot = function () { setTimeout(start, 2500); };
    if (document.readyState === 'complete') boot(); else window.addEventListener('load', boot);
  })();

  /* ---------- Pages légales en fenêtre (popup) ----------
     Le lien reste une vraie page si le script ne se charge pas. */
  (function () {
    var links = document.querySelectorAll('.flinks a'); if (!links.length || !window.fetch) return;
    var dlg = document.createElement('dialog'); dlg.className = 'legal-pop';
    dlg.innerHTML = '<button type="button" class="legal-x" aria-label="Close">×</button><div class="legal-body" tabindex="-1"></div>';
    document.body.appendChild(dlg);
    var body = dlg.querySelector('.legal-body'), cache = {};
    function close() { dlg.classList.remove('show'); setTimeout(function () { if (dlg.open) dlg.close(); }, 220); }
    dlg.querySelector('.legal-x').addEventListener('click', close);
    dlg.addEventListener('click', function (e) { if (e.target === dlg) close(); });
    dlg.addEventListener('cancel', function (e) { e.preventDefault(); close(); });
    function show(html) {
      body.innerHTML = html; body.scrollTop = 0;
      if (!dlg.open) { if (dlg.showModal) dlg.showModal(); else dlg.setAttribute('open', ''); }
      requestAnimationFrame(function () { dlg.classList.add('show'); body.focus(); });
    }
    links.forEach(function (a) {
      a.addEventListener('click', function (e) {
        e.preventDefault();
        var url = a.getAttribute('href').split('?')[0];
        var pick = function (txt) {
          var doc = new DOMParser().parseFromString(txt, 'text/html');
          var part = doc.querySelector('main.doc .' + (lang === 'en' ? 'en' : 'id')) || doc.querySelector('main.doc');
          return part ? part.innerHTML : '';
        };
        if (cache[url]) return show(pick(cache[url]));
        fetch(url, { credentials: 'same-origin' }).then(function (r) { return r.text(); })
          .then(function (t) { cache[url] = t; show(pick(t)); })
          .catch(function () { location.href = a.href; });
      });
    });
  })();

  /* ---------- Section finale : animation rejouée à chaque passage ----------
     Particules dorées, titre mot à mot, halo, reflet sur le bouton. */
  (function () {
    var fin = document.getElementById('final'); if (!fin) return;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var box = document.createElement('div'); box.className = 'sparks'; box.setAttribute('aria-hidden', 'true');
    for (var i = 0; i < 18; i++) {
      var sp = document.createElement('i');
      sp.textContent = i % 3 === 0 ? '✦' : '';
      sp.style.cssText = '--x:' + (4 + Math.random() * 92).toFixed(1) + '%;--d:' + (4 + Math.random() * 5).toFixed(1) + 's;--w:' + (-Math.random() * 8).toFixed(1) + 's;--s:' + (0.6 + Math.random() * 1.1).toFixed(2);
      box.appendChild(sp);
    }
    fin.appendChild(box);
    var h2 = fin.querySelector('h2');
    function split() {
      if (h2.querySelector('.w')) return;
      var n = 0;
      (function walk(node) {
        [].slice.call(node.childNodes).forEach(function (c) {
          if (c.nodeType === 3) {
            var frag = document.createDocumentFragment();
            c.textContent.split(/(\s+)/).forEach(function (t) {
              if (!t) return;
              if (/^\s+$/.test(t)) { frag.appendChild(document.createTextNode(t)); return; }
              var s = document.createElement('span'); s.className = 'w'; s.style.setProperty('--i', n++); s.textContent = t; frag.appendChild(s);
            });
            node.replaceChild(frag, c);
          } else if (c.nodeType === 1) walk(c);
        });
      })(h2);
    }
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (es) {
        es.forEach(function (e) {
          if (e.isIntersecting) { split(); fin.classList.remove('play'); void fin.offsetWidth; fin.classList.add('play'); }
          else fin.classList.remove('play');
        });
      }, { threshold: 0.35 }).observe(fin);
    }
  })();

  /* ---------- Carrousel des classes : boucle infinie, uniquement des cartes entières ----------
     La zone visible contient un nombre impair de cartes complètes (jamais coupées, jamais de vide) ;
     la carte du milieu est mise en avant. Défilement auto 1,5 s, flèches, glisser du doigt. */
  (function () {
    var box = document.getElementById('classCarousel'), track = document.getElementById('classTrack'), strip = document.getElementById('classStrip');
    if (!strip) return;
    var dots = document.getElementById('classDots'), total = strip.children.length, logical = 0, busy = false, timer, visible = 1;
    for (var k = 0; k < total; k++) dots.appendChild(document.createElement('i'));
    var prevB = box.querySelector('.prev'), nextB = box.querySelector('.next');
    function gap() { return parseFloat(getComputedStyle(strip).columnGap) || 18; }
    function cw() { return strip.children[0].offsetWidth; }
    function layout() {
      var g = gap(), w = cw(), avail = box.clientWidth - prevB.offsetWidth - nextB.offsetWidth - 28;
      visible = Math.max(1, Math.floor((avail + g) / (w + g)));
      if (visible % 2 === 0) visible -= 1;
      visible = Math.min(visible, total - 2);
      track.style.width = (visible * w + (visible - 1) * g) + 'px';
      track.classList.toggle('one', visible === 1);
      mark();
    }
    function mark() {
      var mid = Math.floor(visible / 2);
      [].forEach.call(strip.children, function (c, i) { c.classList.toggle('on', i === mid); });
      var id = (logical + mid) % total;
      [].forEach.call(dots.children, function (d, i) { d.classList.toggle('on', i === id); });
    }
    function next() {
      if (busy) return; busy = true;
      var step = cw() + gap();
      strip.classList.add('anim'); strip.style.transform = 'translateX(' + (-step) + 'px)';
      [].forEach.call(strip.children, function (c) { c.classList.remove('on'); });
      strip.children[Math.floor(visible / 2) + 1].classList.add('on');
      setTimeout(function () {
        strip.classList.remove('anim'); strip.appendChild(strip.firstElementChild); strip.style.transform = 'translateX(0)';
        logical = (logical + 1) % total; mark(); busy = false;
      }, 560);
    }
    function prev() {
      if (busy) return; busy = true;
      var step = cw() + gap();
      strip.classList.remove('anim'); strip.insertBefore(strip.lastElementChild, strip.firstElementChild);
      strip.style.transform = 'translateX(' + (-step) + 'px)'; logical = (logical - 1 + total) % total;
      void strip.offsetWidth;
      strip.classList.add('anim'); strip.style.transform = 'translateX(0)'; mark();
      setTimeout(function () { strip.classList.remove('anim'); busy = false; }, 560);
    }
    prevB.addEventListener('click', function () { stop(); prev(); play(); });
    nextB.addEventListener('click', function () { stop(); next(); play(); });
    var x0 = null;
    track.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; stop(); }, { passive: true });
    track.addEventListener('touchend', function (e) { if (x0 === null) return; var dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 30) { dx < 0 ? next() : prev(); } x0 = null; play(); }, { passive: true });
    function play() { stop(); if (!reduce && inView) timer = setInterval(next, 1500); }
    function stop() { clearInterval(timer); }
    var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches, inView = false;
    box.addEventListener('mouseenter', stop); box.addEventListener('mouseleave', play);
    window.addEventListener('resize', function () { clearTimeout(box._r); box._r = setTimeout(layout, 150); });
    layout();
    if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { inView = es[0].isIntersecting; inView ? play() : stop(); }).observe(box);
  })();

  /* ---------- Galerie de jeu : défilement lent, zones latérales au survol (ordinateur), glisser (mobile) ---------- */
  (function () {
    var tr = document.getElementById('gTrack'); if (!tr) return;
    var n = tr.children.length, cur = 0, auto, hoverTimer;
    function on() { [].forEach.call(tr.children, function (c, k) { c.classList.toggle('on', k === cur); }); }
    function goTo(i) { cur = (i + n) % n; tr.scrollTo({ left: cur * tr.clientWidth, behavior: 'smooth' }); on(); }
    on();
    var t; tr.addEventListener('scroll', function () { clearTimeout(t); t = setTimeout(function () { cur = Math.round(tr.scrollLeft / tr.clientWidth); on(); }, 90); }, { passive: true });
    function play() { clearInterval(auto); auto = setInterval(function () { goTo(cur + 1); }, 3000); }
    ['prev', 'next'].forEach(function (dir) {
      var z = document.querySelector('#gallery .g-zone.' + dir), step = dir === 'next' ? 1 : -1;
      z.addEventListener('click', function () { goTo(cur + step); });
      z.addEventListener('mouseenter', function () { clearInterval(auto); goTo(cur + step); hoverTimer = setInterval(function () { goTo(cur + step); }, 1600); });
      z.addEventListener('mouseleave', function () { clearInterval(hoverTimer); play(); });
    });
    tr.addEventListener('touchstart', function () { clearInterval(auto); }, { passive: true });
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches && 'IntersectionObserver' in window) {
      new IntersectionObserver(function (es) { es[0].isIntersecting ? play() : clearInterval(auto); }).observe(tr);
    }
  })();
})();
