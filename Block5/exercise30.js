// 30.
const A1 = {
    "Código": "A1",
    "Nome": "Água",
    "Preço": 3.50,
    "Estoque": 3,
}
const A2 = {
    "Código": "A2",
    "Nome": "Refrigerante",
    "Preço": 6.00,
    "Estoque": 2,
}
const B1 = {
    "Código": "B1",
    "Nome": "Salgadinho",
    "Preço": 7.50,
    "Estoque": 2,
}
const B2 = {
    "Código": "B2",
    "Nome": "Chocolate",
    "Preço": 5.00,
    "Estoque": 1,
}

let set = true
let counting = 0
let invoicing = 0

while (set) {
    let buy = prompt("Digite o código de um produto ou se deseja sair:");
    switch (buy) {
        case "A1":
            if (A1.Estoque > 0) {
                console.log("Descrição do produto...");
                for (let i in A1) {
                    console.log(`${i}: ${A1[i]}`);
                }
                let current = 0;
                while (current < A1.Preço) {
                    let amount = parseFloat(prompt("Digite a quantia adicionada:"));
                    current += amount;
                }
                if (current > A1.Preço) {
                    console.log(`R$${(current-A1.Preço).toFixed(2)} de troco...`);
                }
                counting++;
                A1.Estoque--;
                invoicing += A1.Preço;
            } else {
                console.log(`Produto esgotado...`);
            }
            break;
        case "A2":
            if (A2.Estoque > 0) {
                console.log("Descrição do produto...");
                for (let i in A2) {
                    console.log(`${i}: ${A2[i]}`);
                }
                let current = 0;
                while (current < A2.Preço) {
                    let amount = parseFloat(prompt("Digite a quantia adicionada:"));
                    current += amount;
                }
                if (current > A2.Preço) {
                    console.log(`R$${(current-A2.Preço).toFixed(2)} de troco...`);
                }
                counting++;
                A2.Estoque--;
                invoicing += A2.Preço;
            } else {
                console.log(`Produto esgotado...`);
            }
            break;
        case "B1":
            if (B1.Estoque > 0) {
                console.log("Descrição do produto...");
                for (let i in B1) {
                    console.log(`${i}: ${B1[i]}`);
                }
                let current = 0;
                while (current < B1.Preço) {
                    let amount = parseFloat(prompt("Digite a quantia adicionada:"));
                    current += amount;
                }
                if (current > B1.Preço) {
                    console.log(`R$${(current-B1.Preço).toFixed(2)} de troco...`);
                }
                counting++;
                B1.Estoque--;
                invoicing += B1.Preço;
            } else {
                console.log(`Produto esgotado...`);
            }
            break;
        case "B2":
            if (B2.Estoque > 0) {
                console.log("Descrição do produto...");
                for (let i in B2) {
                    console.log(`${i}: ${B2[i]}`);
                }
                let current = 0;
                while (current < B2.Preço) {
                    let amount = parseFloat(prompt("Digite a quantia adicionada:"));
                    current += amount;
                }
                if (current > B2.Preço) {
                    console.log(`R$${(current-B2.Preço).toFixed(2)} de troco...`);
                }
                counting++;
                B2.Estoque--;
                invoicing += B2.Preço;
            } else {
                console.log(`Produto esgotado...`);
            }
            break;
        case "sair":
            set = false;
            break;
        default:
            console.log("Digite um código válido...");
    }
}
console.log(`O faturamento total: R$${invoicing.toFixed(2)}\nQuantidade de vendas: ${counting}`);