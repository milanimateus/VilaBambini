# Documento de Requisitos e Plano de Implementação — Vila Bambini

> **Repositório:** `VilaBambini` (`github.com/milanimateus/VilaBambini`)  
> **Projeto:** Landing page institucional da **Vila Bambini | Brinquedos** (Uberlândia - MG)  
> **Stack:** React 19 + Vite 8 + TypeScript + Tailwind CSS

---

## 1. Visão Geral e Objetivos

- **Contexto:** Landing page institucional e afetiva para a **Vila Bambini**, loja física familiar de brinquedos recém-inaugurada em Uberlândia - MG.
- **Principal canal de acesso:** Link na bio do Instagram (`@vilabambini.udi`). O site deve carregar rapidamente e oferecer excelente usabilidade no navegador interno (webview) do Instagram, seguindo abordagem rigorosamente **mobile-first**, mas com layout espaçoso e bem aproveitado no **desktop**.
- **Objetivos principais de conversão:**
  1. Encantar o visitante apresentando a curadoria afetiva da loja, o ambiente físico, a família proprietária e avaliações reais.
  2. Facilitar a abertura de conversa no **WhatsApp** com mensagem pré-preenchida.
  3. Facilitar o trajeto até a loja física via **Google Maps** e **Waze**.
- **Fora de escopo (nesta fase):** E-commerce, carrinho de compras, checkout, autenticação de usuários ou exibição de preços/estoque.

---

## 2. Dados da Marca e Itens Pendentes (`TODO`)

### 2.1 Dados Confirmados
- **Nome:** Vila Bambini | Brinquedos
- **Slogan oficial:** *"Onde a infância encontra a imaginação"*
- **Frase de apoio:** *"A loja de brinquedos mais charmosa de Uberlândia"*
- **Instagram:** `@vilabambini.udi` — `https://www.instagram.com/vilabambini.udi/`
- **Endereço completo:** Avenida Landscape, 2115 – Piso Térreo, Loja 4 (Pátio Landscape), Uberlândia - MG, CEP 38411-694
- **Horário padrão de funcionamento:**
  - Segunda a sexta: `10h às 19h`
  - Sábado: `10h às 17h`
- **Aviso obrigatório sobre feriados:**
  > *"Em feriados e datas especiais, o horário de funcionamento pode sofrer alterações. Confirme pelo WhatsApp ou em nosso Instagram."*

### 2.2 Pendências Centralizadas (`TODO` em `src/data/storeData.ts`)
Todos os dados temporários ficarão marcados com `// TODO:` em um único arquivo para atualização rápida antes do lançamento:

| Chave / Item | Valor Temporário (Placeholder) | Ação Pendente |
| :--- | :--- | :--- |
| `whatsappNumber` | `5534999999999` | Substituir pelo número real com DDI + DDD |
| `whatsappDefaultMessage` | `"Olá! Vim pelo site da Vila Bambini e gostaria de mais informações."` | Revisar texto final se desejado |
| `googleReviewUrl` | URL placeholder do Google | Inserir link direto de avaliação da loja no Google |
| `familyStory` | Texto afetivo provisório (3–5 linhas) e assinatura | Revisar com a história real da família |
| `highlights` / `categories` | 4 diferenciais base + 4 a 6 categorias iniciais | Ajustar lista final de categorias da loja |
| Fotos reais | Placeholders estilizados na paleta da marca | Trocar por fotos reais (Hero, Galeria, Categorias, Família e Clientes) em `public/images/` |
| `logoTransparent` | `public/images/logo.jpg` (fundo branco) | Substituir por versão PNG/SVG com fundo transparente quando disponível |
| `ogImage` | Imagem local / placeholder | Gerar imagem `1200x630` e configurar URL absoluta em `og:image` após definir domínio de produção |
| `reviews` | Depoimentos ilustrativos realistas | Substituir por depoimentos e fotos reais de clientes |

---

## 3. Identidade Visual e Direção de Arte

