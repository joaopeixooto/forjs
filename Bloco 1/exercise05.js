// 5.
let distance = parseFloat(prompt(`Digite a distância até o destino em Km:`));
let fuel_consumption = Number(prompt(`Digite o consumo em Km/L:`));
let fuel_price = parseFloat(prompt(`Digite o preço do litro do combustível:`));

console.log(`O custo de ida e volta é de R$${((distance*2/fuel_consumption)*fuel_price).toFixed(2)}\nO custo por Km é R$${(fuel_price/fuel_consumption).toFixed(2)}`);