/* =========================================================
   APP — interface, rotas e interações
   ========================================================= */
(function () {
  "use strict";

  const CFG = window.APP_CONFIG;
  const D = window.DADOS;
  const DG = window.Diagramas;
  const SESSION_KEY = "checkprev.sessao.v1";
  const TIPOS = {
    troca: { nome: "Troca", cor: "#f5a623" },
    manutencao: { nome: "Manutenção", cor: "#60a5fa" },
    inspecao: { nome: "Inspeção", cor: "#34d399" }
  };
  const LABEL = { ok: "Em dia", atencao: "Atenção", atrasado: "Atrasado", sem: "Sem registro" };

  const state = {
    user: null,
    route: { name: "home" },
    team: null,
    tipo: "troca",
    modal: null,
    histLimit: 200
  };

  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.prototype.slice.call((root || document).querySelectorAll(sel));

  /* =========================================================
     UTIL
     ========================================================= */
  function h(v) {
    return String(v == null ? "" : v)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  function norm(v) {
    return String(v == null ? "" : v).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  }
  function pad(n) { return String(n).padStart(2, "0"); }
  function hojeISO() {
    const d = new Date();
    return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate());
  }
  function dateMinus(n) {
    const d = new Date();
    d.setHours(12, 0, 0, 0);
    d.setDate(d.getDate() - n);
    return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate());
  }
  function toDate(iso) {
    if (!iso) return null;
    const p = String(iso).split("-");
    if (p.length !== 3) return null;
    return new Date(Number(p[0]), Number(p[1]) - 1, Number(p[2]));
  }
  function addDays(iso, n) {
    const d = toDate(iso);
    if (!d) return null;
    d.setDate(d.getDate() + Number(n || 0));
    return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate());
  }
  function daysFromToday(iso) {
    const a = toDate(iso), b = toDate(hojeISO());
    if (!a) return 0;
    return Math.round((b - a) / 86400000);
  }
  function fmtDate(iso) {
    if (!iso) return "—";
    const p = String(iso).split("-");
    if (p.length < 3) return iso;
    return p[2] + "/" + p[1] + "/" + p[0];
  }
  function fmtShort(iso) {
    if (!iso) return "—";
    const p = String(iso).split("-");
    return p[2] + "/" + p[1] + "/" + p[0].slice(2);
  }
  function fmtLong() {
    const d = new Date();
    const s = new Intl.DateTimeFormat("pt-BR", { weekday: "long", day: "2-digit", month: "long" }).format(d);
    return s.charAt(0).toUpperCase() + s.slice(1);
  }
  function iniciais(nome) {
    return String(nome || "?").trim().split(/\s+/).slice(0, 2).map(function (w) { return w[0]; }).join("").toUpperCase();
  }
  function corStatus(code) {
    return { ok: "#34d399", atencao: "#fbbf24", atrasado: "#fb7185", sem: "#94a3b8" }[code] || "#94a3b8";
  }
  function plural(n, s, p) { return n + " " + (n === 1 ? s : p); }

  function ico(nome) {
    const P = {
      check: '<path d="M4.5 10.5l3.6 3.6L15.5 6.5" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
      clock: '<circle cx="10" cy="10" r="7" stroke="currentColor" stroke-width="1.7" fill="none"/><path d="M10 6v4.4l3 1.8" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" fill="none"/>',
      alert: '<path d="M10 3.5l7.2 12.8H2.8L10 3.5z" stroke="currentColor" stroke-width="1.7" fill="none" stroke-linejoin="round"/><path d="M10 8v3.6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><circle cx="10" cy="14.2" r="1" fill="currentColor"/>',
      help: '<circle cx="10" cy="10" r="7" stroke="currentColor" stroke-width="1.7" fill="none"/><path d="M8 8.2a2 2 0 113 1.9c-.7.4-1 .9-1 1.7" stroke="currentColor" stroke-width="1.7" fill="none" stroke-linecap="round"/><circle cx="10" cy="14.1" r="1" fill="currentColor"/>',
      close: '<path d="M5 5l10 10M15 5L5 15" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/>',
      trash: '<path d="M4 6h12M8 6V4.6h4V6M6.4 6l.7 9.2h5.8L13.6 6" stroke="currentColor" stroke-width="1.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
      wrench: '<path d="M12.8 3.2a4 4 0 00-5 5L3.6 12.4a1.6 1.6 0 102.2 2.3l4.2-4.2a4 4 0 005-5l-2.4 2.4-2.3-2.3 2.5-2.4z" stroke="currentColor" stroke-width="1.5" fill="none" stroke-linejoin="round"/>',
      pin: '<path d="M10 17s5-4.6 5-8.2A5 5 0 005 8.8C5 12.4 10 17 10 17z" stroke="currentColor" stroke-width="1.6" fill="none" stroke-linejoin="round"/><circle cx="10" cy="8.6" r="1.9" stroke="currentColor" stroke-width="1.6" fill="none"/>',
      doc: '<path d="M6 3.5h5L15 7.5v9H6z" stroke="currentColor" stroke-width="1.6" fill="none" stroke-linejoin="round"/><path d="M11 3.5v4h4M8.2 10h4.6M8.2 12.6h4.6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" fill="none"/>',
      down: '<path d="M10 4v10m0 0l-4-4m4 4l4-4" stroke="currentColor" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'
    };
    return '<svg viewBox="0 0 20 20" aria-hidden="true">' + (P[nome] || P.check) + "</svg>";
  }

  function badge(code, extra) {
    return '<span class="badge ' + code + '"><i class="dot"></i>' + (extra || LABEL[code] || code) + "</span>";
  }
  function tipoBadge(t) {
    const x = TIPOS[t] || TIPOS.manutencao;
    return '<span class="chip" style="color:' + x.cor + '">' + x.nome + "</span>";
  }

  /* =========================================================
     DADOS / STATUS
     ========================================================= */
  function registrosDoComp(id) {
    return Store.records().filter(function (r) { return r.componenteId === id; });
  }
  function registrosDoAtivo(id) {
    return Store.records().filter(function (r) { return r.ativoId === id; });
  }
  function statusOf(comp) {
    const recs = registrosDoComp(comp.id);
    if (!recs.length) {
      return { code: "sem", dias: null, pct: 0, last: null, lastTroca: null, restam: null };
    }
    const last = recs[0];
    const trocas = recs.filter(function (r) { return r.tipo === "troca"; });
    const lastTroca = trocas.length ? trocas[0] : null;
    const dias = Math.max(0, daysFromToday(last.data));
    const pct = comp.intervalo ? dias / comp.intervalo : 0;
    let code = "ok";
    if (comp.intervalo && dias > comp.intervalo) code = "atrasado";
    else if (pct >= (CFG.alertaAntes || 0.75)) code = "atencao";
    return {
      code: code, dias: dias, pct: pct, last: last, lastTroca: lastTroca,
      restam: comp.intervalo ? comp.intervalo - dias : null
    };
  }
  function statusDoAtivo(ativo) {
    let hasAtraso = false, hasAtencao = false, hasOk = false;
    ativo.componentes.forEach(function (c) {
      const st = statusOf(c).code;
      if (st === "atrasado") hasAtraso = true;
      else if (st === "atencao") hasAtencao = true;
      else if (st === "ok") hasOk = true;
    });
    if (hasAtraso) return "atrasado";
    if (hasAtencao) return "atencao";
    if (hasOk) return "ok";
    return "sem";
  }
  function resumoSetor(setor) {
    const r = { total: 0, ok: 0, atencao: 0, atrasado: 0, sem: 0, pior: "ok" };
    setor.ativos.forEach(function (a) {
      a.componentes.forEach(function (c) {
        const st = statusOf(c).code;
        r.total++;
        r[st]++;
      });
    });
    if (r.atrasado) r.pior = "atrasado";
    else if (r.atencao) r.pior = "atencao";
    else if (r.ok) r.pior = "ok";
    else r.pior = "sem";
    return r;
  }
  function statusMapaAtivos(setor) {
    const m = {};
    setor.ativos.forEach(function (a) { m[a.id] = statusDoAtivo(a); });
    return m;
  }
  function statusMapaComps(ativo) {
    const m = {};
    ativo.componentes.forEach(function (c) { m[c.id] = statusOf(c).code; });
    return m;
  }
  function diasTexto(st) {
    if (st.code === "sem") return "nunca registrado";
    if (st.code === "atrasado") return plural(Math.max(1, st.dias - st.last.intervalo || st.dias - (st.last.intervalo || 0)), "dia", "dias") + " de atraso";
    if (st.restam != null && st.restam >= 0) return "vence em " + plural(st.restam, "dia", "dias");
    return "em dia";
  }
  function textoPrazo(comp, st) {
    if (st.code === "sem") return "nunca registrado";
    if (st.code === "atrasado") {
      const atraso = st.dias - comp.intervalo;
      return plural(Math.max(1, atraso), "dia", "dias") + " de atraso";
    }
    return "vence em " + plural(Math.max(0, comp.intervalo - st.dias), "dia", "dias");
  }
  function registrosFiltrados() {
    const todos = Store.records();
    const out = [];
    todos.forEach(function (r) {
      const f = D.getComponente(r.componenteId);
      if (!f) return;
      out.push({ r: r, comp: f.componente, ativo: f.ativo, setor: f.setor });
    });
    return out.slice(0, state.histLimit);
  }

  /* =========================================================
     LOGIN
     ========================================================= */
  function buildLogin() {
    const list = $("#team-list");
    list.innerHTML = CFG.usuarios.map(function (u) {
      return '<button type="button" class="team-item" data-team="' + u.id + '">'
        + '<span class="avatar" style="--av1:' + u.cores[0] + ';--av2:' + u.cores[1] + '">' + h(iniciais(u.nome)) + "</span>"
        + '<span class="ti-txt"><strong>' + h(u.nome) + "</strong><small>" + h(u.cargo) + "</small></span>"
        + '<span class="ti-check"></span></button>';
    }).join("");

    if (!CFG.mostrarDicaPin) {
      const hint = $("#pin-hint");
      if (hint) hint.classList.add("hidden");
    }
    $("#login-art").innerHTML = DG.build("balanca", {});
  }

  function selectTeam(id) {
    state.team = CFG.usuarios.find(function (u) { return u.id === id; }) || null;
    $$("#team-list .team-item").forEach(function (b) {
      b.classList.toggle("sel", b.getAttribute("data-team") === id);
    });
    const pin = $("#pin"), btn = $("#login-btn");
    pin.disabled = !state.team;
    btn.disabled = !state.team;
    $("#login-msg").textContent = "";
    if (state.team) pin.focus();
  }

  function doLogin(e) {
    if (e) e.preventDefault();
    if (!state.team) { $("#login-msg").textContent = "Escolha seu nome primeiro."; return; }
    const val = $("#pin").value.trim();
    if (val !== String(state.team.pin)) {
      $("#login-msg").textContent = "PIN incorreto. Tente novamente.";
      $("#pin").value = "";
      $("#pin").focus();
      return;
    }
    localStorage.setItem(SESSION_KEY, state.team.id);
    enterApp(state.team);
  }

  function logout() {
    localStorage.removeItem(SESSION_KEY);
    state.user = null;
    state.team = null;
    closeModal();
    $("#app").classList.add("hidden");
    $("#login").classList.remove("hidden");
    $("#pin").value = "";
    $$("#team-list .team-item").forEach(function (b) { b.classList.remove("sel"); });
    $("#pin").disabled = true;
    $("#login-btn").disabled = true;
    $("#login-msg").textContent = "";
  }

  function enterApp(user) {
    state.user = user;
    $("#login").classList.add("hidden");
    $("#app").classList.remove("hidden");
    updateHeader();
    state.route = parseHash();
    renderCurrent(true);
  }

  function updateHeader() {
    const u = state.user;
    if (!u) return;
    const style = "--av1:" + u.cores[0] + ";--av2:" + u.cores[1];
    $("#user-avatar").setAttribute("style", style);
    $("#menu-avatar").setAttribute("style", style);
    $("#user-avatar").textContent = iniciais(u.nome);
    $("#menu-avatar").textContent = iniciais(u.nome);
    $("#user-name").textContent = u.nome;
    $("#user-role").textContent = u.cargo;
    $("#menu-name").textContent = u.nome;
    $("#menu-role").textContent = u.cargo + (u.admin ? " · admin" : "");
  }

  function updateMode() {
    const st = Store.status();
    const fire = st.mode === "firebase";
    const badgeEl = $("#mode-badge");
    if (badgeEl) {
      badgeEl.textContent = fire ? "Firebase" : "Modo local";
      badgeEl.className = "mode-badge " + (fire ? "fire" : "local");
      badgeEl.title = fire ? "Dados sincronizados no Cloud Firestore" : "Dados salvos somente neste navegador";
    }
    const foot = $("#foot-mode");
    if (foot) foot.textContent = fire ? "Sincronizado com Firebase" : "Dados salvos neste navegador";
    const lm = $("#login-mode");
    if (lm) lm.textContent = fire ? "● conectado ao Firebase" : "● modo local (este navegador)";
  }

  /* =========================================================
     ROTEAMENTO
     ========================================================= */
  function parseHash() {
    const raw = location.hash.replace(/^#\/?/, "");
    const p = raw.split("/").filter(Boolean);
    if (p[0] === "setor" && p[1]) return { name: "setor", id: p[1] };
    if (p[0] === "ativo" && p[1]) return { name: "ativo", id: p[1] };
    if (p[0] === "historico") return { name: "historico" };
    if (p[0] === "equipe") return { name: "equipe" };
    return { name: "home" };
  }

  function navigate(hash) {
    if (location.hash === hash) {
      state.route = parseHash();
      renderCurrent(true);
    } else {
      location.hash = hash;
    }
  }

  function onHashChange() {
    if (!state.user) return;
    state.route = parseHash();
    renderCurrent(true);
    closeUserMenu();
  }

  function renderCurrent(scroll) {
    if (!state.user) return;
    const r = state.route;
    let html = "";
    if (r.name === "setor") html = viewSetor(r.id);
    else if (r.name === "ativo") html = viewAtivo(r.id);
    else if (r.name === "historico") html = viewHistorico();
    else if (r.name === "equipe") html = viewEquipe();
    else html = viewHome();

    const view = $("#view");
    view.innerHTML = html;
    $$(".nav a").forEach(function (a) {
      const target = a.getAttribute("data-nav");
      const active = (r.name === "home" && target === "#/") ||
        (r.name !== "home" && target === "#/" + r.name);
      a.classList.toggle("active", active);
    });
    if (scroll) window.scrollTo({ top: 0, behavior: "instant" in window ? "instant" : "auto" });
  }

  /* =========================================================
     TELA INICIAL
     ========================================================= */
  function viewHome() {
    const comps = D.todosComponentes();
    const counts = { total: comps.length, ok: 0, atencao: 0, atrasado: 0, sem: 0 };
    comps.forEach(function (x) { counts[statusOf(x.componente).code]++; });

    const pend = comps.map(function (x) {
      return { x: x, st: statusOf(x.componente) };
    }).filter(function (o) { return o.st.code === "atrasado" || o.st.code === "atencao"; })
      .sort(function (a, b) { return b.st.pct - a.st.pct; }).slice(0, 6);

    const hAtual = new Date().getHours();
    const saud = hAtual < 12 ? "Bom dia" : hAtual < 18 ? "Boa tarde" : "Boa noite";
    const recent = Store.records().slice(0, 7);
    const pendCount = counts.atrasado + counts.atencao;
    const subHero = counts.total === counts.sem
      ? counts.total + " componentes aguardando o primeiro registro."
      : pendCount === 0
        ? "Nenhuma pendência no momento. " + counts.ok + " componentes em dia."
        : pendCount + (pendCount === 1 ? " pendência" : " pendências") + " entre " + counts.total + " componentes monitorados.";

    const stat = function (label, n, code, icon) {
      return '<div class="stat" style="--sc:' + corStatus(code) + '">'
        + '<div class="stat-top"><span class="stat-label">' + label + "</span>"
        + '<span class="stat-ico">' + ico(icon) + "</span></div>"
        + '<div class="stat-num">' + n + '<small>/' + counts.total + "</small></div>"
        + '<div class="stat-sub">' + (code === "atrasado" ? "precisa de ação" : code === "atencao" ? "vence em breve" : code === "sem" ? "sem histórico" : "dentro do prazo") + "</div></div>";
    };

    const prioridades = pend.length ? pend.map(function (o) {
      const st = o.st, c = o.x.componente;
      return '<button class="list-row" data-comp="' + c.id + '">'
        + '<span class="list-dot" style="--sc:' + corStatus(st.code) + '"></span>'
        + '<span class="list-main"><span class="list-title">' + h(c.nome) + "</span>"
        + '<span class="list-sub">' + h(o.x.setor.nome) + " · " + h(o.x.ativo.nome) + " · última: " + fmtDate(st.last.data) + "</span></span>"
        + '<span class="list-right" style="color:' + corStatus(st.code) + '">' + (st.code === "atrasado" ? "+" + (st.dias - c.intervalo) + "d" : (c.intervalo - st.dias) + "d") + "</span></button>";
    }).join("") : '<div class="empty"><b>Tudo em dia por aqui</b>Nenhum componente próximo do vencimento.</div>';

    const atividades = recent.length ? recent.map(function (r) {
      const f = D.getComponente(r.componenteId);
      if (!f) return "";
      return '<button class="list-row" data-comp="' + r.componenteId + '">'
        + '<span class="avatar" style="width:28px;height:28px;border-radius:8px;font-size:10px;flex:none;--av1:#94a3b8;--av2:#64748b">' + h(iniciais(r.usuarioNome)) + "</span>"
        + '<span class="list-main"><span class="list-title">' + h(f.componente.nome) + "</span>"
        + '<span class="list-sub">' + h(r.usuarioNome) + " · " + h(f.ativo.nome) + "</span></span>"
        + '<span class="list-right">' + fmtShort(r.data) + "</span></button>";
    }).join("") : '<div class="empty"><b>Nenhum registro ainda</b>Registre a primeira manutenção para começar o histórico.'
      + (Store.status().mode === "local" ? '<div style="margin-top:12px"><button class="btn btn-sm" data-action="seed">Carregar dados de exemplo</button></div>' : "") + "</div>";

    return ''
      + '<section class="hero"><div>'
      + '<span class="hero-greet">' + saud + ", " + h(state.user.nome) + "</span>"
      + '<h1>O que precisa de <em>atenção</em> hoje?</h1>'
      + '<p class="sub">' + subHero + "</p>"
      + '</div><div class="hero-date"><span>Hoje</span><b>' + fmtLong() + "</b></div></section>"
      + '<section class="stats">'
      + stat("Em dia", counts.ok, "ok", "check")
      + stat("Atenção", counts.atencao, "atencao", "clock")
      + stat("Atrasados", counts.atrasado, "atrasado", "alert")
      + stat("Sem registro", counts.sem, "sem", "help")
      + "</section>"
      + '<section><div class="sec-head"><h2>Setores <span class="count">' + D.setores.length + '</span></h2>'
      + '<button class="link" data-action="novo">+ novo registro</button></div>'
      + '<div class="sectors">' + D.setores.map(sectorCard).join("") + "</div></section>"
      + '<div class="two-col">'
      + '<div class="panel"><div class="panel-head"><div><h3>Prioridades</h3><div class="sub">Componentes atrasados ou perto do vencimento</div></div>'
      + '<button class="link" data-nav="#/historico">histórico</button></div><div class="list">' + prioridades + "</div></div>"
      + '<div class="panel"><div class="panel-head"><div><h3>Últimas manutenções</h3><div class="sub">Quem registrou e quando</div></div></div>'
      + '<div class="list">' + atividades + "</div></div>"
      + "</div>";
  }

  function sectorCard(s) {
    const r = resumoSetor(s);
    const segs = [];
    s.ativos.forEach(function (a) {
      a.componentes.forEach(function (c) { segs.push(statusOf(c).code); });
    });
    return '<button class="sector-card" style="--accent:' + s.cor + '" data-nav="#/setor/' + s.id + '">'
      + '<div class="sector-art">' + DG.render(s, { fit: "slice" }) + "</div>"
      + '<div class="sector-body">'
      + '<div class="sector-title"><span class="sdot" style="background:' + s.cor + '"></span><h3>' + h(s.nome) + "</h3></div>"
      + '<p class="sector-desc">' + h(s.descricao) + "</p>"
      + '<div class="sector-meta"><div><div class="sm-sub"><b>' + s.ativos.length + "</b> equipamentos · <b>" + r.total + "</b> componentes</div>"
      + '<div class="sector-bar">' + segs.map(function (c) { return '<i class="' + c + '"></i>'; }).join("") + "</div></div>"
      + badge(r.pior) + "</div></div></button>";
  }

  /* =========================================================
     SETOR
     ========================================================= */
  function viewSetor(id) {
    const s = D.getSetor(id);
    if (!s) return notFound();
    const r = resumoSetor(s);
    const svg = DG.render(s, { pontos: s.pontos, status: statusMapaAtivos(s), attr: "ativo" });

    const cards = s.ativos.map(function (a) {
      const st = statusDoAtivo(a);
      const atrasados = a.componentes.filter(function (c) { return statusOf(c).code === "atrasado"; }).length;
      const ultimo = registrosDoAtivo(a.id)[0];
      return '<button class="asset-card" data-ativo="' + a.id + '">'
        + '<div class="asset-top"><span class="asset-ico">' + ico(a.icone === "cancela" ? "pin" : a.icone === "eletrica" ? "doc" : "wrench") + "</span>"
        + '<div style="min-width:0"><div class="asset-title">' + h(a.nome) + '</div><div class="asset-sub">' + h(a.tipo) + "</div></div>"
        + '<span style="margin-left:auto">' + badge(st) + "</span></div>"
        + '<div class="asset-rows">'
        + "<span>Componentes <b>" + a.componentes.length + "</b></span>"
        + "<span>Em atraso <b style=\"color:" + (atrasados ? "#fb7185" : "#34d399") + '">' + atrasados + "</b></span>"
        + "<span>Último registro <b>" + (ultimo ? fmtDate(ultimo.data) : "—") + "</b></span>"
        + '</div><div class="asset-foot"><span class="dim" style="font-size:11px">' + h(a.resumo) + "</span>"
        + '<span class="comp-add">Abrir →</span></div></button>';
    }).join("");

    return ''
      + crumbs([{ label: "Setores", nav: "#/" }, { label: s.nome }])
      + '<div class="page-head"><div><h1>' + h(s.nome) + '</h1><p class="sub">' + h(s.descricao) + "</p>"
      + '<div class="health-chips">'
      + '<span class="chip"><i class="dot" style="width:7px;height:7px;border-radius:50%;background:#34d399"></i> ' + r.ok + " em dia</span>"
      + '<span class="chip" style="color:#fbbf24">' + r.atencao + " em atenção</span>"
      + '<span class="chip" style="color:#fb7185">' + r.atrasado + (r.atrasado === 1 ? " atrasado" : " atrasados") + "</span>"
      + '<span class="chip">' + r.sem + " sem registro</span></div></div>"
      + '<div class="head-actions"><button class="btn" data-action="novo" data-setor="' + s.id + '">' + ico("doc") + " Registrar</button></div></div>"
      + '<div class="panel"><div class="panel-head"><div><h3>Mapa do setor</h3><div class="sub">Toque em um número para abrir o equipamento</div></div><span class="chip">' + s.ativos.length + " equipamentos</span></div>"
      + '<div class="scene-wrap"><div class="scene">' + svg + "</div>"
      + '<div class="scene-hint">' + ico("pin") + " Pinos coloridos: verde em dia · amarelo atenção · vermelho atrasado · cinza sem registro</div></div></div>"
      + '<div class="sec-head" style="margin-top:24px"><h2>Equipamentos <span class="count">' + s.ativos.length + "</span></h2>"
      + '<span class="dim" style="font-size:11.5px">' + r.total + " componentes monitorados</span></div>"
      + '<div class="assets">' + cards + "</div>";
  }

  /* =========================================================
     ATIVO
     ========================================================= */
  function viewAtivo(id) {
    const f = D.getAtivo(id);
    if (!f) return notFound();
    const a = f.ativo, s = f.setor;
    const stAtivo = statusDoAtivo(a);
    const svg = DG.render(a, { pontos: a.pontos || [], status: statusMapaComps(a), attr: "comp" });
    const pinados = {};
    (a.pontos || []).forEach(function (p, i) { pinados[p.id] = i + 1; });

    const cards = a.componentes.map(function (c) {
      const st = statusOf(c);
      const n = pinados[c.id];
      const lastT = st.lastTroca;
      const lastM = st.last;
      return '<button class="comp-card ' + (n ? "pinned" : "") + '" data-comp="' + c.id + '" style="--sc:' + corStatus(st.code) + '">'
        + '<div class="comp-top">'
        + (n ? '<span class="comp-num">' + n + "</span>" : "")
        + '<div style="min-width:0"><div class="comp-name">' + h(c.nome) + '</div><div class="comp-cat">' + h(c.cat) + " · a cada " + c.intervalo + " dias</div></div>"
        + '<span class="comp-badge">' + badge(st.code) + "</span></div>"
        + '<div class="comp-info">'
        + "<span>Última troca: <b>" + (lastT ? fmtDate(lastT.data) : "—") + "</b>" + (lastT ? ' <span class="who">· ' + h(lastT.usuarioNome) + "</span>" : "") + "</span>"
        + "<span>Última manutenção: <b>" + (lastM ? fmtDate(lastM.data) : "—") + "</b>" + (lastM ? ' <span class="who">· ' + h(lastM.usuarioNome) + "</span>" : "") + "</span>"
        + "</div>"
        + '<div class="comp-foot"><span class="comp-days" style="color:' + (st.code === "atrasado" ? "#fda4af" : st.code === "atencao" ? "#fcd34d" : "") + '">' + textoPrazo(c, st) + "</span>"
        + '<span class="comp-add" data-action="registrar" data-comp="' + c.id + '">+ Registrar</span></div></button>';
    }).join("");

    const hist = registrosDoAtivo(a.id).slice(0, 8);
    const timeline = hist.length ? hist.map(function (r) {
      const comp = a.componentes.find(function (x) { return x.id === r.componenteId; });
      return '<div class="tl-item" style="--sc:' + (TIPOS[r.tipo] ? TIPOS[r.tipo].cor : "#64748b") + '">'
        + '<div class="tl-top"><strong>' + h(comp ? comp.nome : "Componente") + "</strong>" + tipoBadge(r.tipo)
        + '<span class="tl-date">' + fmtDate(r.data) + "</span></div>"
        + (r.obs ? '<div class="tl-obs">' + h(r.obs) + "</div>" : "")
        + '<div class="tl-who">por <b>' + h(r.usuarioNome) + "</b></div></div>";
    }).join("") : '<div class="empty">Nenhuma manutenção registrada neste equipamento.</div>';

    return ''
      + crumbs([{ label: "Setores", nav: "#/" }, { label: s.nome, nav: "#/setor/" + s.id }, { label: a.nome }])
      + '<div class="page-head"><div><h1>' + h(a.nome) + '</h1><p class="sub">' + h(a.resumo) + "</p>"
      + '<div class="health-chips"><span class="chip">' + h(s.nome) + "</span><span class=\"chip\">" + h(a.tipo) + "</span>"
      + '<span class="chip">' + a.componentes.length + " componentes</span></div></div>"
      + '<div class="head-actions">' + badge(stAtivo) + '<button class="btn" data-action="novo" data-ativo="' + a.id + '">' + ico("doc") + " Registrar</button></div></div>"
      + '<div class="panel"><div class="panel-head"><div><h3>Vista do equipamento</h3><div class="sub">Cada número é um componente — toque para ver o histórico</div></div>'
      + '<div class="scene-dots"><i></i><i></i><i></i></div></div>'
      + '<div class="scene-wrap"><div class="scene">' + svg + "</div>"
      + '<div class="scene-hint">' + ico("pin") + " Toque nos pinos ou nos cartões abaixo para registrar a manutenção.</div></div></div>"
      + '<div class="sec-head" style="margin-top:24px"><h2>Componentes <span class="count">' + a.componentes.length + "</span></h2>"
      + '<span class="dim" style="font-size:11.5px">preventiva por tempo</span></div>'
      + '<div class="panel"><div class="comp-grid">' + cards + "</div></div>"
      + '<div class="sec-head" style="margin-top:24px"><h2>Histórico do equipamento</h2>'
      + '<button class="link" data-nav="#/historico">ver tudo</button></div>'
      + '<div class="panel"><div class="timeline">' + timeline + "</div></div>";
  }

  /* =========================================================
     HISTÓRICO
     ========================================================= */
  function viewHistorico() {
    const rows = registrosFiltrados();
    const total = Store.records().length;

    const trs = rows.length ? rows.map(function (o) {
      const r = o.r;
      const search = norm([o.setor.nome, o.ativo.nome, o.comp.nome, r.usuarioNome, r.obs, TIPOS[r.tipo] && TIPOS[r.tipo].nome].join(" "));
      return '<tr data-row data-setor="' + o.setor.id + '" data-search="' + h(search) + '">'
        + '<td><span class="td-strong mono">' + fmtDate(r.data) + "</span></td>"
        + "<td>" + h(o.setor.nome) + "</td>"
        + '<td><div class="td-strong">' + h(o.ativo.nome) + '</div><div class="td-sub">' + h(o.comp.nome) + "</div></td>"
        + "<td>" + tipoBadge(r.tipo) + "</td>"
        + "<td>" + h(r.usuarioNome) + "</td>"
        + '<td class="td-obs">' + (r.obs ? h(r.obs) : "—") + "</td>"
        + "<td>" + (state.user.admin ? '<button class="row-del" data-action="del" data-id="' + h(r.id) + '" title="Excluir">' + ico("trash") + "</button>" : "") + "</td></tr>";
    }).join("") : '<tr><td colspan="7"><div class="empty"><b>Nenhum registro encontrado</b>As manutenções registradas aparecem aqui.</div></td></tr>';

    return ''
      + '<div class="page-head"><div><h1>Histórico</h1><p class="sub">Todas as manutenções registradas pela equipe.</p></div>'
      + '<div class="head-actions"><button class="btn" data-action="csv">' + ico("down") + " Exportar CSV</button>"
      + '<button class="btn btn-primary" data-action="novo">+ Registrar</button></div></div>'
      + '<div class="panel"><div class="toolbar" style="padding:14px 14px 0">'
      + '<select id="f-hist-setor"><option value="">Todos os setores</option>'
      + D.setores.map(function (s) { return '<option value="' + s.id + '">' + h(s.nome) + "</option>"; }).join("")
      + "</select>"
      + '<input id="f-hist-q" class="grow" type="search" placeholder="Buscar componente, equipamento ou pessoa...">'
      + '<span class="chip">' + total + " registros</span></div>"
      + '<div class="table-wrap"><table class="dt"><thead><tr>'
      + "<th>Data</th><th>Setor</th><th>Equipamento / componente</th><th>Tipo</th><th>Por</th><th>Observação</th><th></th>"
      + '</tr></thead><tbody id="hist-body">' + trs + "</tbody></table></div>"
      + (total > rows.length ? '<div class="empty">Mostrando os ' + rows.length + " registros mais recentes de " + total + ".</div>" : "")
      + "</div>";
  }

  /* =========================================================
     EQUIPE
     ========================================================= */
  function viewEquipe() {
    const recs = Store.records();
    const cards = CFG.usuarios.map(function (u) {
      const meus = recs.filter(function (r) { return r.usuarioId === u.id; });
      const ultimo = meus[0];
      return '<div class="panel panel-pad" style="display:flex;gap:13px;align-items:flex-start">'
        + '<span class="avatar lg" style="--av1:' + u.cores[0] + ";--av2:" + u.cores[1] + '">' + h(iniciais(u.nome)) + "</span>"
        + '<div style="flex:1;min-width:0"><div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap"><strong style="font-size:14px">' + h(u.nome) + "</strong>"
        + (u.admin ? '<span class="badge neutro">admin</span>' : "") + "</div>"
        + '<div class="dim" style="font-size:11.5px;margin-top:2px">' + h(u.cargo) + "</div>"
        + '<div class="asset-rows" style="margin-top:9px"><span>Registros <b>' + meus.length + "</b></span>"
        + "<span>Último <b>" + (ultimo ? fmtDate(ultimo.data) : "—") + "</b></span></div></div></div>";
    }).join("");

    return ''
      + '<div class="page-head"><div><h1>Equipe</h1><p class="sub">Quem tem acesso e quanto cada um registrou.</p></div></div>'
      + '<div class="assets" style="grid-template-columns:repeat(auto-fit,minmax(250px,1fr))">' + cards + "</div>"
      + '<div class="panel" style="margin-top:18px"><div class="panel-head"><div><h3>Como funciona o acesso</h3>'
      + '<div class="sub">Cada pessoa entra com o próprio nome e PIN</div></div></div>'
      + '<div class="panel-pad" style="font-size:12.5px;color:var(--muted);line-height:1.7">'
      + "Todo registro guarda automaticamente <b>quem</b> fez, <b>quando</b> e <b>em qual componente</b>. "
      + "Os PINs ficam em <code>assets/js/config.js</code>. Para bloquear exclusões, deixe <code>admin: false</code> no usuário. "
      + "Em produção, use o Firebase Authentication para uma segurança de verdade.</div></div>";
  }

  function notFound() {
    return '<div class="panel panel-pad" style="text-align:center;padding:60px 20px"><h1 style="font-size:24px">Não encontrado</h1>'
      + '<p class="muted" style="margin:8px 0 18px">Esse setor ou equipamento não existe.</p>'
      + '<a class="btn btn-primary" href="#/" data-nav="#/">Voltar ao início</a></div>';
  }

  function crumbs(items) {
    return '<div class="crumbs">' + items.map(function (it, i) {
      const sep = i ? '<span class="sep">/</span>' : "";
      return sep + (it.nav ? '<a href="' + it.nav + '" data-nav="' + it.nav + '">' + h(it.label) + "</a>" : "<span>" + h(it.label) + "</span>");
    }).join("") + "</div>";
  }

  /* =========================================================
     MODAIS
     ========================================================= */
  function openModal(html, cls) {
    const root = $("#modal-root");
    root.innerHTML = '<div class="overlay" data-overlay="1"><div class="modal ' + (cls || "") + '" role="dialog" aria-modal="true">' + html + "</div></div>";
    document.body.style.overflow = "hidden";
    const first = root.querySelector("select, input, textarea, button");
    if (first) setTimeout(function () { try { first.focus(); } catch (e) { } }, 30);
  }

  function closeModal() {
    $("#modal-root").innerHTML = "";
    document.body.style.overflow = "";
    state.modal = null;
  }

  function modalComponente(id) {
    const f = D.getComponente(id);
    if (!f) return;
    state.modal = { tipo: "comp", id: id };
    const c = f.componente, a = f.ativo, s = f.setor;
    const st = statusOf(c);
    const recs = registrosDoComp(c.id);
    const next = st.last ? addDays(st.last.data, c.intervalo) : null;

    const hist = recs.length ? '<div class="mini-list">' + recs.map(function (r) {
      return '<div class="mini-row"><div class="mr-main"><b>' + tipoBadge(r.tipo) + "</b><small>" + (r.obs ? h(r.obs) : "sem observação") + " · " + h(r.usuarioNome) + "</small></div>"
        + '<span class="mini-date">' + fmtDate(r.data) + "</span>"
        + (state.user.admin ? '<button class="row-del" data-action="del" data-id="' + h(r.id) + '">' + ico("trash") + "</button>" : "")
        + "</div>";
    }).join("") + "</div>" : '<div class="empty" style="padding:18px">Nenhuma manutenção registrada para este componente.</div>';

    const alerta = st.code === "atrasado"
      ? '<div class="alert-line">' + ico("alert") + "<span><b>Preventiva atrasada.</b> " + textoPrazo(c, st) + " além do intervalo de " + c.intervalo + " dias.</span></div>"
      : st.code === "atencao"
        ? '<div class="alert-line" style="background:rgba(96,165,250,.07);border-color:rgba(96,165,250,.2)">' + ico("clock") + "<span><b>Perto do vencimento.</b> " + textoPrazo(c, st) + ".</span></div>"
        : "";

    openModal(
      '<div class="modal-head"><div style="flex:1"><h3>' + h(c.nome) + '</h3><div class="sub">' + h(s.nome) + " · " + h(a.nome) + "</div></div>"
      + '<button class="icon-btn x" data-action="close" aria-label="Fechar">' + ico("close") + "</button></div>"
      + '<div class="modal-body">'
      + '<div class="detail-hero"><span class="dh-ico">' + ico("wrench") + "</span>"
      + '<div style="flex:1"><h4>' + h(c.cat) + " · a cada " + c.intervalo + " dias</h4>"
      + '<div class="dh-sub" style="margin-top:5px;line-height:1.5">' + h(c.desc) + "</div></div>"
      + "<div>" + badge(st.code) + "</div></div>"
      + alerta
      + '<div class="kv-grid">'
      + '<div class="kv"><small>Última troca</small><b>' + (st.lastTroca ? fmtDate(st.lastTroca.data) : "—") + "</b><span>" + (st.lastTroca ? "por " + h(st.lastTroca.usuarioNome) : "sem troca registrada") + "</span></div>"
      + '<div class="kv"><small>Última manutenção</small><b>' + (st.last ? fmtDate(st.last.data) : "—") + "</b><span>" + (st.last ? "por " + h(st.last.usuarioNome) : "sem registro") + "</span></div>"
      + '<div class="kv"><small>Próxima prevista</small><b>' + (next ? fmtDate(next) : "—") + "</b><span>" + (next ? textoPrazo(c, st) : "registre a primeira") + "</span></div>"
      + '<div class="kv"><small>Histórico</small><b>' + recs.length + " " + (recs.length === 1 ? "registro" : "registros") + "</b><span>" + (st.last ? "último em " + fmtDate(st.last.data) : "nenhum") + "</span></div>"
      + "</div>"
      + '<div class="sec-head" style="margin:0 0 8px"><h2 style="font-size:12px;color:var(--muted);letter-spacing:.08em;text-transform:uppercase">Registros</h2></div>'
      + hist
      + "</div>"
      + '<div class="modal-foot"><button class="btn" data-action="close">Fechar</button>'
      + '<button class="btn btn-primary" data-action="registrar" data-comp="' + c.id + '">' + ico("doc") + " Registrar manutenção</button></div>",
      "wide"
    );
  }

  function modalRegistrar(pref) {
    pref = pref || {};
    state.modal = { tipo: "form" };
    state.tipo = "troca";

    let setorId = pref.setorId || "";
    let ativoId = pref.ativoId || "";
    if (pref.compId) {
      const f = D.getComponente(pref.compId);
      if (f) { setorId = f.setor.id; ativoId = f.ativo.id; }
    }
    if (!setorId && ativoId) {
      const f = D.getAtivo(ativoId);
      if (f) setorId = f.setor.id;
    }
    if (!setorId) setorId = D.setores[0].id;
    if (!ativoId) {
      const s = D.getSetor(setorId);
      ativoId = s.ativos[0].id;
    }

    openModal(
      '<div class="modal-head"><div style="flex:1"><h3>Registrar manutenção</h3>'
      + '<div class="sub">O registro entra no nome de <b style="color:var(--amber-2)">' + h(state.user.nome) + "</b></div></div>"
      + '<button class="icon-btn x" data-action="close" aria-label="Fechar">' + ico("close") + "</button></div>"
      + '<form id="form-reg" class="modal-body" autocomplete="off">'
      + '<div class="field"><label>Tipo de serviço</label><div class="type-tabs">'
      + Object.keys(TIPOS).map(function (k) {
        return '<button type="button" class="type-tab ' + (k === "troca" ? "sel" : "") + '" data-tipo="' + k + '">' + TIPOS[k].nome + "</button>";
      }).join("")
      + '</div><input type="hidden" name="tipo" value="troca"></div>'
      + '<div class="grid2"><div class="field"><label>Setor</label><select name="setor" id="reg-setor">'
      + D.setores.map(function (s) { return '<option value="' + s.id + '"' + (s.id === setorId ? " selected" : "") + ">" + h(s.nome) + "</option>"; }).join("")
      + '</select></div><div class="field"><label>Equipamento</label><select name="ativo" id="reg-ativo"></select></div></div>'
      + '<div class="field"><label>Componente</label><select name="componente" id="reg-comp"></select></div>'
      + '<div class="grid2"><div class="field"><label>Data do serviço</label><input type="date" name="data" id="reg-data" value="' + hojeISO() + '" max="' + hojeISO() + '"></div>'
      + '<div class="field"><label>Responsável</label><input type="text" value="' + h(state.user.nome) + " · " + h(state.user.cargo) + '" disabled></div></div>'
      + '<div class="field" style="margin-bottom:4px"><label>Observação (opcional)</label><textarea name="obs" rows="3" placeholder="Ex.: troca do cabo de aço, ajuste do batente, peça nova..."></textarea></div>'
      + '<div class="login-msg" id="reg-erro" style="min-height:16px"></div>'
      + '<div class="modal-foot" style="margin:12px -22px -20px;padding:14px 22px"><button type="button" class="btn" data-action="close">Cancelar</button>'
      + '<button type="submit" class="btn btn-primary">Salvar registro</button></div>'
      + "</form>"
    );

    fillAtivos(setorId, ativoId);
    fillComps(ativoId, pref.compId);
  }

  function fillAtivos(setorId, selected) {
    const s = D.getSetor(setorId);
    const sel = $("#reg-ativo");
    if (!s || !sel) return;
    sel.innerHTML = s.ativos.map(function (a) {
      return '<option value="' + a.id + '"' + (a.id === selected ? " selected" : "") + ">" + h(a.nome) + "</option>";
    }).join("");
  }
  function fillComps(ativoId, selected) {
    const f = D.getAtivo(ativoId);
    const sel = $("#reg-comp");
    if (!f || !sel) return;
    const st = statusOf;
    sel.innerHTML = f.ativo.componentes.map(function (c) {
      const s = st(c);
      return '<option value="' + c.id + '"' + (c.id === selected ? " selected" : "") + ">" + h(c.nome) + (s.code === "atrasado" ? "  ⚠ atrasado" : "") + "</option>";
    }).join("");
  }

  function submitRegistro(e) {
    e.preventDefault();
    const form = e.target;
    const compId = form.componente.value;
    const data = form.data.value || hojeISO();
    const tipo = form.tipo.value;
    const obs = form.obs.value.trim();
    const f = D.getComponente(compId);
    if (!f) { $("#reg-erro").textContent = "Selecione um componente."; return; }

    const btn = form.querySelector('button[type="submit"]');
    btn.disabled = true;
    btn.textContent = "Salvando...";

    Store.add({
      componenteId: compId,
      setorId: f.setor.id,
      ativoId: f.ativo.id,
      tipo: tipo,
      data: data,
      obs: obs,
      usuarioId: state.user.id,
      usuarioNome: state.user.nome
    }).then(function () {
      closeModal();
      toast("Registro salvo: " + f.componente.nome + " · " + TIPOS[tipo].nome);
      renderCurrent(false);
    }).catch(function (err) {
      console.error(err);
      btn.disabled = false;
      btn.textContent = "Salvar registro";
      $("#reg-erro").textContent = "Não foi possível salvar. Verifique a conexão.";
    });
  }

  function apagarRegistro(id) {
    if (!state.user.admin) return;
    if (!confirm("Excluir este registro? Essa ação não pode ser desfeita.")) return;
    Store.remove(id).then(function () {
      toast("Registro excluído");
      renderCurrent(false);
      if (state.modal && state.modal.tipo === "comp") modalComponente(state.modal.id);
      else closeModal();
    }).catch(function (e) {
      console.error(e);
      toast("Não foi possível excluir.", "err");
    });
  }

  /* =========================================================
     AÇÕES GERAIS
     ========================================================= */
  function toast(msg, kind) {
    const root = $("#toast-root");
    const el = document.createElement("div");
    el.className = "toast" + (kind === "err" ? " err" : "");
    el.innerHTML = '<span class="t-ico">' + (kind === "err" ? ico("close") : ico("check")) + "</span><span>" + h(msg) + "</span>";
    root.appendChild(el);
    setTimeout(function () {
      el.classList.add("out");
      setTimeout(function () { el.remove(); }, 260);
    }, 3200);
  }

  function closeUserMenu() { $("#user-menu").classList.add("hidden"); }

  function exportCsv() {
    const rows = [["Data", "Setor", "Equipamento", "Componente", "Tipo", "Responsavel", "Observacao"]];
    const secFilter = $("#f-hist-setor") && $("#f-hist-setor").value;
    const q = $("#f-hist-q") ? norm($("#f-hist-q").value) : "";
    registrosFiltrados().forEach(function (o) {
      if (secFilter && o.setor.id !== secFilter) return;
      const search = norm([o.setor.nome, o.ativo.nome, o.comp.nome, o.r.usuarioNome, o.r.obs].join(" "));
      if (q && search.indexOf(q) === -1) return;
      rows.push([fmtDate(o.r.data), o.setor.nome, o.ativo.nome, o.comp.nome, (TIPOS[o.r.tipo] || {}).nome || o.r.tipo, o.r.usuarioNome, o.r.obs || ""]);
    });
    const csv = rows.map(function (r) {
      return r.map(function (c) { return '"' + String(c == null ? "" : c).replace(/"/g, '""') + '"'; }).join(";");
    }).join("\r\n");
    const blob = new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8;" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "checkprev-historico-" + hojeISO() + ".csv";
    a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
    toast("CSV exportado");
  }

  function seedDemo() {
    if (Store.status().mode !== "local") return;
    const S = [
      ["bal-cancela-entrada.barreira", "troca", 320, "Barreira substituída, faixas refletivas novas.", "horacio"],
      ["bal-cancela-entrada.lubrificacao", "manutencao", 9, "Graxa nos pinos e articulações.", "orlando"],
      ["bal-cancela-saida.fim-curso", "troca", 195, "Fim de curso trocado, parada ajustada.", "lucas"],
      ["bal-cancela-saida.fotocelula", "inspecao", 15, "Lentes limpas e feixe alinhado.", "bruno"],
      ["bal-plataforma.celulas", "inspecao", 120, "Leitura conferida, sem deriva.", "horacio"],
      ["tom-plataforma.pinos", "troca", 190, "Pinos e buchas novos, folga eliminada.", "orlando"],
      ["tom-plataforma.header", "inspecao", 60, "Soldas inspecionadas, sem trincas.", "lucas"],
      ["tom-hidraulica.oleo", "troca", 150, "Óleo trocado e filtro novo.", "bruno"],
      ["tom-hidraulica.mangueiras", "troca", 45, "Mangueiras ressecadas substituídas.", "orlando"],
      ["arm-portao.mola", "troca", 340, "Mola de torção substituída.", "horacio"],
      ["arm-portao.cabo", "troca", 400, "Cabos de aço trocados.", "lucas"],
      ["arm-doca.batentes", "troca", 100, "Batentes de borracha novos.", "bruno"],
      ["arm-eletrica.luminarias", "troca", 200, "Luminárias LED instaladas.", "horacio"]
    ];
    const docs = [];
    S.forEach(function (x) {
      const f = D.getComponente(x[0]);
      if (!f) return;
      const u = CFG.usuarios.find(function (z) { return z.id === x[4]; }) || CFG.usuarios[0];
      docs.push({
        componenteId: x[0], setorId: f.setor.id, ativoId: f.ativo.id,
        tipo: x[1], data: dateMinus(x[2]), obs: x[3],
        usuarioId: u.id, usuarioNome: u.nome
      });
    });
    Store.addMany(docs).then(function () {
      toast("Dados de exemplo carregados");
      renderCurrent(false);
    });
  }

  /* =========================================================
     EVENTOS
     ========================================================= */
  document.addEventListener("click", function (e) {
    const nav = e.target.closest("[data-nav]");
    if (nav) {
      e.preventDefault();
      navigate(nav.getAttribute("data-nav"));
      closeUserMenu();
      return;
    }

    const team = e.target.closest("[data-team]");
    if (team) { selectTeam(team.getAttribute("data-team")); return; }

    const act = e.target.closest("[data-action]");
    if (act) {
      const a = act.getAttribute("data-action");
      if (a === "novo") { e.preventDefault(); modalRegistrar({ setorId: act.getAttribute("data-setor") || "", ativoId: act.getAttribute("data-ativo") || "" }); return; }
      if (a === "registrar") {
        e.preventDefault(); e.stopPropagation();
        const cid = act.getAttribute("data-comp");
        if (cid) { const f = D.getComponente(cid); modalRegistrar({ compId: cid, setorId: f ? f.setor.id : "" }); }
        else modalRegistrar({});
        return;
      }
      if (a === "close") { closeModal(); return; }
      if (a === "logout") { closeUserMenu(); logout(); return; }
      if (a === "menu-user") { $("#user-menu").classList.toggle("hidden"); return; }
      if (a === "del") { apagarRegistro(act.getAttribute("data-id")); return; }
      if (a === "csv") { exportCsv(); return; }
      if (a === "seed") { seedDemo(); return; }
      if (a === "tipo") return;
    }

    const comp = e.target.closest("[data-comp]");
    if (comp) { modalComponente(comp.getAttribute("data-comp")); return; }

    const ativo = e.target.closest("[data-ativo]");
    if (ativo) { navigate("#/ativo/" + ativo.getAttribute("data-ativo")); return; }

    // overlay
    if (e.target.matches("[data-overlay]")) { closeModal(); return; }

    // fora do menu do usuário
    if (!e.target.closest("#user-menu") && !e.target.closest('[data-action="menu-user"]')) closeUserMenu();
  });

  document.addEventListener("change", function (e) {
    if (e.target.id === "reg-setor") {
      const s = D.getSetor(e.target.value);
      fillAtivos(s.id, s.ativos[0].id);
      fillComps(s.ativos[0].id, null);
    }
    if (e.target.id === "reg-ativo") {
      fillComps(e.target.value, null);
    }
    if (e.target.id === "f-hist-setor") applyHistFilter();
  });

  document.addEventListener("input", function (e) {
    if (e.target.id === "f-hist-q") applyHistFilter();
  });

  function applyHistFilter() {
    const sec = $("#f-hist-setor") ? $("#f-hist-setor").value : "";
    const q = $("#f-hist-q") ? norm($("#f-hist-q").value) : "";
    $$("#hist-body tr[data-row]").forEach(function (tr) {
      const okSec = !sec || tr.getAttribute("data-setor") === sec;
      const okQ = !q || norm(tr.getAttribute("data-search")).indexOf(q) !== -1;
      tr.classList.toggle("hidden", !(okSec && okQ));
    });
  }

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      if ($("#modal-root").innerHTML) closeModal();
      closeUserMenu();
    }
  });

  // formulário de registro (delegação)
  document.addEventListener("submit", function (e) {
    if (e.target.id === "form-reg") submitRegistro(e);
    if (e.target.id === "login-form") doLogin(e);
  });

  // tipo de serviço
  document.addEventListener("click", function (e) {
    const tab = e.target.closest("[data-tipo]");
    if (!tab) return;
    $$(".type-tab").forEach(function (b) { b.classList.remove("sel"); });
    tab.classList.add("sel");
    const hidden = $('#form-reg input[name="tipo"]');
    if (hidden) hidden.value = tab.getAttribute("data-tipo");
  });

  window.addEventListener("hashchange", onHashChange);

  /* =========================================================
     BOOT
     ========================================================= */
  function boot() {
    buildLogin();
    $("#login").classList.remove("hidden");
    const saved = localStorage.getItem(SESSION_KEY);
    const savedUser = saved ? CFG.usuarios.find(function (u) { return u.id === saved; }) : null;

    Store.onChange(function () {
      if (!state.user) return;
      renderCurrent(false);
      if (state.modal && state.modal.tipo === "comp") modalComponente(state.modal.id);
    });

    Store.init().then(function () {
      updateMode();
      if (savedUser) enterApp(savedUser);
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
