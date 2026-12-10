// 3.
let file_size = Number(prompt(`Digite o tamanho total do Arquivo em GB:`));
let download_speed = Number(prompt(`Digite a velocidade do download em Mbps:`));
let Mb_size = file_size * 8192;
let download_time = Math.floor(Mb_size / download_speed);
let minutes = Math.floor(download_time / 60);
let seconds = download_time % 60;

console.log(`${minutes} minutos e ${seconds} segundos para concluir a instalação.`);