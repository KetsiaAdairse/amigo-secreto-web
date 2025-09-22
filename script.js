// Função para embaralhar usando Fisher-Yates
function embaralhar(array) {
  let copia = [...array];
  for (let i = copia.length - 1; i > 0; i--) {
    let j = Math.floor(Math.random() * (i + 1));
    [copia[i], copia[j]] = [copia[j], copia[i]];
  }
  return copia;
}

function sortear() {
  let input = document.getElementById("participantes").value.trim();
  if (!input) {
    alert("Por favor, insira pelo menos dois nomes!");
    return;
  }

  let participantes = input.split("\n").map(nome => nome.trim()).filter(n => n);

  if (participantes.length < 2) {
    alert("É necessário pelo menos 2 participantes!");
    return;
  }

  let sorteio = {};
  let embaralhados = embaralhar(participantes);

  for (let i = 0; i < participantes.length; i++) {
    let amigo = embaralhados[(i + 1) % participantes.length];
    sorteio[participantes[i]] = amigo;
  }

  let resultadoEl = document.getElementById("resultado");
  resultadoEl.innerHTML = "";

  for (let pessoa in sorteio) {
    let li = document.createElement("li");
    li.textContent = `${pessoa} ➝ ${sorteio[pessoa]}`;
    resultadoEl.appendChild(li);
  }
}