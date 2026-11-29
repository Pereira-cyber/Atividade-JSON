/* JSON Parse */

let botaoParse = document.getElementById("botao-parse"); // Busca o botão de converter texto no HTML

botaoParse.addEventListener("click", function() // Identifica quando o botão é clicado //
             {
 // Pega o texto digitado pelo usuário no campo JSON
    let texto = document.getElementById("entrada-parse").value;
  // Busca o local onde o resultado será exibido
    let resultado = document.getElementById("resultado-parse");
    // Tenta executar a conversão do texto
    try {

        // Converte o texto JSON em um objeto JavaScript
        let objeto = JSON.parse(texto);
     // Converte o objeto em texto JSON organizado
        // e mostra o resultado na página
        resultado.textContent = JSON.stringify(objeto, null, 2);

    } catch (erro) {
  // Se o texto for inválido, mostra uma mensagem de erro
        resultado.textContent = "Erro: texto JSON inválido!";

    }

});


/* JSON Stringify */
// Busca o botão de gerar JSON no HTML
let botaoStringify = document.getElementById("botao-stringify");

// Identifica quando o botão é clicado
botaoStringify.addEventListener("click", function() {
// Pega o nome digitado pelo usuário
    let nome = document.getElementById("nome-pessoa").value;

    // Pega a idade digitada e transforma em número
    let idade = Number(document.getElementById("idade-pessoa").value);

    // Cria um objeto JavaScript com nome e idade
    let pessoa = {
        nome: nome,
        idade: idade
    };

    // Transforma o objeto em um texto no formato JSON
    let texto = JSON.stringify(pessoa, null, 2);

    // Exibe o texto JSON na página
    document.getElementById("resultado-stringify").textContent = texto;

});
