// 21. 
let N = Number(prompt(`Digite a altura da escada:`));

for (let degrau = 0; degrau < N; degrau++) {
    let texto = "";

    for (let espacos = 0; espacos < N - degrau; espacos++) {
        texto += " ";
    }

    for (let hashs = 0; hashs < degrau; hashs++) {
        texto += "#";
    }

    console.log(texto);
}