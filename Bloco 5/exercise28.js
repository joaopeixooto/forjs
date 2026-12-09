// 28.
let value = Number(prompt("Digite o valor investido:"));
let rend = Number(prompt("Digite rendimento:")/100);
let double = value * 2
let months_count = 0;

while (value < double) {
    value += value * rend;
    months_count++;
}
console.log(`Para dobrar o valor investido, precisa-se de ${months_count} meses. Resultando R$${value}`);