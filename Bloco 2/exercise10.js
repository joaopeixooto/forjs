// 10.
let wage = parseFloat(prompt(`Digite o salário:`));
let installment = parseFloat(prompt(`Digite a parcela do empréstimo:`));
if (installment <= 0.3 * wage) {
    console.log(`Aprovado!`);
} else {
    console.log(`Reprovado!\nA parcela máxima é de R$${(wage * 0.3).toFixed(2)}`);
}