Baseada na análise de `public/images/logo.jpg` e nos prints de referência do Instagram (mantidos fora de `public/`, em `docs/refs/print1Insta.png` e `docs/refs/print2Insta.png`):

- **Atmosfera:** Lúdica, acolhedora, afetiva e sofisticada — inspiração europeia/Montessori, madeira, verde botânico, balcão sálvia, tijolinho suave e tons naturais.
- **O que evitar:** Cores neon, layouts infantis poluídos, fundo branco puro (`#FFFFFF`) na página inteira, sombras pesadas ou estética genérica de template corporativo.

### 3.1 Paleta de Cores (Design Tokens no Tailwind CSS)

| Token Tailwind | Hex | Uso Principal |
| :--- | :--- | :--- |
| `forest` | `#2E4A29` | Cor primária, títulos principais, **CTAs principais (WhatsApp com texto `#FAF9F5` — contraste WCAG AA)**, faixas de destaque, rodapé |
| `forest-dark` | `#233A1F` | Estado `:hover` / `:active` dos CTAs em Verde Floresta |
| `sage` | `#7D8C5C` | Cor secundária, detalhes, bordas suaves, badges, elementos botânicos |
| `cream` | `#FAF9F5` | Fundo principal da página (off-white quente) e texto claro sobre fundos escuros |
| `sand` | `#EFE3CE` | Seções alternadas, cards, faixa de diferenciais, alertas suaves |
| `caramel` | `#C6945E` | Estrelas de avaliação, badges, ícones, bordas e destaques afetivos *(nunca usar com texto branco; caso usado em botão, combinar obrigatoriamente com texto `#2E4A29`)* |
| `caramel-dark` | `#B07E49` | Estado `:hover` / acento escurecido para detalhes caramelo |
| `brown` | `#4A3728` | Texto corrido e descrições (leitura mais suave que preto puro) |

### 3.2 Tipografia (Google Fonts)
- **Títulos (`font-serif`):** `Fraunces` — serifada acolhedora e levemente lúdica, em harmonia direta com a tipografia da logo.
- **Corpo, botões e labels (`font-sans`):** `Nunito` — limpa, arredondada, amigável e excelente para leitura em telas mobile.
- **Detalhes afetivos (`font-script`):** `Dancing Script` — uso pontual e moderado (ex.: assinatura da família ou detalhe sutil).

### 3.3 Microdetalhes Visuais e Tratamento da Logo
- Cantos arredondados generosos em fotos, containers e cards (`rounded-2xl` / `rounded-3xl`).
- Divisores finos inspirados na logo (folhinhas e coração em verde floresta/sálvia).
- Ícones minimalistas de traço fino (SVGs leves ou `lucide-react`).
- Transições suaves (`transition-colors`, `transition-transform`), respeitando `prefers-reduced-motion`.
- **Tratamento da `logo.jpg` (fundo branco):**
  - Em fundos claros (como na Navbar em `#FAF9F5`), aplicar `mix-blend-multiply` na imagem para eliminar o retângulo branco e integrá-la naturalmente ao off-white quente.
  - No Rodapé em Verde Floresta (`#2E4A29`), usar assinatura tipográfica em `#FAF9F5` (ex.: `Vila Bambini` em `Fraunces` + `BRINQUEDOS`) **ou** a logo dentro de um container claro arredondado (`bg-cream rounded-2xl`), até termos uma versão PNG/SVG com fundo transparente.

---

## 4. Arquitetura Técnica e Estrutura de Pastas

