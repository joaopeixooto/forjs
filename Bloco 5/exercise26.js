// 26.
let count = 0
let total = 0
let most = 0

while (true) {
    let price = prompt("Digite um preço:");
    if (price === "fim") {
        break;
    } else {
        total += Number(price);
        count++;
        if (price > most) {
            most = Number(price);
        }
    }
}
if (total >= 300) {
    console.log(`${count} itens, O mais caro foi de R$${most.toFixed(2)}. Você ganhou 10% de desconto! O valor total é R$${(total*0.9).toFixed(2)}`);
} else {
    console.log(`${count} itens, O mais caro foi de R$${most.toFixed(2)}. O valor total é R$${(total).toFixed(2)}`);
}