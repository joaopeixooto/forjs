// 4.
let purchase_amount = parseFloat(prompt(`Digite o valor da compra:`));
let given_value = parseFloat(prompt(`Digite o valor dado:`));
let difference = given_value - purchase_amount;

console.log(`O valor do troco é ${difference}.`);
while (difference > 0) {
    if (difference > 99) {
        let n100 = Math.floor(difference / 100);
        console.log(`${n100} nota(s) de 100 reais.`);
        difference = difference - n100 * 100;
    } else if (difference > 49) {
        let n50 = Math.floor(difference / 50);
        console.log(`${n50} nota(s) de 50 reais.`);
        difference = difference - n50 * 50;
    } else if (difference > 19) {
        let n20 = Math.floor(difference / 20);
        console.log(`${n20} nota(s) de 20 reais.`);
        difference = difference - n20 * 20;
    } else if (difference > 9) {
        let n10 = Math.floor(difference / 10);
        console.log(`${n10} nota(s) de 10 reais.`);
        difference = difference - n10 * 10;
    } else if (difference > 4) {
        let n5 = Math.floor(difference / 5);
        console.log(`${n5} nota(s) de 5 reais.`);
        difference = difference - n5 * 5;
    } else if (difference > 1) {
        let n2 = Math.floor(difference / 2);
        console.log(`${n2} nota(s) de 2 reais.`);
        difference = difference - n2 * 2;
    } else if (difference == 1) {
        let n1 = Math.floor(difference / 1);
        console.log(`${n1} moeda(s) de 1 real.`);
        difference = difference - n1 * 1;
    }
}