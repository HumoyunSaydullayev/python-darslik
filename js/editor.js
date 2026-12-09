/* ============ Python Darslik — kod muharriri va Python ijrochisi ============ */
(function () {
  'use strict';

  /* ---------- Sintaksisni ranglaş ---------- */
  var KW = new Set(('False None True and as assert async await break class continue def del elif else except ' +
    'finally for from global if import in is lambda nonlocal not or pass raise return try while with yield match case').split(' '));
  var BI = new Set(('print input len range int float str bool list dict set tuple type isinstance issubclass sum min max abs ' +
    'round sorted reversed enumerate zip map filter open super object id hash any all format chr ord repr iter next ' +
    'help dir vars getattr setattr hasattr delattr divmod pow callable property staticmethod classmethod frozenset bytes ' +
    'complex bin hex oct globals locals Exception ValueError TypeError KeyError IndexError ZeroDivisionError NameError ' +
    'FileNotFoundError AttributeError RuntimeError StopIteration ArithmeticError LookupError OSError PermissionError ' +
    'FileExistsError IsADirectoryError NotImplementedError AssertionError ImportError ModuleNotFoundError RecursionError ' +
    'OverflowError UnicodeDecodeError KeyboardInterrupt BaseException').split(' '));

  function esc(s) {
    return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  var TOKEN = /(#[^\n]*)|((?:[rRbBuU]|[fF][rR]?|[rR][fF]|[bB][rR]|[rR][bB])?(?:"""[\s\S]*?(?:"""|$)|'''[\s\S]*?(?:'''|$)|"(?:\\.|[^"\\\n])*"?|'(?:\\.|[^'\\\n])*'?))|(^[ \t]*@[\w.]+)|(\b\d[\d_]*(?:\.\d*)?(?:[eE][+-]?\d+)?j?\b|\.\d+\b)|([A-Za-z_À-ɏ][\wÀ-ɏ]*)|([\s\S])/gm;

  function highlight(src) {
    var out = '';
    var prevKw = '';
    var m;
    TOKEN.lastIndex = 0;
    while ((m = TOKEN.exec(src)) !== null) {
      var t = m[0];
      if (m[1]) out += '<span class="tk-com">' + esc(t) + '</span>';
      else if (m[2]) out += '<span class="tk-str">' + esc(t) + '</span>';
      else if (m[3]) out += '<span class="tk-dec">' + esc(t) + '</span>';
      else if (m[4]) out += '<span class="tk-num">' + esc(t) + '</span>';
      else if (m[5]) {
        if (prevKw === 'def' || prevKw === 'class') out += '<span class="tk-fn">' + esc(t) + '</span>';
        else if (KW.has(t)) out += '<span class="tk-kw">' + t + '</span>';
        else if (t === 'self' || t === 'cls') out += '<span class="tk-self">' + t + '</span>';
        else if (BI.has(t)) out += '<span class="tk-bi">' + t + '</span>';
        else out += esc(t);
      } else out += esc(t);
      if (m[5]) prevKw = t;
      else if (!/^\s+$/.test(t)) prevKw = '';
      if (t === '') TOKEN.lastIndex++;
    }
    return out;
  }

  /* ---------- Python ijrochisi (Pyodide, Web Worker içida) ---------- */
  var PYODIDE_URL = 'https://cdn.jsdelivr.net/pyodide/v0.26.4/full/';
  var WORKER_SRC = [
    "importScripts('" + PYODIDE_URL + "pyodide.js');",
    "var py;",
    "var ready = loadPyodide({ indexURL: '" + PYODIDE_URL + "' }).then(function (p) {",
    "  py = p;",
    "  py.runPython([",
    "    'import builtins, sys',",
    "    '_stdin = []',",
    "    'def _inp(prompt=\"\"):',",
    "    '    print(prompt, end=\"\")',",
    "    '    if not _stdin:',",
    "    '        print()',",
    "    '        raise EOFError(\"input() uçun qiymat qolmadi: pastdagi Kiritiş maydoniga yozing\")',",
    "    '    v = _stdin.pop(0)',",
    "    '    print(v)',",
    "    '    return v',",
    "    'builtins.input = _inp'",
    "  ].join('\\n'));",
    "  postMessage({ type: 'ready' });",
    "});",
    "ready.catch(function (e) { postMessage({ type: 'fail', err: String(e) }); });",
    "onmessage = async function (e) {",
    "  var d = e.data, out = '', dec = new TextDecoder();",
    "  try { await ready; } catch (err) { return; }",
    "  var w = { write: function (b) { out += dec.decode(b, { stream: true }); return b.length; } };",
    "  py.setStdout(w); py.setStderr(w);",
    "  var lines = d.stdin === '' ? [] : d.stdin.replace(/\\r/g, '').split('\\n');",
    "  py.globals.set('_stdin', py.toPy(lines));",
    "  var g = py.runPython(\"import types as _t, sys as _s\\n_mm = _t.ModuleType('__main__')\\n_s.modules['__main__'] = _mm\\n_mm.__dict__\");",
    "  var err = null;",
    "  try {",
    "    try { await py.loadPackagesFromImports(d.code); } catch (x) {}",
    "    await py.runPythonAsync(d.code, { globals: g });",
    "  } catch (x) { err = String(x && x.message || x); }",
    "  try { g.destroy(); } catch (x) {}",
    "  postMessage({ type: 'done', id: d.id, out: out, err: err });",
    "};"
  ].join('\n');

  var worker = null, readyPromise = null, pending = null, seq = 0;

  function boot() {
    var url = URL.createObjectURL(new Blob([WORKER_SRC], { type: 'text/javascript' }));
    worker = new Worker(url);
    readyPromise = new Promise(function (resolve, reject) {
      worker.onmessage = function (e) {
        var d = e.data;
        if (d.type === 'ready') resolve();
        else if (d.type === 'fail') reject(new Error(d.err));
        else if (d.type === 'done' && pending && pending.id === d.id) {
          clearTimeout(pending.timer);
          var p = pending; pending = null;
          p.resolve({ out: d.out, err: d.err ? cleanTrace(d.err) : null });
        }
      };
      worker.onerror = function (ev) {
        reject(new Error(ev.message || 'Worker xatosi'));
        if (ev.preventDefault) ev.preventDefault();
      };
    });
    readyPromise.catch(function () { worker && worker.terminate(); worker = null; });
  }

  function cleanTrace(msg) {
    var lines = msg.split('\n');
    var start = -1;
    for (var i = 0; i < lines.length; i++) {
      if (lines[i].indexOf('File "<exec>"') !== -1) { start = i; break; }
    }
    var body = start >= 0 ? lines.slice(start) : lines.slice(-1);
    body = body.filter(function (l) { return l.trim() !== ''; })
      .map(function (l) { return l.replace('File "<exec>"', 'File "main.py"'); });
    return 'Traceback (most recent call last):\n' + body.join('\n');
  }

  function runPython(code, stdin, onLoading) {
    if (!worker) boot();
    var firstLoad = true;
    var t = setTimeout(function () { if (firstLoad && onLoading) onLoading(); }, 250);
    return readyPromise.then(function () {
      firstLoad = false; clearTimeout(t);
      return new Promise(function (resolve) {
        var id = ++seq;
        pending = {
          id: id, resolve: resolve,
          timer: setTimeout(function () {
            if (worker) worker.terminate();
            worker = null; pending = null;
            resolve({ out: '', err: null, timeout: true });
          }, 12000)
        };
        worker.postMessage({ id: id, code: code, stdin: stdin || '' });
      });
    }, function (e) {
      firstLoad = false; clearTimeout(t);
      worker = null;
      return { out: '', err: null, offline: true, detail: String(e && e.message || e) };
    });
  }

  /* ---------- Muharrir komponenti ---------- */
  var ICON_RUN = '<svg width="14" height="14" viewBox="0 0 24 24"><path d="M7 4.5v15l13-7.5z" fill="currentColor"/></svg>';
  var ICON_COPY = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V6a2 2 0 012-2h9"/></svg>';
  var ICON_RESET = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M3 12a9 9 0 109-9 9.7 9.7 0 00-6.7 2.8L3 8"/><path d="M3 3v5h5"/></svg>';

  function createEditor(code, opts) {
    opts = opts || {};
    var runnable = opts.run !== false;
    var original = code;
    var root = document.createElement('div');
    root.className = 'editor' + (opts.readonly ? ' readonly' : '');
    root.innerHTML =
      '<div class="ed-bar">' +
        '<div class="ed-dots"><i></i><i></i><i></i></div>' +
        '<span class="ed-file">' + (opts.file || 'main.py') + '</span>' +
        '<div class="ed-actions">' +
          '<button class="ed-btn" data-a="copy" title="Nusxa oliş">' + ICON_COPY + '<span class="lbl">Nusxa</span></button>' +
          (opts.readonly ? '' : '<button class="ed-btn" data-a="reset" title="Asl holatiga qaytariş">' + ICON_RESET + '<span class="lbl">Tiklaş</span></button>') +
          (runnable ? '<button class="ed-btn run" data-a="run" title="Ctrl + Enter">' + ICON_RUN + '<span>Işga tuşiriş</span></button>' : '') +
        '</div>' +
      '</div>' +
      '<div class="ed-scroll"><div class="ed-code"><div class="ed-gutter"></div><pre aria-hidden="true"></pre>' +
        '<textarea spellcheck="false" autocapitalize="off" autocomplete="off" aria-label="Python kodi"></textarea></div></div>' +
      '<div class="ed-stdin" hidden><label>KIRITIŞ (input) — har bir qiymat alohida qatorda</label><textarea spellcheck="false"></textarea></div>' +
      '<div class="ed-out"><div class="ed-out-head">Natija<span class="st"></span></div><pre></pre></div>';

    var ta = root.querySelector('.ed-code textarea');
    var pre = root.querySelector('.ed-code pre');
    var gutter = root.querySelector('.ed-gutter');
    var stdinBox = root.querySelector('.ed-stdin');
    var stdinTa = stdinBox.querySelector('textarea');
    var out = root.querySelector('.ed-out');
    var outPre = out.querySelector('pre');
    var status = out.querySelector('.st');
    var runBtn = root.querySelector('[data-a="run"]');

    ta.value = code;
    if (opts.stdin) stdinTa.value = opts.stdin;

    function refresh() {
      var v = ta.value;
      pre.innerHTML = highlight(v) + '\n';
      var n = v.split('\n').length, g = '';
      for (var i = 1; i <= n; i++) g += '<span>' + i + '</span>';
      gutter.innerHTML = g;
      var longest = v.split('\n').reduce(function (a, l) { return Math.max(a, l.length); }, 0);
      ta.style.minWidth = pre.style.minWidth = (longest + 8) + 'ch';
      stdinBox.hidden = !(runnable && /\binput\s*\(/.test(v));
    }
    refresh();

    ta.addEventListener('input', refresh);
    ta.addEventListener('keydown', function (e) {
      if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') { e.preventDefault(); run(); return; }
      if (e.key === 'Tab' && !e.shiftKey) {
        e.preventDefault();
        insertAt('    ');
      } else if (e.key === 'Enter' && !e.ctrlKey) {
        var s = ta.selectionStart, before = ta.value.slice(0, s);
        var line = before.slice(before.lastIndexOf('\n') + 1);
        var indent = (line.match(/^\s*/) || [''])[0];
        if (/:\s*$/.test(line)) indent += '    ';
        e.preventDefault();
        insertAt('\n' + indent);
      } else if (e.key === 'Backspace') {
        var p = ta.selectionStart;
        if (p === ta.selectionEnd) {
          var b = ta.value.slice(0, p), ln = b.slice(b.lastIndexOf('\n') + 1);
          if (ln.length && /^ +$/.test(ln) && ln.length % 4 === 0) {
            e.preventDefault();
            ta.setRangeText('', p - 4, p, 'end');
            refresh();
          }
        }
      }
    });
    function insertAt(txt) {
      ta.setRangeText(txt, ta.selectionStart, ta.selectionEnd, 'end');
      refresh();
    }

    root.querySelector('[data-a="copy"]').addEventListener('click', function (e) {
      var btn = e.currentTarget;
      navigator.clipboard && navigator.clipboard.writeText(ta.value).then(function () {
        var l = btn.querySelector('.lbl'); var old = l.textContent;
        l.textContent = 'Nusxalandi ✓';
        setTimeout(function () { l.textContent = old; }, 1400);
      });
    });
    var resetBtn = root.querySelector('[data-a="reset"]');
    if (resetBtn) resetBtn.addEventListener('click', function () {
      ta.value = original; refresh(); out.classList.remove('show');
    });
    if (runBtn) runBtn.addEventListener('click', run);

    function showOut(html, st, cls) {
      out.classList.add('show');
      outPre.innerHTML = html;
      status.className = 'st ' + (cls || '');
      status.innerHTML = st || '';
    }

    function run() {
      if (!runnable || runBtn.disabled) return;
      runBtn.disabled = true;
      var started = performance.now();
      showOut('<span class="muted">Bajarilmoqda…</span>', '<span class="spinner"></span>');
      runPython(ta.value, stdinTa.value, function () {
        showOut('<span class="muted">Python muhiti yuklanmoqda… Birinçi marta 5–15 soniya oladi, keyin tez işlaydi.</span>', '<span class="spinner"></span>');
      }).then(function (r) {
        runBtn.disabled = false;
        var ms = Math.round(performance.now() - started);
        if (r.offline) {
          showOut('<span class="err">Python muhitini yuklab bölmadi.</span>\n<span class="muted">Kod brauzerda işlaşi uçun internet kerak (Pyodide CDN). Internetni tekşirib, qaytadan bosing.</span>', 'Xato', 'err');
          return;
        }
        if (r.timeout) {
          showOut((r.out ? esc(r.out) : '') + '<span class="err">⏱ Kod 12 soniyada tugamadi — ehtimol çeksiz sikl. Ijro töxtatildi.</span>', 'Töxtatildi', 'err');
          return;
        }
        var html = r.out ? esc(r.out) : '';
        if (r.err) {
          html += (html && !/\n$/.test(html) ? '\n' : '') + '<span class="err">' + esc(r.err) + '</span>';
          showOut(html, 'Xatolik', 'err');
        } else {
          showOut(html || '<span class="muted">(dastur heç narsa çiqarmadi)</span>', '✓ Bajarildi · ' + ms + ' ms', 'ok');
        }
        if (opts.onRun) opts.onRun(r);
      });
    }

    root.getCode = function () { return ta.value; };
    root.run = run;
    return root;
  }

  window.PyEditor = { create: createEditor, highlight: highlight, esc: esc, run: runPython };
})();
