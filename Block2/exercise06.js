// 6.
let gasoline_price = parseFloat(prompt(`Digite o preço da gasolina:`));
let ethanol_price = parseFloat(prompt(`Digite o preço do etanol:`));

if (ethanol_price <= 0.7 * gasoline_price) {
    console.log(`O etanol compensa mais. A diferença percentual é ${(ethanol_price/gasoline_price) * 100}%`);
} else if (ethanol_price > 0.7 * gasoline_price) {
    console.log(`A gasolina compensa mais. A diferença percentual é ${(ethanol_price/gasoline_price) * 100}%`);
}