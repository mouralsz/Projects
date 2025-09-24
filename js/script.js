const contador = document.getElementById("contador");
const dataEvento = new Date("June 28, 2025 18:00:00").getTime();
function atualizarContador() {
  const agora = new Date().getTime();
  const distancia = dataEvento - agora;
  const dias = Math.floor(distancia / (1000 * 60 * 60 * 24));
  const horas = Math.floor((distancia % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutos = Math.floor((distancia % (1000 * 60 * 60)) / (1000 * 60));
  const segundos = Math.floor((distancia % (1000 * 60)) / 1000);
  const frases = ["Segura o código, cumpadi!", "O bug tá fugindo, sô!", "Faltando pouco pra mió festa!", "A sanfona já tá afinada!"];
  const fraseAleatoria = frases[Math.floor(Math.random() * frases.length)];
  contador.innerHTML = `${dias} dias ${horas}h ${minutos}m ${segundos}s <br><span>${fraseAleatoria}</span>`;
  if (distancia < 0) {contador.innerHTML = "A festa começou, bora pro arrasta-pé!";}
}
setInterval(atualizarContador, 1000);


const inputNivel = document.getElementById("nivel");
const espigas = document.getElementById("espigas");

inputNivel.addEventListener("input", () => {
  const valor = parseInt(inputNivel.value);
  if (valor >= 1 && valor <= 5) {
    espigas.textContent = "🌽".repeat(valor);
  } else {
    espigas.textContent = "";
  }
});


const form = document.getElementById("form-voluntario");
const mensagem = document.getElementById("mensagem");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const nome = document.getElementById("nome").value;
  mensagem.classList.remove("d-none");
  mensagem.classList.add("alert-success");
  mensagem.innerHTML = `Anarriê, <strong>${nome}</strong>! Sua ajuda será arretada!`;

  form.reset();
  espigas.textContent = "";
});