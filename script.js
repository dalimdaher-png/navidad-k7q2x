/* =========================================================
   My Christmas Wishlist — comportamiento
   Sin librerías. Todo en este archivo.
   ========================================================= */
(function () {
  'use strict';

  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* ---------- Dibujos (moños y duende) ---------- */
  var bowTpl = $('#tpl-bow').innerHTML;
  var elfTpl = $('#tpl-elf').innerHTML;
  $$('[data-bow]').forEach(function (el, i) {
    el.innerHTML = bowTpl;
    if (i % 3 === 2) el.classList.add('bow--gold');
    el.style.setProperty('--bt', ((i % 2 ? 1 : -1) * (5 + (i % 3) * 3)) + 'deg');
  });
  $$('[data-elf]').forEach(function (el) { el.innerHTML = elfTpl; });

  /* ---------- Corazones y destellos ---------- */
  function burst(x, y, emojis, n) {
    if (reduce) return;
    n = n || 10;
    for (var i = 0; i < n; i++) {
      var s = document.createElement('span');
      s.className = 'fx';
      s.textContent = emojis[(Math.random() * emojis.length) | 0];
      var a = -Math.PI * (0.1 + Math.random() * 0.8);
      var d = 50 + Math.random() * 80;
      s.style.left = x + 'px';
      s.style.top = y + 'px';
      s.style.setProperty('--dx', (Math.cos(a) * d).toFixed(0) + 'px');
      s.style.setProperty('--dy', (Math.sin(a) * d - 26).toFixed(0) + 'px');
      s.style.setProperty('--rot', ((Math.random() - 0.5) * 70).toFixed(0) + 'deg');
      s.style.setProperty('--s', (0.8 + Math.random() * 0.9).toFixed(2));
      s.style.fontSize = (16 + Math.random() * 14).toFixed(0) + 'px';
      document.body.appendChild(s);
      s.addEventListener('animationend', function () { this.remove(); });
    }
  }
  function centerOf(el) {
    var r = el.getBoundingClientRect();
    return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
  }

  /* ---------- Luces navideñas ---------- */
  var BULB_COLORS = ['red', 'gold', 'white', 'green', 'red', 'white', 'gold', 'green'];

  function buildLights(el, opts) {
    var W = el.clientWidth;
    if (!W) return;
    var sag = opts.sag, swag = opts.swag, per = opts.per;
    var H = sag + 40;
    var ns = 'http://www.w3.org/2000/svg';
    el.innerHTML = '';
    var svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('width', W);
    svg.setAttribute('height', H);
    svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
    var n = Math.max(2, Math.round(W / swag));
    var sw = W / n, y0 = 5, d = 'M0 ' + y0;
    var bulbs = [];
    for (var i = 0; i < n; i++) {
      var x0 = i * sw, x1 = x0 + sw, cx = x0 + sw / 2, cy = y0 + sag * 2;
      d += ' Q' + cx.toFixed(1) + ' ' + cy.toFixed(1) + ' ' + x1.toFixed(1) + ' ' + y0;
      for (var k = 0; k < per; k++) {
        var t = (k + 1) / (per + 1), u = 1 - t;
        var x = u * u * x0 + 2 * u * t * cx + t * t * x1;
        var y = u * u * y0 + 2 * u * t * cy + t * t * y0;
        var dx = 2 * u * (cx - x0) + 2 * t * (x1 - cx);
        var dy = 2 * u * (cy - y0) + 2 * t * (y0 - cy);
        bulbs.push({ x: x, y: y, a: Math.atan2(dy, dx) * 180 / Math.PI });
      }
    }
    var path = document.createElementNS(ns, 'path');
    path.setAttribute('d', d);
    path.setAttribute('class', 'wire');
    svg.appendChild(path);
    el.appendChild(svg);

    var cx0 = W / 2, skip = opts.skipCenter || 0, idx = 0;
    bulbs.forEach(function (b) {
      if (skip && Math.abs(b.x - cx0) < skip) return;
      var i = document.createElement('i');
      i.className = 'bulb bulb--' + BULB_COLORS[idx % BULB_COLORS.length];
      i.style.left = b.x.toFixed(1) + 'px';
      i.style.top = (b.y - 1).toFixed(1) + 'px';
      i.style.setProperty('--rot', (b.a * 0.9).toFixed(1) + 'deg');
      i.style.setProperty('--i', idx);
      i.style.setProperty('--t', ((idx * 37) % 10 / 10).toFixed(2));
      el.appendChild(i);
      idx++;
    });
  }

  var lightSpecs = {
    hero: { sag: 26, swag: 92, per: 3 },
    cord: { sag: 4, swag: 120, per: 3, skipCenter: 46 }
  };
  function renderLights() {
    $$('[data-lights]').forEach(function (el) {
      buildLights(el, lightSpecs[el.getAttribute('data-lights')]);
    });
  }
  renderLights();
  var lastW = window.innerWidth, rt;
  window.addEventListener('resize', function () {
    clearTimeout(rt);
    rt = setTimeout(function () {
      if (window.innerWidth !== lastW) { lastW = window.innerWidth; renderLights(); }
    }, 200);
  });
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('.bulb');
    if (!b) return;
    b.classList.remove('flash');
    void b.offsetWidth;
    b.classList.add('flash');
    var p = centerOf(b);
    burst(p.x, p.y + 10, ['✨'], 4);
    setTimeout(function () { b.classList.remove('flash'); }, 750);
  });

  /* ---------- Nieve ---------- */
  (function snow() {
    var c = $('#snow'), ctx = c.getContext('2d');
    var w, h, dpr, flakes = [], raf = 0;
    function mk(initial) {
      var z = Math.random();
      return {
        x: Math.random() * w, y: initial ? Math.random() * h : -12,
        r: 1 + z * z * 3.4, vy: 0.32 + z * 1.05, vx: (Math.random() - 0.5) * 0.25,
        ph: Math.random() * 6.28, sw: 0.4 + Math.random() * 0.9, a: 0.4 + z * 0.55
      };
    }
    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth; h = window.innerHeight;
      c.width = Math.round(w * dpr); c.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var n = Math.round(Math.min(95, (w * h) / 8500));
      flakes = [];
      for (var i = 0; i < n; i++) flakes.push(mk(true));
      if (reduce) draw();
    }
    function draw() {
      ctx.clearRect(0, 0, w, h);
      for (var i = 0; i < flakes.length; i++) {
        var f = flakes[i];
        ctx.beginPath();
        ctx.fillStyle = 'rgba(255,255,255,' + f.a.toFixed(2) + ')';
        if (f.r > 2.6) { ctx.shadowColor = 'rgba(255,255,255,.7)'; ctx.shadowBlur = 5; } else { ctx.shadowBlur = 0; }
        ctx.arc(f.x, f.y, f.r, 0, 6.2832);
        ctx.fill();
      }
      ctx.shadowBlur = 0;
    }
    function step() {
      for (var i = 0; i < flakes.length; i++) {
        var f = flakes[i];
        f.y += f.vy; f.ph += 0.012 * f.sw;
        f.x += f.vx + Math.sin(f.ph) * 0.45;
        if (f.y > h + 12) { var n = mk(false); f.x = n.x; f.y = n.y; f.r = n.r; f.vy = n.vy; f.a = n.a; }
        if (f.x > w + 12) f.x = -12;
        if (f.x < -12) f.x = w + 12;
      }
      draw();
      raf = requestAnimationFrame(step);
    }
    resize();
    window.addEventListener('resize', function () { if (window.innerWidth !== w || window.innerHeight !== h) resize(); });
    if (!reduce) {
      raf = requestAnimationFrame(step);
      document.addEventListener('visibilitychange', function () {
        if (document.hidden) cancelAnimationFrame(raf); else raf = requestAnimationFrame(step);
      });
    }
  })();

  /* ---------- Sobre y carta ---------- */
  (function envelope() {
    var mail = $('#mail'), env = $('#env'), text = $('#letterText');
    // La carta aparece palabra por palabra, como escrita a mano
    var words = text.textContent.trim().split(/\s+/);
    text.textContent = '';
    words.forEach(function (wd, i) {
      var s = document.createElement('span');
      s.className = 'w';
      s.style.setProperty('--i', i);
      s.textContent = wd + (i < words.length - 1 ? ' ' : '');
      text.appendChild(s);
    });
    function open() {
      if (mail.classList.contains('open')) return;
      mail.classList.add('open');
      env.setAttribute('aria-expanded', 'true');
      var p = centerOf(env);
      burst(p.x, p.y, ['❤️', '✨', '🤍', '🎄'], 12);
    }
    env.addEventListener('click', open);
    // Si todavía no lo abrió y llega a la lista, se abre solo para no perderse la carta
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (es) {
        es.forEach(function (e) {
          if (e.isIntersecting && e.boundingClientRect.top < window.innerHeight * 0.55 && !mail.classList.contains('open')) {
            mail.classList.add('open');
            env.setAttribute('aria-expanded', 'true');
          }
        });
      }, { threshold: 0.01 });
      io.observe($('.board'));
    }
  })();

  /* ---------- Fotos: carpeta local primero, enlace de respaldo después ---------- */
  var EXTS = ['jpeg', 'png', 'webp'];
  $$('.ph img').forEach(function (img) {
    var src0 = img.getAttribute('src') || '';
    var base = /^assets\/img\/.+\.jpg$/.test(src0) ? src0.replace(/\.jpg$/, '') : null;
    var next = 0;
    function ok() { img.classList.add('ok'); }
    function fail() {
      /* si no está el .jpg, probar la misma foto como .jpeg, .png o .webp */
      if (base && next < EXTS.length) { img.src = base + '.' + EXTS[next++]; return; }
      var remote = img.getAttribute('data-remote');
      if (remote && img.getAttribute('data-tried') !== '1') {
        img.setAttribute('data-tried', '1');
        img.src = remote;
      } else {
        img.remove();
      }
    }
    img.addEventListener('load', ok);
    img.addEventListener('error', fail);
    if (img.complete) { img.naturalWidth ? ok() : fail(); }
  });

  /* ---------- Tarjetas ---------- */
  (function pins() {
    var pins = $$('.pin');
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (es) {
        es.forEach(function (e) {
          if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
        });
      }, { threshold: 0.15, rootMargin: '0px 0px -4% 0px' });
      pins.forEach(function (p, i) { p.style.setProperty('--d', ((i % 2) * 90) + 'ms'); io.observe(p); });
    } else {
      pins.forEach(function (p) { p.classList.add('in'); });
    }
    function tap(p, x, y) {
      p.classList.remove('wiggle', 'in');
      void p.offsetWidth;
      p.classList.add('in', 'wiggle');
      setTimeout(function () { p.classList.remove('wiggle'); }, 600);
      burst(x, y, ['❤️', '🤍', '✨', '❄️', '⭐'], 9);
    }
    pins.forEach(function (p) {
      p.addEventListener('click', function (e) {
        var c = centerOf(p);
        tap(p, e.clientX || c.x, e.clientY || c.y);
      });
      p.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          var c = centerOf(p);
          tap(p, c.x, c.y);
        }
      });
    });
  })();

  /* ---------- Duendes ---------- */
  $$('.elf').forEach(function (el) {
    el.addEventListener('click', function () {
      el.classList.remove('wave');
      void el.offsetWidth;
      el.classList.add('wave');
      var c = centerOf(el);
      burst(c.x, c.y - 20, ['✨', '❤️'], 6);
    });
  });

  /* ---------- Sección final ---------- */
  (function finale() {
    var sec = $('#final'), photo = $('#photoTap');
    function seen() { sec.classList.add('seen'); startFloating(); }
    var floating = false, timer;
    function startFloating() {
      if (floating || reduce) return;
      floating = true;
      var glyphs = ['✨', '🤍', '❤️', '⭐'];
      timer = setInterval(function () {
        if (document.hidden) return;
        var s = document.createElement('span');
        s.className = 'float';
        s.textContent = glyphs[(Math.random() * glyphs.length) | 0];
        s.style.left = (6 + Math.random() * 88) + '%';
        s.style.setProperty('--dur', (6 + Math.random() * 4).toFixed(1) + 's');
        s.style.setProperty('--sx', ((Math.random() - 0.5) * 70).toFixed(0) + 'px');
        sec.appendChild(s);
        s.addEventListener('animationend', function () { s.remove(); });
      }, 1100);
    }
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (es) {
        es.forEach(function (e) { if (e.isIntersecting) { seen(); io.disconnect(); } });
      }, { threshold: 0.3 });
      io.observe(sec);
    } else { seen(); }

    photo.addEventListener('click', function (e) {
      var c = centerOf(photo);
      // Los corazones salen desde los bordes del marco, no por encima de las caras
      var r = photo.getBoundingClientRect();
      burst(r.left + 14, r.bottom - 30, ['🖤', '✨', '❤️'], 6);
      burst(r.right - 14, r.bottom - 30, ['🖤', '✨', '❤️'], 6);
    });
  })();
})();
