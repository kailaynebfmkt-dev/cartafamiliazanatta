/* Família Zanatta · Carta de Vinhos & Drinks */
(function () {
  "use strict";
  var C = window.CARTA;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var reduzido = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var tocavel = window.matchMedia("(hover: none)").matches;

  var CAT_NOME = {};
  C.secoes.forEach(function (s) { CAT_NOME[s.id] = s.titulo; });

  function esc(t) {
    return String(t == null ? "" : t).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }
  var DIV = '<div class="divisor" aria-hidden="true"><div class="estrelas">' +
    '<svg><use href="#estrela"/></svg>'.repeat(5) +
    '</div><svg class="filete" viewBox="0 0 400 24"><use href="#filete"/></svg></div>';

  /* ---------------------------------------------------------- abertura: poeira dourada */
  (function poeira() {
    var box = $("#poeira");
    if (!box || reduzido) return;
    for (var i = 0; i < 16; i++) {
      var s = document.createElement("span");
      var tam = 2 + Math.random() * 4;
      s.style.cssText = "left:" + (Math.random() * 100) + "%;--s:" + tam + "px;--d:" + (14 + Math.random() * 16) + "s;--a:" + (Math.random() * 14) + "s;--x:" + ((Math.random() - .5) * 90) + "px";
      box.appendChild(s);
    }
  })();

  /* ---------------------------------------------------------- abas */
  var trilho = $("#abasTrilho");
  var barra = $("#abas");
  var vinhoFiltro = "todos";

  trilho.innerHTML = C.abas.map(function (a) {
    return '<button class="aba" role="tab" type="button" data-aba="' + a.id + '" aria-selected="false">' + esc(a.rotulo) + "</button>";
  }).join("");

  function marcarAba(id) {
    Array.prototype.forEach.call(trilho.children, function (b) {
      var on = b.getAttribute("data-aba") === id;
      b.setAttribute("aria-selected", on ? "true" : "false");
      if (on && b.dataset.visto !== id + trilho.scrollLeft) {
        var alvo = b.offsetLeft - (trilho.clientWidth - b.offsetWidth) / 2;
        if (Math.abs(trilho.scrollLeft - alvo) > 4) trilho.scrollTo({ left: alvo, behavior: reduzido ? "auto" : "smooth" });
      }
    });
  }

  trilho.addEventListener("click", function (e) {
    var b = e.target.closest(".aba");
    if (!b) return;
    var id = b.getAttribute("data-aba");
    var def = C.abas.filter(function (a) { return a.id === id; })[0];
    if (def.vinho) {
      filtrarVinhos(id, false);
      irPara($("#vinhos"));
    } else {
      irPara($("#" + id));
    }
  });
  function irPara(el) {
    if (!el) return;
    var y = el.getBoundingClientRect().top + window.pageYOffset - 6;
    window.scrollTo({ top: y, behavior: reduzido ? "auto" : "smooth" });
  }

  /* ---------------------------------------------------------- seções de drinks */
  function precoHtml(it) {
    if (it.preco2) {
      return '<span class="card__preco"><small>Dose</small> ' + esc(it.preco) + ' <small>Garrafa</small> ' + esc(it.preco2) + "</span>";
    }
    return '<span class="card__preco">' + esc(it.preco) + (it.unidade ? " <small>" + esc(it.unidade) + "</small>" : "") + "</span>";
  }

  var main = $("#conteudo");
  var html = "";
  C.secoes.forEach(function (s) {
    var cards = C.itens.filter(function (i) { return i.secao === s.id; }).map(function (it, n) {
      return '<a class="card rev" style="--atraso:' + (n % 3) * 0.12 + 's" href="#' + it.id + '" data-id="' + it.id + '" aria-label="' + esc(it.nome) + ', ver em destaque">' +
        '<span class="card__corpo">' +
        '<span class="card__foto"><img src="drinks/' + it.pasta + '/poster.webp" width="480" height="600" loading="lazy" decoding="async" alt="' + esc(it.nome) + '"></span>' +
        '<span class="card__txt"><span class="card__nome">' + esc(it.nome) + "</span>" +
        '<span class="card__resumo">' + esc(it.resumo) + "</span>" +
        precoHtml(it) +
        '<span class="card__ver">' + (it.frames > 1 ? "Ver em 360°" : "Ver em destaque") + "</span></span>" +
        "</span></a>";
    }).join("");
    html += '<section class="secao" id="' + s.id + '" data-sec>' +
      '<header class="secao__topo rev">' + DIV + '<h2 class="secao__titulo brilho">' + esc(s.titulo) + '</h2><p class="secao__sub">' + esc(s.sub) + "</p></header>" +
      '<div class="grade">' + cards + "</div></section>";
  });

  /* ---------------------------------------------------------- vinhos */
  var TIPOS = [
    { id: "tintos", nome: "Tintos" }, { id: "brancos", nome: "Brancos" },
    { id: "roses", nome: "Rosés" }, { id: "espumantes", nome: "Espumantes" }
  ];
  html += '<section class="secao" id="vinhos" data-sec>' +
    '<header class="secao__topo rev">' + DIV + '<h2 class="secao__titulo brilho">Carta de Vinhos</h2><p class="secao__sub">Seleção da casa, taça ou garrafa</p></header>' +
    '<div class="vinhos__filtros rev" id="vinhosFiltros" role="group" aria-label="Filtrar vinhos por tipo">' +
    '<button class="chip" type="button" data-f="todos" aria-pressed="true">Todos</button>' +
    TIPOS.map(function (t) { return '<button class="chip" type="button" data-f="' + t.id + '" aria-pressed="false">' + t.nome + "</button>"; }).join("") +
    '</div><div class="vinhos__lista" id="vinhosLista" aria-live="polite"></div></section>';
  main.innerHTML = html;

  function vinhoHtml(v) {
    var p = "";
    if (v.taca) p += '<div class="preco"><small>Taça</small><strong>' + esc(v.taca) + "</strong></div>";
    p += '<div class="preco"><small>Garrafa</small><strong>' + esc(v.garrafa) + "</strong></div>";
    return '<article class="vinho"><div><h4 class="vinho__nome">' + esc(v.nome) + "</h4>" +
      '<p class="vinho__meta"><b>' + esc(v.uva) + "</b> · " + esc(v.regiao) + "</p>" +
      '<p class="vinho__harm"><span>Harmoniza com</span>' + esc(v.harmoniza) + "</p></div>" +
      '<div class="vinho__precos">' + p + "</div></article>";
  }

  function filtrarVinhos(f, rolar) {
    vinhoFiltro = f;
    Array.prototype.forEach.call($("#vinhosFiltros").children, function (b) {
      b.setAttribute("aria-pressed", b.getAttribute("data-f") === f ? "true" : "false");
    });
    var lista = $("#vinhosLista");
    var grupos = TIPOS.filter(function (t) { return f === "todos" || f === t.id; });
    lista.innerHTML = grupos.map(function (t, gi) {
      var vs = C.vinhos.filter(function (v) { return v.tipo === t.id; });
      return '<h3 class="vinhos__tipo" ' + (gi === 0 && f !== "todos" ? "" : "") + ">" + t.nome + "</h3>" + vs.map(vinhoHtml).join("");
    }).join("");
    if (f !== "todos") marcarAba(f);
    if (rolar) irPara($("#vinhos"));
  }
  $("#vinhosFiltros").addEventListener("click", function (e) {
    var b = e.target.closest(".chip");
    if (b) filtrarVinhos(b.getAttribute("data-f"), false);
  });
  filtrarVinhos("todos", false);

  /* ---------------------------------------------------------- revelação ao rolar */
  var obs = "IntersectionObserver" in window ? new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("vis"); obs.unobserve(e.target); } });
  }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }) : null;
  Array.prototype.forEach.call(document.querySelectorAll(".rev"), function (el) {
    if (obs) obs.observe(el); else el.classList.add("vis");
  });

  /* ---------------------------------------------------------- barra: aparece + aba ativa */
  var secs = Array.prototype.slice.call(document.querySelectorAll("[data-sec]"));
  var ticking = false;
  function aoRolar() {
    ticking = false;
    var y = window.pageYOffset;
    barra.classList.toggle("visivel", y > window.innerHeight * 0.35);
    var ativa = null, linha = window.innerHeight * 0.38;
    secs.forEach(function (s) { if (s.getBoundingClientRect().top <= linha) ativa = s.id; });
    if (ativa === "vinhos") ativa = vinhoFiltro === "todos" ? "tintos" : vinhoFiltro;
    marcarAba(ativa);
  }
  window.addEventListener("scroll", function () { if (!ticking) { ticking = true; requestAnimationFrame(aoRolar); } }, { passive: true });
  window.addEventListener("resize", aoRolar);
  aoRolar();

  /* ---------------------------------------------------------- inclinação 3D dos cards */
  var MAXG = 11;
  main.addEventListener("pointermove", function (e) {
    var card = e.target.closest(".card");
    if (!card) return;
    if (e.pointerType === "touch" && !card.classList.contains("inclinado")) return;
    inclinar(card, e);
  });
  main.addEventListener("pointerdown", function (e) {
    var card = e.target.closest(".card");
    if (card) inclinar(card, e);
  });
  function inclinar(card, e) {
    var r = card.getBoundingClientRect();
    var px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
    card.style.setProperty("--ry", ((px - .5) * 2 * MAXG).toFixed(2) + "deg");
    card.style.setProperty("--rx", (-(py - .5) * 2 * MAXG).toFixed(2) + "deg");
    card.style.setProperty("--mx", (px * 100).toFixed(0) + "%");
    card.style.setProperty("--my", (py * 100).toFixed(0) + "%");
    card.classList.add("inclinado");
  }
  function desinclinar(card) {
    card.classList.remove("inclinado");
    card.style.setProperty("--rx", "0deg"); card.style.setProperty("--ry", "0deg");
  }
  ["pointerleave", "pointerup", "pointercancel"].forEach(function (ev) {
    main.addEventListener(ev, function (e) {
      var card = e.target.closest && e.target.closest(".card");
      if (!card) return;
      if (ev === "pointerleave" || e.pointerType === "touch" || ev === "pointercancel") setTimeout(function () { desinclinar(card); }, e.pointerType === "touch" ? 220 : 0);
    }, true);
  });

  /* ======================================================================
     TELA DE DESTAQUE · 360°
     ====================================================================== */
  var dest = $("#destaque"), palco = $("#palco"), zoomEl = $("#palcoZoom"), caixa = $("#palcoCaixa");
  var tela = $("#dTela"), ctx = tela.getContext("2d");
  var carga = $("#dCarga"), cargaBarra = $("#dCargaBarra"), dica = $("#dDica");
  var cache = {};            // id -> { frames: [Image], prontos: bool }
  var atual = null;          // item aberto
  var estado = null;         // estado da visualização
  var voltarFoco = null;
  var abertoPorUsuario = false;
  var raf = 0;
  var AUTO_VOLTA = 10;       // segundos por volta completa no giro automático
  var OCIOSO = 2200;         // ms sem toque para voltar a girar sozinho
  var ZMAX = 3.2;

  function urlFrame(it, n) { return "drinks/" + it.pasta + "/" + String(n).padStart(2, "0") + ".webp"; }

  function carregar(it, prog) {
    if (cache[it.id]) return cache[it.id].promessa;
    var N = it.frames || 1, imgs = new Array(N), feitos = 0;
    var entrada = cache[it.id] = { imgs: imgs, pronto: false };
    entrada.promessa = new Promise(function (ok) {
      function um(i) {
        return new Promise(function (res) {
          var im = new Image();
          im.decoding = "async";
          im.onload = im.onerror = function () { imgs[i] = im; feitos++; prog(feitos / N, i); res(); };
          im.src = urlFrame(it, i + 1);
        });
      }
      // primeira foto primeiro (aparece de imediato), depois o resto em lotes
      um(0).then(function () {
        var fila = [], i;
        for (i = 1; i < N; i++) fila.push(i);
        var lote = 6;
        (function prox() {
          if (!fila.length) { entrada.pronto = true; return ok(imgs); }
          Promise.all(fila.splice(0, lote).map(um)).then(prox);
        })();
        if (N === 1) { entrada.pronto = true; ok(imgs); }
      });
    });
    return entrada.promessa;
  }

  function desenhar(i) {
    var e = cache[atual.id];
    if (!e) return;
    var im = e.imgs[i];
    if (!im || !im.naturalWidth) return;
    if (tela.width !== im.naturalWidth || tela.height !== im.naturalHeight) { tela.width = im.naturalWidth; tela.height = im.naturalHeight; }
    ctx.clearRect(0, 0, tela.width, tela.height);
    ctx.drawImage(im, 0, 0);
  }

  function aplicar() {
    var s = estado;
    var tx = s.tx, ty = s.ty;
    zoomEl.style.transform = "translate(" + tx.toFixed(1) + "px," + ty.toFixed(1) + "px) scale(" + s.z.toFixed(3) + ")";
    if (s.N === 1) tela.style.transform = "rotateY(" + s.incl.toFixed(2) + "deg) rotateX(" + (-s.inclV).toFixed(2) + "deg)";
  }
  function limitar() {
    var s = estado, w = caixa.clientWidth, h = caixa.clientHeight;
    s.z = Math.max(1, Math.min(ZMAX, s.z));
    var mx = (s.z - 1) * w / 2, my = (s.z - 1) * h / 2;
    s.tx = Math.max(-mx, Math.min(mx, s.tx));
    s.ty = Math.max(-my, Math.min(my, s.ty));
    if (s.z === 1) { s.tx = 0; s.ty = 0; }
  }

  function quadro(t) {
    raf = requestAnimationFrame(quadro);
    var s = estado;
    if (!s) return;
    var dt = Math.min(0.05, (t - s.t0) / 1000); s.t0 = t;
    var ocioso = !s.ativo && (t - s.ultimo) > OCIOSO;
    if (s.N > 1) {
      if (!s.ativo) {
        if (Math.abs(s.vel) > 0.01) { s.pos += s.vel * dt; s.vel *= Math.pow(0.04, dt); }
        else if (ocioso && s.pronto && !reduzido && s.z < 1.05) { s.pos += s.N / AUTO_VOLTA * dt; }
      }
      var i = ((Math.round(s.pos) % s.N) + s.N) % s.N;
      if (i !== s.ult) { s.ult = i; desenhar(i); }
    } else {
      // foto única: balanço suave de "vitrine"
      if (!s.ativo) {
        var alvo = (ocioso && !reduzido) ? Math.sin(t / 1900) * 9 : 0;
        s.incl += ((ocioso ? alvo : s.incl * 0.92) - s.incl) * Math.min(1, dt * 3);
        s.inclV += ((ocioso && !reduzido ? Math.sin(t / 2700) * 2.2 : 0) - s.inclV) * Math.min(1, dt * 3);
      }
    }
    limitar(); aplicar();
  }

  function abrir(it, doHash) {
    if (atual && atual.id === it.id) return;
    atual = it;
    voltarFoco = document.activeElement;
    var cat = CAT_NOME[it.secao] || "";
    $("#dCat").textContent = cat;
    $("#dNome").textContent = it.nome;
    $("#dResumo").textContent = it.resumo;
    $("#dDesc").textContent = it.descricao;
    $("#dIngr").innerHTML = it.ingredientes.map(function (g) { return "<li>" + esc(g) + "</li>"; }).join("");
    $("#dTeor").textContent = it.teor;
    $("#dPrecos").innerHTML = it.preco2
      ? '<div class="info__preco"><small>' + esc(it.unidade) + "</small>" + esc(it.preco) + '</div><div class="info__preco"><small>' + esc(it.unidade2) + "</small>" + esc(it.preco2) + "</div>"
      : '<div class="info__preco">' + esc(it.preco) + (it.unidade ? "<small>" + esc(it.unidade) + "</small>" : "") + "</div>";
    tela.setAttribute("aria-label", it.nome + (it.frames > 1 ? ", visualização 360 graus" : ""));
    $("#dInfo").scrollTop = 0;

    var N = it.frames || 1;
    estado = { N: N, pos: 0, vel: 0, z: 1, tx: 0, ty: 0, incl: 0, inclV: 0, ativo: false, ultimo: performance.now(), t0: performance.now(), pronto: N === 1, ult: -1, ptrs: {} };
    tela.style.transform = "";
    // mostra já o poster (ou a 1ª foto, se em cache) enquanto o resto carrega
    var p = new Image();
    p.onload = function () {
      if (!atual || atual.id !== it.id || (cache[it.id] && cache[it.id].imgs[0])) return;
      tela.width = p.naturalWidth; tela.height = p.naturalHeight; ctx.clearRect(0, 0, tela.width, tela.height); ctx.drawImage(p, 0, 0);
    };
    p.src = "drinks/" + it.pasta + "/poster.webp";

    dica.textContent = N > 1 ? "Arraste para girar · pince para ampliar" : "Pince ou dê dois toques para ampliar";
    dica.classList.remove("some");
    setTimeout(function () { dica.classList.add("some"); }, 6500);
    carga.classList.toggle("ativa", N > 1 && !(cache[it.id] && cache[it.id].pronto));
    cargaBarra.style.width = "0%";

    dest.hidden = false;
    document.body.classList.add("travado");
    requestAnimationFrame(function () { requestAnimationFrame(function () { dest.classList.add("aberto"); $("#dVoltar").focus({ preventScroll: true }); }); });
    cancelAnimationFrame(raf); raf = requestAnimationFrame(quadro);

    carregar(it, function (f) {
      if (!atual || atual.id !== it.id) return;
      cargaBarra.style.width = Math.round(f * 100) + "%";
    }).then(function () {
      if (!atual || atual.id !== it.id) return;
      estado.pronto = true; estado.ult = -1;
      carga.classList.remove("ativa");
      if (N === 1) desenhar(0);
    });
    abertoPorUsuario = !!doHash;
  }

  function fechar() {
    if (!atual) return;
    atual = null;
    dest.classList.remove("aberto");
    document.body.classList.remove("travado");
    cancelAnimationFrame(raf);
    setTimeout(function () { if (!atual) { dest.hidden = true; estado = null; } }, 720);
    if (voltarFoco && voltarFoco.focus) { try { voltarFoco.focus({ preventScroll: true }); } catch (e) {} }
  }

  function porId(id) { return C.itens.filter(function (i) { return i.id === id; })[0]; }
  function sincronizar(userAction) {
    var id = decodeURIComponent(location.hash.slice(1));
    var it = id && porId(id);
    if (it) abrir(it, userAction); else fechar();
  }
  window.addEventListener("hashchange", function () { sincronizar(true); });

  main.addEventListener("click", function (e) {
    var card = e.target.closest(".card");
    if (!card) return;
    e.preventDefault();
    var it = porId(card.getAttribute("data-id"));
    var abre = function () { history.pushState(null, "", "#" + it.id); abertoPorUsuario = true; abrir(it, true); };
    if (tocavel) setTimeout(abre, 180); else abre();
  });
  window.addEventListener("popstate", function () { sincronizar(true); });

  function voltar() {
    if (abertoPorUsuario && location.hash) history.back();
    else { history.replaceState(null, "", location.pathname + location.search); fechar(); }
  }
  $("#dVoltar").addEventListener("click", voltar);
  window.addEventListener("keydown", function (e) {
    if (!atual) return;
    if (e.key === "Escape") { voltar(); }
    else if (estado && estado.N > 1 && (e.key === "ArrowLeft" || e.key === "ArrowRight")) {
      estado.pos += e.key === "ArrowLeft" ? -1 : 1; estado.ultimo = performance.now();
    } else if (e.key === "+" || e.key === "=") { estado.z *= 1.25; estado.ultimo = performance.now(); }
    else if (e.key === "-") { estado.z /= 1.25; estado.ultimo = performance.now(); }
    else if (e.key === "Tab") {
      var f = [$("#dVoltar")]; if (document.activeElement !== f[0]) { e.preventDefault(); f[0].focus(); } else e.preventDefault();
    }
  });

  /* ---------- gestos: arrastar (girar), pinça (zoom), toque duplo, roda ---------- */
  var ptrs = {}, nPtr = 0, pinca = null, ultToque = 0, ultX = 0, ultY = 0, ultT = 0;
  palco.addEventListener("pointerdown", function (e) {
    if (!estado || e.target.closest(".destaque__voltar")) return;
    try { palco.setPointerCapture(e.pointerId); } catch (x) {}
    ptrs[e.pointerId] = { x: e.clientX, y: e.clientY }; nPtr = Object.keys(ptrs).length;
    estado.ativo = true; estado.vel = 0; estado.ultimo = performance.now();
    palco.classList.add("arrastando");
    ultX = e.clientX; ultY = e.clientY; ultT = performance.now();
    if (nPtr === 2) {
      var k = Object.keys(ptrs), a = ptrs[k[0]], b = ptrs[k[1]];
      pinca = { d: Math.hypot(a.x - b.x, a.y - b.y), z: estado.z };
    }
    // toque duplo
    var agora = performance.now();
    if (nPtr === 1 && agora - ultToque < 300) {
      estado.z = estado.z > 1.2 ? 1 : 2.2;
      if (estado.z === 1) { estado.tx = estado.ty = 0; }
      ultToque = 0;
    } else if (nPtr === 1) ultToque = agora;
  });
  palco.addEventListener("pointermove", function (e) {
    if (!estado || !ptrs[e.pointerId]) return;
    var p = ptrs[e.pointerId], dx = e.clientX - p.x, dy = e.clientY - p.y;
    p.x = e.clientX; p.y = e.clientY;
    estado.ultimo = performance.now();
    if (nPtr >= 2 && pinca) {
      var k = Object.keys(ptrs), a = ptrs[k[0]], b = ptrs[k[1]];
      var d = Math.hypot(a.x - b.x, a.y - b.y);
      estado.z = Math.max(1, Math.min(ZMAX, pinca.z * d / pinca.d));
      return;
    }
    if (estado.z > 1.03) { estado.tx += dx; estado.ty += dy; return; }   // com zoom: arrasta a imagem
    if (estado.N > 1) {
      if (!estado.pronto) return;
      var larg = caixa.clientWidth || 300;
      var df = dx / larg * estado.N * 1.15;
      estado.pos -= df;
      var agora = performance.now(), dt = Math.max(8, agora - ultT) / 1000;
      estado.vel = estado.vel * 0.6 + (-df / dt) * 0.4;
      ultT = agora;
    } else {
      estado.incl = Math.max(-16, Math.min(16, estado.incl + dx * 0.25));
      estado.inclV = Math.max(-8, Math.min(8, estado.inclV + dy * 0.12));
    }
  });
  function soltar(e) {
    if (!ptrs[e.pointerId]) return;
    delete ptrs[e.pointerId]; nPtr = Object.keys(ptrs).length;
    if (nPtr < 2) pinca = null;
    if (nPtr === 0 && estado) { estado.ativo = false; estado.ultimo = performance.now(); palco.classList.remove("arrastando"); if (estado.z <= 1.03) { estado.z = Math.max(1, estado.z); } }
    if (estado && performance.now() - ultT > 90) estado.vel = 0;
  }
  palco.addEventListener("pointerup", soltar);
  palco.addEventListener("pointercancel", soltar);
  palco.addEventListener("wheel", function (e) {
    if (!estado) return;
    e.preventDefault();
    estado.z *= Math.exp(-e.deltaY * 0.0018);
    estado.ultimo = performance.now();
  }, { passive: false });
  palco.addEventListener("dblclick", function (e) { e.preventDefault(); });

  // link direto (#id) abre o destaque
  sincronizar(false);
})();
