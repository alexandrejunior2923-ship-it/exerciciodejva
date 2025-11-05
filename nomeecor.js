
function mudarTexto() {
    document.getElementById("texto").innerText = "Barbosa";
  }
  
  function entrar() {
    let caixa = document.getElementById("caixa");
    caixa.style.backgroundColor = "purple";
    caixa.innerText = "o mouse esta entrando nesssa caixa"
  }
  
  function sair() {
    let caixa2 = document.getElementById("caixa");
    caixa2.style.backgroundColor = "lightgray";
    caixa2.innerText = "voltou para o original"
  }
  /*const input = document.getElementById("nome")
  function mostrarTexto(){
  }*/

  function mudarCor(){
    let corEscolhinda = document.getElementById("cor").value;
    document.body.style.backgroundColor = corEscolhinda

  }


  const input = document.getElementById("nome");
  const mostrar = document.getElementById("mostrar");

  input.addEventListener("input", function() {
    mostrar.textContent = input.value;
  });