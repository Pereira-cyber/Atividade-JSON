/* JSON Parse */

let botaoParse = document.getElementById("botao-parse");

botaoParse.addEventListener("click", function() {

    let texto = document.getElementById("entrada-parse").value;

    let resultado = document.getElementById("resultado-parse");

    try {

        let objeto = JSON.parse(texto);

        resultado.textContent = JSON.stringify(objeto, null, 2);

    } catch (erro) {

        resultado.textContent = "Erro: texto JSON inválido!";

    }

});


/* JSON Stringify */

let botaoStringify = document.getElementById("botao-stringify");

botaoStringify.addEventListener("click", function() {

    let nome = document.getElementById("nome-pessoa").value;

    let idade = Number(document.getElementById("idade-pessoa").value);

    let pessoa = {
        nome: nome,
        idade: idade
    };

    let texto = JSON.stringify(pessoa, null, 2);

    document.getElementById("resultado-stringify").textContent = texto;

});