/* ============================================================
   site.js — comportamentos do site: menu móvel, revelação ao
   rolar, login da área do membro e formulário de contato.
   ============================================================ */
(function () {
  "use strict";

  /* ---------- Login: código de acesso ----------
     O código digitado é comparado (via SHA-256) com o hash abaixo.
     O código é combinado com a curadoria (não escreva aqui).
     Para trocar, veja as instruções no README.md.               */
  var CODIGO_HASH = "5216b1ecf30f1c08fa3fd970addb93f3ca70d767ae92354e875481827d0b45a3";

  /* ---------- Menu móvel ----------
     Abre/fecha pelo botão; fecha ao escolher um link, ao tocar
     fora do menu, ao apertar Esc ou ao voltar para a tela larga. */
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("nav-principal");
  if (toggle && nav) {
    var telaLarga = window.matchMedia("(min-width: 1101px)");

    var definirMenu = function (aberto) {
      nav.classList.toggle("aberto", aberto);
      document.body.classList.toggle("menu-aberto", aberto);
      toggle.setAttribute("aria-expanded", aberto ? "true" : "false");
      toggle.setAttribute("aria-label", aberto ? "Fechar menu" : "Abrir menu");
    };

    toggle.addEventListener("click", function (ev) {
      ev.stopPropagation();
      definirMenu(!nav.classList.contains("aberto"));
    });
    nav.addEventListener("click", function (ev) {
      if (ev.target.closest("a")) definirMenu(false);
    });
    document.addEventListener("click", function (ev) {
      if (nav.classList.contains("aberto") && !nav.contains(ev.target)) definirMenu(false);
    });
    document.addEventListener("keydown", function (ev) {
      if (ev.key === "Escape" && nav.classList.contains("aberto")) {
        definirMenu(false);
        toggle.focus();
      }
    });
    var aoMudarTela = function () { if (telaLarga.matches) definirMenu(false); };
    if (telaLarga.addEventListener) telaLarga.addEventListener("change", aoMudarTela);
    else if (telaLarga.addListener) telaLarga.addListener(aoMudarTela);
  }

  /* ---------- Revelação ao rolar ---------- */
  var reveals = document.querySelectorAll(".reveal");
  if (reveals.length && "IntersectionObserver" in window &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    var io = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add("visivel");
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.12 });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("visivel"); });
  }

  /* ---------- Sair da área do membro ---------- */
  document.addEventListener("click", function (ev) {
    var alvo = ev.target.closest(".js-sair");
    if (!alvo) return;
    ev.preventDefault();
    try { sessionStorage.removeItem("gspoa-membro"); } catch (e) {}
    var root = document.body.getAttribute("data-root") || "";
    window.location.href = root + "index.html";
  });

  /* ---------- Formulário de login ---------- */
  var formLogin = document.getElementById("form-login");
  if (formLogin) {
    formLogin.addEventListener("submit", function (ev) {
      ev.preventDefault();
      var campo = document.getElementById("codigo-acesso");
      var erro = document.getElementById("login-erro");
      erro.classList.remove("ativo");

      if (!window.crypto || !window.crypto.subtle) {
        erro.textContent = "Seu navegador não permite validar o código nesta página. Abra o site por HTTPS ou atualize o navegador.";
        erro.classList.add("ativo");
        return;
      }

      var dados = new TextEncoder().encode(campo.value.trim());
      window.crypto.subtle.digest("SHA-256", dados).then(function (buf) {
        var hex = Array.prototype.map.call(new Uint8Array(buf), function (b) {
          return b.toString(16).padStart(2, "0");
        }).join("");
        if (hex === CODIGO_HASH) {
          try { sessionStorage.setItem("gspoa-membro", "1"); } catch (e) {}
          window.location.href = "area/index.html";
        } else {
          erro.textContent = "Código incorreto. Confirme com a curadoria o código de acesso do ciclo atual.";
          erro.classList.add("ativo");
          campo.select();
        }
      });
    });
  }

  /* ---------- Formulário de contato (abre o app de e-mail) ---------- */
  var formContato = document.getElementById("form-contato");
  if (formContato) {
    formContato.addEventListener("submit", function (ev) {
      ev.preventDefault();
      var nome = document.getElementById("ct-nome").value.trim();
      var email = document.getElementById("ct-email").value.trim();
      var assunto = document.getElementById("ct-assunto").value;
      var msg = document.getElementById("ct-mensagem").value.trim();

      var corpo = msg + "\n\n—\n" + nome + "\n" + email;
      var url = "mailto:globalshaperspoa@gmail.com" +
        "?subject=" + encodeURIComponent("[Site] " + assunto + " — " + nome) +
        "&body=" + encodeURIComponent(corpo);

      document.getElementById("contato-ok").classList.add("ativo");
      window.location.href = url;
    });
  }
})();
