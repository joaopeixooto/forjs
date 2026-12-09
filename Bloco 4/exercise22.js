// 22.
let word = prompt("Digite uma palavra: ");
let reverseWord = "";

for (let l = word.length - 1; l >= 0; l--) {
    reverseWord += word[l];
}
if (word == reverseWord) {
    console.log(`${word} é um palíndromo.`);
} else {
    console.log(`${word} não é um palíndromo.`);
}