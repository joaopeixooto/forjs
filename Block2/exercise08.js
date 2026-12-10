// 8.
let age = Number(prompt(`Digite a idade:`));
let student = prompt(`Digite se paga meia estudante:`)
let day_week = prompt(`Digite o dia da semana:`)
if (age < 12 || age > 59 || student == "s" || day_week == "terça") {
    console.log(`Meia entrada, R$${(20).toFixed(2)}`);
} else {
    console.log(`Entrada inteira, R$${(40).toFixed(2)}`);
}