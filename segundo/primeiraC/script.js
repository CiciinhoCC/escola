function buscarDados() {
    fetch('/dados')
        .then(res => res.json())
        .then(data => {
            const lista = document.getElementById('resultado');
            lista.innerHTML = '';
            data.forEach(item => {
                const li = document.createElement('li');
                li.textContent = item.nome; // <- tem que ser "nome"
                lista.appendChild(li);
            });
        });
}

function busca() {
    let coisas = sqlSelect("*", "usuarios");
    console.log(coisas);
}