```text
VilaBambini/
├── index.html                        # lang="pt-BR", Google Fonts, SEO, Open Graph, favicon
├── documento.md                      # Este documento de requisitos e plano por fases
├── package.json                      # React 19, Vite 8, TypeScript, Tailwind CSS
├── vite.config.ts                    # Plugin React + Tailwind CSS
├── docs/
│   └── refs/                         # Prints de referência do Instagram (fora de public/ para não irem ao deploy)
├── public/
│   └── images/
│       ├── logo.jpg                  # Logo oficial da Vila Bambini
│       └── ...                       # Fotos reais da loja, categorias, família e avaliações (e og-image 1200x630)
└── src/
    ├── main.tsx
    ├── App.tsx                       # Composição das seções, Navbar e Footer
    ├── index.css                     # @import "tailwindcss", @theme (tokens), scroll suave e base styles
    ├── types/
    │   └── store.ts                  # Interfaces TypeScript dos dados da loja
    ├── data/
    │   └── storeData.ts              # Fonte única de verdade (textos, links, horários, fotos, avaliações)
    ├── components/
    │   ├── Icons.tsx                 # Ícones SVG minimalistas (WhatsApp, Instagram, Maps, Waze, estrelas, etc.)
    │   ├── SectionHeader.tsx         # Cabeçalho padronizado (eyebrow, título serifado, divisor com folhinha/coração)
    │   └── Lightbox.tsx              # Modal acessível para ampliar fotos da galeria no desktop
    └── sections/
        ├── Navbar.tsx                # Barra fixa/sticky + menu mobile drawer
        ├── HeroSection.tsx           # Primeira tela (above the fold)
        ├── HighlightsBar.tsx         # Faixa Bege Areia com 4 diferenciais
        ├── StoreGallerySection.tsx   # #a-loja: texto afetivo + galeria responsiva
        ├── CategoriesSection.tsx     # #brinquedos: cards de categorias + CTA WhatsApp
        ├── FamilySection.tsx         # #a-familia: foto e história da família
        ├── ReviewsSection.tsx        # #avaliacoes: carrossel interativo de depoimentos
        ├── LocationSection.tsx       # #localizacao: endereço, horários, GPS e mapa incorporado
        └── Footer.tsx                # Rodapé Verde Floresta
```

### Regra de Manutenibilidade
Nenhum texto de negócio, número de telefone, link externo, horário, URL de imagem ou depoimento deve ficar hardcoded nos componentes. Tudo deve ser consumido a partir de `src/data/storeData.ts`.

---

## 5. Requisitos Funcionais (Seção por Seção)

### RF-01 — Navbar (`Navbar.tsx`)
- Fixa/sticky no topo (`sticky top-0 z-40`) com fundo translúcido em `#FAF9F5/95` e `backdrop-blur`.
- Logo (`logo.jpg`) renderizada com `mix-blend-multiply` para fusão suave com o fundo `#FAF9F5`.
- **Desktop:** Logo da Vila Bambini à esquerda; links âncora suaves (`A Loja`, `Brinquedos`, `A Família`, `Avaliações`, `Localização`); botão compacto de **WhatsApp** em Verde Floresta (`#2E4A29`) com texto `#FAF9F5`.
- **Mobile:** Apenas **Logo + botão hambúrguer** (alvo de toque mínimo `44x44px`, `aria-expanded`, `aria-controls`) para manter o topo limpo sem duplicar o botão de WhatsApp do Hero. Ao abrir o menu drawer, exibir os links âncora e o CTA de WhatsApp, **fechando automaticamente** ao clicar em qualquer link ou pressionar `Escape`.

### RF-02 — Hero (`HeroSection.tsx`)
- Badge sutil com localização: `Pátio Landscape • Uberlândia`.
- `<h1>` com o slogan oficial: *"Onde a infância encontra a imaginação"*.
- Subtítulo acolhedor apresentando a Vila Bambini e sua frase de apoio.
- Dois CTAs claros (com contraste WCAG AA):
  - **Primário (Verde Floresta `#2E4A29`, texto `#FAF9F5`, hover `#233A1F`):** *Falar no WhatsApp* (abre `wa.me` com mensagem pré-preenchida).
  - **Secundário (Contorno Verde Floresta ou Caramelo `#C6945E` com texto `#2E4A29`):** *Como chegar* (rolagem suave até `#localizacao`).
- Foto de destaque do interior da loja com moldura arredondada suave.
- **Responsividade:** 2 colunas no desktop (texto à esquerda, foto à direita); no mobile, empilhado e compacto (com padding natural, **sem `100vh`/`h-screen`**) para que o CTA principal apareça rapidamente sem rolagem excessiva.

