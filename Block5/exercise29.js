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