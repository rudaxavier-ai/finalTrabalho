"use strict";

/* ---------- Tema claro/escuro ---------- */
const raiz = document.documentElement;
const botaoTema = document.getElementById("btn-tema");
const CHAVE_TEMA = "verde-em-casa-tema";

function aplicarTema(tema) {
  raiz.dataset.tema = tema;
  botaoTema.setAttribute("aria-pressed", String(tema === "escuro"));
}

function temaSalvo() {
  try {
    return localStorage.getItem(CHAVE_TEMA);
  } catch (erro) {
    return null;
  }
}

const preferenciaDoSistema = window.matchMedia("(prefers-color-scheme: dark)").matches
  ? "escuro"
  : "claro";

aplicarTema(temaSalvo() || preferenciaDoSistema);

botaoTema.addEventListener("click", () => {
  const novoTema = raiz.dataset.tema === "escuro" ? "claro" : "escuro";
  aplicarTema(novoTema);
  try {
    localStorage.setItem(CHAVE_TEMA, novoTema);
  } catch (erro) {
    /* sem armazenamento: o tema vale só nesta visita */
  }
});

/* ---------- Carrossel ---------- */
const carrossel = document.querySelector(".carrossel");
const slides = document.querySelectorAll(".slide");
let slideAtual = 0;

function mostrarSlide(indice) {
  slideAtual = (indice + slides.length) % slides.length;
  slides.forEach((slide, n) => {
    slide.classList.toggle("ativo", n === slideAtual);
  });
}

carrossel.setAttribute("aria-live", "polite");
document.getElementById("anterior").addEventListener("click", () => mostrarSlide(slideAtual - 1));
document.getElementById("proximo").addEventListener("click", () => mostrarSlide(slideAtual + 1));

carrossel.addEventListener("keydown", (evento) => {
  if (evento.key === "ArrowLeft") mostrarSlide(slideAtual - 1);
  if (evento.key === "ArrowRight") mostrarSlide(slideAtual + 1);
});

/* ---------- Busca e filtro por luz ---------- */
const campoBusca = document.getElementById("busca");
const abas = document.querySelectorAll(".aba");
const cartoes = document.querySelectorAll("#plantas .cartao");
const aviso = document.getElementById("aviso");
let categoria = "todas";

// Tira acentos e maiúsculas para "manjericao" achar "Manjericão"
function normalizar(texto) {
  return texto
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

function filtrarPlantas() {
  const termo = normalizar(campoBusca.value);
  let visiveis = 0;

  cartoes.forEach((cartao) => {
    const nome = normalizar(cartao.querySelector("h3").textContent);
    const daCategoria = categoria === "todas" || cartao.dataset.luz === categoria;
    const mostrar = daCategoria && nome.includes(termo);
    cartao.hidden = !mostrar;
    if (mostrar) visiveis++;
  });

  if (visiveis === 0) {
    aviso.textContent = "Nenhuma planta encontrada. Tente outro nome ou outra categoria.";
  } else if (visiveis === 1) {
    aviso.textContent = "1 planta encontrada.";
  } else {
    aviso.textContent = visiveis + " plantas encontradas.";
  }
}

abas.forEach((aba) => {
  aba.setAttribute("aria-pressed", String(aba.classList.contains("ativa")));
  aba.addEventListener("click", () => {
    categoria = aba.dataset.cat;
    abas.forEach((outra) => {
      const ativa = outra === aba;
      outra.classList.toggle("ativa", ativa);
      outra.setAttribute("aria-pressed", String(ativa));
    });
    filtrarPlantas();
  });
});

campoBusca.addEventListener("input", filtrarPlantas);
filtrarPlantas();

/* ---------- Formulário de contato ---------- */
const formulario = document.getElementById("form-contato");
const resposta = document.getElementById("resposta");

formulario.addEventListener("submit", (evento) => {
  evento.preventDefault();

  // Os campos obrigatórios e o formato do e-mail já são validados pelo navegador.
  // Como o site não tem servidor, o envio é apenas simulado.
  const primeiroNome = formulario.elements.nome.value.trim().split(" ")[0];
  resposta.textContent = "Obrigado, " + primeiroNome + "! Recebemos sua mensagem e vamos responder por e-mail.";
  formulario.reset();
});