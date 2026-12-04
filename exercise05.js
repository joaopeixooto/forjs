// Bloco 5: While

// 26.
// let count = 0
// let total = 0
// let most = 0

// while (true) {
//     let price = prompt("Digite um preço:");
//     if (price === "fim") {
//         break;
//     } else {
//         total += Number(price);
//         count++;
//         if (price > most) {
//             most = Number(price);
//         }
//     }
// }
// if (total >= 300) {
//     console.log(`${count} itens, O mais caro foi de R$${most.toFixed(2)}. Você ganhou 10% de desconto! O valor total é R$${(total*0.9).toFixed(2)}`);
// } else {
//     console.log(`${count} itens, O mais caro foi de R$${most.toFixed(2)}. O valor total é R$${(total).toFixed(2)}`);
// }

// 27.

let battery = 100;
let minutes = 0;
let consumption = Number(prompt("Digite qual o consumo de bateria por hora:"))/60;
if (consumption > 0) {
    while (battery > 15) {
        battery -= consumption;
        minutes++;
    }
    console.log(`Bateria chegou em 15% em ${Math.floor(minutes/60)} hora(s) e ${(minutes%60)} minuto(s), modo de economia de energia ativado .`);
    battery = 15;
    
    while (battery > 0) {
        battery -= consumption/2;
        minutes++;
    }
    console.log(`A bateria acabou, ela durou ${Math.floor(minutes/60)} hora(s) e ${(minutes%60)} minuto(s).`);
}