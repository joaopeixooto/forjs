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