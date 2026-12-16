/* =====================================================================
   CENTRAL DA REFORMA TRIBUTÁRIA · Ventura Advogados
   Base de dados do site. É ESTE arquivo que se atualiza quando sai
   norma nova (ver ATUALIZAR.md). O index.html só lê daqui.
   Datas no formato AAAA-MM-DD.
   ===================================================================== */
window.DADOS = {
  atualizadoEm: "2026-12-16",

  /* ---------------------------------------------------------------
     LEGISLAÇÃO
     tipo: Emenda Constitucional | Lei Complementar | Medida Provisória |
           Decreto | Resolução do Senado | Resolução CGIBS | Ato Conjunto |
           Projeto em tramitação
     situacao: "Em vigor" | "Em tramitação" | "Alterada" | "Revogada"
     dispositivos: pontos de partida para consulta (não substituem a leitura)
  --------------------------------------------------------------- */
  legislacao: [
    {
      id: "ec132",
      tipo: "Emenda Constitucional",
      nome: "Emenda Constitucional nº 132/2023",
      data: "2023-12-20",
      situacao: "Em vigor",
      ementa: "Altera o Sistema Tributário Nacional: cria o IBS, a CBS e o Imposto Seletivo e fixa a transição de 2026 a 2033.",
      dispositivos: [
        "CF, art. 156-A: IBS (estados, DF e municípios)",
        "CF, art. 195, V: CBS (União)",
        "CF, art. 153, VIII: Imposto Seletivo",
        "ADCT, art. 125: ano-teste de 2026 (CBS 0,9% e IBS 0,1%)",
        "ADCT, art. 126: 2027 – CBS plena, extinção de PIS/Cofins, IPI zerado",
        "ADCT, art. 127: IBS a 0,1% em 2027 e 2028",
        "ADCT, arts. 128 e 129: redução gradual de ICMS e ISS (2029-2032) e extinção em 2033",
        "ADCT, arts. 130 e 131: alíquotas de referência e transição da partilha de receitas"
      ],
      link: "https://www.planalto.gov.br/ccivil_03/constituicao/emendas/emc/emc132.htm"
    },
    {
      id: "lc214",
      tipo: "Lei Complementar",
      nome: "Lei Complementar nº 214/2025",
      data: "2025-01-16",
      situacao: "Em vigor",
      ementa: "Institui o IBS, a CBS e o Imposto Seletivo e regulamenta a reforma do consumo (a principal lei da Reforma). Alterada pela LC 227/2026.",
      dispositivos: [
        "Art. 4º: incidência sobre operações onerosas com bens e serviços",
        "Art. 12: base de cálculo",
        "Arts. 31 a 35: split payment (recolhimento na liquidação financeira)",
        "Art. 41: Simples Nacional e opção pelo regime regular",
        "Arts. 47 e seguintes: não cumulatividade e créditos",
        "Arts. 112 a 124: devolução personalizada (cashback)",
        "Art. 125 e Anexo I: Cesta Básica Nacional (alíquota zero)",
        "Art. 127: redução de 30% (profissões intelectuais regulamentadas)",
        "Art. 128 e seguintes: redução de 60% (saúde, educação, alimentos e outros)",
        "Arts. 343 e seguintes: regras de 2026 a 2032",
        "Arts. 409 e seguintes: Imposto Seletivo"
      ],
      link: "https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp214.htm"
    },
    {
      id: "ato1-2025",
      tipo: "Ato Conjunto",
      nome: "Ato Conjunto RFB/CGIBS nº 1/2025",
      data: "2025-12-22",
      situacao: "Em vigor",
      ementa: "Ano-teste de 2026: dispensa o recolhimento da CBS e do IBS de quem cumprir as obrigações acessórias (destaque em documento fiscal).",
      dispositivos: ["Dispensa de recolhimento em 2026 condicionada ao cumprimento das obrigações acessórias"],
      link: "https://www.gov.br/receitafederal/pt-br"
    },
    {
      id: "lc227",
      tipo: "Lei Complementar",
      nome: "Lei Complementar nº 227/2026",
      data: "2026-01-13",
      situacao: "Em vigor",
      ementa: "Segunda lei da Reforma (origem: PLP 108/2024). Institui o Comitê Gestor do IBS (CG-IBS), o processo administrativo do IBS, regras do ITCMD e altera a LC 214/2025. Sancionada com vetos parciais.",
      dispositivos: [
        "Comitê Gestor do IBS: natureza, sede no DF e governança",
        "Processo administrativo tributário do IBS",
        "Distribuição do produto da arrecadação do IBS entre os entes",
        "ITCMD: regras gerais",
        "Alterações na LC 214 (ex.: arts. 10 e 26); veto ao conceito de desconto incondicional (art. 116, § 5º)"
      ],
      link: "https://www2.camara.leg.br/legin/fed/leicom/2026/leicomplementar-227-13-janeiro-2026-798657-norma-pl.html"
    },
    {
      id: "dec12955",
      tipo: "Decreto",
      nome: "Decreto nº 12.955/2026 – Regulamento da CBS",
      data: "2026-04-29",
      situacao: "Alterada",
      ementa: "Aprova o Regulamento da CBS. Alterado pelo Decreto 13.194/2026.",
      dispositivos: ["Regulamento completo da CBS (texto paralelo ao Regulamento do IBS)"],
      link: "https://www.planalto.gov.br/"
    },
    {
      id: "rescgibs6",
      tipo: "Resolução CGIBS",
      nome: "Resolução CGIBS nº 6/2026 – Regulamento do IBS",
      data: "2026-04-30",
      situacao: "Alterada",
      ementa: "Aprova o Regulamento do IBS. Alterada pela Resolução CGIBS 23/2026.",
      dispositivos: ["Regulamento completo do IBS (texto paralelo ao Regulamento da CBS)"],
      link: "https://www.cgibs.gov.br/"
    },
    {
      id: "mp1399",
      tipo: "Medida Provisória",
      nome: "Medida Provisória nº 1.399/2026",
      data: "2026-11-04",
      situacao: "Em vigor",
      ementa: "Fixa as alíquotas temporárias do Imposto Seletivo para 2027, com cobrança a partir de 2/2/2027 (ex.: veículos de 3,9% a 6,3%; concursos de prognósticos e apostas 0,5%; alíquota zero para veículos de PcD, TEA e taxistas). Conteúdo incorporado ao PL 6.155/2026.",
      dispositivos: ["Alíquotas do IS para 2027", "Executivo deve enviar até 31/5/2027 projeto com as alíquotas a partir de 2028"],
      link: "https://www12.senado.leg.br/noticias/materias/2026/11/05/mp-define-as-aliquotas-do-imposto-seletivo-para-2027"
    },
    {
      id: "pl6155",
      tipo: "Projeto em tramitação",
      nome: "PL nº 6.155/2026 (alíquotas do Imposto Seletivo)",
      data: "2026-12-11",
      situacao: "Em tramitação",
      ementa: "Incorpora o conteúdo da MP 1.399/2026. Aprovado na Câmara (361 x 122). Acompanhar sanção e número da lei.",
      dispositivos: ["Alíquotas do IS para 2027"],
      link: "https://www.camara.leg.br/"
    },
    {
      id: "plp42",
      tipo: "Projeto em tramitação",
      nome: "PLP nº 42/2026 (limites do Imposto Seletivo)",
      data: "2026-03-01",
      situacao: "Em tramitação",
      ementa: "Propõe limites de 0% a 5% para as alíquotas do Imposto Seletivo.",
      dispositivos: [],
      link: "https://www.camara.leg.br/"
    },
    {
      id: "dec13194",
      tipo: "Decreto",
      nome: "Decreto nº 13.194/2026",
      data: "2026-12-02",
      situacao: "Em vigor",
      ementa: "Altera o Regulamento da CBS: substituição de documentos fiscais com erro, torna em permuta imobiliária, brindes e doações, cooperativas, pagamento antecipado, créditos presumidos de estoque (memória de cálculo) e DeRE. Regras da ZFM e ALC (arts. 528 a 536) com efeitos a partir de 1/1/2027.",
      dispositivos: ["Maioria vigente desde 2/12/2026", "Arts. 528 a 536 (ZFM/ALC): efeitos em 1/1/2027"],
      link: "https://www.gov.br/fazenda/pt-br/assuntos/noticias/2026/dezembro/fazenda-e-cgibs-aperfeicoam-regulamento-da-cbs-e-do-ibs-para-facilitar-implementacao-da-reforma-tributaria"
    },
    {
      id: "rescgibs23",
      tipo: "Resolução CGIBS",
      nome: "Resolução CGIBS nº 23/2026",
      data: "2026-12-02",
      situacao: "Em vigor",
      ementa: "Altera o Regulamento do IBS, em paralelo ao Decreto 13.194/2026. Parte dos dispositivos produz efeitos em 2027 e 2029.",
      dispositivos: ["Mesmos temas do Decreto 13.194/2026, aplicados ao IBS"],
      link: "https://www.gov.br/receitafederal/pt-br/assuntos/noticias/2026/dezembro/mf-e-cgibs-aperfeicoam-regulamento-da-cbs-e-do-ibs-para-ampliar-seguranca-juridica-e-facilitar-implementacao-da-reforma-tributaria"
    },
    {
      id: "ato12-2026",
      tipo: "Ato Conjunto",
      nome: "Ato Conjunto RFB/CGIBS nº 12/2026",
      data: "2026-12-09",
      situacao: "Em vigor",
      ementa: "Consolida as regras de 18 documentos fiscais eletrônicos para a CBS e o IBS. Não altera incidência, base, alíquota nem sujeição passiva.",
      dispositivos: ["Leiautes e regras de emissão dos DF-e"],
      link: "https://www.gov.br/receitafederal/pt-br/assuntos/noticias/2026/dezembro/reforma-tributaria-receita-federal-e-comite-gestor-do-ibs-consolidam-regras-sobre-documentos-fiscais-eletronicos"
    },
    {
      id: "rsf61",
      tipo: "Resolução do Senado",
      nome: "Resolução do Senado Federal nº 61/2026",
      data: "2026-12-10",
      situacao: "Em vigor",
      ementa: "Fixa a alíquota de referência da CBS para 2027 em 10,5% (o TCU havia calculado 11,3%) e o redutor das compras públicas em 39,7%. Publicada no DOU de 11/12/2026.",
      dispositivos: ["Alíquota de referência da CBS 2027: 10,5%", "Redutor de compras governamentais: 39,7%"],
      link: "https://www2.camara.leg.br/legin/fed/ressen/2026/resolucao-61-10-dezembro-2026-800467-publicacaooriginal-182479-pl.html"
    }
  ],

  /* ---------------------------------------------------------------
     CRONOGRAMA (o site marca sozinho o que já passou e o que vem)
     destaque: true = aparece no topo como marco principal
  --------------------------------------------------------------- */
  cronograma: [
    { data: "2023-12-20", titulo: "EC 132/2023 promulgada", texto: "Começa a Reforma Tributária do consumo.", fonte: "EC 132/2023" },
    { data: "2025-01-16", titulo: "LC 214/2025 sancionada", texto: "Institui IBS, CBS e Imposto Seletivo.", fonte: "LC 214/2025" },
    { data: "2026-01-01", titulo: "Ano-teste: CBS 0,9% e IBS 0,1%", texto: "Destaque obrigatório nos documentos fiscais. Valores compensáveis com PIS/Cofins; recolhimento dispensado para quem cumpre as obrigações acessórias.", fonte: "ADCT art. 125; Ato Conjunto RFB/CGIBS 1/2025", destaque: true },
    { data: "2026-01-13", titulo: "LC 227/2026 sancionada", texto: "Cria o Comitê Gestor do IBS e o processo administrativo do IBS; altera a LC 214.", fonte: "LC 227/2026" },
    { data: "2026-04-29", titulo: "Regulamentos da CBS e do IBS", texto: "Decreto 12.955/2026 (CBS) e Resolução CGIBS 6/2026 (IBS, 30/4).", fonte: "Decreto 12.955/2026; Res. CGIBS 6/2026" },
    { data: "2026-11-04", titulo: "MP 1.399/2026: alíquotas do Imposto Seletivo", texto: "Alíquotas temporárias do IS para 2027.", fonte: "MP 1.399/2026" },
    { data: "2026-12-02", titulo: "Revisão dos regulamentos", texto: "Decreto 13.194/2026 e Resolução CGIBS 23/2026 alteram os regulamentos da CBS e do IBS.", fonte: "Decreto 13.194/2026; Res. CGIBS 23/2026" },
    { data: "2026-12-10", titulo: "CBS 2027: alíquota de referência de 10,5%", texto: "Senado fixa a alíquota de referência e o redutor de 39,7% nas compras públicas.", fonte: "Res. SF 61/2026" },
    { data: "2026-12-15", titulo: "Fim do prazo de opção das cooperativas", texto: "Prazo para optar pelo regime específico das cooperativas (definido por decisão judicial).", fonte: "Regulamentos CBS/IBS" },
    { data: "2027-01-01", titulo: "CBS passa a valer; PIS e Cofins extintos", texto: "CBS cobrada com a alíquota de referência reduzida em 0,1 ponto percentual; IPI zerado (exceto produtos com industrialização incentivada na ZFM); IBS a 0,1% em 2027 e 2028; split payment começa de forma gradual.", fonte: "ADCT arts. 126 e 127; LC 214; Res. SF 61/2026", destaque: true },
    { data: "2027-02-02", titulo: "Início da cobrança do Imposto Seletivo", texto: "Alíquotas temporárias da MP 1.399/2026.", fonte: "MP 1.399/2026", destaque: true },
    { data: "2027-05-31", titulo: "Prazo: projeto com alíquotas do IS a partir de 2028", texto: "Executivo deve enviar ao Congresso.", fonte: "MP 1.399/2026" },
    { data: "2029-01-01", titulo: "Começa a substituição de ICMS e ISS pelo IBS", texto: "ICMS e ISS caem 10% em 2029, 20% em 2030, 30% em 2031 e 40% em 2032; o IBS sobe na mesma medida. Começa também a transição de 50 anos da partilha de receitas.", fonte: "ADCT arts. 128 e 131", destaque: true },
    { data: "2033-01-01", titulo: "ICMS e ISS extintos: IBS e CBS plenos", texto: "Fim da transição dos tributos sobre o consumo.", fonte: "ADCT art. 129", destaque: true }
  ],

  /* Pontos de atenção (aparecem ao lado do cronograma) */
  alertas: [
    "Noventena: há tese de que a cobrança da CBS entre 1/1 e 11/3/2027 pode ser questionada, porque a alíquota de referência só foi publicada em 11/12/2026.",
    "Créditos presumidos sobre estoques na entrada da CBS passam a exigir memória de cálculo e documentos (Decreto 13.194/2026).",
    "Split payment não estará 100% pronto na estreia da CBS: a adoção será gradual."
  ],

  /* ---------------------------------------------------------------
     MAPA MENTAL: ramos ao redor do tema central.
     Cada item: t = título, d = explicação, f = fundamento
  --------------------------------------------------------------- */
  mapa: {
    centro: "Reforma Tributária do Consumo",
    ramos: [
      { nome: "Novos tributos", cor: "#e3232e", itens: [
        { t: "CBS", d: "Contribuição federal sobre bens e serviços; substitui PIS e Cofins a partir de 2027.", f: "CF art. 195, V; LC 214/2025" },
        { t: "IBS", d: "Imposto de estados, DF e municípios; substitui ICMS e ISS até 2033. Administrado pelo Comitê Gestor.", f: "CF art. 156-A; LC 214/2025; LC 227/2026" },
        { t: "Imposto Seletivo", d: "Tributo federal extrafiscal sobre bens e serviços prejudiciais à saúde ou ao meio ambiente. Cobrança a partir de 2/2/2027.", f: "CF art. 153, VIII; LC 214, arts. 409 e ss.; MP 1.399/2026" }
      ]},
      { nome: "O que acaba", cor: "#8a8aa8", itens: [
        { t: "PIS e Cofins", d: "Extintos em 2027, quando a CBS passa a valer.", f: "ADCT art. 126" },
        { t: "IPI", d: "Alíquotas zeradas em 2027, exceto produtos com industrialização incentivada na Zona Franca de Manaus.", f: "ADCT art. 126" },
        { t: "ICMS e ISS", d: "Reduzidos de 2029 a 2032 e extintos em 2033.", f: "ADCT arts. 128 e 129" }
      ]},
      { nome: "Características", cor: "#3d6fd6", itens: [
        { t: "IVA dual", d: "Dois tributos com a mesma base (CBS federal e IBS subnacional), regras harmonizadas.", f: "CF arts. 156-A e 195, V" },
        { t: "Não cumulatividade plena", d: "Crédito amplo de tudo o que foi pago na etapa anterior, exceto uso e consumo pessoal.", f: "LC 214, arts. 47 e ss." },
        { t: "Princípio do destino", d: "O tributo pertence ao local de consumo, não ao de origem.", f: "CF art. 156-A, § 1º, VII; LC 214/2025" },
        { t: "Cobrança por fora", d: "O tributo não integra a própria base de cálculo; transparência para o consumidor.", f: "CF art. 156-A, § 1º, IX; LC 214, art. 12" }
      ]},
      { nome: "Alíquotas e benefícios", cor: "#d99a1a", itens: [
        { t: "Alíquota de referência", d: "Fixada pelo Senado. CBS 2027: 10,5% (cobrança reduzida em 0,1 p.p.).", f: "ADCT art. 130; Res. SF 61/2026" },
        { t: "Redução de 30%", d: "Serviços de profissões intelectuais regulamentadas (advogados, contadores, engenheiros etc.).", f: "LC 214, art. 127" },
        { t: "Redução de 60%", d: "Saúde, educação, alimentos, insumos agropecuários, produções culturais, entre outros.", f: "LC 214, arts. 128 e ss." },
        { t: "Cesta Básica Nacional", d: "Alíquota zero para os itens do Anexo I.", f: "LC 214, art. 125 e Anexo I" },
        { t: "Cashback", d: "Devolução personalizada a famílias de baixa renda do CadÚnico.", f: "LC 214, arts. 112 a 124" }
      ]},
      { nome: "Arrecadação", cor: "#1f9e74", itens: [
        { t: "Split payment", d: "O tributo é separado e recolhido no momento do pagamento. Adoção gradual a partir de 2027.", f: "LC 214, arts. 31 a 35" },
        { t: "Comitê Gestor do IBS", d: "Arrecada, fiscaliza e distribui o IBS entre estados e municípios.", f: "LC 227/2026" },
        { t: "Documentos fiscais", d: "18 documentos fiscais eletrônicos com campos de CBS e IBS.", f: "Ato Conjunto RFB/CGIBS 12/2026" },
        { t: "Compras públicas", d: "Redutor de 39,7% em 2027 nas aquisições pela administração pública.", f: "Res. SF 61/2026" }
      ]},
      { nome: "Regimes", cor: "#7b4bc4", itens: [
        { t: "Simples Nacional", d: "Pode recolher CBS/IBS dentro do DAS ou optar pelo regime regular para transferir crédito integral.", f: "LC 214, art. 41" },
        { t: "Regimes específicos", d: "Combustíveis, serviços financeiros, planos de saúde, bens imóveis, cooperativas, bares e restaurantes, hotelaria e turismo, SAF.", f: "LC 214, Título V" },
        { t: "Zona Franca de Manaus", d: "Benefícios mantidos; IPI preservado para produtos incentivados.", f: "LC 214, arts. 439 e ss.; Decreto 13.194/2026" }
      ]},
      { nome: "Transição", cor: "#242442", itens: [
        { t: "2026", d: "Ano-teste: CBS 0,9% e IBS 0,1%, compensáveis e com recolhimento dispensado.", f: "ADCT art. 125" },
        { t: "2027–2028", d: "CBS plena, IS em vigor, IBS a 0,1%.", f: "ADCT arts. 126 e 127" },
        { t: "2029–2032", d: "ICMS e ISS caem 10%, 20%, 30% e 40%; o IBS sobe.", f: "ADCT art. 128" },
        { t: "2033", d: "Modelo novo pleno; ICMS e ISS extintos.", f: "ADCT art. 129" }
      ]}
    ]
  }
};
