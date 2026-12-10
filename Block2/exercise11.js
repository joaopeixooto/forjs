// 11.
let gb_usage = Number(prompt(`Digite quantos GB são usados por mês:`));
gb_usage >= 14 && gb_usage <= 20 ? console.log(`A melhor opção é a A, já que vai usar ${gb_usage}GB.\nA partir de 14GB o valor adicional cobrado é mais de R$27,00, já que não serão usados mais de 20GB o plano A é o melhor.\nCom o plano B, ficaria R$${((gb_usage-5)*3+30).toFixed(2)}`)
: gb_usage > 20 ? console.log(`O único plano que pode dar mais de 20GB é o B. custando R$${((gb_usage-5)*3+30).toFixed(2)} com o adicional incluso.`)
: gb_usage > 5 && gb_usage < 14 ? console.log(`A melhor opção é a B, já que vai usar ${gb_usage}GB o custo total ficará R$${((gb_usage-5)*3+30).toFixed(2)}, vai economizar R$${(55-((gb_usage-5)*3+30)).toFixed(2)}`)
: console.log(`O plano B é a melhor opção.\nApenas ${gb_usage}GB serão usados, dessa forma, custando R$30.00, vai economizar R$${(55 - 30).toFixed(2)}`);