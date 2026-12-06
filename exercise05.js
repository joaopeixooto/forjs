// Bloco 5: While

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

// 28.
let value = Number(prompt("Digite o valor investido:"));
let rend = Number(prompt("Digite rendimento:")/100);
let double = value * 2
let months_count = 0;

while (value < double) {
    value += value * rend;
    months_count++;
}
console.log(`Para dobrar o valor investido, precisa-se de ${months_count} meses. Resultando R$${value}`);

// 29.
let max = 100;
let min = 0;

while (true) {
    let attempt_number = Math.floor(Math.random() * (max - min) + min);
    console.log(attempt_number);
    let answer = prompt("Digite se é menor, maior ou se acertei:");
    if (answer === "menor") {
        max = attempt_number;
    } else if (answer === "maior") {
        min = attempt_number;
    } else if (answer === "acertou") {
        break;
    }
}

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