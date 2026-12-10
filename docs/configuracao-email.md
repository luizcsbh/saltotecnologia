# Envio do formulário de contato

O site é estático: não há servidor próprio. O formulário da home (`index.html`, `#contato`)
envia as mensagens pelo **FormSubmit** (<https://formsubmit.co>), um serviço gratuito que
repassa os dados por e-mail para `contato@saltotecnologia.com.br`.

## Como funciona

- O `action` do formulário é `https://formsubmit.co/contato@saltotecnologia.com.br`.
- Com JavaScript (caso normal), `assets/js/script.js` envia para o mesmo endereço com `/ajax/`
  (`https://formsubmit.co/ajax/...`). O visitante não sai da página e vê a mensagem de sucesso
  ou de erro abaixo do botão.
- Sem JavaScript, o navegador envia o formulário normalmente; o FormSubmit pode mostrar um
  captcha e depois volta para `https://saltotecnologia.com.br/#contato` (campo `_next`).

Campos de controle (ocultos) usados pelo FormSubmit:

| Campo | Para que serve |
|---|---|
| `_subject` | Assunto do e-mail recebido. |
| `_template` | `table`: os dados chegam organizados em tabela. |
| `_next` | Página para onde o visitante volta no envio sem JavaScript. |
| `_honey` | Armadilha contra robôs: campo escondido; se vier preenchido, o envio é descartado. |

O campo `email` vira automaticamente o "Responder para" do e-mail recebido: basta clicar em
**Responder** para falar com o visitante.

## Ativação (uma vez só)

1. Publique o site e envie uma mensagem de teste pelo formulário.
2. O FormSubmit manda para `contato@saltotecnologia.com.br` um e-mail com o botão
   **Activate Form**. Clique nele. Até a ativação, o formulário mostra a mensagem de erro e
   nada é entregue.
3. Envie outra mensagem de teste e confira se chegou.

Opcional: depois de ativar, o FormSubmit informa um endereço alternativo (uma sequência
aleatória) que pode substituir o e-mail no `action` do formulário, para não deixar
`contato@saltotecnologia.com.br` visível no código da página.

## Observações

- Os dados digitados pelo visitante passam pelo FormSubmit antes de chegar ao e-mail da empresa.
- Se as mensagens pararem de chegar, confira a caixa de spam e o status do serviço em
  <https://formsubmit.co>.

## Publicação

O site é publicado como um Worker da Cloudflare só com arquivos estáticos (`wrangler.toml`).
Tudo na raiz é publicado, exceto o que está em `.assetsignore` (por exemplo, `docs/`).

```
npx wrangler deploy
```

## Teste local

Abra o site por um servidor local (por exemplo, o WAMP em `http://localhost/saltotecnologia/`)
ou com `npx wrangler dev`. O envio funciona também localmente, porque vai direto para o
FormSubmit; antes da ativação, a resposta é a mensagem de erro.
