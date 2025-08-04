let body = document.body;
let main = document.getElementById("main");



function criarElem(tag, classe = null, atrib = null) {
    let elem = document.createElement(tag);
    if (classe != null) {
        elem.setAttribute("class", classe)
    }
    if (atrib != null) {
        for (j = 0; j < atrib.length; j++) {
            elem.setAttribute(atrib[j][0], atrib[j][1]);
        }
    }

    return elem;
}
function criarMes(start, length, feriados) {
    let tabela = [];
    let linha = [];

    for (i = 1; i < start; i++) {
        linha.push("");
    }

    for (i = 1; i <= length; i++) {
        if(feriados.includes(i)){
            linha.push("*" + i)
        }
        else{
            linha.push(i);
        }

        console.log(linha);

        if (linha.length == 7) {
            tabela.push(linha);
            linha = [];

            if (i == length) {
                return tabela;
            }
        }
        if (i == length) {
            while (linha.length < 7) {
                linha.push("");
            }
            tabela.push(linha);
            return tabela;
        }
    }
}

function showMes(start, length, nome = "", feriados = []) {
    let div = criarElem("div", "mes")
    let table = criarElem("table")
    let tHead = criarElem("thead");
    let trTitle = criarElem("tr");
    let thTitle = criarElem("th", nome, [["colspan", "7"]])
    thTitle.innerHTML = nome;
    trTitle.appendChild(thTitle);
    let trDias = criarElem("tr");
    dias = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sab"];
    dias.forEach(dia => {
        thDia = criarElem("th");
        thDia.innerHTML = dia;
        trDias.appendChild(thDia);
    });
    tHead.appendChild(thTitle);
    tHead.appendChild(trDias);
    table.appendChild(tHead);

    let tBody = criarElem("tbody");

    let mes = criarMes(start, length, feriados);

    mes.forEach(week => {
        trWeek = criarElem("tr");
        week.forEach(dia => {
            tdDia = criarElem("td");
            span = criarElem("span");
            if(dia.toString().charAt(0) === "*") {
                span.innerHTML = dia.substring(1);
                tdDia.setAttribute("class", "feriado")
            }
            else{
                span.innerHTML = dia;
            }
            tdDia.appendChild(span);
            trWeek.appendChild(tdDia);
        });
        tBody.appendChild(trWeek);
    });

    table.appendChild(tBody);
    div.appendChild(table);
    main.appendChild(div);
}
showMes(4, 31, "Janeiro", [1]);
showMes(7, 28, "Fevereiro");
showMes(7, 31, "Março", [4]);
showMes(3, 30, "Abril", [18,21]);
showMes(5, 31, "Maio",[1]);
showMes(1, 30, "Junho",[19]);
showMes(3, 31, "Julho");
showMes(6, 31, "Agosto");
showMes(2, 30, "Setembro",[7,20]);
showMes(4, 31, "Outubro",[12]);
showMes(7, 30, "Novembro", [2,15,20]);
showMes(2, 31, "Dezembro", [25]);