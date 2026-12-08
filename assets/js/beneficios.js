const faixa = document.querySelector(".benefits .track");
const grupo = faixa.querySelector(".group");
const velocidade = 70; // Pixels por segundo.
let largura = grupo.getBoundingClientRect().width;
let deslocamento = 0;
let anterior;

function medirGrupo() {
  largura = grupo.getBoundingClientRect().width;
}

function moverFaixa(agora) {
  if (anterior !== undefined && largura > 0) {
    const segundos = Math.min(agora - anterior, 100) / 1000;
    deslocamento = (deslocamento + segundos * velocidade) % largura;
    faixa.style.transform = `translateX(-${deslocamento}px)`;
  }
  anterior = agora;
  requestAnimationFrame(moverFaixa);
}

if ("ResizeObserver" in window) {
  new ResizeObserver(medirGrupo).observe(grupo);
} else {
  window.addEventListener("resize", medirGrupo);
}
requestAnimationFrame(moverFaixa);
