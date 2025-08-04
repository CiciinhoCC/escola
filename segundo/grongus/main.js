let body = document.body;
let galeria = document.getElementById("galeria");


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

let fotos = [
    {
        src: "edibles.avif", alt: "noelle lombrada", titulo: ":P",
        texto: '1. The Industrial Revolution and its consequences have been a disaster for the human race. They have greatly increased the life-expectancy of those of us who live in “advanced” countries, but they have destabilized society, have made life unfulfilling, have subjected human beings to indignities, have led to widespread psychological suffering (in the Third World to physical suffering as well) and have inflicted severe damage on the natural world. The continued development of technology will worsen the situation. It will certainly subject human beings to greater indignities and inflict greater damage on the natural world, it will probably lead to greater social disruption and psychological suffering, and it may lead to increased physical suffering even in “advanced” countries.'    
    },
]

let infobox = document.getElementById("infobox");
let infoImg = document.getElementById("img");
let infoTxt = document.getElementById("texto");
let infoTitle = document.getElementById("titulo");

function mostrarFoto(info) {
    infobox.style.display = "flex";

    infoImg.setAttribute("src",info.src);
    infoImg.setAttribute("alt",info.alt);

    infoTitle.innerHTML = info.titulo;
    infoTxt.innerHTML = info.texto;

}

function criarFoto(info,ind){
    let imagem = criarElem("div","imagem", [["id",ind.toString()]]);
    let h1 = criarElem("h1");
    h1.innerHTML = info.titulo;
    // let a = criarElem("a", "", atrib=[["href",info.url]]);
    let img = criarElem("img", "", atrib=[["src",info.src],["alt",info.alt]]);
    // a.appendChild(img);
    imagem.appendChild(h1);
    imagem.appendChild(img);
    galeria.appendChild(imagem);

    imagem.addEventListener("click", () => {mostrarFoto(info)})
}

fotos.forEach((info, ind) => {
    criarFoto(info, ind);
});