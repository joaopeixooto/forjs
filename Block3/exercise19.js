// 19.
let expenditure = Number(prompt(`Digite o consumo em kWh:`));
let flag_color = prompt(`Informe qual a bandeira:`);

switch (flag_color) {
    case "Verde":
    case "verde":
        console.log(`O consumo de ${expenditure}kWh custa R$${(expenditure*0.8).toFixed(2)}`);
        break;
    case "Amarela":
    case "amarela":
        console.log(`O consumo de ${expenditure}kWh custa R$${(expenditure*0.8+0.02*expenditure).toFixed(2)}`);
        break;
    case "Vermelha1":
    case "vermelha1":
        console.log(`O consumo de ${expenditure}kWh custa R$${(expenditure*0.8+0.04*expenditure).toFixed(2)}`);
        break;
    case "Vermelha1":
    case "vermelha2":
        console.log(`O consumo de ${expenditure}kWh custa R$${(expenditure*0.8+0.08*expenditure).toFixed(2)}`);
        break;
    default:
        console.log(`Cor de bandeira inválida.`);
}