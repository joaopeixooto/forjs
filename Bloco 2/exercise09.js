// 9.
let hour = Number(prompt(`Digite a hora, no formato 24H:`));
let minute = Number(prompt(`Digite o minuto:`));

hour >= 0 && hour < 6 ? console.log(`Boa madrugada! São ${hour}:${minute}.`)
: hour >= 6 && hour < 12 ? console.log(`Bom dia! São ${hour}:${minute}.`)
: hour >= 12 && hour < 18 ? console.log(`Boa tarde! São ${hour}:${minute}.`)
: hour >= 18 && hour < 24 ? console.log(`Boa noite! São ${hour}:${minute}.`)
: console.log(`Horário inválido.`);