// 7.
let purchase_amount = parseFloat(prompt(`Digite o valor da compra:`));
let package_weight = parseFloat(prompt(`Digite o peso do pacote em Kg:`));
let over = package_weight - 5

if (purchase_amount >= 250) {
    console.log(`Frete grátis`);
} else {
    if (package_weight <= 1) {
        console.log(`Frete de R$${(15).toFixed(2)}`);
    } else if (package_weight <= 5) {
        console.log(`Frete de R$${(25).toFixed(2)}`);        
    } else if (package_weight > 5) {
        console.log(`Frete de R$${(25 + 4 * over).toFixed(2)}`);
    }
}