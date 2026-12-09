/* ============================================================
   layout.js — monta o cabeçalho, o rodapé e a subnavegação da
   área do membro em todas as páginas.
   Para adicionar/renomear páginas no menu, edite a lista NAV.
   ============================================================ */
(function () {
  "use strict";

  var body = document.body;
  var root = body.getAttribute("data-root") || "";
  var page = body.getAttribute("data-page") || "";
  var emArea = body.getAttribute("data-area") === "true";
  var logado = false;
  try { logado = sessionStorage.getItem("gspoa-membro") === "1"; } catch (e) {}

  /* ---------- Navegação principal (páginas públicas) ---------- */
  var NAV = [
    ["index", "Início", "index.html"],
    ["comunidade", "A Comunidade", "comunidade.html"],
    ["projetos", "Projetos", "projetos.html"],
    ["impacto", "Impacto", "impacto.html"],
    ["membros", "Membros", "membros.html"],
    ["alumni", "Alumni", "alumni.html"],
    ["contato", "Contato", "contato.html"]
  ];

  /* ---------- Horizonte de Porto Alegre (Gasômetro, guindastes
     do Cais, torres do centro) — assinatura visual do site ---------- */
  function horizonte(cor) {
    return (
      '<svg viewBox="0 0 1440 180" preserveAspectRatio="none" aria-hidden="true" focusable="false">' +
      '<path d="M280 154 V88 L318 66 M280 100 L258 116 M344 154 V98 L376 80 M344 108 L326 120" fill="none" stroke="' + cor + '" stroke-width="5" stroke-linecap="round"/>' +
      '<path d="M796 64 V40" fill="none" stroke="' + cor + '" stroke-width="4" stroke-linecap="round"/>' +
      '<path fill="' + cor + '" d="M0 154 H48 V126 L94 112 L140 126 V154 H156 V126 L202 112 L248 126 V154 H388 V112 H448 V38 H466 V112 H500 V154 H520 V120 H552 V154 H568 V96 H604 V154 H620 V116 H652 V154 H668 V78 H708 V154 H724 V102 H760 V154 H776 V64 H816 V154 H832 V92 H872 V154 H888 V118 H920 V154 H940 V132 C940 98 1012 98 1012 132 V154 H1028 V108 H1064 V154 H1080 V88 H1118 V154 H1134 V112 H1170 V154 H1186 V128 H1222 V154 H1238 V140 H1280 V154 H1296 V148 H1440 V180 H0 Z"/>' +
      "</svg>"
    );
  }

  /* ---------- Cabeçalho ---------- */
  var links = NAV.map(function (item) {
    var atual = item[0] === page ? ' aria-current="page"' : "";
    return '<a href="' + root + item[2] + '"' + atual + ">" + item[1] + "</a>";
  }).join("");

  var destinoMembro = logado ? root + "area/index.html" : root + "login.html";
  links += emArea
    ? '<a class="so-mobile js-sair" href="#">Sair da área do membro</a>'
    : '<a class="so-mobile" href="' + destinoMembro + '">Área do membro</a>';

  var botao = emArea
    ? '<button type="button" class="btn btn-contorno btn-membro js-sair">Sair</button>'
    : '<a class="btn btn-contorno btn-membro" href="' + destinoMembro + '">Área do membro</a>';

  var header =
    '<header class="site-header">' +
    '<div class="container header-inner">' +
    '<a class="brand" href="' + root + 'index.html">' +
    '<img src="' + root + 'assets/logo.jpg" alt="Logo do Global Shapers Community Porto Alegre">' +
    '<span class="brand-texto">Global Shapers Community<strong>Porto Alegre Hub</strong></span>' +
    "</a>" +
    '<nav class="nav-principal" id="nav-principal" aria-label="Navegação principal">' + links + "</nav>" +
    botao +
    '<button type="button" class="nav-toggle" aria-expanded="false" aria-controls="nav-principal" aria-label="Abrir menu">' +
    '<span class="nav-toggle-linhas" aria-hidden="true"><span></span><span></span><span></span></span>' +
    "</button>" +
    "</div></header>";

  body.insertAdjacentHTML("afterbegin", header);

  /* ---------- Subnavegação da área do membro ---------- */
  if (emArea) {
    var SUBNAV = [
      ["painel", "Painel", "index.html"],
      ["forum", '<span class="so-largo">Fórum Econômico Mundial</span><span class="so-estreito">Fórum</span>', "forum.html"],
      ["recursos", "Recursos", "recursos.html"],
      ["calendario", "Calendário", "calendario.html"]
    ];
    var sublinks = SUBNAV.map(function (item) {
      var atual = item[0] === page ? ' aria-current="page"' : "";
      return '<a href="' + item[2] + '"' + atual + ">" + item[1] + "</a>";
    }).join("");
    var subnav =
      '<nav class="subnav" aria-label="Área do membro">' +
      '<div class="container">' + sublinks +
      '<a href="#" class="sair js-sair">Sair</a>' +
      "</div></nav>";
    document.querySelector(".site-header").insertAdjacentHTML("afterend", subnav);
  }

  /* ---------- Rodapé ---------- */
  var ano = new Date().getFullYear();

  /* Se a página termina na faixa marinho de CTA, o horizonte é
     omitido para o rodapé emendar direto no mesmo azul. */
  var main = document.querySelector("main");
  var ultimo = main && main.lastElementChild;
  var terminaEmCta = !!(ultimo && ultimo.classList.contains("cta-banda"));

  var footer =
    (terminaEmCta ? "" : '<div class="horizonte-rodape">' + horizonte("#0A2342") + "</div>") +
    '<footer class="site-footer">' +
    '<div class="container">' +
    '<div class="footer-inner">' +
    "<div>" +
    '<p class="footer-marca">Global Shapers<br>Porto Alegre <span>Hub</span></p>' +
    "<p>Jovens lideranças unidas para gerar impacto positivo local. Uma iniciativa do Fórum Econômico Mundial.</p>" +
    "</div>" +
    "<div><h4>Navegação</h4><ul>" +
    '<li><a href="' + root + 'comunidade.html">A Comunidade</a></li>' +
    '<li><a href="' + root + 'projetos.html">Projetos</a></li>' +
    '<li><a href="' + root + 'impacto.html">Impacto</a></li>' +
    '<li><a href="' + root + 'membros.html">Membros</a></li>' +
    '<li><a href="' + root + 'contato.html">Contato</a></li>' +
    "</ul></div>" +
    "<div><h4>Rede global</h4><ul>" +
    '<li><a href="https://www.globalshapers.org" target="_blank" rel="noopener">Global Shapers Community</a></li>' +
    '<li><a href="https://www.weforum.org" target="_blank" rel="noopener">Fórum Econômico Mundial</a></li>' +
    '<li><a href="https://medium.com/@globalshaperspoa" target="_blank" rel="noopener">Medium do hub</a></li>' +
    "</ul></div>" +
    "<div><h4>Fale conosco</h4><ul>" +
    '<li><a href="mailto:globalshaperspoa@gmail.com">globalshaperspoa@gmail.com</a></li>' +
    '<li><a href="https://www.instagram.com/globalshaperspoa/" target="_blank" rel="noopener">@globalshaperspoa</a></li>' +
    "<li>Porto Alegre — RS, Brasil</li>" +
    "</ul></div>" +
    "</div>" +
    '<div class="footer-base">' +
    "<span>© " + ano + " Global Shapers Community — Porto Alegre Hub.</span>" +
    "<span>O Global Shapers Community é uma iniciativa do Fórum Econômico Mundial.</span>" +
    "</div>" +
    "</div></footer>";

  body.insertAdjacentHTML("beforeend", footer);
})();
