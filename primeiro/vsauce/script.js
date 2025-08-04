function isPrime(num) {
    for (let i = 2, s = Math.sqrt(num); i <= s; i++) {
        if (num % i === 0) return false;
    }
    return num > 1;
}

function pegarDez(num) {
    let unit = num % 10;
    switch (unit) {
        case 1: return (Math.round(-num / 10)); break;
        case 3: return (Math.round(num * 3 / 10)); break;
        case 7: return (Math.round(num * -3 / 10)); break;
        case 9: return (Math.round(num / 10)); break;
    }
}

function pegarTamanho(num) {
    return Math.floor(Math.log10(num));
}

const indexOfMin = arr => arr.reduce((prev, curr, i, a) => curr < a[prev] ? i : prev, 0);

function pegarGrande(num) {
    let tamanho = pegarTamanho(num);
    let casa;
    let grandao;
    let numeros = [];
    let dois = n => {if(n <= 2){return 2}else{return n}}
    for (i = 0; i <= 4; i++) {
        casa = 10 ** dois((2 * tamanho)+1-i);
        grandao = num * Math.round(casa / num);
        let resto = casa-grandao;
        numeros.push(Math.abs(resto));
    }
    casa = 10 ** dois((2 * tamanho)+1-indexOfMin(numeros));
    grandao = num * Math.round(casa / num);
    let resto = casa-grandao;

    return [casa,resto];
}

let numeros = [];

primos.forEach(num => {
    let dez = pegarDez(num);
    let grande = pegarGrande(num);
    
    numeros.push([
        num,
        dez,
        grande,
    ])
});


console.log(numeros)
