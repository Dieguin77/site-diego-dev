# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Visão geral

Site estático do Diego (HTML, CSS e JavaScript puro, sem framework, sem `package.json`, sem build, lint ou testes automatizados). Publicado pelo GitHub Pages a partir do branch `master`, com o domínio `diegodev.dev.br` definido no `CNAME`. **Merge em `master` coloca no ar**: trabalhe em branch, abra PR e só faça merge quando o Diego autorizar explicitamente.

Todo o conteúdo é em pt-BR.

## Rodando localmente

As páginas usam links relativos de pasta (`consorcio/`, `../`, `../style.css`), que não funcionam abrindo o arquivo direto (`file://`). Sirva a raiz com qualquer servidor estático, por exemplo `npx serve .`, e abra `/`, `/consorcio/` e `/ingles/`.

Não há suíte de testes. A verificação é visual e funcional no navegador (largura de desktop e 360 px de celular): console sem erros, sem rolagem horizontal, formulário abrindo o WhatsApp com a mensagem certa. Nesta máquina, o `playwright-core` está em `D:\motrinpipes\site\node_modules` e o Chromium em `%LOCALAPPDATA%\ms-playwright\chromium-1254`. Em prints de página inteira, adicione a classe `visible` aos elementos `.reveal` (senão ficam invisíveis) e lembre que as imagens têm `loading="lazy"`.

## Estrutura: três áreas, três páginas independentes

| Área | Arquivo | URL |
|---|---|---|
| Desenvolvimento | `index.html` | `/` |
| Consórcio | `consorcio/index.html` | `/consorcio/` |
| Curso de inglês | `ingles/index.html` | `/ingles/` |

`servicos.html` e `contato.html` são só redirecionamentos para âncoras do `index.html`.

Cada página é um HTML completo, sem includes: `<head>` (GA4 com Consent Mode, Open Graph, JSON-LD), barra das áreas (`.areas-bar`, com `aria-current="page"` na área atual), cabeçalho, rodapé, botão flutuante do WhatsApp e banner LGPD estão **duplicados nos três arquivos**. Mudança em qualquer um desses blocos precisa ser repetida nas três páginas. O mesmo vale para o número de WhatsApp (`wa.me/553384251297`), que aparece em vários links e no JSON-LD.

## CSS em camadas (a ordem dos `<link>` importa)

1. `style.css`: base e o visual antigo (vidro, neon, aurora).
2. `tema-noite.css`: sobrescreve os tokens de `:root` e o visual (preto liso, vermelho e azul da logo, sem brilho) e esconde aurora, feixes e brilho do cursor. Tirar esse `<link>` volta o visual antigo. Não deve mudar conteúdo.
3. `atividades.css`: componentes das três áreas (`.areas-bar`, `.area-card`, `.steps-grid`/`.step-card`, `.card-icon`, `.footer-linha`, `.aviso-legal`).

Componentes novos devem usar as variáveis de `:root` (`--surface`, `--line`, `--radius`, `--primary`, `--red`, `--red-text`, `--muted`) e o estilo liso do tema noite.

## script.js (compartilhado pelas três páginas)

Cada `init*` verifica se o elemento existe antes de agir, então o mesmo arquivo roda em todas as páginas. Pontos que atravessam vários arquivos:

- **Formulário de lead** (`#leadForm`, um por página): os campos `#nome` e `#telefone` são obrigatórios. O comportamento por página vem de atributos no `<form>`: `data-area` (padrão "Desenvolvimento"), `data-wa-intro`, `data-wa-outro` e `data-success-text`. A mensagem do WhatsApp e o e-mail são montados com todos os campos que têm `name`, na ordem do HTML, usando `data-label` ou o texto do `<label for>`. Ao enviar, abre o WhatsApp com `window.open` e manda uma cópia por e-mail via FormSubmit (`sendLeadByEmail`). Ao testar, intercepte `formsubmit.co` para não mandar lead falso para o e-mail do Diego.
- **Teste A/B do hero**: só na página inicial (`#heroHeadline`, `#heroSubheadline`, `#heroPrimaryCta`). A variante fica em `localStorage` (`lp_ab_variant_hero`) e a B troca o texto por JS.
- **Rastreamento**: todo elemento com `data-track` gera `cta_click` no GA4, e todo link `wa.me` gera `whatsapp_click`. Use `data-track` com prefixo da página (`consorcio-...`, `ingles-...`) nos CTAs novos.
- **LGPD/GA4**: o consentimento começa negado e só é liberado quando o visitante aceita o banner (`localStorage.lgpd_accepted`).
- **Scroll-spy**: marca como ativos os links `#âncora` do `.desktop-nav` conforme as `section[id]` dentro de `<main>`.

## SEO

- Cada página tem `canonical` próprio e JSON-LD no `<head>`. O JSON-LD `FAQPage` repete o texto das perguntas visíveis: ao editar o FAQ, edite os dois.
- Página nova precisa entrar no `sitemap.xml` (atualize `lastmod`). Depois do merge, o sitemap é reenviado no Google Search Console.
- O `og:image` da página inicial é `imagem/og-cover.jpg` (1200x630, JPG porque WhatsApp e Facebook não mostram SVG na prévia). A arte usa a foto `diego-perfil.jpg` e o logo, sem preços nem números de projetos, para a prévia não ficar velha (o WhatsApp guarda a imagem em cache). Ao mudar o texto da arte, gere o JPG de novo e mantenha abaixo de 300 KB. As páginas de consórcio e inglês usam o logo quadrado `logo-diegodev-512.png` como card pequeno. O `og-cover.svg` antigo não é mais usado.

## Regras de conteúdo do Diego

- **Nunca use travessões** ("—" ou "–") em textos, `alt`, comentários ou README, nem traços decorativos no design (barrinhas antes de rótulos, sublinhado no menu). Use vírgula, dois pontos, ponto, "|" ou "a" ("5 a 10 dias").
- Nada com cara de feito por IA: sem brilho neon, gradientes chamativos, 3D ou emoji em cada linha. Use fotos e prints reais.
- **Consórcio**: o Diego atende pela Unicon, que vende planos das administradoras Servopa e Bradesco (Bradesco Consórcios). Cite as três só pelo nome, em texto, sem logos (não há autorização de uso de marca). Não cite taxas nem prometa data de contemplação sem ele passar os dados.
- **Inglês**: não cite a marca do curso até ele confirmar que pode.
- Os arquivos não rastreados `imagem/prova social *.png` ficam fora dos commits de propósito.
