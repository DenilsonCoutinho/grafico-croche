// Oferta de lançamento por visitante: cada pessoa tem MINUTOS para comprar pelo preço de lançamento.
// A contagem fica guardada no navegador dela: atualizar a página não reinicia.
// Quando zera, a página mostra o preço cheio e os botões levam ao checkout do preço cheio.
export const MINUTOS = 6;
export const PRECO_LANCAMENTO = "R$ 29,90";
export const PRECO_CHEIO = "R$ 59,90";
export const CHECKOUT_LANCAMENTO = process.env.NEXT_PUBLIC_CHECKOUT_URL || "https://pay.kiwify.com.br/BJqps5k";
// Oferta "preço cheio" de R$ 59,90 do mesmo produto na Kiwify.
export const CHECKOUT_CHEIO = process.env.NEXT_PUBLIC_CHECKOUT_URL_CHEIO || "https://pay.kiwify.com.br/GGtnrb2";
