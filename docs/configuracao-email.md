# Configuração do envio de e-mail do formulário de contato

O formulário (`index.html`, `#contato`) envia um POST para `/api/contact`, tratado pela
Pages Function `functions/api/contact.js`. A função valida os dados e envia o e-mail para
`contato@saltotecnologia.com.br` pelo binding nativo do **Cloudflare Email Service**
(`env.EMAIL.send`). Não há token de API nem secrets para cadastrar.

## Configuração (`wrangler.toml`)

- `[[send_email]]` com `name = "EMAIL"`: libera o envio para a função. O destinatário fica
  restrito a `contato@saltotecnologia.com.br` (`allowed_destination_addresses`).
- `CF_EMAIL_FROM`: remetente, ex.: `site@saltotecnologia.com.br`. Precisa ser do domínio
  habilitado no Email Service.

Se o binding ou o remetente faltarem, a função responde 503 ("O envio de mensagens não está
disponível no momento"). Se o envio falhar (domínio não habilitado, limite atingido etc.), ela
responde 503 e registra o código do erro no log (`npx wrangler pages deployment tail`).

## Pré-requisitos no painel da Cloudflare

1. **DNS na Cloudflare** — o domínio `saltotecnologia.com.br` precisa usar o DNS da Cloudflare.
2. **Habilitar o domínio para envio** — *Compute > Email Service > Email Sending > Onboard Domain*.
   A Cloudflare cria os registros SPF/DKIM/MX em `cf-bounce.saltotecnologia.com.br` e um DMARC
   (`p=reject`) em `_dmarc` se ainda não existir. A propagação leva de 5 min a algumas horas.
3. **Destinatário** — no plano Workers Free só é possível enviar para endereços de destino
   verificados (verifique `contato@saltotecnologia.com.br` em *Email Routing > Destination addresses*).
   No plano Workers Paid há 3.000 envios/mês incluídos.

## Publicação

Publique só os arquivos do site (sem `docs/`), a partir de uma pasta com `index.html`, `assets/`,
`functions/`, `robots.txt`, `sitemap.xml`, `site.webmanifest`, `salto-logo-assinatura.png` e
`wrangler.toml`:

```
npx wrangler pages deploy
```

## Teste local

```
npx wrangler pages dev
```

Abra http://localhost:8788/#contato e envie o formulário. Localmente o envio é **simulado**:
nenhum e-mail sai, e o conteúdo aparece no terminal do wrangler (linha `send_email binding called`).
