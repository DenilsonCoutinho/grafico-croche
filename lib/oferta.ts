// Oferta de lançamento por visitante: cada pessoa tem MINUTOS para comprar pelo preço de lançamento.
// A contagem fica guardada no navegador dela: atualizar a página não reinicia.
// Quando zera, a página mostra o preço cheio e os botões levam ao checkout do preço cheio.
export const MINUTOS = 7;
export const PRECO_LANCAMENTO = "R$ 59,90";
export const PRECO_CHEIO = "R$ 79,90";
// Parcelado como a Kiwify mostra no checkout (com juros; parcela mínima de R$ 5). Atualizar se mudar o preço ou a taxa.
export const PARCELA_LANCAMENTO = "12x de R$ 6,19";
export const PARCELA_CHEIO = "12x de R$ 8,26";
export const VALOR_LANCAMENTO = 59.9;
export const VALOR_CHEIO = 79.9;
// Desconto calculado a partir dos dois preços (59,90 de 79,90 = 25%).
export const DESCONTO = Math.round((1 - VALOR_LANCAMENTO / VALOR_CHEIO) * 100);
export const CHECKOUT_LANCAMENTO = process.env.NEXT_PUBLIC_CHECKOUT_URL || "https://pay.kiwify.com.br/BJqps5k";
// Oferta "preço cheio" de R$ 99,90 do mesmo produto na Kiwify.
export const CHECKOUT_CHEIO = process.env.NEXT_PUBLIC_CHECKOUT_URL_CHEIO || "https://pay.kiwify.com.br/GGtnrb2";
