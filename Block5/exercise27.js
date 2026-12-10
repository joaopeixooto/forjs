// 27.
let battery = 100;
let minutes = 0;
let consumption = Number(prompt("Digite qual o consumo de bateria por hora:"))/60;
if (consumption > 0) {
    while (battery > 15) {
        battery -= consumption;
        minutes++;
    }
    console.log(`Bateria chegou em 15% em ${Math.floor(minutes/60)} hora(s) e ${(minutes%60)} minuto(s), modo de economia de energia ativado .`);
    battery = 15;
    
    while (battery > 0) {
        battery -= consumption/2;
        minutes++;
    }
    console.log(`A bateria acabou, ela durou ${Math.floor(minutes/60)} hora(s) e ${(minutes%60)} minuto(s).`);
}