# Site institucional — Global Shapers Porto Alegre

Site estático (HTML + CSS + JavaScript puro), sem dependências. Basta abrir o
`index.html` no navegador ou hospedar a pasta em qualquer serviço de site estático.

## Estrutura

```
gshapers/
├── index.html          Página inicial (hero com o horizonte do Guaíba)
├── comunidade.html     O Fórum Econômico Mundial + o que é um hub
├── projetos.html       Projetos ativos do ciclo
├── impacto.html        Projetos passados e impactos
├── membros.html        Shapers ativos e curadoria
├── alumni.html         Ex-membros
├── contato.html        Formulário e canais de contato
├── login.html          Entrada da área do membro
├── area/               Área restrita (exige código de acesso)
│   ├── index.html      Painel com avisos e próximos encontros (automáticos)
│   ├── forum.html      Informações do Fórum Econômico Mundial
│   ├── recursos.html   Documentos e informações para membros
│   └── calendario.html Calendário de encontros do ciclo
├── css/styles.css      Todo o estilo do site (cores e fontes no topo)
├── js/layout.js        Cabeçalho, rodapé e menus (montados automaticamente)
├── js/site.js          Menu móvel, animações, login e formulário de contato
├── js/agenda.js        Datas do calendário (lista AGENDA)
├── 404.html            Página de erro (usa <base href> com o endereço do site)
├── sitemap.xml         Mapa das páginas públicas para buscadores
└── assets/            logo.jpg e og-image.png (prévia de link em WhatsApp/redes)
```

## Como editar o conteúdo

Procure pelos comentários `<!-- EDITAR: ... -->` dentro dos arquivos HTML —
eles marcam exatamente o que precisa ser preenchido ou revisado:

- **Projetos** (`projetos.html`, `impacto.html`): descrições escritas a partir
  do Instagram do hub — revise com os textos oficiais e complete os números de
  impacto dos projetos passados.
- **Membros** (`membros.html`, `alumni.html`): copie um bloco `<article>` por
  pessoa. A linha de área de atuação e o link do LinkedIn são opcionais.
  Para usar foto, troque `<div class="avatar">XX</div>` por
  `<img class="avatar" src="assets/nome.jpg" alt="Nome">`.
- **Calendário** (`js/agenda.js`): edite só a lista `AGENDA`. O calendário e os
  "Próximos encontros" do painel se atualizam sozinhos; o que já passou vai
  para "Encontros já realizados". Use `confirmar: true` para datas previstas.
- **Links internos** (`area/recursos.html`): troque cada "Peça o link à
  curadoria" pelo link real do Drive, grupo etc.
- **Menu e rodapé**: edite as listas `NAV` e o rodapé em `js/layout.js` — eles
  valem para todas as páginas de uma vez.

## Área do membro e código de acesso

O código do ciclo é combinado com a curadoria e **não deve ser escrito neste
repositório** (ele é público). A verificação compara o código digitado com um
hash SHA-256 gravado em `js/site.js` (variável `CODIGO_HASH`).

Para trocar o código:

1. Abra o console do navegador (F12 → Console) e rode, trocando `novo-codigo`:
   ```js
   crypto.subtle.digest("SHA-256", new TextEncoder().encode("novo-codigo"))
     .then(b => console.log([...new Uint8Array(b)].map(x => x.toString(16).padStart(2, "0")).join("")))
   ```
2. Copie o resultado e cole no lugar do valor de `CODIGO_HASH` em `js/site.js`.
3. Compartilhe o novo código com os membros do ciclo.

> **Importante:** isso é uma proteção leve, adequada para conteúdo interno de
> baixa sensibilidade (links, calendário, avisos). O site é estático — qualquer
> conteúdo publicado fica tecnicamente acessível a quem procurar no código.
> Não coloque na área do membro dados pessoais, senhas ou documentos sigilosos;
> para isso, use o Drive com permissões. Se um dia quiserem login individual de
> verdade, será preciso um backend (ex.: Firebase Auth, Supabase ou Cloudflare
> Access na frente do site).

## Formulário de contato

O formulário abre o aplicativo de e-mail do visitante com a mensagem preenchida
(mailto). Para receber envios direto na caixa de entrada sem depender disso,
crie um formulário no [Formspree](https://formspree.io) (gratuito) e aponte o
`<form id="form-contato">` de `contato.html` para a URL deles.

## Publicação (GitHub Pages)

O site é publicado em **https://mrcandrade.github.io/globalshaperspoa/** a
partir da branch `main` deste repositório (Settings → Pages → Deploy from a
branch → `main` / root). Cada push na `main` atualiza o site em ~1 minuto.

O endereço aparece em três lugares; se o repositório ou o domínio mudar
(ex.: `globalshaperspoa.org`), troque nos três:

1. `canonical`, `og:url` e `og:image` no `<head>` das páginas públicas;
2. `<base href>` do `404.html`;
3. `sitemap.xml`.

Com domínio próprio, crie também um arquivo `CNAME` com o domínio.

## Identidade visual

- **Azul do hub** `#10559D` (extraído da logo) · **Marinho** `#0A2342` ·
  **Céu** `#EEF4FB` · **Sol do Guaíba** `#F2A33C`
- Fontes: [Archivo](https://fonts.google.com/specimen/Archivo) (títulos) e
  [Public Sans](https://fonts.google.com/specimen/Public+Sans) (texto), via Google Fonts.
- A silhueta no hero e no rodapé é o horizonte de Porto Alegre (armazéns e
  guindastes do Cais, Usina do Gasômetro, centro) — o mesmo gesto da logo do
  hub, que desenha o "C" com prédios da cidade. O SVG fica em `js/layout.js`
  (rodapé) e em `index.html` (hero, com o sol).
