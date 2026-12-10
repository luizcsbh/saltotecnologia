# Google Search Console e Perfil da Empresa no Google

Roteiro para cadastrar o site no Google Search Console e criar o Perfil da Empresa no Google
(antigo Google Meu Negócio). Os dois são gratuitos e feitos com uma conta Google da empresa.

> Use uma conta Google da empresa (não pessoal) e, depois, adicione pelo menos mais uma pessoa
> como proprietária nos dois serviços, para não perder o acesso se alguém sair.

---

## Antes de começar

1. **Publique a versão atual do site.** As páginas de serviço, o blog e o novo `sitemap.xml`
   precisam estar no ar em `https://saltotecnologia.com.br/` antes de enviar o sitemap.
   O Worker publica tudo o que está na raiz, exceto o que está em `.assetsignore`, então as
   pastas novas (`blog/`, `desenvolvimento-de-software-sob-medida/` etc.) entram automaticamente.
2. **Confira o endereço principal.** Abra `https://www.saltotecnologia.com.br/` e
   `http://saltotecnologia.com.br/`: os dois devem redirecionar para
   `https://saltotecnologia.com.br/`. Se o `www` não redirecionar, crie na Cloudflare uma regra de
   redirecionamento (*Rules > Redirect Rules*, modelo "Redirect from WWW to root").
3. **Teste rápido:** `https://saltotecnologia.com.br/sitemap.xml` e
   `https://saltotecnologia.com.br/robots.txt` devem abrir no navegador.

---

## Parte 1 — Google Search Console

### 1. Adicionar e verificar o domínio

1. Acesse <https://search.google.com/search-console> e entre com a conta Google da empresa.
2. Clique em **Adicionar propriedade** e escolha o tipo **Domínio** (à esquerda).
   Digite `saltotecnologia.com.br` (sem `https://` e sem `www`).
   *A propriedade de domínio cobre `www`, `http` e `https` de uma vez.*
3. O Google mostra um registro **TXT** (`google-site-verification=...`).
   - Se aparecer a opção de verificar automaticamente pela **Cloudflare**, use-a: você autoriza
     na Cloudflare e o registro é criado sozinho.
   - Caso contrário, copie o valor e, no painel da Cloudflare, vá em
     **saltotecnologia.com.br > DNS > Records > Add record**:
     - Type: `TXT`
     - Name: `@`
     - Content: o valor copiado (`google-site-verification=...`)
     - TTL: Auto
4. Volte ao Search Console e clique em **Verificar**. Se falhar, aguarde alguns minutos e tente
   de novo (a propagação do DNS pode levar até algumas horas).

> Não apague esse registro TXT depois: o Google confere periodicamente.

### 2. Enviar o sitemap

1. No menu à esquerda, **Indexação > Sitemaps**.
2. Em "Adicionar um novo sitemap", digite `sitemap.xml` e clique em **Enviar**.
3. O status deve ficar **Concluído**, com 10 páginas descobertas.

### 3. Pedir a indexação das páginas principais

Use **Inspeção de URL** (barra de busca no topo), cole cada endereço e clique em
**Solicitar indexação**. Há um limite diário; se aparecer o aviso, continue no dia seguinte.

1. `https://saltotecnologia.com.br/`
2. `https://saltotecnologia.com.br/desenvolvimento-de-software-sob-medida/`
3. `https://saltotecnologia.com.br/sustentacao-de-sistemas-legados/`
4. `https://saltotecnologia.com.br/modernizacao-de-sistemas/`
5. `https://saltotecnologia.com.br/consultoria-em-tecnologia/`
6. `https://saltotecnologia.com.br/apis-e-integracoes/`
7. `https://saltotecnologia.com.br/blog/`

Os artigos do blog são encontrados pelo sitemap e pelos links; não é preciso pedir um a um.

### 4. Acompanhar (a partir de 3–7 dias)

| Relatório | O que olhar |
|---|---|
| **Indexação > Páginas** | Quantas páginas estão indexadas e o motivo das que não estão. |
| **Desempenho** | Buscas que mostram o site, cliques, impressões e posição média. |
| **Experiência > Core Web Vitals** | Velocidade no celular e no computador (precisa de tráfego para aparecer). |
| **Melhorias** (Breadcrumbs etc.) | Erros nos dados estruturados das páginas. |

Sempre que publicar uma página ou artigo novo: inclua-o no `sitemap.xml` e peça a indexação
pela Inspeção de URL.

### 5. Opcional: Bing

Em <https://www.bing.com/webmasters> dá para **importar do Google Search Console** com um clique.
O Bing também alimenta outros buscadores e assistentes.

