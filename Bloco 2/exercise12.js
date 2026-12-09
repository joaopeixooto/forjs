// 12.
let urgency = Number(prompt("Digite o nível da urgência de 1 à 3, 3 sendo o mais urgente:"));
let impact = Number(prompt("Digite o nível do impacto de 1 à 3, 3 sendo o mais grave:"));

urgency + impact == 6 ? console.log(`Classificação: P1 Crítico.`)
: urgency + impact == 5 ? console.log(`Classificação: P2 Alto.`)
: urgency + impact == 3 && urgency + impact == 4 ? console.log(`Classificação: P3 Médio.`)
: urgency + impact == 2 ? console.log(`Classificação: P4 Baixo.`)
: console.log(`Dados inválidos.`);