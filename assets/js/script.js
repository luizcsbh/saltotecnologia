// Manifesto do app: só por http(s). Abrindo o arquivo direto (file://), o navegador
// bloqueia o pedido e mostraria erro no console.
if (location.protocol !== "file:" && document.currentScript) {
  const manifest = document.createElement("link");
  manifest.rel = "manifest";
  manifest.href = new URL("../../site.webmanifest", document.currentScript.src).href;
  document.head.append(manifest);
}

// Ao abrir os arquivos direto do disco (file://), links para pastas ("blog/") mostrariam
// a listagem da pasta. Nesse caso, aponta-os para o index.html. No servidor nada muda.
if (location.protocol === "file:") {
  document.querySelectorAll("a[href]").forEach((link) => {
    const url = new URL(link.getAttribute("href"), location.href);
    if (url.protocol === "file:" && url.pathname.endsWith("/")) {
      url.pathname += "index.html";
      link.href = url.href;
    }
  });
}

// Ao chegar de outra página com âncora (ex.: /#contato), a rolagem suave do CSS é
// interrompida durante o carregamento. Depois do load, pula direto para a seção.
if (location.hash) {
  window.addEventListener("load", () => {
    const target = document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if (!target) return;
    const root = document.documentElement;
    root.style.scrollBehavior = "auto";
    target.scrollIntoView({ block: "start" });
    root.style.scrollBehavior = "";
  });
}

const menuButton = document.querySelector(".menu-button");
const nav = document.querySelector(".nav");

menuButton?.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
  menuButton.setAttribute("aria-label", isOpen ? "Fechar menu" : "Abrir menu");
});

nav?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuButton?.setAttribute("aria-expanded", "false");
    menuButton?.setAttribute("aria-label", "Abrir menu");
  });
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));

const form = document.querySelector(".contact-form");
form?.addEventListener("submit", async (event) => {
  event.preventDefault();
  const status = form.querySelector(".form-status");
  const submitButton = form.querySelector('button[type="submit"]');

  if (!form.checkValidity()) {
    status.textContent = "Preencha os campos obrigatórios e confirme o consentimento.";
    status.dataset.state = "error";
    form.reportValidity();
    return;
  }

  submitButton.disabled = true;
  status.textContent = "Enviando sua mensagem...";
  status.dataset.state = "pending";

  try {
    // FormSubmit: o mesmo endereço do action, com /ajax/, responde em JSON sem sair da página.
    const ajaxUrl = form.action.replace("formsubmit.co/", "formsubmit.co/ajax/");
    const response = await fetch(ajaxUrl, {
      method: "POST",
      body: new FormData(form),
      headers: { Accept: "application/json" },
    });
    const result = await response.json().catch(() => ({}));

    if (!response.ok || String(result.success) !== "true") {
      status.textContent = "Não foi possível enviar sua mensagem. Tente novamente ou escreva para contato@saltotecnologia.com.br.";
      status.dataset.state = "error";
      return;
    }

    form.reset();
    status.textContent = "Mensagem enviada. Obrigado pelo contato!";
    status.dataset.state = "success";
  } catch (error) {
    console.error("Falha ao enviar o formulário de contato.", error);
    status.textContent = "Não foi possível enviar sua mensagem agora. Tente novamente mais tarde.";
    status.dataset.state = "error";
  } finally {
    submitButton.disabled = false;
  }
});

document.getElementById("year").textContent = new Date().getFullYear();
