function pesquisar() {
    // Obtém a seção HTML onde os resultados serão exibidos
    let section = document.getElementById("resultados-pesquisa");

    let campoPesquisa = document.getElementById("campo-pesquisa").value

    // se campoPesquisa for uma string sem nada
    if (!campoPesquisa) {
        section.innerHTML = "<p>Eu não pensei em algo assim</p>"
        return 
    }

    campoPesquisa = campoPesquisa.toLowerCase()

    // Inicializa uma string vazia para armazenar os resultados
    let resultados = "";
    let titulo = ""; 
    let descricao = "";
    let tags = "";

    // Itera sobre cada dado da lista de dados
    for (let dado of dados) {
        titulo = dado.titulo.toLowerCase()
        descricao = dado.descricao.toLowerCase()
        tags = dado.tags.toLowerCase()
        // se titulo includes campoPesquisa
        if (titulo.includes(campoPesquisa) || descricao.includes(campoPesquisa) || tags.includes(campoPesquisa)) {
            // cria um novo elemento
            resultados += `
            <div class="item-resultado" ${dado.fundo? `style="background-color: ${dado.fundo}"` : ""}>
                <img class="capas" src="img/${dado.imagem}">
                <a href="${dado.link}" target="_blank">${dado.titulo}</a>
                <p class="descricao-meta">${dado.descricao}</p>
            </div>
        `;
        }
    }

    if (!resultados) {
        resultados = "<p>Eu não pensei em algo assim</p>"
    }

    // Atribui os resultados gerados à seção HTML
    section.innerHTML = resultados;
}