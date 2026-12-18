# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Visão geral

Site estático do Diego (HTML, CSS e JavaScript puro, sem framework, sem `package.json`, sem build, lint ou testes automatizados). Publicado pelo GitHub Pages a partir do branch `master`, com o domínio `diegodev.dev.br` definido no `CNAME`. **Merge em `master` coloca no ar**: trabalhe em branch, abra PR e só faça merge quando o Diego autorizar explicitamente.

Todo o conteúdo é em pt-BR.

## Rodando localmente

As páginas usam links relativos de pasta (`consorcio/`, `../`, `../style.css`), que não funcionam abrindo o arquivo direto (`file://`). Sirva a raiz com qualquer servidor estático, por exemplo `npx serve .`, e abra `/`, `/consorcio/` e `/ingles/`.

Não há suíte de testes. A verificação é visual e funcional no navegador (1280, 768 e 375 px de largura): console sem erros, sem rolagem horizontal, formulário abrindo o WhatsApp com a mensagem certa. Nesta máquina, o `playwright-core` está em `D:\motrinpipes\site\node_modules`; use `chromium.launch({ channel: 'chrome' })`. Em prints de página inteira, adicione a classe `visible` aos elementos `.reveal` (senão ficam invisíveis) e lembre que as imagens têm `loading="lazy"`.

## Estrutura

| Página | Arquivo | URL |
|---|---|---|
| Portfólio (foco em vaga de desenvolvedor) | `index.html` | `/` |
| Serviços, preços, dúvidas e formulário | `servicos.html` | `/servicos.html` |
| Consórcio | `consorcio/index.html` | `/consorcio/` |
| Curso de inglês | `ingles/index.html` | `/ingles/` |

`contato.html` só redireciona para `index.html#contato`. O `index.html` manda os links antigos `/#precos`, `/#servicos` e `/#faq` para `servicos.html`.

Consórcio e inglês saíram do menu e da home em 17/12/2026 (decisão do Diego): continuam no ar pelo endereço, com a barra `.areas-bar` entre elas.

Cada página é um HTML completo, sem includes: `<head>` (GA4 com Consent Mode, Open Graph, JSON-LD), cabeçalho, rodapé, botão do WhatsApp e banner LGPD estão **duplicados**. Mudança num desses blocos precisa ser repetida. O mesmo vale para o número de WhatsApp (`wa.me/553384251297`).

**Projeto novo no portfólio:** copie um `<article class="projeto">`, ponha o print de 960x600 em `imagem/projetos/` e só afirme o que o projeto tem de verdade.

O currículo fica em `curriculo/Diego-Batista-Curriculo.pdf` e é público: ao atualizar o PDF original, copie de novo.

## CSS em camadas (a ordem dos `<link>` importa)

1. `style.css`: base e o visual antigo (vidro, neon, aurora).
2. `tema-noite.css`: sobrescreve os tokens de `:root` e o visual (preto liso, vermelho e azul da logo, sem brilho) e esconde aurora, feixes e brilho do cursor. Tirar esse `<link>` volta o visual antigo. Não deve mudar conteúdo.
3. `atividades.css`: componentes de consórcio e inglês (`.areas-bar`, `.steps-grid`/`.step-card`, `.card-icon`, `.aviso-legal`) e o rodapé (`.footer-linha`), usado em todas.
4. `portfolio.css`: só na home (`.inicio-grade`, `.projeto`, `.formacao`, `.grupos`).

Componentes novos devem usar as variáveis de `:root` (`--surface`, `--line`, `--radius`, `--primary`, `--red`, `--red-text`, `--muted`) e o estilo liso do tema noite.

## script.js (compartilhado pelas páginas)

Cada `init*` verifica se o elemento existe antes de agir, então o mesmo arquivo roda em todas as páginas. Pontos que atravessam vários arquivos:

- **Formulário de lead** (`#leadForm`, em `servicos.html`, `consorcio/` e `ingles/`): os campos `#nome` e `#telefone` são obrigatórios, e o telefone precisa de pelo menos 10 dígitos (com DDD). O comportamento por página vem de atributos no `<form>`: `data-area` (padrão "Desenvolvimento"), `data-wa-intro`, `data-wa-outro` e `data-success-text`. A mensagem do WhatsApp e o e-mail são montados com todos os campos que têm `name`, na ordem do HTML, usando `data-label` ou o texto do `<label for>`. Ao enviar, abre o WhatsApp com `window.open` e manda uma cópia por e-mail via FormSubmit (`sendLeadByEmail`). Ao testar, intercepte `formsubmit.co` para não mandar lead falso para o e-mail do Diego.
- **Rastreamento**: todo elemento com `data-track` gera `cta_click` no GA4, e todo link `wa.me` gera `whatsapp_click`. Use `data-track` com prefixo da página (`consorcio-...`, `ingles-...`) nos CTAs novos.
- **LGPD/GA4**: o consentimento começa negado e só é liberado quando o visitante aceita o banner (`localStorage.lgpd_accepted`).
- **Scroll-spy**: marca como ativos os links `#âncora` do `.desktop-nav` conforme as `section[id]` dentro de `<main>`.

## SEO

- Cada página tem `canonical` próprio e JSON-LD no `<head>`. O JSON-LD `FAQPage` repete o texto das perguntas visíveis: ao editar o FAQ, edite os dois.
- Página nova precisa entrar no `sitemap.xml` (atualize `lastmod`). Depois do merge, o sitemap é reenviado no Google Search Console.
- O `og:image` da home é `imagem/og-portfolio.jpg` e o de `servicos.html` é `imagem/og-cover.jpg` (1200x630, JPG porque WhatsApp e Facebook não mostram SVG na prévia), sem preços nem números, para a prévia não ficar velha (o WhatsApp guarda a imagem em cache). Ao mudar o texto da arte, gere o JPG com outro nome e mantenha abaixo de 300 KB. Consórcio e inglês usam `logo-diegodev-512.png`.

## Regras de conteúdo do Diego

- **Nunca use travessões** ("—" ou "–") em textos, `alt`, comentários ou README, nem traços decorativos no design (barrinhas antes de rótulos, sublinhado no menu). Use vírgula, dois pontos, ponto, "|" ou "a" ("5 a 10 dias").
- Nada com cara de feito por IA: sem brilho neon, gradientes chamativos, 3D ou emoji em cada linha. Use fotos e prints reais.
- **Consórcio**: o Diego atende pela Unicon, que vende planos das administradoras Servopa e Bradesco (Bradesco Consórcios). Cite as três só pelo nome, em texto, sem logos (não há autorização de uso de marca). Não cite taxas nem prometa data de contemplação sem ele passar os dados.
- **Inglês**: não cite a marca do curso até ele confirmar que pode.
- Os arquivos não rastreados `imagem/prova social *.png` ficam fora dos commits de propósito.