### RF-03 — Faixa de Diferenciais (`HighlightsBar.tsx`)
- Fundo em Bege Areia (`#EFE3CE`).
- 4 itens com ícones minimalistas e textos curtos vindos de `storeData.ts`:
  1. Curadoria especial de brinquedos
  2. Embalagem pronta para presente
  3. Ajuda para escolher por idade
  4. Estacionamento no Pátio Landscape
- **Responsividade:** Grade `2x2` no mobile (`grid-cols-2`) e `4 colunas` no desktop (`lg:grid-cols-4`).

### RF-04 — Nossa Vila: Apresentação + Galeria (`#a-loja` / `StoreGallerySection.tsx`)
- Texto afetivo de 1 a 2 parágrafos descrevendo a experiência presencial de escolher um brinquedo com carinho.
- Galeria com 4 a 6 fotos do interior da loja:
  - **Desktop:** Mosaico harmonioso (foto principal em destaque maior + demais organizadas em grid), com clique para abrir em **Lightbox** acessível (fechamento via `ESC`, botão fechar ou clique fora, navegação entre fotos).
  - **Mobile:** Carrossel horizontal deslizável nativo (`overflow-x-auto snap-x snap-mandatory`) com indicadores discretos (dots).

### RF-05 — O que você encontra aqui (`#brinquedos` / `CategoriesSection.tsx`)
- 4 a 6 cards visuais apresentando as categorias da loja (ex.: *Primeira Infância*, *Educativos & Madeira*, *Pelúcias & Afetivos*, *Jogos & Criatividade*), cada um com imagem, título e breve descrição.
- Abaixo dos cards, chamada discreta: *"Procurando um brinquedo específico? Pergunte pelo WhatsApp"* com link direto para o WhatsApp (mensagem contextualizada).

### RF-06 — Quem faz a Vila Bambini — A Família (`#a-familia` / `FamilySection.tsx`)
- **Desktop:** Layout em 2 colunas (foto natural da família com moldura suave de um lado; título, história de 3 a 5 linhas e assinatura cursiva em `Dancing Script` do outro).
- **Mobile:** Foto acima e texto abaixo, mantendo leitura confortável.

### RF-07 — Quem já passou por aqui — Avaliações (`#avaliacoes` / `ReviewsSection.tsx`)
- **Carrossel interativo** de depoimentos:
  - Cada card contém: foto do cliente/experiência (`loading="lazy"`), **5 estrelas em `#C6945E`**, texto do depoimento e nome do cliente.
  - **Mobile:** Swipe/touch nativo com CSS `scroll-snap-type: x mandatory` + indicadores (dots) clicáveis abaixo sincronizados com o slide ativo.
  - **Desktop:** Exibição de múltiplos cards (2 a 3) + botões de navegação lateral (anterior/próximo) e suporte a setas do teclado (`ArrowLeft` / `ArrowRight`).
  - Sincronização do índice ativo via `IntersectionObserver` / posição de scroll.
  - Acessibilidade: `role="region"`, `aria-roledescription="carousel"`, labels claros em controles e estrelas.
- Abaixo do carrossel: convite discreto com link para deixar uma avaliação no Google (`googleReviewUrl`).

