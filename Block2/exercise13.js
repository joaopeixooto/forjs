// 13.
let grade1 = parseFloat(prompt(`Digite uma nota:`));
let grade2 = parseFloat(prompt(`Digite outra nota:`));
let attendance = Number(prompt(`Digite a frequência em porcentagem:`));

if (attendance >= 90) {
    let average = ((grade1 + grade2)/2)+ 0.5
    average >= 10 ? console.log(`Média: 10, Aprovado.`)
    : average >= 6 ? console.log(`Média: ${average}, Aprovado.`)
    : console.log(`Média: ${average}, Reprovado.`);
} else if (attendance >= 75) {
    let average = (grade1 + grade2)/2
    average >= 10 ? console.log(`Média: 10, Aprovado.`)
    : average >= 6 ? console.log(`Média: ${average}, Aprovado.`)
    : console.log(`Média: ${average}, Reprovado.`);
} else {
    console.log(`Média: ${average}, Reprovado por ausência.`);
}