---

## Parte 2 — Perfil da Empresa no Google

O perfil faz a empresa aparecer no Google Maps e no bloco de empresas locais em buscas como
"empresa de software em Belo Horizonte".

### 1. Decidir antes

- **Endereço:** o site mostra apenas "Belo Horizonte — MG". Se a empresa **não recebe clientes**
  num endereço fixo, cadastre como **empresa de área de serviço**: o endereço é informado ao
  Google para verificação, mas não aparece publicamente.
- **Telefone:** o perfil pede um telefone. Use um número da empresa e coloque o mesmo número no
  site (rodapé e dados estruturados). Nome, cidade e telefone precisam ser **idênticos** no site,
  no perfil, no LinkedIn e em diretórios.
- **Horário de atendimento.**

### 2. Criar o perfil

1. Acesse <https://business.google.com> e clique em **Gerenciar agora**.
2. **Nome da empresa:** `Salto Tecnologia` (exatamente o nome usado no site; não acrescente
   palavras-chave, isso viola as regras e pode suspender o perfil).
3. **Categoria principal:** procure por *Empresa de software*. Se não aparecer com esse nome,
   escolha a mais próxima de "software company".
4. "Deseja adicionar um local que os clientes possam visitar?" → **Não**, se for área de serviço.
5. **Áreas de serviço:** Belo Horizonte, Contagem, Nova Lima, Betim e outras cidades atendidas
   (o Google aceita até 20). Para atendimento nacional, inclua também "Minas Gerais" e os estados
   mais relevantes.
6. **Contato:** telefone da empresa e site `https://saltotecnologia.com.br/`.
7. **Verificação:** o Google escolhe o método (vídeo, telefone, e-mail ou carta). Na verificação
   por vídeo, costuma ser pedido mostrar a cidade, algum elemento que identifique a empresa e um
   comprovante de que você gerencia o negócio. O perfil só aparece publicamente depois de
   verificado.

### 3. Completar o perfil (depois de verificado)

**Categorias adicionais** (escolha as que existirem com nomes parecidos): *Consultor de
informática*, *Serviço de suporte técnico de informática*.

**Descrição** (até 750 caracteres; sem links nem promoções):

> A Salto Tecnologia é uma empresa de engenharia de software de Belo Horizonte (MG) que conecta
> sistemas legados à inovação. Desenvolvemos software sob medida, sustentamos e modernizamos
> sistemas existentes, criamos APIs e integrações e oferecemos consultoria em tecnologia e
> arquitetura de software. Entendemos o negócio antes de recomendar a tecnologia e conduzimos a
> evolução de forma gradual e segura, sem interromper a operação. Atendemos organizações de Belo
> Horizonte e de todo o Brasil, com experiência em desafios dos setores de saúde, educação,
> logística, finanças e gestão pública.

**Serviços** (aba *Serviços*, cada um com uma descrição curta):

| Serviço | Descrição |
|---|---|
| Desenvolvimento de software sob medida | Sistemas web, aplicações internas e automações criados a partir dos processos reais da empresa. |
| Sustentação de sistemas legados | Correções, melhorias, atualizações e monitoramento de sistemas em produção, com documentação das regras de negócio. |
| Modernização de sistemas | Evolução gradual de sistemas antigos para tecnologias atuais, sem parar a operação. |
| Consultoria em tecnologia e arquitetura | Diagnóstico técnico, escolha de tecnologias e plano de evolução com visão de negócio. |
| APIs e integração de sistemas | Conexão entre ERPs, sistemas legados, parceiros e serviços externos, com segurança e rastreabilidade. |

**Fotos:** logotipo (quadrado, o `assets/images/icon-512x512.png` serve), uma capa horizontal
(`assets/images/og-image.png` serve) e, se possível, fotos reais da equipe e do ambiente de trabalho.

### 4. Manter o perfil ativo

- **Avaliações:** peça a clientes satisfeitos que avaliem a empresa (o perfil gera um link curto
  em *Pedir avaliações*). Responda a todas as avaliações, positivas e negativas.
- **Postagens:** publique uma atualização quando sair um artigo novo no blog, com o link para ele.
- **Perguntas e respostas:** responda rapidamente.

### 5. Ligar o perfil ao site

Depois de verificado, copie o link do perfil no Google Maps e inclua-o, junto com o LinkedIn e
outras redes, no campo `sameAs` dos dados estruturados da home (`index.html`), e adicione o
telefone no rodapé e no campo `telephone`. Isso reforça para o Google que o site e o perfil são
da mesma empresa.
