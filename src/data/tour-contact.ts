// Reative para reutilizar as p�ginas completas de passeios em outros projetos.
export const tourDetailPagesEnabled = false;
export function tourWhatsAppUrl(name: string) {
  const message = `Ol�, RS Turismo! Gostaria de saber mais sobre ${name} e Comprar com Desconto e disponibilidade.`;
  return `https://wa.me/5554991184096?text=${encodeURIComponent(message)}`;
}
export function ticketWhatsAppUrl(name: string) {
  const message = `Ola! Tenho interesse no ingresso para ${name}. Poderia me informar valores, disponibilidade e como comprar?`;
  return `https://wa.me/5554991184096?text=${encodeURIComponent(message)}`;
}
export const tourSummaries: Record<string, string> = {
  'transfer-grande-desfile-natal': 'Translado para o espet�culo do Natal Luz no Expogramado.',
  'transfer-nativitaten': 'Translado para o espet�culo do Natal Luz no Serra Park.',
  'transfer-ida-volta-porto-alegre': 'Transfer privativo de ida e volta entre Porto Alegre e Gramado ou Canela, com conforto e motorista/guia.',
  'city-tour-privativo': 'Conhe�a Gramado e Canela com motorista/guia e um roteiro privativo personalizado ao seu tempo e prefer�ncias.',
  'transporte-sky-glass': 'Admire o Vale da Ferradura na plataforma de vidro do Skyglass, com transporte executivo de ida e volta.',
  'transporte-jolimont': 'Conhe�a os vinhos e paisagens da Vin�cola Jolimont com a comodidade do transporte de ida e volta.',
  'transporte-olivas': 'Descubra as paisagens e o charme de Olivas de Gramado com transporte executivo seguro e confort�vel.',
  'bondinhos-transporte': 'Contemple as paisagens dos Bondinhos A�reos de Canela, com transporte confort�vel para aproveitar o passeio.',
  'maria-fumaca': 'Viaje no cl�ssico Trem Maria Fuma�a e admire os vales, vilarejos e paisagens da Serra Ga�cha.',
  'snowland': 'Viva momentos de divers�o na neve em Gramado. Consulte o atendimento para planejar sua visita ao Snowland.',
  'lumni-transporte': 'Uma experi�ncia imersiva de arte e tecnologia para toda a fam�lia, com transporte confort�vel e seguro.',
  'city-tour-nova-petropolis': 'Explore a cultura alem�, os pontos tur�sticos e a culin�ria de Nova Petr�polis em um roteiro completo.',
  'tour-vinhos-e-sabores': 'Vinhos, produtos coloniais, Catedral de Pedra e Chocolate Gramadense em um roteiro com transporte de ida e volta.',
};
