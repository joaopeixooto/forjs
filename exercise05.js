// Bloco 5: While

// 26.
let total = 0

while (true) {
    let prices = parseFloat(prompt("Digite um preço"));
    total += prices;
    if (prices === "fim") {
        break;
    }
}