### RF-08 — Visite a Loja — Localização, Horários e Contato (`#localizacao` / `LocationSection.tsx`)
- **Layout responsivo com CSS Grid (Tailwind):**
  - **Mobile (`grid-cols-1`):** Bloco de informações e botões aparece primeiro; mapa incorporado vem logo abaixo com altura confortável (`h-[320px]`) e espaçamento lateral para não prender o gesto de rolagem.
  - **Desktop (`lg:grid-cols-12` ou `lg:grid-cols-2 items-stretch`):**
    - **Coluna esquerda:** Endereço completo no Pátio Landscape, bloco de horários padrão (Seg–Sex 10h–19h | Sáb 10h–17h), box/alerta suave com o aviso obrigatório sobre feriados e datas especiais, botão destacado **Falar no WhatsApp** (Verde Floresta `#2E4A29` com texto `#FAF9F5`) e dois botões utilitários de GPS (**Abrir no Google Maps** e **Abrir no Waze**).
    - **Coluna direita:** `iframe` gratuito padrão do Google Maps por endereço/query (`https://maps.google.com/maps?q=Avenida+Landscape,+2115,+Uberlandia+-+MG&z=16&output=embed`, **sem necessidade de Google Maps API Key**), preenchendo **100% da altura** da coluna (`h-full min-h-[440px]`), com `loading="lazy"` e `title` descritivo.

### RF-09 — Rodapé (`Footer.tsx`)
- Fundo Verde Floresta (`#2E4A29`), textos claros (`#FAF9F5` / `#EFE3CE`).
- Identidade da marca exibida via **assinatura tipográfica em `#FAF9F5`** (`Vila Bambini` em `Fraunces` + `BRINQUEDOS`) ou logo dentro de container claro arredondado (`bg-cream rounded-2xl`), até termos logo com fundo transparente.
- Link para `@vilabambini.udi`, atalho suave para voltar ao topo e copyright dinâmico.
- **Decisão de UX:** **Não** incluir botão flutuante de WhatsApp sobre a página, mantendo a navegação limpa e livre de poluição visual, especialmente no mobile.

---

## 6. Requisitos Não Funcionais

- **Performance:**
  - `loading="lazy"` em todas as imagens abaixo da dobra e no `iframe` do mapa.
  - Imagem principal do Hero com prioridade (`fetchPriority="high"` / sem lazy loading) para bom LCP.
  - Bundle enxuto e sem bibliotecas desnecessárias para abertura instantânea no navegador interno do Instagram.
- **Webview do Instagram e Mobile-First:**
  - **Não usar `100vh` / `h-screen`** no Hero (preferir padding vertical natural ou, se necessário, unidades dinâmicas `svh`/`dvh`) para evitar cortes e saltos de layout causados pela barra superior/inferior variável do navegador interno do Instagram.
  - Garantir **alvos de toque mínimos de `44x44px`** (`min-h-[44px] min-w-[44px]`) em todos os controles interativos (botões, links do menu, hambúrguer, setas e dots do carrossel, controles do lightbox).
- **SEO & Compartilhamento Social:**
  - `<html lang="pt-BR">`, `<title>` e `<meta name="description">` descritivos.
  - Tags Open Graph (`og:type`, `og:locale`, `og:title`, `og:description`, `og:image` em `1200x630` com URL absoluta na publicação) e `twitter:card` para prévia bonita ao compartilhar no WhatsApp e Instagram.
  - Favicon configurado a partir da identidade da marca.
  - Manter arquivos de referência/design (prints do Instagram) em `docs/refs/` (fora de `public/`), evitando que entrem no build/deploy final.
- **Navegação & UX:**
  - `scroll-behavior: smooth` global e `scroll-margin-top` nas seções ancoradas (`#a-loja`, `#brinquedos`, `#a-familia`, `#avaliacoes`, `#localizacao`) para compensar a altura da navbar sticky.
- **Acessibilidade:**
  - Contraste adequado (**WCAG AA**) em todos os textos e botões — incluindo CTAs principais em `#2E4A29` com texto `#FAF9F5` (nunca texto branco sobre `#C6945E`).
  - Estados de foco visíveis (`focus-visible:outline-2 focus-visible:outline-offset-2`).
  - Atributos `alt` descritivos nas imagens e hierarquia semântica de headings (`h1` -> `h2` -> `h3`).
- **Qualidade de Build:**
  - Verificação sem erros via `npm run lint` (`oxlint`) e `npm run build` (`tsc -b && vite build`) ao final de cada fase relevante.

---

## 7. Plano de Implementação em Fases e Histórico de Commits

