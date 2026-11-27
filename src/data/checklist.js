// Catálogo de itens do enxoval. Para alterar nomes/quantidades, edite este arquivo.
// Os IDs são estáveis: não os altere depois de começar a marcar itens.
export const sections = [
  {
    id: 'roupas',
    title: '1. Roupas',
    items: [
      ['2 bodies manga longa — tamanho 50', '2 bodies manga longa — tamanho 50'],
      ['5 bodies manga longa — tamanho 56', '5 bodies manga longa — tamanho 56'],
      ['4 bodies manga longa — tamanho 62', '4 bodies manga longa — tamanho 62'],
      ['2 bodies manga curta — tamanho 56', '2 bodies manga curta — tamanho 56'],
      ['3 bodies manga curta — tamanho 62', '3 bodies manga curta — tamanho 62'],
      ['2 macacões — tamanho 50', '2 macacões — tamanho 50'],
      ['5 macacões — tamanho 56', '5 macacões — tamanho 56'],
      ['4 macacões — tamanho 62', '4 macacões — tamanho 62'],
      ['3 macacões mais quentinhos', '3 macacões mais quentinhos'],
      ['3 calças com pezinho', '3 calças com pezinho'],
      ['4 casaquinhos', '4 casaquinhos'],
      ['6 pares de meias', '6 pares de meias'],
      ['2 gorros para passeio', '2 gorros para passeio'],
      ['2 conjuntos para a maternidade', '2 conjuntos para a maternidade']
    ]
  },
  {
    id: 'quarto-sono',
    title: '2. Quarto e sono',
    items: [
      ['1 berço ou moisés seguro', '1 berço ou moisés seguro'],
      ['1 colchão firme e plano, adequado ao berço', '1 colchão firme e plano, adequado ao berço'],
      ['3 lençóis com elástico', '3 lençóis com elástico'],
      ['2 protetores impermeáveis de colchão', '2 protetores impermeáveis de colchão'],
      ['1 saco de dormir adequado ao tamanho e à temperatura (ex.: 2,5 TOG se apropriado)', '1 saco de dormir adequado ao tamanho e à temperatura (ex.: 2,5 TOG se apropriado)'],
      ['1 termômetro de ambiente', '1 termômetro de ambiente']
    ]
  },
  {
    id: 'higiene',
    title: '3. Banho, higiene e troca',
    items: [
      ['2 toalhas com capuz', '2 toalhas com capuz'],
      ['4 fraldinhas de boca', '4 fraldinhas de boca'],
      ['6 fraldas de pano', '6 fraldas de pano'],
      ['1 banheira simples', '1 banheira simples'],
      ['1 trocador impermeável', '1 trocador impermeável'],
      ['1 termômetro digital', '1 termômetro digital'],
      ['1 sabonete suave para bebê', '1 sabonete suave para bebê'],
      ['1 creme de proteção para assaduras', '1 creme de proteção para assaduras'],
      ['1 pacote de compressas de algodão', '1 pacote de compressas de algodão'],
      ['1 pacote pequeno de fraldas tamanho 1', '1 pacote pequeno de fraldas tamanho 1'],
      ['1 pacote pequeno de fraldas tamanho 2', '1 pacote pequeno de fraldas tamanho 2']
    ]
  },
  {
    id: 'alimentacao',
    title: '4. Amamentação e fórmula',
    items: [
      ['2 sutiãs de amamentação', '2 sutiãs de amamentação'],
      ['1 caixa de absorventes para seios', '1 caixa de absorventes para seios'],
      ['1 almofada de amamentação (opcional)', '1 almofada de amamentação (opcional)'],
      ['2 mamadeiras pequenas', '2 mamadeiras pequenas'],
      ['2 bicos de fluxo lento para recém-nascido, compatíveis com as mamadeiras', '2 bicos de fluxo lento para recém-nascido, compatíveis com as mamadeiras'],
      ['1 escova para mamadeiras', '1 escova para mamadeiras'],
      ['1 método adequado de esterilização', '1 método adequado de esterilização']
    ]
  },
  {
    id: 'passeio',
    title: '5. Passeio e maternidade',
    items: [
      ['1 carrinho adequado desde o nascimento', '1 carrinho adequado desde o nascimento'],
      ['1 bebê conforto homologado para automóvel', '1 bebê conforto homologado para automóvel'],
      ['1 bolsa maternidade (uma mochila também pode servir)', '1 bolsa maternidade (uma mochila também pode servir)'],
      ['1 trocador portátil', '1 trocador portátil'],
      ['1 capa de chuva compatível com o carrinho', '1 capa de chuva compatível com o carrinho'],
      ['1 manta para passeio', '1 manta para passeio'],
      ['1 casaco mais quentinho para o bebê', '1 casaco mais quentinho para o bebê'],
      ['1 muda extra para a saída do hospital', '1 muda extra para a saída do hospital'],
      ['1 saquinho para roupas sujas', '1 saquinho para roupas sujas']
    ]
  }
].map(section => ({
  ...section,
  items: section.items.map(([id, label], index) => ({ id: `${section.id}-${index + 1}`, label }))
}));
