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