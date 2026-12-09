// 20.
console.log(`Horários de atendimento:`);
for (let h = 8; h < 12; h++) {
    for (let m = 0; m < 60; m += 15) {
        if (h < 10) {
            m === 0 ? console.log(`0${h}:0${m}`)
            : console.log(`0${h}:${m}`);
        } else if (h > 9) {
                m === 0 ? console.log(`${h}:0${m}`)
            : console.log(`${h}:${m}`);
        }
    }
}