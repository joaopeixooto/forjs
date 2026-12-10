// 15.
let last_digit = Number(prompt(`Digite o último digito da placa do veículo:`));
let day_week = prompt(`Informe o dia da semana:`);
let hour = prompt (`Informe a hora`);

switch (last_digit) {
    case 1:
    case 2:
        if (day_week === "Segunda" || day_week === "segunda") {
            if (hour >= 7 && hour <= 10) {
                console.log(`O seu veículo não pode circular.`);
            } else if (hour >= 17 && hour <= 20) {
                console.log(`O seu veículo não pode circular.`);
            } else {
                console.log(`Atente-se, seu veículo não pode circular durante 7h às 10h e 17h às 20h.`);
            }
        } else {
            console.log(`Seu veículo pode circular.`);
        }
        break;
    case 3:
    case 4:
        if (day_week === "Terça" || day_week === "terça") {
            if (hour >= 7 && hour <= 10) {
                console.log(`O seu veículo não pode circular.`);
            } else if (hour >= 17 && hour <= 20) {
                console.log(`O seu veículo não pode circular.`);
            } else {
                console.log(`Atente-se, seu veículo não pode circular durante 7h às 10h e 17h às 20h.`);
            }
        } else {
            console.log(`Seu veículo pode circular.`);
        }
        break;
    case 5:
    case 6:
        if (day_week === "Quarta" || day_week === "quarta") {
            if (hour >= 7 && hour <= 10) {
                console.log(`O seu veículo não pode circular.`);
            } else if (hour >= 17 && hour <= 20) {
                console.log(`O seu veículo não pode circular.`);
            } else {
                console.log(`Atente-se, seu veículo não pode circular durante 7h às 10h e 17h às 20h.`);
            }
        } else {
            console.log(`Seu veículo pode circular.`);
        }
        break;
    case 7:
    case 8:
        if (day_week === "Quinta" || day_week === "quinta") {
            if (hour >= 7 && hour <= 10) {
                console.log(`O seu veículo não pode circular.`);
            } else if (hour >= 17 && hour <= 20) {
                console.log(`O seu veículo não pode circular.`);
            } else {
                console.log(`Atente-se, seu veículo não pode circular durante 7h às 10h e 17h às 20h.`);
            }
        } else {
            console.log(`Seu veículo pode circular.`);
        }
        break;
    case 9:
    case 0:
        if (day_week == "Sexta" || day_week == "sexta") {
            if (hour >= 7 && hour <= 10) {
                console.log(`O seu veículo não pode circular.`);
            } else if (hour >= 17 && hour <= 20) {
                console.log(`O seu veículo não pode circular.`);
            } else {
                console.log(`Atente-se, seu veículo não pode circular durante 7h às 10h e 17h às 20h.`);
            }
        } else {
            console.log(`Seu veículo pode circular.`);
        }
        break;
}