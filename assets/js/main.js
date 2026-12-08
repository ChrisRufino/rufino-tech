const form = document.querySelector("#orcamento");
const service = document.querySelector("#servico");
const message = document.querySelector("#mensagem");
const status = document.querySelector("#status");
document.querySelectorAll("[data-plan]").forEach((link) => {
  link.addEventListener("click", () => {
    service.value = link.dataset.plan;
    service.focus({ preventScroll: true });
  });
});
form.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = document.querySelector("#nome").value.trim();
  const project = document.querySelector("#projeto").value.trim();
  if (!name) {
    status.textContent = "Digite seu nome para preparar a mensagem.";
    document.querySelector("#nome").focus();
    return;
  }
  message.value =
    "Olá, Rufino Tech! Meu nome é " +
    name +
    ". Gostaria de solicitar um orçamento para " +
    service.value +
    "." +
    (project ? "\n\nSobre o projeto: " + project : "");
  document.querySelector("#resultado").hidden = false;
  document.querySelector("#enviar").href =
    "https://wa.me/5522992687093?text=" +
    encodeURIComponent(message.value);
  status.textContent = "Mensagem pronta para enviar.";
  message.focus();
});
document.querySelector("#copiar").addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(message.value);
    status.textContent = "Mensagem copiada.";
  } catch {
    message.focus();
    message.select();
    status.textContent =
      "Selecione a opção de copiar no seu dispositivo.";
  }
});

const plansSection = document.getElementById("planos");
if ("ResizeObserver" in window) {
  const sectionSizer = new ResizeObserver(() => {
    const height = plansSection.getBoundingClientRect().height;
    document.documentElement.style.setProperty("--altura-planos", height + "px");
  });
  sectionSizer.observe(plansSection);
}

const cabecalho = document.querySelector(".top");
function atualizarAlturaCabecalho() {
  document.documentElement.style.setProperty(
    "--altura-cabecalho",
    cabecalho.getBoundingClientRect().height + "px"
  );
}
atualizarAlturaCabecalho();
if ("ResizeObserver" in window) {
  new ResizeObserver(atualizarAlturaCabecalho).observe(cabecalho);
}
