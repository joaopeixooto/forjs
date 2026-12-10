// 2.
let leftover = parseFloat(prompt(`Digite o saldo atual do bilhete:`));
const TARIFF = 5;
let trip = leftover / TARIFF;
let remnant = parseFloat(leftover % TARIFF);

console.log(`O saldo atual é ${leftover}, Tem saldo para ${Math.floor(trip)} viagens.`);
if (remnant != 0) {
    console.log(`Assim, restam R$${remnant.toFixed(2)} no bilhete.`);
}