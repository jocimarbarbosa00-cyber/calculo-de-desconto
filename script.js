function verificarDesconto()
{
    let valor = document.getElementById ("valor").value;
    let porcentagem = document.getElementById ("porcentagem").value;
    let resultado = (valor * porcentagem) / 100;
    let valorFinal = valor - resultado;
     document.getElementById("resultado").innerHTML = "Desconto de: " + resultado;
    document.getElementById("valorFinal").innerHTML = "Valor Final: " + valorFinal;
}