Para manter um histórico limpo, legível e rastreável no GitHub, seguiremos o padrão **Conventional Commits** (`docs:`, `chore:`, `feat:`, `fix:`, `style:`, `content:`), já adotado no repositório.

### Fase 0 — Documentação e Organização de Assets
- **Escopo:** Adicionar este documento de requisitos (`documento.md`), mover os prints de referência do Instagram (`print1Insta.png`, `print2Insta.png`) de `public/images/` para `docs/refs/` (para não irem ao deploy final), manter apenas `public/images/logo.jpg` em `public/` e limpar ícones não usados do template padrão.
- **Critério de conclusão:** `documento.md` aprovado, prints fora de `public/` e repositório organizado para iniciar o setup.
- **Commits sugeridos:**
  - `docs: add project requirements and phased implementation plan`
  - `chore: organize brand assets and move Instagram references to docs/refs`

### Fase 1 — Configuração do Tailwind CSS, Design Tokens, Fontes e SEO
- **Escopo:**
  - Instalar e configurar Tailwind CSS no Vite (`tailwindcss` + `@tailwindcss/vite` ou configuração compatível com Vite 8).
  - Definir tokens da paleta da Vila Bambini, famílias tipográficas (`Fraunces`, `Nunito`, `Dancing Script`) e utilitários de scroll (`scroll-smooth`, `scroll-margin-top`, `scrollbar-hide`) em `src/index.css`.
  - Atualizar `index.html` com Google Fonts, meta tags de SEO, Open Graph (`pt-BR`) e favicon.
  - Remover arquivos obsoletos do template inicial (`src/App.css`, `src/styles/variables.css`, `src/assets/react.svg`, `vite.svg`, `hero.png` se não utilizados).
- **Critério de conclusão:** `npm run build` passa e tokens Tailwind funcionam corretamente.
- **Commit sugerido:** `chore: configure Tailwind CSS, brand design tokens, fonts and SEO metadata`

### Fase 2 — Modelagem de Tipos e Dados Centralizados (`storeData.ts`)
- **Escopo:**
  - Criar `src/types/store.ts` com todas as interfaces do domínio.
  - Criar `src/data/storeData.ts` concentrando textos, links (com helper `buildWhatsAppUrl`), horários, aviso de feriados, diferenciais, fotos da galeria, categorias, história da família, avaliações e marcações `TODO`.
  - Criar imagens placeholder elegantes/coerentes (ou estrutura pronta em `public/images/`) caso ainda não haja fotos reais de todas as seções.
- **Critério de conclusão:** Todos os dados tipados, sem erros no `tsc -b`.
- **Commit sugerido:** `feat: add centralized store data model and brand content configuration`

### Fase 3 — Componentes Base, Navbar, Hero e Faixa de Diferenciais
- **Escopo:**
  - Criar `src/components/Icons.tsx` (SVGs minimalistas) e `src/components/SectionHeader.tsx` (com divisor afetivo inspirado na logo).
  - Implementar `src/sections/Navbar.tsx` (sticky, links âncora, botão WhatsApp, drawer mobile acessível).
  - Implementar `src/sections/HeroSection.tsx` (above the fold mobile-first + 2 colunas desktop).
  - Implementar `src/sections/HighlightsBar.tsx` (faixa Bege Areia 2x2 mobile / 4 colunas desktop).
  - Integrar no `src/App.tsx`.
- **Critério de conclusão:** Navegação mobile/desktop funcional, Hero equilibrado acima da dobra e build limpo.
- **Commit sugerido:** `feat: implement navbar, hero section and highlights bar`

### Fase 4 — Nossa Vila (Galeria Responsiva + Lightbox) e Categorias de Brinquedos
- **Escopo:**
  - Criar `src/components/Lightbox.tsx` (modal acessível com fechamento por `ESC`, setas e clique no backdrop).
  - Implementar `src/sections/StoreGallerySection.tsx` (`#a-loja`: texto afetivo + mosaico desktop com lightbox + carrossel `scroll-snap` com dots no mobile).
  - Implementar `src/sections/CategoriesSection.tsx` (`#brinquedos`: grid de cards visuais + chamada discreta para WhatsApp).
