// 17.
let order_status = prompt(`Digite o status do pedido:`);

switch (order_status) {
    case "P":
    case "p":
        console.log(`Status: Pendente, o pedido ainda pode ser cancelado.`);
        break;
    case "A":
    case "a":
        console.log(`Status: Aceito, o pedido ainda pode ser cancelado.`);
        break;
    case "S":
    case "s":
        console.log(`Status: Saiu para entrega.`);
        break;
    case "E":
    case "e":
        console.log(`Status: Entregue.`);
        break;
    case "C":
    case "c":
        console.log(`Status: Cancelado.`);
        break;
    default:
        console.log(`Dado inválido, tente novamente...`);
}