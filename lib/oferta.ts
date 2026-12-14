// Oferta de lançamento por visitante: cada pessoa tem MINUTOS para comprar pelo preço de lançamento.
// A contagem fica guardada no navegador dela: atualizar a página não reinicia.
// Quando zera, a página mostra o preço cheio e os botões levam ao checkout do preço cheio.
export const MINUTOS = 7;
export const PRECO_LANCAMENTO = "R$ 49,90";
export const PRECO_CHEIO = "R$ 74,90";
// Parcelado como a Kiwify mostra no checkout (com juros; parcela mínima de R$ 5). Atualizar se mudar o preço ou a taxa.
export const PARCELA_LANCAMENTO = "12x de R$ 5,16";
export const PARCELA_CHEIO = "12x de R$ 7,75";
export const VALOR_LANCAMENTO = 49.9;
export const VALOR_CHEIO = 74.9;
// Desconto calculado a partir dos dois preços (49,90 de 74,90 = 33%).
export const DESCONTO = Math.round((1 - VALOR_LANCAMENTO / VALOR_CHEIO) * 100);
export const CHECKOUT_LANCAMENTO = process.env.NEXT_PUBLIC_CHECKOUT_URL || "https://pay.kiwify.com.br/BJqps5k";
// Oferta "preço cheio" de R$ 99,90 do mesmo produto na Kiwify.
export const CHECKOUT_CHEIO = process.env.NEXT_PUBLIC_CHECKOUT_URL_CHEIO || "https://pay.kiwify.com.br/GGtnrb2";