- **Critério de conclusão:** Galeria fluida no touch (mobile), lightbox funcional no desktop e cards responsivos.
- **Commit sugerido:** `feat: implement store gallery with lightbox and toy categories section`

### Fase 5 — Seção A Família e Carrossel Interativo de Avaliações
- **Escopo:**
  - Implementar `src/sections/FamilySection.tsx` (`#a-familia`: 2 colunas no desktop, foto acima no mobile, assinatura cursiva).
  - Implementar `src/sections/ReviewsSection.tsx` (`#avaliacoes`: carrossel com `scroll-snap`, swipe nativo + dots no mobile, setas + navegação por teclado no desktop, 5 estrelas `#C6945E` e link para avaliação no Google).
- **Critério de conclusão:** Carrossel fluido em mobile e desktop, indicadores sincronizados e acessibilidade validada.
- **Commit sugerido:** `feat: implement family story section and interactive reviews carousel`

### Fase 6 — Seção de Localização Responsiva e Rodapé
- **Escopo:**
  - Implementar `src/sections/LocationSection.tsx` (`#localizacao`: 1 coluna empilhada no mobile com info primeiro e mapa abaixo; 2 colunas lado a lado no desktop com mapa gratuito por endereço/query preenchendo 100% da altura; alerta suave de feriados; botões WhatsApp em `#2E4A29`, Google Maps e Waze).
  - Implementar `src/sections/Footer.tsx` (Verde Floresta `#2E4A29`, assinatura tipográfica em `#FAF9F5` ou badge claro para a logo, `@vilabambini.udi`, voltar ao topo e copyright).
- **Critério de conclusão:** Todas as seções integradas no `App.tsx`, mapa `lazy` sem API key e sem travar rolagem mobile.
- **Commit sugerido:** `feat: implement responsive location section and footer`

### Fase 7 — Polimento Visual, Acessibilidade e Verificação Final
- **Escopo:**
  - Revisar responsividade em viewports mobile (`375px`), tablet (`768px`) e desktop (`1280px+`).
  - Conferir contraste, estados `focus-visible`, `alt` de imagens, `scroll-margin-top`, `loading="lazy"` e comportamento do menu/carrossel/lightbox.
  - Rodar `npm run lint` e `npm run build` garantindo zero erros ou warnings relevantes.
- **Critério de conclusão:** Projeto pronto para deploy (ex.: Vercel / Netlify / Cloudflare Pages).
- **Commit sugerido:** `chore: refine accessibility, responsive layout and production build`

### Fase 8 — Troca pelos Conteúdos Reais (Pós-aprovação do Cliente)
- **Escopo:**
  - Atualizar todos os `TODO`s em `src/data/storeData.ts` (WhatsApp real, link de avaliação Google, história da família, avaliações reais) e substituir as imagens placeholder pelas fotos definitivas em `public/images/`.
- **Commit sugerido:** `content: replace placeholders with real store photos, reviews and contact links`

---

## 8. Checklist Rápido Pré-Lançamento

- [ ] Número oficial do WhatsApp atualizado em `src/data/storeData.ts`
- [ ] Link real de avaliação no Google atualizado em `src/data/storeData.ts`
- [ ] Fotos reais otimizadas (WebP/JPG comprimido) inseridas em `public/images/`
- [ ] Prints de referência mantidos apenas em `docs/refs/` (confirmar que não estão em `public/` nem em `dist/`)
- [ ] Texto final da história da família e depoimentos reais revisados
- [ ] Versão da logo com fundo transparente (PNG/SVG) aplicada quando disponível
- [ ] Meta tag `og:image` atualizada para **URL absoluta** apontando para imagem **`1200x630`**
- [ ] Links de WhatsApp, Instagram, Google Maps e Waze testados em celular real (inclusive via webview do Instagram)
- [ ] Prévia Open Graph validada ao enviar o link no WhatsApp
