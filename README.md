# Diego Dev

![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)
![GitHub Pages](https://img.shields.io/badge/hosted-GitHub%20Pages-222?logo=github&logoColor=white)
![License](https://img.shields.io/badge/license-MIT-green)

Portfólio do Diego Batista Gomes, desenvolvedor full stack júnior, com uma página de serviços e preços.

- **Portfólio** (`/`): sistemas web, sites de clientes, formação, tecnologias, avaliações e currículo
- **Serviços** (`/servicos.html`): o que é oferecido, preços, dúvidas e formulário que abre o WhatsApp
- **Consórcio** (`/consorcio/`) e **Curso de inglês** (`/ingles/`): páginas próprias, fora do menu principal

## 🌐 Projeto Online

https://diegodev.dev.br

## Funcionalidades

- Cartões de projeto com print, tecnologias, link para o site no ar e para o código
- Currículo em PDF para baixar
- Formulário sem back-end próprio: monta a mensagem e abre o WhatsApp, com cópia por e-mail via FormSubmit
- Eventos de clique e envio no Google Analytics 4, com consentimento (LGPD)
- SEO: dados estruturados JSON-LD, Open Graph, `sitemap.xml` e `robots.txt`
- Acessibilidade: link para pular ao conteúdo, navegação por teclado e respeito a `prefers-reduced-motion`

## Tecnologias

- HTML5, CSS3 e JavaScript puro, sem framework ou etapa de build
- Google Analytics 4 (`gtag.js`) para métricas e eventos de conversão
- **Hospedagem**: GitHub Pages, com domínio próprio (`diegodev.dev.br`, configurado via `CNAME`)

## Estrutura do Projeto

```
├── index.html             # Portfólio
├── servicos.html          # Serviços, preços, dúvidas e formulário
├── consorcio/index.html   # Página de consórcio
├── ingles/index.html      # Página do curso de inglês
├── contato.html           # Redireciona para #contato
├── script.js              # Menu, eventos, dúvidas, formulário e LGPD (todas as páginas)
├── style.css              # Base
├── tema-noite.css         # Tema visual atual
├── atividades.css         # Barra das áreas (consórcio e inglês) e rodapé
├── portfolio.css          # Cartões de projeto e seções do portfólio
├── curriculo/             # PDF do currículo
├── imagem/                # Identidade visual, foto e prints (imagem/projetos)
├── sitemap.xml / robots.txt
└── CNAME                  # Domínio do GitHub Pages
```

## Rodando Localmente

Site 100% estático, sem dependências:

```bash
git clone https://github.com/Dieguin77/site-diego-dev.git
cd site-diego-dev
```

Sirva a pasta com um servidor estático, por exemplo `npx serve .` (os links entre pastas não funcionam abrindo o arquivo direto).

## Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para detalhes.

## Desenvolvedor

**Diego Batista Gomes Moraes**

GitHub: https://github.com/Dieguin77
