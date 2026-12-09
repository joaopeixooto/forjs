// 24.
let deposit = parseFloat(prompt("Digite um valor para o deposito mensal: "));
let months = Number(prompt("Digite a quantidade de meses: "));
let current = 0;
for (let r = 1; r <= months; r++) {
    current += deposit + (0.005*current);
    console.log(`${r}° mês: R$${(current).toFixed(2)}`);
}
console.log(`Juros acumulados é de R$${(current - (deposit * months)).toFixed(2)}`);