// 1.
let value = parseFloat(prompt(`Digite o valor da conta:`));
let service_charge = prompt(`Vai pagar a taxa de serviço? (s/n):`)
let number_people = Number(prompt(`Digite o número de pessoas na mesa:`));

if (service_charge === "n" || service_charge === "N") {
    console.log(`O valor que cada pessoa irá pagar é R$${(value / number_people).toFixed(2)}`);
} else if (service_charge === "s" || service_charge === "S") {
    value += value * 0.1
    console.log(`O valor que cada pessoa irá pagar é R$${(value / number_people).toFixed(2)}`);
}