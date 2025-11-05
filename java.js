//FUNÇÕES

/*
alert()
prompt()
console.clear()
console.log()
confirm()
For()
while()
if()
else()

SINTAXE FINCÕES

function nomeDaFuncão(){
    // oque será feito
}

*/ 

// Função simples

function saudacao(){
    alert("seja bem-vindo ao meu site")
}

//FUNÇÃO COM PARAMETOS

function soma(valor1, valor2){
let resultado=  valor1 + valor2
return resultado //"para retornar algo dentro de uma função usamos return"

}
console.log(soma(230,325))
console.log(soma(30,85))
console.log(soma(5,84))
console.log(soma(84,65))



function mult(valor) {
    let resultados = valor * 2;
    return resultados;
  }
  console.log(mult(544));
  console.log(mult(54));
  console.log(mult(44));
  console.log(mult(84));

  function boasVindas() {
    let nome = prompt("Digite seu nome:");
    return `${nome}, seja bem-vindo ao sistema Kairos! É um prazer ter você conosco. O que podemos te ajudar hoje?`;
  }
  
  console.log(boasVindas());

function calcularDesconto(){

let preco = Number(prompt("Digite o preço do produto (em reais):"));
let desconto = Number(prompt("Digite o percentual de desconto desejado (%):"));
let valorFinal = preco - (preco * (desconto / 100));
return `O valor final com ${desconto}% de desconto é: R$ ${valorFinal}`;
  }
  console.log(calcularDesconto());
  
  