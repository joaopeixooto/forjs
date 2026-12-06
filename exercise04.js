// Bloco 4: For

// 20.
console.log(`Horários de atendimento:`);
for (let h = 8; h < 12; h++) {
    for (let m = 0; m < 60; m += 15) {
        if (h < 10) {
            m === 0 ? console.log(`0${h}:0${m}`)
            : console.log(`0${h}:${m}`);
        } else if (h > 9) {
                m === 0 ? console.log(`${h}:0${m}`)
            : console.log(`${h}:${m}`);
        }
    }
}

// 21. 
let N = Number(prompt(`Digite a altura da escada:`));

for (let degrau = 0; degrau < N; degrau++) {
    let texto = "";

    for (let espacos = 0; espacos < N - degrau; espacos++) {
        texto += " ";
    }

    for (let hashs = 0; hashs < degrau; hashs++) {
        texto += "#";
    }

    console.log(texto);
}

// 22.
let word = "radar"//prompt("Digite uma palavra: ");
let reverseWord = "";

for (let l = word.length - 1; l >= 0; l--) {
    reverseWord += word[l];
}
if (word == reverseWord) {
    console.log(`${word} é um palíndromo.`);
} else {
    console.log(`${word} não é um palíndromo.`);
}

// 23.
let phrase = prompt("Digite uma frase: ");
let vcount = 0;
let ccount = 0;
let scount = 0;
let ncount = 0;
for (let x = 0; x < phrase.length; x++) {
    switch (phrase[x]) {
        case "A":
        case "a":
        case "E":
        case "e":
        case "I":
        case "i":
        case "O":
        case "o":
        case "U":
        case "u":
            vcount++;
            break;
        case "B":
        case "C":
        case "D":
        case "F":
        case "G":
        case "H":
        case "J":
        case "K":
        case "L":
        case "M":
        case "N":
        case "P":
        case "Q":
        case "R":
        case "S":
        case "T":
        case "V":
        case "W":
        case "X":
        case "Y":
        case "Z":
        case "b":
        case "c":
        case "d":
        case "f":
        case "g":
        case "h":
        case "j":
        case "k":
        case "l":
        case "m":
        case "n":
        case "p":
        case "q":
        case "r":
        case "s":
        case "t":
        case "v":
        case "w":
        case "x":
        case "y":
        case "z":
            ccount++;
            break;
        case "0":
        case "1":
        case "2":
        case "3":
        case "4":
        case "5":
        case "6":
        case "7":
        case "8":
        case "9":
            ncount++;
            break;
        case " ":
            scount++;
            break;
    }
}
console.log(`Quantidade de vogais: ${vcount}.\nQuantidade de consoantes: ${ccount}.\nQuantidade de espaços: ${scount}.\nQuantidade de números: ${ncount}.`);

// 24.
let deposit = parseFloat(prompt("Digite um valor para o deposito mensal: "));
let months = Number(prompt("Digite a quantidade de meses: "));
let current = 0;
for (let r = 1; r <= months; r++) {
    current += deposit + (0.005*current);
    console.log(`${r}° mês: R$${(current).toFixed(2)}`);
}
console.log(`Juros acumuládos é de R$${(current - (deposit * 12)).toFixed(2)}`);

// 25.
let numberVotes = Number(prompt("Digite o número de votos: "));
let n1 = 0;
let n2 = 0;
let n3 = 0;
let n0 = 0;

for (let i = 1; i <= numberVotes; i++) {
    alert("CANDIDATOS:\n\nCandidato Careca: 1\nCandidata Mãe: 2\nCandidato Nerd: 3\nVoto nulo: 0");
    let vote = prompt("Digite o seu voto: ");
    switch (vote) {
        case "1":
            n1++;
            break;
        case "2":
            n2++;
            break;
        case "3":
            n3++;
            break;
        case "0":
            n0++;
            break;
        default:
            console.log("Número inválido.")
    }
}
console.log(`O número de votos foi:\nTotal:${numberVotes}\n1: ${n1}\n2: ${n2}\n3: ${n3}\n0: ${n0}`);
n1 > n2 && n1 > n3 ? console.log("O Candidato Careca é o vencedor!")
: n2 > n1 && n2 > n3 ? console.log("A Candidata Mãe é a vencedora!")
: n3 > n1 && n3 > n2 ? console.log("O Candidato Nerd é o vencedor!")
: console.log("Empate!");