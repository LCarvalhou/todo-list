function adicionarTarefa() {
  const input = document.getElementById("inputTarefa");
  const texto = input.value;

  if (texto === "") {
    alert("Digite uma tarefa!");
    return;
  }

  const lista = document.getElementById("lista");

  const li = document.createElement("li");
  li.innerHTML = `
    ${texto} 
    <span class="remover" onclick="removerTarefa(this)">X</span>
  `;

  lista.appendChild(li);
  input.value = "";
}

function removerTarefa(elemento) {
  elemento.parentElement.remove();
}