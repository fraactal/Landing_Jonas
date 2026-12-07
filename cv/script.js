/* Portafolio /cv — Jonathan Valdés (spec 085). Sin dependencias. */
(function () {
  "use strict";

  var doc = document.documentElement;
  doc.classList.add("js");
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Idioma ES / EN ---------- */
  var META = {
    es: {
      title: "Jonathan Valdés | QA Automation · SDET · Cloud & Observability",
      wa: "Hola%20Jonathan%2C%20vi%20tu%20portafolio%20y%20quiero%20conversar.",
      roles: ["QA Automation Engineer", "SDET", "Cloud Operations", "Observability & Monitoring", "DevSecOps"]
    },
    en: {
      title: "Jonathan Valdés | QA Automation · SDET · Cloud & Observability",
      wa: "Hi%20Jonathan%2C%20I%20saw%20your%20portfolio%20and%20would%20like%20to%20talk.",
      roles: ["QA Automation Engineer", "SDET", "Cloud Operations", "Observability & Monitoring", "DevSecOps"]
    }
  };

  function store(key, value) {
    try {
      if (value === undefined) return window.localStorage.getItem(key);
      window.localStorage.setItem(key, value);
    } catch (e) { return null; }
    return null;
  }

  function setLang(lang) {
    if (!META[lang]) lang = "es";
    doc.lang = lang;
    document.title = META[lang].title;
    document.querySelectorAll("[data-set-lang]").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.getAttribute("data-set-lang") === lang));
    });
    document.querySelectorAll("[data-wa]").forEach(function (a) {
      a.href = "https://wa.me/56931367372?text=" + META[lang].wa;
    });
    store("cv-lang", lang);
  }

  var params = new URLSearchParams(window.location.search);
  setLang(params.get("lang") || store("cv-lang") || ((navigator.language || "es").slice(0, 2) === "en" ? "en" : "es"));
  document.querySelectorAll("[data-set-lang]").forEach(function (b) {
    b.addEventListener("click", function () { setLang(b.getAttribute("data-set-lang")); });
  });

  /* ---------- Menú móvil ---------- */
  var nav = document.querySelector("[data-nav]");
  var menuBtn = document.querySelector("[data-menu]");
  var links = document.getElementById("nav-links");
  function closeMenu() {
    menuBtn.setAttribute("aria-expanded", "false");
    links.classList.remove("is-open");
    nav.classList.remove("menu-open");
  }
  menuBtn.addEventListener("click", function () {
    var open = menuBtn.getAttribute("aria-expanded") !== "true";
    menuBtn.setAttribute("aria-expanded", String(open));
    links.classList.toggle("is-open", open);
    nav.classList.toggle("menu-open", open);
  });
  links.querySelectorAll("a").forEach(function (a) { a.addEventListener("click", closeMenu); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeMenu(); });

  /* ---------- Reveal con escalonado ---------- */
  document.querySelectorAll(".section, .hero, .metrics").forEach(function (sec) {
    sec.querySelectorAll(".reveal").forEach(function (el, i) {
      el.style.setProperty("--d", Math.min(i, 6) * 70 + "ms");
    });
  });
  document.querySelectorAll(".tags").forEach(function (list) {
    list.querySelectorAll("li").forEach(function (li, i) { li.style.setProperty("--i", i); });
  });

  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !reduced) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("is-in"); });
  }

  /* ---------- Contadores ---------- */
  function runCount(el) {
    var target = parseInt(el.getAttribute("data-count"), 10);
    if (reduced) { el.textContent = target; return; }
    var start = null;
    var dur = 1400;
    function step(t) {
      if (!start) start = t;
      var p = Math.min((t - start) / dur, 1);
      el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  var counters = document.querySelectorAll("[data-count]");
  if ("IntersectionObserver" in window) {
    var co = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { runCount(entry.target); co.unobserve(entry.target); }
      });
    }, { threshold: 0.6 });
    counters.forEach(function (c) { co.observe(c); });
  } else {
    counters.forEach(function (c) { c.textContent = c.getAttribute("data-count"); });
  }

  /* ---------- Rol escrito tipo terminal ---------- */
  var typed = document.querySelector("[data-typed]");
  if (typed && !reduced) {
    var ri = 0, ci = 0, deleting = false;
    (function tick() {
      var roles = META[doc.lang] ? META[doc.lang].roles : META.es.roles;
      var word = roles[ri % roles.length];
      ci += deleting ? -1 : 1;
      typed.textContent = word.slice(0, ci);
      var wait = deleting ? 35 : 75;
      if (!deleting && ci >= word.length) { deleting = true; wait = 1900; }
      else if (deleting && ci <= 0) { deleting = false; ri++; wait = 350; }
      setTimeout(tick, wait);
    })();
  }

  /* ---------- Scroll: progreso, nav, timeline, parallax, enlace activo ---------- */
  var bar = document.querySelector("[data-progress]");
  var timeline = document.querySelector("[data-timeline]");
  var fill = document.querySelector("[data-timeline-fill]");
  var jobs = document.querySelectorAll(".job");
  var parallax = document.querySelectorAll("[data-parallax]");
  var heroCopy = document.querySelector("[data-hero-copy]");
  var sections = Array.prototype.slice.call(document.querySelectorAll("main section[id]"));
  var navLinks = links.querySelectorAll("a[href^='#']");
  var ticking = false;

  function onScroll() {
    var y = window.scrollY;
    var vh = window.innerHeight;
    var max = document.documentElement.scrollHeight - vh;
    bar.style.transform = "scaleX(" + (max > 0 ? y / max : 0) + ")";
    nav.classList.toggle("is-scrolled", y > 24);

    if (timeline && fill) {
      var r = timeline.getBoundingClientRect();
      var p = (vh * 0.6 - r.top) / r.height;
      p = Math.max(0, Math.min(1, p));
      fill.style.transform = "scaleY(" + p + ")";
      jobs.forEach(function (job) {
        job.classList.toggle("is-lit", job.getBoundingClientRect().top < vh * 0.6);
      });
    }

    if (!reduced && y < vh * 1.2) {
      parallax.forEach(function (el) {
        el.style.transform = "translate3d(0," + (y * parseFloat(el.getAttribute("data-parallax"))) + "px,0)";
      });
      if (heroCopy) {
        heroCopy.style.opacity = String(Math.max(0, 1 - y / (vh * 0.75)));
        heroCopy.style.transform = "translate3d(0," + y * -0.06 + "px,0)";
      }
    }

    var current = null;
    sections.forEach(function (s) { if (s.getBoundingClientRect().top < vh * 0.35) current = s.id; });
    navLinks.forEach(function (a) { a.classList.toggle("is-active", a.getAttribute("href") === "#" + current); });
    ticking = false;
  }
  window.addEventListener("scroll", function () {
    if (!ticking) { ticking = true; requestAnimationFrame(onScroll); }
  }, { passive: true });
  window.addEventListener("resize", onScroll);
  onScroll();

  /* ---------- Brillo que sigue al cursor en tarjetas de perfil ---------- */
  document.querySelectorAll(".axis").forEach(function (card) {
    card.addEventListener("pointermove", function (e) {
      var r = card.getBoundingClientRect();
      card.style.setProperty("--mx", e.clientX - r.left + "px");
      card.style.setProperty("--my", e.clientY - r.top + "px");
    });
  });

  /* ---------- Hero: métricas en vivo dibujadas en canvas ---------- */
  var canvas = document.querySelector("[data-hero-canvas]");
  if (!canvas || !canvas.getContext) return;
  var ctx = canvas.getContext("2d");
  var W = 0, H = 0, dpr = 1, t = 0, running = true, raf = null;
  var mouse = { x: 0.5, y: 0.5 };
  var series = [
    { color: "211,178,95", amp: 0.07, base: 0.38, speed: 0.9, freq: 1.3, width: 2, fill: 0.10, seed: 1.7 },
    { color: "115,149,189", amp: 0.05, base: 0.56, speed: 0.6, freq: 2.1, width: 1.5, fill: 0.06, seed: 4.2 },
    { color: "244,242,236", amp: 0.035, base: 0.72, speed: 1.3, freq: 3.2, width: 1, fill: 0.0, seed: 8.9 }
  ];
  var pulses = [];

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = canvas.clientWidth; H = canvas.clientHeight;
    canvas.width = W * dpr; canvas.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function val(s, x) {
    var k = x / W * Math.PI * 2;
    return s.base
      + s.amp * Math.sin(k * s.freq + t * s.speed + s.seed)
      + s.amp * 0.5 * Math.sin(k * s.freq * 2.7 - t * s.speed * 1.6 + s.seed * 2)
      + s.amp * 0.25 * Math.sin(k * 9 + t * 2.3 + s.seed);
  }

  function draw() {
    ctx.clearRect(0, 0, W, H);
    var ox = (mouse.x - 0.5) * 18, oy = (mouse.y - 0.5) * 12;

    // Rejilla tipo panel
    var g = 56;
    ctx.lineWidth = 1;
    ctx.strokeStyle = "rgba(255,255,255,0.045)";
    ctx.beginPath();
    for (var gx = ((ox % g) + g) % g; gx < W; gx += g) { ctx.moveTo(gx, 0); ctx.lineTo(gx, H); }
    for (var gy = ((oy % g) + g) % g; gy < H; gy += g) { ctx.moveTo(0, gy); ctx.lineTo(W, gy); }
    ctx.stroke();

    // Series de tiempo
    var stepX = Math.max(6, W / 160);
    series.forEach(function (s) {
      ctx.beginPath();
      for (var x = 0; x <= W + stepX; x += stepX) {
        var y = val(s, x) * H + oy * 0.6;
        if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = "rgba(" + s.color + ",0.75)";
      ctx.lineWidth = s.width;
      ctx.shadowColor = "rgba(" + s.color + ",0.6)";
      ctx.shadowBlur = 10;
      ctx.stroke();
      ctx.shadowBlur = 0;
      if (s.fill) {
        ctx.lineTo(W, H); ctx.lineTo(0, H); ctx.closePath();
        var grad = ctx.createLinearGradient(0, s.base * H - s.amp * H, 0, H);
        grad.addColorStop(0, "rgba(" + s.color + "," + s.fill + ")");
        grad.addColorStop(1, "rgba(" + s.color + ",0)");
        ctx.fillStyle = grad;
        ctx.fill();
      }
    });

    // Pulsos: "eventos" que viajan por la serie dorada
    if (Math.random() < 0.02 && pulses.length < 4) pulses.push({ x: -10, v: 1.4 + Math.random() * 1.6 });
    pulses = pulses.filter(function (p) { return p.x < W + 20; });
    pulses.forEach(function (p) {
      p.x += p.v;
      var py = val(series[0], p.x) * H + oy * 0.6;
      ctx.beginPath();
      ctx.arc(p.x, py, 3.2, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(240,217,152,0.95)";
      ctx.shadowColor = "rgba(240,217,152,0.9)";
      ctx.shadowBlur = 16;
      ctx.fill();
      ctx.shadowBlur = 0;
      ctx.beginPath();
      ctx.moveTo(p.x, py + 8); ctx.lineTo(p.x, H);
      ctx.strokeStyle = "rgba(240,217,152,0.08)";
      ctx.stroke();
    });
  }

  function loop() {
    if (!running) { raf = null; return; }
    t += 0.008;
    draw();
    raf = requestAnimationFrame(loop);
  }

  function start() { if (!raf && !reduced) { running = true; raf = requestAnimationFrame(loop); } }
  function stop() { running = false; }

  resize();
  draw();
  window.addEventListener("resize", function () { resize(); draw(); });
  window.addEventListener("pointermove", function (e) {
    mouse.x = e.clientX / window.innerWidth; mouse.y = e.clientY / window.innerHeight;
  }, { passive: true });

  if (!reduced) {
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (entries) {
        entries[0].isIntersecting ? start() : stop();
      }).observe(canvas);
    } else { start(); }
    document.addEventListener("visibilitychange", function () { document.hidden ? stop() : start(); });
  }
})();
