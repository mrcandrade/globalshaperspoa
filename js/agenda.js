/* ============================================================
   agenda.js — calendário do ciclo, usado em dois lugares:
   · area/calendario.html  (lista completa, por mês)
   · area/index.html       (os próximos 3 encontros)

   Para adicionar ou mudar um evento, edite só a lista AGENDA.
   Eventos que já passaram saem sozinhos da lista principal e
   vão para "Encontros já realizados".

   Campos:
     data    "AAAA-MM-DD"
     titulo  nome do encontro
     desc    uma frase (local, pauta, horário...)
     tipo    "Plenária" (azul) · "Evento" (âmbar) · "Comunidade" (marinho)
     confirmar  true = mostra o selo "a confirmar"
   ============================================================ */
var AGENDA = [
  { data: "2026-07-14", tipo: "Plenária", titulo: "Plenária de abertura do ciclo", desc: "Boas-vindas ao ciclo 2026/2027, apresentação da curadoria e definição das frentes." },
  { data: "2026-07-28", tipo: "Plenária", titulo: "Plenária do hub", desc: "Acompanhamento das frentes de projeto." },
  { data: "2026-08-11", tipo: "Plenária", titulo: "Plenária do hub", desc: "Acompanhamento das frentes de projeto." },
  { data: "2026-08-25", tipo: "Plenária", titulo: "Plenária do hub", desc: "Acompanhamento das frentes de projeto." },
  { data: "2026-09-08", tipo: "Plenária", titulo: "Plenária do hub", desc: "Acompanhamento das frentes de projeto." },
  { data: "2026-09-22", tipo: "Plenária", titulo: "Plenária do hub", desc: "Acompanhamento das frentes de projeto." },
  { data: "2026-10-13", tipo: "Plenária", titulo: "Plenária do hub", desc: "Acompanhamento das frentes de projeto." },
  { data: "2026-10-27", tipo: "Plenária", titulo: "Plenária do hub", desc: "Acompanhamento das frentes de projeto." },
  { data: "2026-11-10", tipo: "Plenária", titulo: "Plenária do hub", desc: "Acompanhamento das frentes de projeto." },
  { data: "2026-11-24", tipo: "Plenária", titulo: "Plenária do hub", desc: "Acompanhamento das frentes de projeto." },
  { data: "2026-12-08", tipo: "Plenária", titulo: "Plenária de fechamento do ano", desc: "Balanço das frentes e planejamento do primeiro semestre de 2027.", confirmar: true },
  { data: "2026-12-12", tipo: "Evento", titulo: "Confraternização do hub", desc: "Encerramento do ano com shapers e alumni. Local no grupo do hub.", confirmar: true },
  { data: "2027-01-12", tipo: "Plenária", titulo: "Primeira plenária de 2027", desc: "Retomada das frentes após o recesso.", confirmar: true },
  { data: "2027-01-26", tipo: "Plenária", titulo: "Plenária do hub", desc: "Acompanhamento das frentes de projeto.", confirmar: true },
  { data: "2027-02-09", tipo: "Plenária", titulo: "Plenária do hub", desc: "Acompanhamento das frentes de projeto.", confirmar: true },
  { data: "2027-02-23", tipo: "Plenária", titulo: "Plenária do hub", desc: "Acompanhamento das frentes de projeto.", confirmar: true },
  { data: "2027-03-09", tipo: "Plenária", titulo: "Plenária do hub", desc: "Acompanhamento das frentes de projeto.", confirmar: true },
  { data: "2027-03-23", tipo: "Plenária", titulo: "Plenária do hub", desc: "Acompanhamento das frentes de projeto.", confirmar: true }
];

(function () {
  "use strict";

  var MESES = ["Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho", "Julho",
    "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"];
  var MESES_CURTOS = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];
  var DIAS = ["dom", "seg", "ter", "qua", "qui", "sex", "sáb"];
  var CLASSE_TAG = { "Plenária": "tag", "Evento": "tag tag--sol", "Comunidade": "tag tag--marinho" };

  function paraData(s) {
    var p = s.split("-");
    return new Date(+p[0], +p[1] - 1, +p[2]);
  }

  function el(tag, classe, texto) {
    var n = document.createElement(tag);
    if (classe) n.className = classe;
    if (texto != null) n.textContent = texto;
    return n;
  }

  function evento(item, comMes) {
    var d = paraData(item.data);
    var box = el("div", "evento");
    var data = el("div", "evento-data");
    data.appendChild(el("b", null, String(d.getDate())));
    data.appendChild(el("span", null, comMes ? MESES_CURTOS[d.getMonth()] : DIAS[d.getDay()]));
    var info = el("div", "evento-info");
    info.appendChild(el("h4", null, item.titulo));
    info.appendChild(el("p", null, item.desc + (item.confirmar ? " Data a confirmar." : "")));
    box.appendChild(data);
    box.appendChild(info);
    box.appendChild(el("span", CLASSE_TAG[item.tipo] || "tag", item.tipo));
    return box;
  }

  function porMes(lista, destino) {
    var atual = null, bloco = null;
    lista.forEach(function (item) {
      var d = paraData(item.data);
      var chave = d.getFullYear() + "-" + d.getMonth();
      if (chave !== atual) {
        atual = chave;
        bloco = el("div", "mes");
        bloco.appendChild(el("h3", null, MESES[d.getMonth()] + " " + d.getFullYear()));
        destino.appendChild(bloco);
      }
      bloco.appendChild(evento(item, false));
    });
  }

  var hoje = new Date();
  hoje.setHours(0, 0, 0, 0);
  var ordenada = AGENDA.slice().sort(function (a, b) { return a.data < b.data ? -1 : 1; });
  var futuros = ordenada.filter(function (i) { return paraData(i.data) >= hoje; });
  var passados = ordenada.filter(function (i) { return paraData(i.data) < hoje; }).reverse();

  /* Calendário completo */
  var completo = document.getElementById("agenda-completa");
  if (completo) {
    if (futuros.length) {
      porMes(futuros, completo);
    } else {
      completo.appendChild(el("p", "nota", "Nenhum encontro marcado ainda — a curadoria publica as próximas datas aqui."));
    }
    if (passados.length) {
      var det = el("details", "agenda-passada");
      det.appendChild(el("summary", null, "Encontros já realizados neste ciclo (" + passados.length + ")"));
      porMes(passados, det);
      completo.appendChild(det);
    }
  }

  /* Próximos encontros no painel */
  var proximos = document.getElementById("agenda-proximos");
  if (proximos) {
    if (futuros.length) {
      futuros.slice(0, 3).forEach(function (item) { proximos.appendChild(evento(item, true)); });
    } else {
      proximos.appendChild(el("p", "nota", "Nenhum encontro marcado no momento."));
    }
  }
})();
