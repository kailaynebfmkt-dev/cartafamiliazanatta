/* ============================================================
   CARTA · Família Zanatta Restaurante
   Tudo que aparece no site vem daqui. Para editar nomes, preços
   ou descrições, mexa só neste arquivo (veja EDITAR.md).

   Cada drink/garrafa aponta para uma pasta em /drinks/<pasta>/
   - poster.webp          imagem do card (obrigatória)
   - 01.webp … NN.webp    sequência 360° (24 a 36 fotos). Informe "frames: NN".
   Com frames: 1 o destaque mostra a foto única (sem giro).
   ATENÇÃO: os 36 quadros atuais foram SIMULADOS a partir de uma foto só (a foto é
   "enrolada" num cilindro e girada). Troque por fotos reais em prato giratório quando tiver.
   ============================================================ */

window.CARTA = {
  restaurante: "Família Zanatta",

  /* Abas do topo. "tipo" liga a aba a uma seção da página. */
  abas: [
    { id: "autorais", rotulo: "Drinks Autorais" },
    { id: "classicos", rotulo: "Clássicos" },
    { id: "semalcool", rotulo: "Sem Álcool" },
    { id: "destilados", rotulo: "Destilados & Cervejas" },
    { id: "tintos", rotulo: "Tintos", vinho: true },
    { id: "brancos", rotulo: "Brancos", vinho: true },
    { id: "roses", rotulo: "Rosés", vinho: true },
    { id: "espumantes", rotulo: "Espumantes", vinho: true }
  ],

  secoes: [
    {
      id: "autorais",
      titulo: "Drinks Autorais",
      sub: "Criações da casa, preparadas ao seu gosto"
    },
    {
      id: "classicos",
      titulo: "Clássicos",
      sub: "Receitas que atravessam gerações"
    },
    {
      id: "semalcool",
      titulo: "Sem Álcool",
      sub: "Todo o requinte, sem o teor"
    },
    {
      id: "destilados",
      titulo: "Destilados & Cervejas",
      sub: "Dose ou garrafa, servidos com gelo e cerimônia"
    }
  ],

  /* ---------- DRINKS E GARRAFAS ---------- */
  itens: [
    /* ===== AUTORAIS ===== */
    {
      id: "azul-zanatta",
      secao: "autorais",
      pasta: "azul-zanatta",
      frames: 36,
      nome: "Azul Zanatta",
      resumo: "Curaçau azul, vodca e cítricos",
      descricao: "Um azul profundo, cristalino e refrescante. Entrada cítrica e vibrante, meio de boca suave com notas de laranja amarga e final longo, levemente adocicado, coroado por uma cereja.",
      ingredientes: ["Vodca", "Licor de curaçau azul", "Suco de limão-siciliano", "Xarope de açúcar", "Gelo", "Fatia de laranja e cereja"],
      teor: "Médio-alto · cerca de 14% vol.",
      preco: "R$ 42"
    },
    {
      id: "tropical-zanatta",
      secao: "autorais",
      pasta: "tropical-zanatta",
      frames: 36,
      nome: "Tropical Zanatta",
      resumo: "Frutas vermelhas, laranja e hortelã",
      descricao: "Cor de pôr do sol, frutado e macio. Laranja fresca e frutas vermelhas no início, final fresco de hortelã e uma pontinha de acidez que pede outro gole.",
      ingredientes: ["Vodca", "Licor de pêssego", "Suco de laranja", "Cranberry", "Hortelã fresca", "Rodela de limão-siciliano"],
      teor: "Médio · cerca de 10% vol.",
      preco: "R$ 38"
    },
    {
      id: "jardim-de-frutas",
      secao: "autorais",
      pasta: "jardim-de-frutas",
      frames: 36,
      nome: "Jardim de Frutas",
      resumo: "Vinho, frutas frescas e espumante",
      descricao: "Uma taça generosa de frutas da estação maceradas em vinho, com laranja, morango, amora e framboesa. Leve, aromática, perfumada de hortelã; perfeita para abrir a refeição.",
      ingredientes: ["Vinho tinto leve", "Licor de laranja", "Morango, amora e framboesa", "Laranja", "Espumante", "Hortelã"],
      teor: "Baixo-médio · cerca de 8% vol.",
      preco: "R$ 46"
    },

    /* ===== CLÁSSICOS ===== */
    {
      id: "pina-colada",
      secao: "classicos",
      pasta: "pina-colada",
      frames: 36,
      nome: "Piña Colada",
      resumo: "Rum, coco e abacaxi",
      descricao: "Cremosa e aveludada, com o doce do abacaxi maduro, o coco ao fundo e a maciez do rum branco. Servida bem gelada, com fatia de abacaxi e cereja.",
      ingredientes: ["Rum branco", "Creme de coco", "Suco de abacaxi", "Gelo", "Abacaxi e cereja"],
      teor: "Médio · cerca de 11% vol.",
      preco: "R$ 36"
    },
    {
      id: "cosmopolitan",
      secao: "classicos",
      pasta: "cosmopolitan",
      frames: 36,
      nome: "Cosmopolitan",
      resumo: "Vodca, cranberry e limão",
      descricao: "Rubi translúcido, seco e elegante. Acidez viva do limão e do cranberry, toque de laranja e um final limpo. Servido em taça de martíni com cerejas.",
      ingredientes: ["Vodca", "Licor de laranja", "Suco de cranberry", "Suco de limão", "Cerejas"],
      teor: "Alto · cerca de 20% vol.",
      preco: "R$ 40"
    },
    {
      id: "caipirinha",
      secao: "classicos",
      pasta: "caipirinha",
      frames: 36,
      nome: "Caipirinha de Limão",
      resumo: "Cachaça, limão e açúcar",
      descricao: "A brasileira de sempre: limão fresco macerado na hora, cachaça de alambique e gelo em abundância. Cítrica, direta e perfumada.",
      ingredientes: ["Cachaça de alambique", "Limão", "Açúcar", "Gelo", "Hortelã (opcional)"],
      teor: "Alto · cerca de 18% vol.",
      preco: "R$ 28"
    },

    /* ===== SEM ÁLCOOL ===== */
    {
      id: "caipirinha-zero",
      secao: "semalcool",
      pasta: "caipirinha",
      frames: 36,
      nome: "Caipirinha Sem Álcool",
      resumo: "Limão, hortelã e água com gás",
      descricao: "Todo o frescor do limão macerado, com hortelã e um toque de água com gás no lugar da cachaça. Cítrica, leve e muito refrescante.",
      ingredientes: ["Limão", "Hortelã", "Açúcar", "Água com gás", "Gelo"],
      teor: "Sem álcool · 0% vol.",
      preco: "R$ 22"
    },
    {
      id: "pina-colada-virgem",
      secao: "semalcool",
      pasta: "pina-colada",
      frames: 36,
      nome: "Piña Colada Virgem",
      resumo: "Coco, abacaxi e baunilha",
      descricao: "A mesma cremosidade da clássica, sem o rum: abacaxi maduro, creme de coco e uma lembrança de baunilha, batidos com gelo.",
      ingredientes: ["Creme de coco", "Suco de abacaxi", "Baunilha", "Gelo", "Abacaxi"],
      teor: "Sem álcool · 0% vol.",
      preco: "R$ 24"
    },
    {
      id: "coca-cola",
      secao: "semalcool",
      pasta: "coca-cola",
      frames: 36,
      nome: "Coca-Cola",
      resumo: "Garrafa de vidro gelada",
      descricao: "Servida na tradicional garrafa de vidro, bem gelada, com gelo e rodela de limão se preferir.",
      ingredientes: ["Refrigerante de cola"],
      teor: "Sem álcool · 0% vol.",
      preco: "R$ 9",
      unidade: "garrafa 250 ml"
    },

    /* ===== DESTILADOS & CERVEJAS ===== */
    {
      id: "johnnie-walker-red",
      secao: "destilados",
      pasta: "johnnie-walker-red",
      frames: 36,
      nome: "Johnnie Walker Red Label",
      resumo: "Blended scotch whisky",
      descricao: "Escocês vivo e especiado, com notas de frutas vermelhas, pimenta e um fundo de turfa suave. Ideal com gelo ou em coquetéis.",
      ingredientes: ["Escócia", "Blended scotch", "Garrafa 700 ml"],
      teor: "40% vol.",
      preco: "R$ 24",
      unidade: "dose 50 ml",
      preco2: "R$ 280",
      unidade2: "garrafa 700 ml"
    },
    {
      id: "old-parr-12",
      secao: "destilados",
      pasta: "old-parr-12",
      frames: 36,
      nome: "Grand Old Parr 12 anos",
      resumo: "Blended scotch whisky extra rico",
      descricao: "Envelhecido por no mínimo doze anos. Macio, redondo e frutado, com mel, frutas secas e um toque defumado muito sutil no final.",
      ingredientes: ["Escócia", "Blended scotch 12 anos", "Garrafa 750 ml"],
      teor: "40% vol.",
      preco: "R$ 30",
      unidade: "dose 50 ml",
      preco2: "R$ 360",
      unidade2: "garrafa 750 ml"
    },
    {
      id: "jack-daniels",
      secao: "destilados",
      pasta: "jack-daniels",
      frames: 36,
      nome: "Jack Daniel's Old No. 7",
      resumo: "Tennessee whiskey",
      descricao: "Filtrado em carvão de bordo, doce e encorpado: baunilha, caramelo e um leve toque de madeira tostada. Excelente puro, com gelo ou com refrigerante.",
      ingredientes: ["Tennessee, EUA", "Whiskey de milho", "Garrafa 1 L"],
      teor: "40% vol.",
      preco: "R$ 26",
      unidade: "dose 50 ml",
      preco2: "R$ 320",
      unidade2: "garrafa 1 L"
    },
    {
      id: "licor-43",
      secao: "destilados",
      pasta: "licor-43",
      frames: 36,
      nome: "Licor 43",
      resumo: "Licor espanhol de cítricos e baunilha",
      descricao: "Dourado e aveludado, feito com cítricos do Mediterrâneo e baunilha. Doce na medida, ótimo como digestivo, com gelo ou sobre sorvete.",
      ingredientes: ["Espanha", "Cítricos e especiarias", "Garrafa 700 ml"],
      teor: "31% vol.",
      preco: "R$ 22",
      unidade: "dose 50 ml",
      preco2: "R$ 260",
      unidade2: "garrafa 700 ml"
    },
    {
      id: "ballena",
      secao: "destilados",
      pasta: "ballena",
      frames: 36,
      nome: "Licor Ballena",
      resumo: "Morango, tequila e leite",
      descricao: "Licor cremoso de morango com tequila. Doce, aveludado e bem gelado: ótimo como sobremesa líquida.",
      ingredientes: ["Morango", "Tequila", "Leite", "Garrafa 750 ml"],
      teor: "16% vol.",
      preco: "R$ 20",
      unidade: "dose 50 ml",
      preco2: "R$ 150",
      unidade2: "garrafa 750 ml"
    },
    {
      id: "heineken",
      secao: "destilados",
      pasta: "heineken",
      frames: 36,
      nome: "Heineken",
      resumo: "Cerveja lager premium, long neck",
      descricao: "Lager holandesa de amargor equilibrado e notas de malte e frutas. Servida bem gelada, com copo.",
      ingredientes: ["Holanda", "Lager", "Long neck 330 ml"],
      teor: "5% vol.",
      preco: "R$ 14",
      unidade: "long neck 330 ml"
    }
  ],

  /* ---------- VINHOS ---------- */
  /* tipo: tintos | brancos | roses | espumantes
     taca: preço da taça ("" se não houver)   garrafa: preço da garrafa */
  vinhos: [
    { tipo: "tintos", nome: "Catena Malbec", uva: "Malbec", regiao: "Mendoza, Argentina", harmoniza: "Cortes bovinos grelhados, costela no bafo", taca: "R$ 34", garrafa: "R$ 168" },
    { tipo: "tintos", nome: "Pizzato Reserva", uva: "Merlot", regiao: "Vale dos Vinhedos, Brasil", harmoniza: "Massas com ragu, risoto de funghi", taca: "R$ 30", garrafa: "R$ 149" },
    { tipo: "tintos", nome: "Miolo Single Vineyard", uva: "Tannat", regiao: "Campanha Gaúcha, Brasil", harmoniza: "Cordeiro, carnes de caça, queijos curados", taca: "R$ 38", garrafa: "R$ 189" },
    { tipo: "tintos", nome: "Santa Helena Reserva", uva: "Cabernet Sauvignon", regiao: "Vale Central, Chile", harmoniza: "Filé ao molho de vinho, polenta frita", taca: "R$ 26", garrafa: "R$ 128" },
    { tipo: "tintos", nome: "Esteva Reserva", uva: "Touriga Nacional e Touriga Franca", regiao: "Douro, Portugal", harmoniza: "Bacalhau gratinado, assados de forno", taca: "", garrafa: "R$ 198" },

    { tipo: "brancos", nome: "Casa Valduga Chardonnay", uva: "Chardonnay", regiao: "Vale dos Vinhedos, Brasil", harmoniza: "Frutos do mar, risoto de camarão", taca: "R$ 30", garrafa: "R$ 145" },
    { tipo: "brancos", nome: "Villa Francioni Sauvignon Blanc", uva: "Sauvignon Blanc", regiao: "Serra Catarinense, Brasil", harmoniza: "Saladas, peixes grelhados, carpaccio", taca: "R$ 32", garrafa: "R$ 155" },
    { tipo: "brancos", nome: "Trapiche Riesling", uva: "Riesling", regiao: "Mendoza, Argentina", harmoniza: "Entradas leves, queijos frescos", taca: "R$ 26", garrafa: "R$ 124" },
    { tipo: "brancos", nome: "Quinta da Aveleda Alvarinho", uva: "Alvarinho", regiao: "Vinho Verde, Portugal", harmoniza: "Ostras, camarões, sushi e sashimi", taca: "", garrafa: "R$ 176" },

    { tipo: "roses", nome: "Salton Rosé", uva: "Merlot e Pinot Noir", regiao: "Serra Gaúcha, Brasil", harmoniza: "Massas ao molho branco, aves, entradas frias", taca: "R$ 24", garrafa: "R$ 112" },
    { tipo: "roses", nome: "Miolo Seleção Rosé", uva: "Pinot Noir", regiao: "Campanha Gaúcha, Brasil", harmoniza: "Salmão, camarões, tábua de frios", taca: "R$ 26", garrafa: "R$ 119" },
    { tipo: "roses", nome: "M. Chapoutier Rosé", uva: "Grenache e Syrah", regiao: "Vale do Rhône, França", harmoniza: "Salada Zanatta, peixes", taca: "", garrafa: "R$ 210" },

    { tipo: "espumantes", nome: "Chandon Brut", uva: "Chardonnay e Pinot Noir", regiao: "Garibaldi, Brasil", harmoniza: "Aperitivo, frutos do mar, ostras", taca: "R$ 28", garrafa: "R$ 138" },
    { tipo: "espumantes", nome: "Cave Geisse Brut Nature", uva: "Chardonnay e Pinot Noir", regiao: "Pinto Bandeira, Brasil", harmoniza: "Entradas, sushi, queijos cremosos", taca: "R$ 36", garrafa: "R$ 175" },
    { tipo: "espumantes", nome: "Salton Moscatel", uva: "Moscatel", regiao: "Serra Gaúcha, Brasil", harmoniza: "Sobremesas, frutas, torta de limão", taca: "R$ 24", garrafa: "R$ 109" },
    { tipo: "espumantes", nome: "Veuve Clicquot Brut", uva: "Pinot Noir, Chardonnay e Pinot Meunier", regiao: "Champagne, França", harmoniza: "Ocasiões especiais, caviar, queijos maturados", taca: "", garrafa: "R$ 690" }
  ]
};
