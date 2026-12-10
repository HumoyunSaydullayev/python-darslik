/* ============ Python Darslik — ilova ============ */
var r = String.raw;
var COURSE = [];
function addChapter(ch) { COURSE.push(ch); }

var App = (function () {
  'use strict';

  var esc = function (s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); };
  var HUES = ['#2d5ea8', '#d9822b', '#16936b', '#8a4fd1', '#c9383f', '#0f8ea8', '#b7791f', '#3f7d3a', '#c2477f', '#4d61d6', '#9a6b2f', '#1d8a8a', '#b5462f', '#6a5acd', '#2f855a'];
  var $main, $side, $search, $results;

  /* ---------- Matn yordamçilari ---------- */
  function dedent(s) {
    s = String(s || '').replace(/^\n+/, '').replace(/\s+$/, '');
    var lines = s.split('\n');
    var min = Infinity;
    lines.forEach(function (l) { if (l.trim()) min = Math.min(min, l.match(/^ */)[0].length); });
    if (!isFinite(min) || min === 0) return s;
    return lines.map(function (l) { return l.slice(min); }).join('\n');
  }

  function inline(s) {
    return String(s).split('~').map(function (part, i) {
      if (i % 2 === 1) return '<code>' + esc(part) + '</code>';
      return esc(part).replace(/\*\*([^*\n]+)\*\*/g, '<strong>$1</strong>');
    }).join('');
  }

  function md(src) {
    var blocks = dedent(src).split(/\n\s*\n/);
    return blocks.map(function (b) {
      var lines = b.split('\n');
      if (lines[0].trim() === '~~~') {
        var inner = lines.slice(1, lines[lines.length - 1].trim() === '~~~' ? -1 : undefined).join('\n');
        return '<pre class="code-static">' + esc(inner) + '</pre>';
      }
      if (/^### /.test(b)) return '<h3>' + inline(b.slice(4)) + '</h3>';
      if (lines.every(function (l) { return /^\s*- /.test(l); }))
        return '<ul>' + lines.map(function (l) { return '<li>' + inline(l.replace(/^\s*- /, '')) + '</li>'; }).join('') + '</ul>';
      if (lines.every(function (l) { return /^\s*\d+\. /.test(l); }))
        return '<ol>' + lines.map(function (l) { return '<li>' + inline(l.replace(/^\s*\d+\. /, '')) + '</li>'; }).join('') + '</ol>';
      if (/^\|/.test(b)) {
        var rows = lines.filter(function (l) { return !/^\|\s*-/.test(l); }).map(function (l) {
          return l.replace(/^\|/, '').replace(/\|\s*$/, '').split(/(?<!\\)\|/).map(function (c) { return c.trim().replace(/\\\|/g, '|'); });
        });
        return '<table><thead><tr>' + rows[0].map(function (c) { return '<th>' + inline(c) + '</th>'; }).join('') +
          '</tr></thead><tbody>' + rows.slice(1).map(function (rw) {
            return '<tr>' + rw.map(function (c) { return '<td>' + inline(c) + '</td>'; }).join('') + '</tr>';
          }).join('') + '</tbody></table>';
      }
      var m = b.match(/^(!>|\+>|>)\s?/);
      if (m) {
        var kind = m[1] === '!>' ? 'warn' : m[1] === '+>' ? 'ok' : '';
        var label = kind === 'warn' ? 'Diqqat' : kind === 'ok' ? 'Maslahat' : 'Eslatma';
        var txt = lines.map(function (l) { return l.replace(/^(!>|\+>|>)\s?/, ''); }).join(' ');
        return '<div class="callout ' + kind + '"><span class="ci">' + label + '</span><div>' + inline(txt) + '</div></div>';
      }
      return '<p>' + inline(lines.join(' ')) + '</p>';
    }).join('');
  }

  function qHtml(q) {
    var i = q.indexOf('\n');
    if (i === -1) return '<div class="q-text">' + inline(q) + '</div>';
    return '<div class="q-text">' + inline(q.slice(0, i)) + '</div><pre class="code-static">' +
      PyEditor.highlight(dedent(q.slice(i + 1))) + '</pre>';
  }

  function fold(s) {
    return String(s).toLowerCase()
      .replace(/ş/g, 'sh').replace(/ç/g, 'ch').replace(/ö/g, 'o').replace(/ğ/g, 'g')
      .replace(/o['ʻ‘’`]/g, 'o').replace(/g['ʻ‘’`]/g, 'g').replace(/['ʻ‘’`]/g, '');
  }

  /* ---------- Natijalar (localStorage) ---------- */
  var KEY = 'pyuz-progress-v1';
  var P = (function () { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } })();
  P.done = P.done || {}; P.quiz = P.quiz || {};
  function save() { try { localStorage.setItem(KEY, JSON.stringify(P)); } catch (e) {} }
  function isDone(c, l) { return !!P.done[c + '-' + l]; }
  function markDone(c, l) { if (!isDone(c, l)) { P.done[c + '-' + l] = Date.now(); save(); updateChrome(); } }
  function chStats(ch) {
    var d = ch.lessons.filter(function (_, i) { return isDone(ch.n, i + 1); }).length;
    return { done: d, total: ch.lessons.length, pct: Math.round(d / ch.lessons.length * 100), quiz: P.quiz[ch.n] };
  }
  function totals() {
    var all = 0, done = 0, q = 0, qp = 0;
    COURSE.forEach(function (ch) {
      all += ch.lessons.length; done += chStats(ch).done;
      q += ch.quiz.length;
      if (P.quiz[ch.n] && P.quiz[ch.n].best / P.quiz[ch.n].total >= 0.7) qp++;
    });
    return { all: all, done: done, questions: q, quizPassed: qp };
  }

  /* ---------- Sidebar ---------- */
  var openCh = {};
  function buildSidebar(route) {
    var html = '<a class="side-home' + (route.name === 'home' ? ' active' : '') + '" href="#/">' +
      '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 11l9-7 9 7v9a1 1 0 01-1 1h-5v-6H9v6H4a1 1 0 01-1-1z"/></svg>Boş sahifa</a>' +
      '<div class="side-label">Kurs mundarijasi</div>';
    COURSE.forEach(function (ch) {
      var st = chStats(ch);
      var isOpen = openCh[ch.n] || route.ch === ch.n;
      html += '<div class="side-ch' + (isOpen ? ' open' : '') + (st.done === st.total ? ' complete' : '') + '" data-ch="' + ch.n + '">' +
        '<button class="side-ch-btn" aria-expanded="' + !!isOpen + '"><span class="side-num">' + ch.n + '</span>' +
        '<span class="side-ch-title">' + esc(ch.title) + '</span>' +
        '<svg class="chev" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M9 6l6 6-6 6"/></svg></button>' +
        '<div class="side-lessons">';
      ch.lessons.forEach(function (ls, i) {
        var act = route.name === 'lesson' && route.ch === ch.n && route.l === i + 1;
        html += '<a href="#/ch/' + ch.n + '/' + (i + 1) + '" class="' + (act ? 'active ' : '') + (isDone(ch.n, i + 1) ? 'done' : '') + '">' +
          '<span class="dot"></span>' + esc(ls.t) + '</a>';
      });
      var qa = route.name === 'quiz' && route.ch === ch.n;
      html += '<a href="#/ch/' + ch.n + '/test" class="quiz-link ' + (qa ? 'active ' : '') + (st.quiz ? 'done' : '') + '"><span class="dot"></span>Bob testi' +
        (st.quiz ? ' · ' + st.quiz.best + '/' + st.quiz.total : '') + '</a>';
      html += '</div></div>';
    });
    $side.innerHTML = html;
    var activeLink = $side.querySelector('.side-lessons a.active');
    if (activeLink) {
      var top = activeLink.offsetTop - $side.parentElement.clientHeight / 2;
      var sb = $side.parentElement;
      if (activeLink.offsetTop < sb.scrollTop || activeLink.offsetTop > sb.scrollTop + sb.clientHeight - 60) sb.scrollTop = Math.max(0, top);
    }
  }

  function updateChrome() {
    var t = totals();
    var pct = t.all ? Math.round(t.done / t.all * 100) : 0;
    document.getElementById('topProgress').innerHTML =
      '<span>' + t.done + '/' + t.all + ' dars</span><span class="bar"><i style="width:' + pct + '%"></i></span>';
  }

  /* ---------- Router ---------- */
  function parse() {
    var h = location.hash.replace(/^#\/?/, '');
    var p = h.split('/').filter(Boolean);
    if (!p.length) return { name: 'home' };
    if (p[0] === 'ch') {
      var c = parseInt(p[1], 10);
      if (!getCh(c)) return { name: '404' };
      if (!p[2]) return { name: 'chapter', ch: c };
      if (p[2] === 'test') return { name: 'quiz', ch: c };
      var l = parseInt(p[2], 10);
      if (!getCh(c).lessons[l - 1]) return { name: '404' };
      return { name: 'lesson', ch: c, l: l };
    }
    return { name: '404' };
  }
  function getCh(n) { for (var i = 0; i < COURSE.length; i++) if (COURSE[i].n === n) return COURSE[i]; return null; }

  function render() {
    var route = parse();
    document.body.classList.remove('nav-open');
    buildSidebar(route);
    var page;
    if (route.name === 'home') page = viewHome();
    else if (route.name === 'chapter') page = viewChapter(getCh(route.ch));
    else if (route.name === 'lesson') page = viewLesson(getCh(route.ch), route.l);
    else if (route.name === 'quiz') page = viewQuiz(getCh(route.ch));
    else page = view404();
    $main.innerHTML = '';
    $main.appendChild(page);
    window.scrollTo(0, 0);
    $main.focus({ preventScroll: true });
    updateChrome();
  }

  function el(html) {
    var d = document.createElement('div');
    d.innerHTML = html;
    return d.firstElementChild;
  }

  /* ---------- Boş sahifa ---------- */
  function viewHome() {
    var t = totals();
    var page = el('<div class="page wide"></div>');
    var nextLink = '#/ch/1/1';
    outer: for (var i = 0; i < COURSE.length; i++) {
      for (var j = 0; j < COURSE[i].lessons.length; j++) {
        if (!isDone(COURSE[i].n, j + 1)) { nextLink = '#/ch/' + COURSE[i].n + '/' + (j + 1); break outer; }
      }
    }
    var started = t.done > 0;
    page.innerHTML =
      '<section class="hero">' +
        '<div>' +
          '<span class="hero-badge"><i>✓</i>Bepul · özbek tilida · brauzerda işlaydi</span>' +
          '<h1>Pythonni <em>noldan</em> örganing — tuşunib, yozib, tekşirib.</h1>' +
          '<p class="lead">Har bir mavzu alohida darsda soddalab tuşuntirilgan. Kodni şu sahifaning özida özgartirib işga tuşirasiz, har bir bob oxirida esa test bilan bilimingizni tekşirasiz.</p>' +
          '<div class="hero-cta">' +
            '<a class="btn primary" href="' + nextLink + '">' + (started ? 'Davom ettiriş' : 'Örganişni boşlaş') +
              ' <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M5 12h14M13 6l6 6-6 6"/></svg></a>' +
            '<a class="btn ghost" href="#/ch/1">Kurs rejasini köriş</a>' +
          '</div>' +
        '</div>' +
        '<div class="hero-code"></div>' +
      '</section>' +
      '<div class="stats">' +
        '<div class="stat"><b>' + COURSE.length + '</b><span>bob</span></div>' +
        '<div class="stat"><b>' + t.all + '</b><span>interaktiv dars</span></div>' +
        '<div class="stat"><b>' + (t.questions + t.all) + '</b><span>test savoli</span></div>' +
        '<div class="stat"><b>' + Math.round(t.done / Math.max(1, t.all) * 100) + '%</b><span>sizning natijangiz</span></div>' +
      '</div>' +
      '<div class="sec-head"><div><h2>Qanday örganamiz?</h2><p>Har bir dars bir xil tartibda tuzilgan — W3Schools uslubida, lekin özbekça.</p></div></div>' +
      '<div class="steps">' +
        '<div class="step"><div class="n">1</div><h3>Öqing</h3><p>Mavzu qisqa va aniq tuşuntiriladi: nima, nega va qanday işlatiladi.</p></div>' +
        '<div class="step"><div class="n">2</div><h3>Sinab köring</h3><p>Misol kodini özgartiring va «Işga tuşiriş» tugmasini bosing — natija darhol çiqadi.</p></div>' +
        '<div class="step"><div class="n">3</div><h3>Tekşiring</h3><p>Dars oxiridagi savol va bob testi örganganingizni mustahkamlaydi.</p></div>' +
      '</div>' +
      '<div class="sec-head"><div><h2>Kurs boblari</h2><p>' + COURSE.length + ' ta bob — asoslardan GUI, ma\'lumotlar bazasi va testlaşgaça.</p></div></div>' +
      '<div class="grid">' + COURSE.map(function (ch, i) {
        var st = chStats(ch);
        return '<a class="card" href="#/ch/' + ch.n + '" style="--hue:' + HUES[i % HUES.length] + '">' +
          '<div class="card-top"><span class="card-num">' + String(ch.n).padStart(2, '0') + '</span>' +
          '<span class="ring" style="--p:' + st.pct + '" data-l="' + st.pct + '%"></span></div>' +
          '<h3>' + esc(ch.title) + '</h3><p>' + esc(ch.desc) + '</p>' +
          '<div class="card-foot"><span>' + st.total + ' dars</span><span class="card-bar"><i style="width:' + st.pct + '%"></i></span>' +
          (st.quiz ? '<span>Test: ' + st.quiz.best + '/' + st.quiz.total + '</span>' : '<span>' + ch.quiz.length + ' savol</span>') + '</div></a>';
      }).join('') + '</div>' +
      footer();
    var demo = r`
# Pythonga xuş kelibsiz! Kodni özgartirib, işga tuşiring.
ism = "Talaba"
ballar = [86, 92, 78]

ortaça = sum(ballar) / len(ballar)
print(f"Salom, {ism}!")
print(f"Örtaça ball: {ortaça:.1f}")

for i in range(3, 0, -1):
    print("Boşlaşgaça:", i)
print("Ketdik! 🚀")`;
    page.querySelector('.hero-code').appendChild(PyEditor.create(dedent(demo), { file: 'salom.py' }));
    return page;
  }

  // Boşqa darsliklar (footer kartalari)
  var SISTERS = [
    { url: 'https://kiut-programming.netlify.app/', mark: 'C++', color: '#6d4bc2', title: 'Programming I (C &amp; C++)', sub: '21 modul, onlayn kompilyator va Quiz Arena' },
    { url: 'https://dsa-learnvisualizer.netlify.app/', mark: 'DS', color: '#17895c', title: 'Data Structures &amp; Algorithms', sub: 'Tuzilmalar va algoritmlarning interaktiv vizualizatsiyasi' }
  ];

  var CONTACTS = [
    { cls: 'tg', url: 'https://t.me/khumoyun_saydullayev', text: 'Telegram: @khumoyun_saydullayev',
      icon: 'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69a.2.2 0 00-.05-.18c-.06-.05-.14-.03-.21-.02-.09.02-1.49.95-4.22 2.79-.4.27-.76.41-1.08.4-.36-.01-1.04-.2-1.55-.37-.63-.2-1.12-.31-1.08-.66.02-.18.27-.36.75-.55 2.92-1.27 4.86-2.11 5.83-2.51 2.78-1.16 3.35-1.36 3.73-1.36.08 0 .27.02.39.12.1.08.13.19.14.27-.01.06.01.24 0 .38z' },
    { cls: 'gh', url: 'https://github.com/KhumoyunSaydullayev', text: 'GitHub: KhumoyunSaydullayev',
      icon: 'M12 2A10 10 0 002 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.1-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0012 2z' },
    { cls: 'in', url: 'https://www.linkedin.com/in/khumoyun-saydullaev', text: 'LinkedIn: khumoyun-saydullaev',
      icon: 'M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 8.76a1.64 1.64 0 1 0 0-3.28 1.64 1.64 0 0 0 0 3.28m1.4 9.74v-8.37H5.06v8.37h2.8z' },
    { cls: 'mail', url: 'mailto:humoyunsaydullayev7@gmail.com', text: 'humoyunsaydullayev7@gmail.com',
      icon: 'M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z' }
  ];

  function footer() {
    var chapters = '<ul class="ft-chapters">' + COURSE.map(function (ch) {
      return '<li><a href="#/ch/' + ch.n + '">' + String(ch.n).padStart(2, '0') + ' · ' + esc(ch.title) + '</a></li>';
    }).join('') + '</ul>';
    var sister = '<div class="ft-sisters">' + SISTERS.map(function (x) {
      return '<a class="ft-sister" href="' + x.url + '" target="_blank" rel="noopener">' +
        '<span class="ft-sister-mark" style="background:' + x.color + '" aria-hidden="true">' + x.mark + '</span>' +
        '<span><b>' + x.title + ' →</b><small>' + x.sub + '</small></span></a>';
    }).join('') + '</div>';
    var contacts = '<div class="ft-contacts">' + CONTACTS.map(function (c) {
      var ext = c.url.indexOf('mailto:') === 0 ? '' : ' target="_blank" rel="noopener noreferrer"';
      return '<a class="ft-contact ' + c.cls + '" href="' + c.url + '"' + ext + '>' +
        '<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true"><path d="' + c.icon + '"/></svg>' +
        '<span>' + c.text + '</span></a>';
    }).join('') + '</div>';
    return '<footer class="footer">' +
      '<div class="ft-grid">' +
        '<div class="ft-about">' +
          '<a class="ft-brand" href="#/">Python<b>Darslik</b></a>' +
          '<h3 class="ft-author">Humoyun Saydullayev</h3>' +
          '<p>Öqituvçi &amp; dasturiy ta\'minot muhandisi. KIUT «Programming with Python» kursi asosidagi interaktiv darslik muallifi: tuşunarli darslar, brauzerda işlaydigan kod va har bir bob uçun testlar.</p>' +
          '<p class="ft-org">🏛️ Kimyo International University in Tashkent (KIUT)</p>' +
          '<h4>Boşqa darsliklar</h4>' + sister +
        '</div>' +
        '<div class="ft-ch"><h4>Boblar</h4>' + chapters + '</div>' +
        '<div class="ft-contact-col"><h4>Boğlaniş va ijtimoiy tarmoqlar</h4>' +
          '<p class="ft-contact-desc">Savol, taklif va mulohazalar uçun quyidagi tarmoqlar orqali boğlanişingiz mumkin:</p>' +
          contacts +
        '</div>' +
      '</div>' +
      '<div class="ft-bottom"><span>© 2026 Humoyun Saydullayev · Kimyo International University in Tashkent</span>' +
      '<span>Natijalaringiz faqat şu brauzerda saqlanadi</span></div>' +
      '</footer>';
  }

  /* ---------- Bob sahifasi ---------- */
  function viewChapter(ch) {
    var idx = COURSE.indexOf(ch);
    var st = chStats(ch);
    var hue = HUES[idx % HUES.length];
    var page = el('<div class="page"></div>');
    page.innerHTML =
      '<div class="crumbs"><a href="#/">Boş sahifa</a><span class="sep">/</span><span>' + ch.n + '-bob</span></div>' +
      '<section class="ch-hero" data-n="' + ch.n + '" style="--hue:' + hue + '">' +
        '<span class="kicker" style="color:' + hue + '">' + ch.n + '-bob</span>' +
        '<h1>' + esc(ch.title) + '</h1>' +
        '<p class="lead">' + esc(ch.desc) + '</p>' +
        '<div class="meta" style="margin:0"><span class="chip">' + st.total + ' dars</span><span class="chip">' + ch.quiz.length + ' savollik test</span>' +
        (st.done ? '<span class="chip ok">' + st.done + '/' + st.total + ' tugatildi</span>' : '') + '</div>' +
      '</section>' +
      '<div class="lesson-list">' + ch.lessons.map(function (ls, i) {
        return '<a class="lesson-row ' + (isDone(ch.n, i + 1) ? 'done' : '') + '" href="#/ch/' + ch.n + '/' + (i + 1) + '">' +
          '<span class="ln">' + (isDone(ch.n, i + 1) ? '✓' : (i + 1)) + '</span>' +
          '<span class="lt">' + esc(ls.t) + (ls.s ? '<small>' + esc(ls.s) + '</small>' : '') + '</span>' +
          '<svg class="arr" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M9 6l6 6-6 6"/></svg></a>';
      }).join('') + '</div>' +
      '<div class="quiz-card"><div class="qi">?</div><div><h3>Bob testi</h3><p>' + ch.quiz.length + ' ta savol · ' +
        (st.quiz ? 'eng yaxşi natijangiz: ' + st.quiz.best + '/' + st.quiz.total : 'bobni tugatgaç bilimingizni tekşiring') + '</p></div>' +
        '<a class="btn yellow sm" href="#/ch/' + ch.n + '/test">' + (st.quiz ? 'Qayta topşiriş' : 'Testni boşlaş') + '</a></div>' +
      pager(prevOf(ch.n, 0), nextOf(ch.n, 0)) + footer();
    return page;
  }

  /* ---------- Navigatsiya: oldingi / keyingi ---------- */
  function prevOf(c, l) {
    var ch = getCh(c), idx = COURSE.indexOf(ch);
    if (l > 1) return { href: '#/ch/' + c + '/' + (l - 1), label: 'Oldingi dars', title: ch.lessons[l - 2].t };
    if (l === 1) return { href: '#/ch/' + c, label: 'Bob mundarijasi', title: ch.title };
    if (idx > 0) { var p = COURSE[idx - 1]; return { href: '#/ch/' + p.n + '/test', label: 'Oldingi bob testi', title: p.title }; }
    return { href: '#/', label: 'Boş sahifa', title: 'Python Darslik' };
  }
  function nextOf(c, l) {
    var ch = getCh(c), idx = COURSE.indexOf(ch);
    if (l < ch.lessons.length) return { href: '#/ch/' + c + '/' + (l + 1), label: l === 0 ? 'Birinçi dars' : 'Keyingi dars', title: ch.lessons[l].t };
    if (l === ch.lessons.length) return { href: '#/ch/' + c + '/test', label: 'Bob testi', title: ch.quiz.length + ' ta savol', quiz: true };
    if (idx < COURSE.length - 1) { var n = COURSE[idx + 1]; return { href: '#/ch/' + n.n, label: 'Keyingi bob', title: n.title }; }
    return null;
  }
  function pager(prev, next) {
    return '<nav class="pager">' +
      (prev ? '<a class="prev" href="' + prev.href + '"><small>← ' + prev.label + '</small><span>' + esc(prev.title) + '</span></a>' : '<span></span>') +
      (next ? '<a class="next' + (next.quiz ? ' quiz' : '') + '" href="' + next.href + '"><small>' + next.label + ' →</small><span>' + esc(next.title) + '</span></a>' : '') +
      '</nav>';
  }

  /* ---------- Dars sahifasi ---------- */
  function viewLesson(ch, l) {
    var ls = ch.lessons[l - 1];
    var idx = COURSE.indexOf(ch);
    var hue = HUES[idx % HUES.length];
    var page = el('<div class="page"></div>');
    var mins = Math.max(3, Math.round((dedent(ls.b).split(/\s+/).length + 40) / 120));
    page.innerHTML =
      '<div class="crumbs"><a href="#/">Boş sahifa</a><span class="sep">/</span><a href="#/ch/' + ch.n + '">' + ch.n + '. ' + esc(ch.title) + '</a></div>' +
      '<span class="kicker" style="color:' + hue + '">' + ch.n + '-bob · ' + l + '-dars</span>' +
      '<h1>' + esc(ls.t) + '</h1>' +
      '<div class="meta"><span class="chip">' + l + ' / ' + ch.lessons.length + '</span><span class="chip">~' + mins + ' daqiqa</span>' +
        '<span class="chip ok done-chip"' + (isDone(ch.n, l) ? '' : ' hidden') + '>✓ Tugatilgan</span></div>' +
      '<div class="prose">' + md(ls.b) + '</div>' +
      '<div class="examples"></div>' +
      (ls.after ? '<div class="prose">' + md(ls.after) + '</div>' : '') +
      '<div class="check-slot"></div>' +
      '<div class="done-row"><button class="btn ghost sm mark-btn">' + (isDone(ch.n, l) ? '✓ Dars tugatilgan' : 'Darsni tugatdim') + '</button></div>' +
      pager(prevOf(ch.n, l), nextOf(ch.n, l)) + footer();

    var exWrap = page.querySelector('.examples');
    var codes = ls.code == null ? [] : (Array.isArray(ls.code) ? ls.code : [ls.code]);
    codes.forEach(function (c, i) {
      var label = document.createElement('div');
      label.className = 'ex-label';
      var norun = ls.norun;
      label.innerHTML = (codes.length > 1 ? (i + 1) + '-misol' : 'Misol') +
        (norun ? '<span class="badge" style="background:var(--line);color:var(--muted)">Kompyuterda işga tuşiring</span>' : '<span class="badge">Sinab köring</span>');
      exWrap.appendChild(label);
      exWrap.appendChild(PyEditor.create(dedent(c), {
        run: !norun, file: ls.file || 'main.py', stdin: ls.stdin
      }));
      var shots = norun && window.GUI_SHOTS && GUI_SHOTS[ch.n + '-' + l + '-' + i];
      if (shots && shots.length) {
        var fig = document.createElement('figure');
        fig.className = 'gui-shot';
        fig.innerHTML = '<figcaption><span class="gui-shot-dot"></span>Natija: dastur oynasi <small>(Windows 11 da işga tuşirilgan)</small></figcaption>' +
          '<div class="gui-shot-row">' + shots.map(function (s) {
            return '<img src="' + s.src + '" width="' + s.w + '" height="' + s.h + '" loading="lazy" alt="' + esc(ls.t) + ' — dastur oynasi">';
          }).join('') + '</div>';
        exWrap.appendChild(fig);
      }
    });

    if (ls.check) page.querySelector('.check-slot').appendChild(miniCheck(ls.check, function () { markDone(ch.n, l); refreshDone(); }));

    var mb = page.querySelector('.mark-btn');
    function refreshDone() {
      if (isDone(ch.n, l)) {
        mb.textContent = '✓ Dars tugatilgan';
        page.querySelector('.done-chip').hidden = false;
        buildSidebar({ name: 'lesson', ch: ch.n, l: l });
      }
    }
    mb.addEventListener('click', function () { markDone(ch.n, l); refreshDone(); });
    return page;
  }

  function miniCheck(c, onCorrect) {
    var box = el('<div class="check"></div>');
    var q = c[0], opts = c[1], ans = c[2], expl = c[3] || '';
    box.innerHTML = '<div class="check-head">✦ Özingizni tekşiring</div>' + qHtml(q) +
      '<div class="opts">' + opts.map(function (o, i) {
        return '<button class="opt" data-i="' + i + '"><span class="key">' + 'ABCD'[i] + '</span><span>' + inline(o) + '</span></button>';
      }).join('') + '</div><div class="feedback"></div>';
    var fb = box.querySelector('.feedback');
    box.querySelectorAll('.opt').forEach(function (b) {
      b.addEventListener('click', function () {
        var i = +b.dataset.i;
        if (i === ans) {
          box.querySelectorAll('.opt').forEach(function (x) { x.disabled = true; if (+x.dataset.i !== ans) x.classList.add('dim'); });
          b.classList.add('correct');
          fb.className = 'feedback show ok';
          fb.innerHTML = '<b>Töğri! 🎉</b>' + inline(expl);
          onCorrect && onCorrect();
        } else {
          b.classList.add('wrong'); b.disabled = true;
          fb.className = 'feedback show bad';
          fb.innerHTML = '<b>Unça emas — yana urinib köring.</b>Darsdagi misolga qaytib qarang.';
        }
      });
    });
    return box;
  }

  /* ---------- Bob testi ---------- */
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

  function viewQuiz(ch) {
    var page = el('<div class="page"></div>');
    var idx = COURSE.indexOf(ch);
    var hue = HUES[idx % HUES.length];
    var prev = P.quiz[ch.n];
    page.innerHTML =
      '<div class="crumbs"><a href="#/">Boş sahifa</a><span class="sep">/</span><a href="#/ch/' + ch.n + '">' + ch.n + '. ' + esc(ch.title) + '</a><span class="sep">/</span><span>Test</span></div>' +
      '<div class="quiz-wrap"><span class="kicker" style="color:' + hue + '">' + ch.n + '-bob testi</span><h1>' + esc(ch.title) + '</h1><div class="quiz-body"></div></div>';
    var body = page.querySelector('.quiz-body');

    function intro() {
      body.innerHTML =
        '<p class="lead">' + ch.quiz.length + ' ta savol. Har bir savolda bitta töğri javob bor. Javob bergaç darhol izohini körasiz. 70% va undan yuqori — testdan ötdingiz.</p>' +
        (prev ? '<div class="callout ok"><span class="ci">Natija</span><div>Eng yaxşi natijangiz: <strong>' + prev.best + ' / ' + prev.total + '</strong>. Yana urinib, natijani yaxşilaşingiz mumkin.</div></div>' : '') +
        '<div class="hero-cta"><button class="btn yellow start">Testni boşlaş</button><a class="btn ghost" href="#/ch/' + ch.n + '">Darslarga qaytiş</a></div>' +
        pager({ href: '#/ch/' + ch.n + '/' + ch.lessons.length, label: 'Oxirgi dars', title: ch.lessons[ch.lessons.length - 1].t }, nextOf(ch.n, ch.lessons.length + 1));
      body.querySelector('.start').addEventListener('click', start);
    }

    function start() {
      var qs = shuffle(ch.quiz.map(function (q, i) {
        var order = shuffle(q[1].map(function (_, k) { return k; }));
        return { q: q[0], o: order.map(function (k) { return q[1][k]; }), a: order.indexOf(q[2]), e: q[3] || '' };
      }));
      var cur = 0, score = 0, answers = [];

      function show() {
        var q = qs[cur];
        body.innerHTML =
          '<div class="quiz-top"><div class="quiz-progress"><i style="width:' + (cur / qs.length * 100) + '%"></i></div>' +
          '<span class="quiz-count">' + (cur + 1) + ' / ' + qs.length + '</span></div>' +
          '<div class="quiz-card-q">' + qHtml(q.q) +
          '<div class="opts">' + q.o.map(function (o, i) {
            return '<button class="opt" data-i="' + i + '"><span class="key">' + 'ABCD'[i] + '</span><span>' + inline(o) + '</span></button>';
          }).join('') + '</div><div class="feedback"></div>' +
          '<div class="quiz-actions"><button class="btn primary sm nextq" hidden>' + (cur === qs.length - 1 ? 'Natijani köriş' : 'Keyingi savol →') + '</button></div></div>';
        var fb = body.querySelector('.feedback'), nb = body.querySelector('.nextq');
        body.querySelectorAll('.opt').forEach(function (b) {
          b.addEventListener('click', function () {
            var i = +b.dataset.i, ok = i === q.a;
            if (ok) score++;
            answers.push({ q: q, pick: i, ok: ok });
            body.querySelectorAll('.opt').forEach(function (x) {
              x.disabled = true;
              var k = +x.dataset.i;
              if (k === q.a) x.classList.add('correct');
              else if (k === i) x.classList.add('wrong');
              else x.classList.add('dim');
            });
            fb.className = 'feedback show ' + (ok ? 'ok' : 'bad');
            fb.innerHTML = '<b>' + (ok ? 'Töğri!' : 'Notöğri.') + '</b>' + inline(q.e);
            nb.hidden = false; nb.focus();
          });
        });
        nb.addEventListener('click', function () { cur++; if (cur < qs.length) show(); else finish(); });
      }

      function finish() {
        var total = qs.length, pct = Math.round(score / total * 100);
        var best = Math.max(score, (P.quiz[ch.n] || {}).best || 0);
        P.quiz[ch.n] = { best: best, total: total, last: score, at: Date.now() };
        save(); prev = P.quiz[ch.n];
        buildSidebar({ name: 'quiz', ch: ch.n }); updateChrome();
        var passed = pct >= 70;
        var title = pct === 100 ? 'Mukammal natija!' : passed ? 'Ajoyib, testdan ötdingiz!' : 'Yana bir oz maşq kerak';
        var msg = passed ? 'Bu bob mavzularini yaxşi özlaştirgansiz. Keyingi bobga ötişingiz mumkin.' :
          'Xato qilgan savollaringizni pastda köring, tegişli darslarni qayta öqib, testni yana topşiring.';
        body.innerHTML =
          '<div class="result"><div class="result-ring" style="--p:' + pct + ';--c:' + (passed ? 'var(--ok)' : 'var(--warn)') + '"><div>' + pct + '%</div></div>' +
          '<h2>' + title + '</h2><p>' + score + ' ta töğri javob, jami ' + total + ' ta savoldan. ' + msg + '</p>' +
          '<div class="hero-cta" style="justify-content:center"><button class="btn ghost again">Qayta topşiriş</button>' +
          (nextOf(ch.n, ch.lessons.length + 1) ? '<a class="btn primary" href="' + nextOf(ch.n, ch.lessons.length + 1).href + '">Keyingi bob →</a>' : '<a class="btn primary" href="#/">Boş sahifa</a>') + '</div>' +
          '<div class="review">' + answers.map(function (a, i) {
            var qText = a.q.q.split('\n')[0];
            return '<div class="review-item ' + (a.ok ? 'ok' : 'bad') + '"><div><strong>' + (i + 1) + '.</strong> ' + inline(qText) + '</div>' +
              (a.ok ? '' : '<div class="ans">Sizning javobingiz: ' + inline(a.q.o[a.pick]) + ' · Töğri javob: <b>' + inline(a.q.o[a.q.a]) + '</b></div>') + '</div>';
          }).join('') + '</div></div>';
        body.querySelector('.again').addEventListener('click', start);
        if (passed) confetti();
      }
      show();
    }
    intro();
    return page;
  }

  function confetti() {
    var c = document.createElement('div');
    c.className = 'confetti';
    var colors = ['#ffc933', '#2d5ea8', '#17895c', '#c9383f', '#8a4fd1', '#0f8ea8'];
    for (var i = 0; i < 90; i++) {
      var p = document.createElement('i');
      p.style.left = Math.random() * 100 + 'vw';
      p.style.background = colors[i % colors.length];
      p.style.animationDuration = (2 + Math.random() * 2.2) + 's';
      p.style.animationDelay = Math.random() * .6 + 's';
      p.style.transform = 'rotate(' + Math.random() * 360 + 'deg)';
      c.appendChild(p);
    }
    document.body.appendChild(c);
    setTimeout(function () { c.remove(); }, 5200);
  }

  function view404() {
    return el('<div class="page"><h1>Sahifa topilmadi</h1><p class="lead">Bunday dars mavjud emas.</p><a class="btn primary" href="#/">Boş sahifaga</a></div>');
  }

  /* ---------- Qidiriş ---------- */
  var index = [];
  function buildIndex() {
    index = [];
    COURSE.forEach(function (ch) {
      ch.lessons.forEach(function (ls, i) {
        var text = dedent(ls.b).replace(/[~*|>#!+]/g, ' ');
        index.push({ href: '#/ch/' + ch.n + '/' + (i + 1), title: ls.t, ch: ch.n + '. ' + ch.title, text: text, f: fold(ls.t + ' ' + text + ' ' + (ls.s || '')), ft: fold(ls.t) });
      });
    });
  }
  var selIdx = -1;
  function doSearch() {
    var q = $search.value.trim();
    if (!q) { $results.classList.remove('open'); return; }
    var fq = fold(q), words = fq.split(/\s+/).filter(Boolean);
    var hits = index.map(function (it) {
      var ok = words.every(function (w) { return it.f.indexOf(w) !== -1; });
      if (!ok) return null;
      var score = words.reduce(function (s, w) { return s + (it.ft.indexOf(w) !== -1 ? 10 : 1); }, 0);
      return { it: it, s: score };
    }).filter(Boolean).sort(function (a, b) { return b.s - a.s; }).slice(0, 9);
    selIdx = -1;
    $results.innerHTML = hits.length ? hits.map(function (h) {
      var t = h.it.text, ft = fold(t), pos = ft.indexOf(words[0]);
      var snip = pos > -1 ? (pos > 40 ? '…' : '') + t.slice(Math.max(0, pos - 40), pos + 70) + '…' : '';
      return '<a class="sr-item" href="' + h.it.href + '"><small>' + esc(h.it.ch) + '</small><strong>' + esc(h.it.title) + '</strong>' +
        (snip ? '<div style="font-size:13px;color:var(--muted);margin-top:2px">' + esc(snip) + '</div>' : '') + '</a>';
    }).join('') : '<div class="sr-empty">Heç narsa topilmadi. Boşqa söz bilan urinib köring.</div>';
    $results.classList.add('open');
  }

  /* ---------- Start ---------- */
  function start() {
    COURSE.sort(function (a, b) { return a.n - b.n; });
    $main = document.getElementById('main');
    $side = document.getElementById('sidebarInner');
    $search = document.getElementById('searchInput');
    $results = document.getElementById('searchResults');
    buildIndex();

    $side.addEventListener('click', function (e) {
      var btn = e.target.closest('.side-ch-btn');
      if (!btn) return;
      var box = btn.parentElement, n = +box.dataset.ch;
      var open = !box.classList.contains('open');
      box.classList.toggle('open', open);
      btn.setAttribute('aria-expanded', open);
      openCh[n] = open;
    });

    document.getElementById('themeBtn').addEventListener('click', function () {
      var t = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', t);
      localStorage.setItem('pyuz-theme', t);
    });
    document.getElementById('menuBtn').addEventListener('click', function () { document.body.classList.toggle('nav-open'); });
    document.getElementById('scrim').addEventListener('click', function () { document.body.classList.remove('nav-open'); });

    $search.addEventListener('input', doSearch);
    $search.addEventListener('focus', doSearch);
    $search.addEventListener('keydown', function (e) {
      var items = $results.querySelectorAll('.sr-item');
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault();
        if (!items.length) return;
        selIdx = (selIdx + (e.key === 'ArrowDown' ? 1 : -1) + items.length) % items.length;
        items.forEach(function (x, i) { x.classList.toggle('active', i === selIdx); });
      } else if (e.key === 'Enter') {
        var it = items[selIdx >= 0 ? selIdx : 0];
        if (it) { location.hash = it.getAttribute('href'); $search.blur(); $results.classList.remove('open'); }
      } else if (e.key === 'Escape') { $search.blur(); $results.classList.remove('open'); }
    });
    $results.addEventListener('click', function () { $results.classList.remove('open'); $search.value = ''; });
    document.addEventListener('click', function (e) { if (!e.target.closest('.search')) $results.classList.remove('open'); });
    document.addEventListener('keydown', function (e) {
      var tag = (document.activeElement || {}).tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;
      if (e.key === '/') { e.preventDefault(); $search.focus(); }
      var route = parse();
      if (route.name === 'lesson' && !e.ctrlKey && !e.metaKey && !e.altKey) {
        if (e.key === 'ArrowRight') { var n = nextOf(route.ch, route.l); if (n) location.hash = n.href; }
        if (e.key === 'ArrowLeft') { var p = prevOf(route.ch, route.l); if (p) location.hash = p.href; }
      }
    });

    window.addEventListener('hashchange', render);
    render();
  }

  return { start: start, md: md, dedent: dedent };
})();
