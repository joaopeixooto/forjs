// 14.
let input = prompt()

if (input == null) {    // Não houve mudança entre == e === com null
    console.log(`Operação cancelada`);
} else if (input === "") {
    console.log(`Nada foi digitado`);
} else if (isNaN(input)) {
    console.log(`Valor inválido`);
} else {
    console.log(input * 2);
}