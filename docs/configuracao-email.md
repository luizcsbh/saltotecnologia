# Configuração do envio de e-mail do formulário de contato

O formulário (`index.html`, `#contato`) envia um POST para `/api/contact`, tratado pela
Pages Function `functions/api/contact.js`. A função valida os dados e envia o e-mail para
`contato@saltotecnologia.com.br` pela API REST do **Cloudflare Email Service** (Email Sending, beta):

```
POST https://api.cloudflare.com/client/v4/accounts/{account_id}/email/sending/send
```

## Variáveis

| Nome                  | Tipo     | Onde                                  | Valor                                                  |
|-----------------------|----------|---------------------------------------|--------------------------------------------------------|
| `CF_EMAIL_FROM`       | variável | `wrangler.toml` (`[vars]`)            | Remetente do domínio verificado, ex.: `site@saltotecnologia.com.br` |
| `CF_EMAIL_ACCOUNT_ID` | secret   | Pages > Settings > Variables and Secrets | ID da conta Cloudflare                              |
| `CF_EMAIL_API_TOKEN`  | secret   | Pages > Settings > Variables and Secrets | Token com a permissão **Email Sending: Edit**       |

Se alguma delas faltar, a função responde 503 ("O envio de mensagens não está disponível no momento").

## Passo a passo

1. **DNS na Cloudflare** — o domínio `saltotecnologia.com.br` precisa usar o DNS da Cloudflare.
2. **Habilitar o domínio para envio** — no painel: *Compute > Email Service > Email Sending > Onboard Domain*.
   A Cloudflare cria os registros SPF/DKIM/MX em `cf-bounce.saltotecnologia.com.br` e um DMARC
   (`p=reject`) em `_dmarc` se ainda não existir. A propagação leva de 5 min a algumas horas.
3. **Destinatário** — no plano Workers Free só é possível enviar para endereços de destino
   verificados (verifique `contato@saltotecnologia.com.br` em *Email Routing > Destination addresses*).
   No plano Workers Paid há 3.000 envios/mês incluídos.
4. **Token** — *My Profile > API Tokens > Create Token*, permissão de conta **Email Sending: Edit**,
   restrito à conta da Salto Tecnologia.
5. **Secrets no projeto Pages** (produção e preview):

   ```
   npx wrangler pages secret put CF_EMAIL_ACCOUNT_ID --project-name saltotecnologia
   npx wrangler pages secret put CF_EMAIL_API_TOKEN --project-name saltotecnologia
   ```

6. Fazer o deploy (push no GitHub conectado ao Pages ou `npx wrangler pages deploy`).

## Teste local

```
copy .dev.vars.example .dev.vars   # preencha com os valores reais
npx wrangler pages dev
```

Abra http://localhost:8788/#contato e envie o formulário. Com credenciais reais, o e-mail
**é enviado de verdade**. Sem `.dev.vars`, a função responde 503 após validar os campos.
