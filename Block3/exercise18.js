// 18.
let BRL = parseFloat(prompt(`Digite qual o valor para o câmbio:`)).toFixed(2);
let currency_code = prompt(`Digite o código da moeda desejada:`);
const tax = 0.02

switch(currency_code) {
    case "USD":
        const USD = BRL * 0.17;
        console.log(`R$${BRL} são convertidos para U$${(USD - USD * 0.02).toFixed(2)}`);
        break;
    case "EUR":
        const EUR = BRL * 0.15;
        console.log(`R$${BRL} são convertidos para U$${(EUR - EUR * 0.02).toFixed(2)}`);
        break;
    case "ARS":
        const ARS = BRL * 263.72;
        console.log(`R$${BRL} são convertidos para U$${(ARS - ARS * 0.02).toFixed(2)}`);
        break;
    case "JPY":
        const JPY = BRL * 26.55
        console.log(`R$${BRL} são convertidos para U$${(JPY - JPY * 0.02).toFixed(2)}`);
        break;
    default:
        console.log(`Código não encontrado.`);
}