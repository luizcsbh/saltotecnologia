const RECIPIENT = "contato@saltotecnologia.com.br";
const MAX_BODY_BYTES = 12000;

const allowedServices = new Set([
  "Consultoria em Tecnologia",
  "Desenvolvimento de Software Sob Medida",
  "Sustentação de Sistemas Legados",
  "Modernização Tecnológica",
  "APIs e Integrações",
]);

function respond(status, message) {
  return Response.json(
    { message },
    {
      status,
      headers: { "Cache-Control": "no-store" },
    },
  );
}

async function readFormBody(request) {
  const reader = request.body?.getReader();
  if (!reader) {
    throw new Error("Missing request body");
  }

  const chunks = [];
  let totalBytes = 0;

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;

    totalBytes += value.byteLength;
    if (totalBytes > MAX_BODY_BYTES) {
      await reader.cancel();
      throw new RangeError("Request body is too large");
    }

    chunks.push(value);
  }

  const body = new Uint8Array(totalBytes);
  let offset = 0;
  for (const chunk of chunks) {
    body.set(chunk, offset);
    offset += chunk.byteLength;
  }

  return new URLSearchParams(new TextDecoder().decode(body));
}

export async function onRequestPost({ request, env }) {
  const requestUrl = new URL(request.url);
  if (request.headers.get("Origin") !== requestUrl.origin) {
    return respond(403, "Origem da solicitação não permitida.");
  }

  const contentType = request.headers.get("Content-Type") || "";
  if (!contentType.toLowerCase().startsWith("application/x-www-form-urlencoded")) {
    return respond(415, "Formato de solicitação não suportado.");
  }

  const contentLength = Number(request.headers.get("Content-Length"));
  if (Number.isFinite(contentLength) && contentLength > MAX_BODY_BYTES) {
    return respond(413, "O formulário excede o tamanho permitido.");
  }

  let fields;
  try {
    fields = await readFormBody(request);
  } catch (error) {
    if (error instanceof RangeError) {
      return respond(413, "O formulário excede o tamanho permitido.");
    }
    return respond(400, "Não foi possível ler os dados enviados.");
  }

  if (fields.get("website")) {
    return respond(200, "Mensagem enviada. Obrigado pelo contato!");
  }

  for (const field of ["name", "company", "email", "phone", "service", "message", "consent"]) {
    if (fields.getAll(field).length > 1) {
      return respond(400, "Verifique os dados enviados e tente novamente.");
    }
  }

  const name = (fields.get("name") || "").trim();
  const company = (fields.get("company") || "").trim();
  const email = (fields.get("email") || "").trim();
  const phone = (fields.get("phone") || "").trim();
  const service = (fields.get("service") || "").trim();
  const message = (fields.get("message") || "").trim();

  if (
    !name ||
    !email ||
    !service ||
    !message ||
    fields.get("consent") !== "on"
  ) {
    return respond(400, "Preencha os campos obrigatórios e confirme o consentimento.");
  }

  if (
    name.length > 120 ||
    company.length > 120 ||
    email.length > 254 ||
    phone.length > 50 ||
    message.length > 5000
  ) {
    return respond(400, "Uma das respostas excede o limite permitido.");
  }

  if (
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    /[\r\n]/.test(email)
  ) {
    return respond(400, "Informe um endereço de e-mail válido.");
  }

  if (!allowedServices.has(service)) {
    return respond(400, "Selecione uma opção válida para o tipo de serviço.");
  }

  if (!env.EMAIL || !env.CF_EMAIL_FROM) {
    console.error("Email sending configuration is missing.");
    return respond(503, "O envio de mensagens não está disponível no momento.");
  }

  const text = [
    "Nova solicitação pelo formulário do site",
    "",
    `Nome: ${name}`,
    `Empresa: ${company || "Não informada"}`,
    `E-mail: ${email}`,
    `Telefone: ${phone || "Não informado"}`,
    `Serviço: ${service}`,
    "",
    "Mensagem:",
    message,
  ].join("\n");

  try {
    await env.EMAIL.send({
      to: RECIPIENT,
      from: env.CF_EMAIL_FROM,
      replyTo: email,
      subject: "Nova solicitação de contato pelo site",
      text,
    });
  } catch (error) {
    console.error("Email sending failed.", error?.code || error?.name, error?.message);
    return respond(503, "Não foi possível enviar sua mensagem agora. Tente novamente mais tarde.");
  }

  return respond(200, "Mensagem enviada. Obrigado pelo contato!");
}
