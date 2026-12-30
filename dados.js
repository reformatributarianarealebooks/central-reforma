/* =====================================================================
   CENTRAL DA REFORMA TRIBUTÁRIA · Ventura Advogados
   Base de dados do site. É ESTE arquivo que se atualiza quando sai
   norma nova (ver ATUALIZAR.md). O index.html só lê daqui.
   Datas no formato AAAA-MM-DD.
   ===================================================================== */
window.DADOS = {
  atualizadoEm: "2026-12-30",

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
      situacao: "Alterada",
      ementa: "Fixa as alíquotas temporárias do Imposto Seletivo para 2027, com cobrança a partir de 2/2/2027 (ex.: veículos de 3,9% a 6,3%; concursos de prognósticos e apostas 0,5%; alíquota zero para veículos de PcD, TEA e taxistas). Conteúdo incorporado à Lei 15.588/2026 (cap. IV). Pelo acordo homologado no STF (ADIs 8.053 e 8.071), a cobrança do IS começa em 1º/3/2027.",
      dispositivos: ["Alíquotas do IS para 2027", "Executivo deve enviar até 31/5/2027 projeto com as alíquotas a partir de 2028"],
      link: "https://www12.senado.leg.br/noticias/materias/2026/11/05/mp-define-as-aliquotas-do-imposto-seletivo-para-2027"
    },
    {"id": "lei15588", "tipo": "Lei", "nome": "Lei nº 15.588/2026 (ex-PL 6.155/2026)", "data": "2026-12-15", "situacao": "Em vigor", "ementa": "Sancionada sem vetos (DOU 16/12/2026). Capítulo IV (arts. 17 a 32): Regime de Implementação Gradual do Imposto Seletivo, com as alíquotas de 2027 calculadas a partir da TIPI (veículos, aeronaves, embarcações, fumígenos, bebidas alcoólicas e açucaradas, minerais, apostas). Pela lei, o capítulo produz efeitos em 2/2/2027; pelo acordo homologado no STF, a cobrança do IS começa em 1º/3/2027. A lei também institui a CIDE-Digital, eleva a CSLL dos bancos e muda o IR de LCI e LCA.", "dispositivos": ["Art. 17 a 30: alíquotas do IS para 2027", "Art. 31: Executivo envia até 31/5/2027 projeto com as alíquotas do IS a partir de 2028", "Art. 40, III: efeitos do capítulo do IS a partir de 2/2/2027 (ver acordo no STF: 1º/3/2027)"], "link": "https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2026/lei/l15588.htm"},
    {"id": "ec143", "tipo": "Emenda Constitucional", "nome": "Emenda Constitucional nº 143/2026", "data": "2026-12-11", "situacao": "Em vigor", "ementa": "Publicada no DOU de 13/12/2026 (edição extra). Reescreve o art. 126 do ADCT e cria o art. 126-A: o IPI vai a zero com a CBS, exceto (a) produtos com industrialização incentivada na Zona Franca de Manaus e (b) produtos sujeitos ao Imposto Seletivo, que continuam pagando IPI até as alíquotas do IS produzirem efeito. Também autoriza a CIDE sobre serviços digitais (CF, art. 149, § 5º) e exige compensação para novos benefícios fiscais (CF, art. 164-B).", "dispositivos": ["ADCT art. 126, III: IPI zerado, salvo ZFM e produtos do IS", "ADCT art. 126-A: IS cobrado e IPI encerrado nos produtos do IS quando as alíquotas do IS produzirem efeito", "CF art. 149, § 5º: CIDE-Digital", "CF art. 164-B: compensação de benefícios fiscais"], "link": "https://www.planalto.gov.br/ccivil_03/constituicao/emendas/emc/emc143.htm"},
    {"id": "lc242", "tipo": "Lei Complementar", "nome": "Lei Complementar nº 242/2026", "data": "2026-12-18", "situacao": "Em vigor", "ementa": "Altera a LC 214/2025: no transporte aéreo regular de passageiros, aplica-se a alíquota de IBS/CBS vigente na confirmação da emissão do bilhete, mesmo que o voo seja depois (art. 10-A); muda o crédito presumido na compra de resíduos sólidos de coletores incentivados e cria o diferimento de IBS/CBS nesses fornecimentos e serviços (art. 170-A). Trata ainda da CBS nas operações da Copa do Mundo Feminina FIFA 2027, das receitas de PDP do SUS e do fomento cultural, e exclui incentivos à cultura e ao esporte do corte da LC 224/2025. Vigência: arts. 4º e 6º na publicação; demais a partir de 1º/1/2027.", "dispositivos": ["LC 214, art. 10-A: alíquota na data de emissão do bilhete aéreo", "LC 214, art. 170-A: diferimento em resíduos sólidos", "Art. 8º: vigência"], "link": "https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp242.htm"},
    {"id": "stf-adiamento", "tipo": "Decisão do STF", "nome": "Acordo homologado no STF: início da CBS, IBS e IS em 1º/3/2027 (ADIs 8.053 e 8.071)", "data": "2026-12-21", "situacao": "Em vigor", "ementa": "O relator, Min. Dias Toffoli, homologou com eficácia imediata o acordo entre União, CGIBS e confederações empresariais: a incidência e a cobrança da CBS, do IBS e do Imposto Seletivo começam em 1º/3/2027 (data declarada definitiva e improrrogável). Até 28/2/2027 seguem PIS/Cofins, IPI e IOF-Seguros como hoje. A decisão aguarda referendo do Plenário (o Min. Flávio Dino pediu destaque, levando o caso ao plenário físico) e segue valendo até lá. Comunicado conjunto RFB/CGIBS de 23/12/2026: documentos fiscais seguem o cronograma dos Atos 4, 7 e 27; a partir de 1º/1/2027 o destaque usa as alíquotas reais (CBS 10,4% e IBS 0,1%), ainda como teste; Programa de Conformidade prorrogado até 28/2/2027; créditos de PIS/Cofins de jan.-fev./2027 aproveitáveis na CBS a partir de março.", "dispositivos": ["Comunicado RFB/CGIBS item 1: início em 1º/3/2027", "Item 2: PIS/Cofins, IPI e IOF-Seguros até 28/2/2027", "Item 3: cronograma dos documentos fiscais mantido", "Item 4: Programa de Conformidade até 28/2/2027", "Comerciais exportadoras: habilitação até 28/2/2027", "Cashback: compras a partir de março/2027"], "link": "https://cgibs.gov.br/comite-gestor-do-ibs-e-receita-federal-emitem-comunicado-conjunto-sobre-adiamento-da-reforma-tributaria"},
    {"id": "adirfb9", "tipo": "Declaratório RFB", "nome": "Ato Declaratório Interpretativo RFB nº 9/2026", "data": "2026-12-10", "situacao": "Em vigor", "ementa": "Publicado no DOU de 18/12/2026. Habilitações, coabilitações e autorizações já concedidas pela Receita com base na legislação de PIS/Cofins e IPI (ex.: Repetro-Industrialização, Reporto) continuam eficazes a partir de 1º/1/2027 para os benefícios correspondentes da CBS e do IS, sem novo requerimento.", "dispositivos": ["Art. 1º: atos de habilitação permanecem eficazes", "Art. 2º: regimes abrangidos"], "link": "https://www.legisweb.com.br/legislacao/?id=506391"},
    {"id": "adirfb10", "tipo": "Declaratório RFB", "nome": "Ato Declaratório Interpretativo RFB nº 10/2026", "data": "2026-12-15", "situacao": "Em vigor", "ementa": "Publicado no DOU de 16/12/2026. Optantes do Simples Nacional que escolherem apurar a CBS pelo regime regular podem aproveitar o crédito presumido sobre os estoques existentes na entrada da CBS (LC 214, art. 381), observadas as condições da legislação.", "dispositivos": ["LC 214, art. 381: crédito presumido sobre estoques"], "link": "https://fenacon.org.br/reforma-tributaria/optantes-do-simples-nacional-poderao-aproveitar-credito-presumido-de-cbs-sobre-estoques/"},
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
      id: "rsf61",
      tipo: "Resolução do Senado",
      nome: "Resolução do Senado Federal nº 61/2026",
      data: "2026-12-10",
      situacao: "Em vigor",
      ementa: "Fixa a alíquota de referência da CBS para 2027 em 10,5% (o TCU havia calculado 11,3%) e o redutor das compras públicas em 39,7%. Publicada no DOU de 11/12/2026.",
      dispositivos: ["Alíquota de referência da CBS 2027: 10,5%", "Redutor de compras governamentais: 39,7%"],
      link: "https://www2.camara.leg.br/legin/fed/ressen/2026/resolucao-61-10-dezembro-2026-800467-publicacaooriginal-182479-pl.html"
    },
    {"id": "ac1", "tipo": "Ato Conjunto", "nome": "Ato Conjunto RFB/CGIBS nº 1/2025", "data": "2025-12-22", "situacao": "Em vigor", "ementa": "Obrigações acessórias de 2026: lista os documentos fiscais eletrônicos da CBS e do IBS. Até o 1º dia do 4º mês após a publicação dos regulamentos, sem penalidade pela falta dos campos de IBS/CBS e recolhimento dispensado; em 2026 a apuração é só informativa, se cumpridas as obrigações acessórias.", "dispositivos": ["Art. 2º: documentos fiscais recepcionados (NF-e, NFC-e, NFS-e, CT-e etc.) e instituídos (NFAg, DeRE, NF-e ABI, NFGas)", "Art. 3º: sem penalidades e dispensa do recolhimento (LC 214, art. 348, § 1º)", "Art. 3º, parágrafo único: apuração de 2026 meramente informativa", "Vigência: 1º/1/2026 (publicado no DOU de 23/12/2025)"], "link": "https://cgibs.gov.br/upload/arquivos/202609/09104120-ato-conjunto-rfb-cgibs-n-1-de-22-de-dezembro-de-2025.pdf"},
    {"id": "ac2", "tipo": "Ato Conjunto", "nome": "Ato Conjunto RFB/CGIBS nº 2/2026", "data": "2026-05-27", "situacao": "Em vigor", "ementa": "Autoriza a publicação do Manual de Integração e do Swagger da Plataforma Pública do Split Payment.", "dispositivos": ["Documentação técnica do split payment"], "link": "https://cgibs.gov.br/upload/arquivos/202606/03111600-ato-conjunto-rfb-e-cibs-2827-05-29-assinado.pdf"},
    {"id": "ac3", "tipo": "Ato Conjunto", "nome": "Ato Conjunto RFB/CGIBS nº 3/2026", "data": "2026-06-19", "situacao": "Em vigor", "ementa": "Autoriza a publicação da documentação técnica da Declaração de Regimes Específicos (DeRE) e ratifica as versões preliminares.", "dispositivos": ["Documentação técnica da DeRE"], "link": "https://cgibs.gov.br/upload/arquivos/202606/22083423-ato-conjunto-nro-3-dere.pdf"},
    {"id": "ac4", "tipo": "Ato Conjunto", "nome": "Ato Conjunto RFB/CGIBS nº 4/2026", "data": "2026-07-30", "situacao": "Alterada", "ementa": "Datas de início da obrigatoriedade de emissão dos documentos fiscais eletrônicos com IBS e CBS (art. 112 dos regulamentos). Alterado pelos Atos Conjuntos 7/2026 e 27/2026.", "dispositivos": ["NF-e, NFC-e, CT-e, CT-e OS, MDF-e, GTV-e, NF3e, DC-e, NFS-e Via: 3/8/2026", "NFS-e (serviços sujeitos ao ISS em geral), NFCom, DIR, DeRE (tabelas): 1º/10/2026", "NF-e de contribuinte não sujeito ao ICMS: 1º/12/2026", "Duimp: 1º/1/2027", "Simples Nacional e demais datas: ver Atos Conjuntos 7 e 27/2026"], "link": "https://cgibs.gov.br/upload/arquivos/202607/31091735-20260730-16h30-ato-conjunto-rfb-cgibs-na-c2-ba-4-260731-090909.pdf"},
    {"id": "ac5", "tipo": "Ato Conjunto", "nome": "Ato Conjunto RFB/CGIBS nº 5/2026", "data": "2026-08-12", "situacao": "Alterada", "ementa": "Programa Nacional de Conformidade Tributária (PNCT) de 2026: adaptação assistida à emissão de documentos fiscais, com garantias para quem cumpre as obrigações acessórias. O Ato Conjunto 28/2026 estendeu o programa a 1º/1 a 28/2/2027 e o prazo de retificação para 28/2/2027.", "dispositivos": ["Art. 2º: enquadramento no PNCT e critérios alternativos", "Art. 2º, § 1º, III: retificar inconsistências comunicadas até 28/2/2027 (prazo dado pelo Ato Conjunto 28/2026; era 31/12/2026)", "Art. 2º, § 2º: comunicações não excluem a espontaneidade"], "link": "https://cgibs.gov.br/upload/arquivos/202608/13065932-ato-conjunto-rfb-cgibs-n-c2-ba-5-2026-regulamenta-o-programa-nacional-de-conformidade-tributaria-docx-assinado.pdf"},
    {"id": "ac6", "tipo": "Ato Conjunto", "nome": "Ato Conjunto RFB/CGIBS nº 6/2026", "data": "2026-08-28", "situacao": "Em vigor", "ementa": "Dispensa o nanoempreendedor da inscrição no CNPJ e da emissão de documentos fiscais da CBS e do IBS, salvo se optar pelo regime regular. Efeitos até 31/12/2028.", "dispositivos": ["Art. 2º: dispensa para o nanoempreendedor", "Art. 3º: efeitos até 31/12/2028"], "link": "https://cgibs.gov.br/upload/arquivos/202608/28193542-ade-rfb-cgibs-n-6-28-8-2026-com-paragrafo-unico-assinado.pdf"},
    {"id": "ac7", "tipo": "Ato Conjunto", "nome": "Ato Conjunto RFB/CGIBS nº 7/2026", "data": "2026-11-11", "situacao": "Alterada", "ementa": "Altera o Ato Conjunto 4/2026 e adia várias datas de emissão obrigatória de documentos fiscais eletrônicos para 2027. As datas de bens imateriais, condomínio, locações e Simples Nacional foram mudadas de novo pelo Ato Conjunto 27/2026.", "dispositivos": ["NFS-e de demais serviços (alínea h): 1º/1/2027; locação, condomínio e bens imateriais: 1º/3/2027 (Ato 27)", "NFS-e de plataformas digitais e subitens 1.03, 1.05, 1.09 e 16.01: 1º/3/2027", "NFGas e NFAg: 1º/1/2027; NF-e ABI e BP-e aéreo/metropolitano: 1º/3/2027", "Simples Nacional não optante pelo regime regular: 1º/3/2027 para todos os documentos (Ato 27)", "DeRE: eventos mensais em 15/12/2026 e 15/2/2027; eventos transacionais em 1º/1/2027"], "link": "https://cgibs.gov.br/upload/arquivos/202611/13061456-ato-conjunto-7-rfb-cgibs-alteracao-ato-4.pdf"},
    {"id": "ac8", "tipo": "Ato Conjunto", "nome": "Ato Conjunto RFB/CGIBS nº 8/2026", "data": "2026-11-13", "situacao": "Em vigor", "ementa": "Dispensa, de 1º/1/2027 a 31/12/2028, a inscrição no CNPJ do produtor rural pessoa física e do transportador autônomo de carga não contribuintes de IBS e CBS.", "dispositivos": ["Art. 2º: dispensa temporária (2027-2028)"], "link": "https://cgibs.gov.br/upload/arquivos/202611/18223257-ato-conjunto-n-8-2026-dispensa-cnpj-pf-2028-e-tac-assinado-1.pdf"},
    {"id": "ac9", "tipo": "Ato Conjunto", "nome": "Ato Conjunto RFB/CGIBS nº 9/2026", "data": "2026-12-01", "situacao": "Em vigor", "ementa": "PNCT de 2027: prevenção de litígios, harmonização interpretativa, autorregularização e assistência técnica no período de transição.", "dispositivos": ["Regras do Programa Nacional de Conformidade Tributária para 2027"], "link": "https://cgibs.gov.br/upload/arquivos/202612/01174348-ato-conjunto-rfb-cgibs-9-01-12-docx.pdf"},
    {"id": "ac10", "tipo": "Ato Conjunto", "nome": "Ato Conjunto RFB/CGIBS nº 10/2026", "data": "2026-12-04", "situacao": "Em vigor", "ementa": "Posterga o pagamento de CBS e IBS na importação em remessas internacionais no Regime de Tributação Simplificada (RTS): até o 21º dia após o pagamento ao serviço postal ou após a liberação no Siscomex Remessa (courier OEA).", "dispositivos": ["Art. 2º: prazos de recolhimento no RTS"], "link": "https://cgibs.gov.br/upload/arquivos/202612/08111234-ato-conjunto-rfb-cgibs-10-4-12-dou-261208-111217.pdf"},
    {"id": "ac11", "tipo": "Ato Conjunto", "nome": "Ato Conjunto RFB/CGIBS nº 11/2026", "data": "2026-12-09", "situacao": "Em vigor", "ementa": "Procedimento para estimar o valor de mercado do imóvel para o redutor de ajuste (art. 375, § 2º, dos regulamentos).", "dispositivos": ["Estimativa do valor de mercado de bens imóveis"], "link": "https://cgibs.gov.br/upload/arquivos/202612/11072133-ato-conjunto-rfb-cgibs-11-09-12-2026-dou-1.pdf"},
    {"id": "ac12", "tipo": "Ato Conjunto", "nome": "Ato Conjunto RFB/CGIBS nº 12/2026", "data": "2026-12-09", "situacao": "Em vigor", "ementa": "Consolida as regras de emissão dos documentos fiscais eletrônicos (arts. 113 e 114 dos regulamentos). Não altera incidência, base, alíquota nem sujeição passiva.", "dispositivos": ["Regras de emissão dos DF-e da CBS e do IBS"], "link": "https://cgibs.gov.br/upload/arquivos/202612/14071000-ato-conjunto-rfb-cgibs-12-09-12-dou-958751507-0-1.pdf"},
    {"id": "ac13", "tipo": "Ato Conjunto", "nome": "Ato Conjunto RFB/CGIBS nº 13/2026", "data": "2026-12-14", "situacao": "Em vigor", "ementa": "Atualização monetária pelo IPCA dos valores previstos nos regulamentos da CBS e do IBS (limites de receita, patrimônio líquido, valores de imóveis etc.) e divulgação dos valores atualizados.", "dispositivos": ["Valores dos regulamentos atualizados pelo IPCA"], "link": "https://cgibs.gov.br/upload/arquivos/202612/15064906-ato-conjunto-rfb-cgibs-13.pdf"},
    {"id": "ac14", "tipo": "Ato Conjunto", "nome": "Ato Conjunto RFB/CGIBS nº 14/2026", "data": "2026-12-14", "situacao": "Em vigor", "ementa": "Fatores de redução e margens presumidas na importação de serviços financeiros remunerados por margem, a partir de 1º/1/2027 (ex.: crédito e TVM 85%/15%; seguros 58%/42%).", "dispositivos": ["Art. 1º: tabela de fatores de redução e margens", "Efeitos a partir de 1º/1/2027"], "link": "https://cgibs.gov.br/upload/arquivos/202612/16081726-ato-conjunto-rfb-cgibs-14.pdf"},
    {"id": "ac15", "tipo": "Ato Conjunto", "nome": "Ato Conjunto RFB/CGIBS nº 15/2026", "data": "2026-12-14", "situacao": "Em vigor", "ementa": "Regime transitório de recolhimento da CBS e do IBS para as apurações de janeiro a outubro de 2027: IBS de jan. a mar./2027 pago até o último dia útil de abril/2027; saldo estimado até o último dia útil do mês seguinte; saldo final no último dia útil (jan.-mai.) ou no dia 15 (jun.-out.) do 2º mês seguinte.", "dispositivos": ["Art. 2º: IBS de jan. a mar./2027 até o último dia útil de abr./2027", "Art. 3º: vencimentos do saldo a recolher", "Art. 4º: recolhimento do saldo estimado e dispensa (§ 8º)", "Art. 7º: não se aplica à importação de bens materiais"], "link": "https://cgibs.gov.br/upload/arquivos/202612/16081724-ato-conjunto-rfb-cgibs-15-14-12-dou.pdf"},
    {"id": "ac16", "tipo": "Ato Conjunto", "nome": "Ato Conjunto RFB/CGIBS nº 16/2026", "data": "2026-12-15", "situacao": "Em vigor", "ementa": "Retorno ao País de bens exportados sem incidência de CBS/IBS: a declaração de importação deve trazer os documentos que justificam a hipótese; bens enviados em consignação e não vendidos têm até 360 dias do desembaraço da exportação para voltar (720 dias, prorrogáveis, para pedras preciosas e joias).", "dispositivos": ["Art. 2º: documentos na declaração de importação", "Art. 3º: prazo de 360 dias (720 para joias e pedras)"], "link": "https://cgibs.gov.br/upload/arquivos/202612/17142120-ato-conjunto-rfb-cgibs-16-15-12-dou.pdf"},
    {"id": "ac17", "tipo": "Ato Conjunto", "nome": "Ato Conjunto RFB/CGIBS nº 17/2026", "data": "2026-12-15", "situacao": "Em vigor", "ementa": "Drawback suspensão: até 30/6/2027 fica dispensada a habilitação para a suspensão de CBS/IBS; basta o ato concessório de drawback válido.", "dispositivos": ["Art. 2º: dispensa de habilitação até 30/6/2027", "Art. 3º: ato concessório como documento hábil"], "link": "https://cgibs.gov.br/upload/arquivos/202612/17142122-ato-conjunto-rfb-cgibs-17-15-12-dou.pdf"},
    {"id": "ac18", "tipo": "Ato Conjunto", "nome": "Ato Conjunto RFB/CGIBS nº 18/2026", "data": "2026-12-15", "situacao": "Em vigor", "ementa": "Reporto: transferência de bens antes de 5 anos exige recolher a CBS/IBS suspensos com multa e juros, salvo transferência autorizada a outro beneficiário que assuma os tributos; pedido eletrônico na Receita, compartilhado com o CGIBS.", "dispositivos": ["Art. 2º: recolhimento ou assunção da responsabilidade", "Art. 3º: instrução do pedido", "Art. 4º: requisitos do adquirente"], "link": "https://cgibs.gov.br/upload/arquivos/202612/17142125-ato-conjunto-rfb-cgibs-18-15-12-dou-1.pdf"},
    {"id": "ac19", "tipo": "Ato Conjunto", "nome": "Ato Conjunto RFB/CGIBS nº 19/2026", "data": "2026-12-18", "situacao": "Em vigor", "ementa": "Importação de bens materiais: integram a base de cálculo da CBS/IBS taxas como as do Inmetro, a TFPC do Exército, a TCIF/TS da Suframa e as taxas de fiscalização agropecuária, informadas na Duimp ou DIR.", "dispositivos": ["Art. 2º: taxas que integram a base", "Art. 3º: informação na Duimp/DIR"], "link": "https://cgibs.gov.br/upload/arquivos/202612/22064506-ato-conjunto-rfb-cgibs-19-18-12-dou-1.pdf"},
    {"id": "ac20", "tipo": "Ato Conjunto", "nome": "Ato Conjunto RFB/CGIBS nº 20/2026", "data": "2026-12-18", "situacao": "Em vigor", "ementa": "Incorporação imobiliária e loteamento: créditos de CBS/IBS alocados por empreendimento (centro de custo identificado pelo CIB-Obra; CNO até o CIB-Obra operar), com NF-e ABI do tipo Alocação de Créditos; vedado crédito sobre contrapartidas que integram o redutor de ajuste. Aplica-se também a obras de construção civil até ato próprio.", "dispositivos": ["Art. 3º: CIB-Obra (CNO provisoriamente)", "Art. 4º: NF-e ABI de alocação de créditos", "Vedação de créditos das contrapartidas do redutor de ajuste"], "link": "https://cgibs.gov.br/upload/arquivos/202612/22064508-ato-conjunto-rfb-cgibs-20-18-12-dou-1.pdf"},
    {"id": "ac21", "tipo": "Ato Conjunto", "nome": "Ato Conjunto RFB/CGIBS nº 21/2026", "data": "2026-12-18", "situacao": "Em vigor", "ementa": "Incorporação e loteamento: recálculo da CBS/IBS quando o redutor de ajuste usou valor estimado (contrapartidas urbanísticas e ambientais futuras ou não pagas; valor do terreno atrelado às vendas). Recálculo até o último dia útil do mês seguinte à conclusão da obra (habite-se), entre outras ocasiões.", "dispositivos": ["Art. 1º: hipóteses de recálculo", "Art. 2º: quando recalcular"], "link": "https://cgibs.gov.br/upload/arquivos/202612/22064508-ato-conjunto-rfb-cgibs-21-18-12-dou-1.pdf"},
    {"id": "ac22", "tipo": "Ato Conjunto", "nome": "Ato Conjunto RFB/CGIBS nº 22/2026", "data": "2026-12-18", "situacao": "Em vigor", "ementa": "Automóveis com alíquota zero de CBS/IBS para pessoa com deficiência ou TEA: modelo e requisitos do laudo (SUS, rede conveniada ou Detran) e procedimento de reconhecimento do direito.", "dispositivos": ["Art. 2º: laudo de avaliação", "Art. 3º e ss.: requerimento e reconhecimento"], "link": "https://cgibs.gov.br/upload/arquivos/202612/22064509-ato-conjunto-rfb-cgibs-22-18-12-dou-1.pdf"},
    {"id": "ac23", "tipo": "Ato Conjunto", "nome": "Ato Conjunto RFB/CGIBS nº 23/2026", "data": "2026-12-18", "situacao": "Em vigor", "ementa": "Seguros de ramos elementares e de pessoas sem cobertura por sobrevivência: receitas financeiras de ativos garantidores de provisões técnicas entram na base proporcionalmente ao período como garantidor, a partir de 1º/1/2027, informadas na DeRE.", "dispositivos": ["Art. 2º: proporcionalidade e DeRE", "Art. 3º: manutenção do ativo na DeRE"], "link": "https://cgibs.gov.br/upload/arquivos/202612/22064510-ato-conjunto-rfb-cgibs-23-18-12-dou-1.pdf"},
    {"id": "ac24", "tipo": "Ato Conjunto", "nome": "Ato Conjunto RFB/CGIBS nº 24/2026", "data": "2026-12-22", "situacao": "Em vigor", "ementa": "Habilitação para a suspensão de CBS/IBS na venda a comercial exportadora (com fim específico de exportação) e de produto agropecuário in natura a industrial exportador do regime regular: requisitos (ex.: OEA, patrimônio líquido mínimo de R$ 1 milhão, regularidade fiscal), divisão da análise entre Receita e CGIBS e cancelamento. Pelo comunicado de 23/12, a habilitação deve sair até 28/2/2027.", "dispositivos": ["Art. 2º: quem se habilita", "Art. 3º: requisitos verificados pela RFB e pelo CGIBS"], "link": "https://cgibs.gov.br/upload/arquivos/202612/23212108-cgibs-24-2212-assinado-261223-211848.pdf"},
    {"id": "ac25", "tipo": "Ato Conjunto", "nome": "Ato Conjunto RFB/CGIBS nº 25/2026", "data": "2026-12-22", "situacao": "Em vigor", "ementa": "Imóveis: valor de mercado mínimo para CBS/IBS em locação, cessão, arrendamento e direitos reais gratuitos ou abaixo do mercado. Locação: 0,35% a 0,80% ao mês do valor de referência (residencial), 0,45% a 1% (não residencial), 0,30% a 0,65% (rural). Direitos reais: percentuais fixos (ex.: usufruto vitalício de 33% a 50% conforme a idade; domínio útil 83%).", "dispositivos": ["Art. 3º: limites mensais da locação", "Percentuais por direito real"], "link": "https://cgibs.gov.br/upload/arquivos/202612/23212139-minuta-ato-conjunto-rfb-cgibs-25-assinado-261223-211904.pdf"},
    {"id": "ac26", "tipo": "Ato Conjunto", "nome": "Ato Conjunto RFB/CGIBS nº 26/2026", "data": "2026-12-22", "situacao": "Em vigor", "ementa": "Suspensão de CBS/IBS na venda de nafta e outros hidrocarbonetos não combustíveis a centrais petroquímicas habilitadas para uso como insumo; uso em até 6 meses; efeitos para fatos geradores a partir de 1º/1/2027.", "dispositivos": ["Art. 2º: conceitos", "Habilitação por ato declaratório executivo conjunto", "Prazo de 6 meses para uso como insumo"], "link": "https://cgibs.gov.br/upload/arquivos/202612/23212129-minuta-ato-conjunto-rfb-cgibs-26-2212-pdf-261223-212037.pdf"},
    {"id": "ac27", "tipo": "Ato Conjunto", "nome": "Ato Conjunto RFB/CGIBS nº 27/2026", "data": "2026-12-22", "situacao": "Em vigor", "ementa": "Altera o Ato Conjunto 4/2026 (DOU extra de 23/12): NFS-e de bens imateriais fora da LC 116, de condomínios e de locações/cessões/arrendamentos passa a ser obrigatória em 1º/3/2027 (antes 1º/1/2027); Simples Nacional não optante pelo regime regular emite os documentos com IBS/CBS só a partir de 1º/3/2027.", "dispositivos": ["Art. 1º: Ato 4, art. 1º, III, \"e\", \"f\" e \"g\": 1º/3/2027", "Art. 1º: Ato 4, § 1º: Simples Nacional em 1º/3/2027"], "link": "https://cgibs.gov.br/upload/arquivos/202612/23212123-ato-conjunto-rfb-cgibs-27pdf-261223-212048.pdf"},
    {"id": "ac28", "tipo": "Ato Conjunto", "nome": "Ato Conjunto RFB/CGIBS nº 28/2026", "data": "2026-12-29", "situacao": "Em vigor", "ementa": "Estende o Programa Nacional de Conformidade Tributária (Ato Conjunto 5/2026) ao período de 1º/1 a 28/2/2027, enquanto valer o acordo homologado no STF (ADIs 8.053 e 8.071), e fixa em 28/2/2027 o prazo para retificar as inconsistências comunicadas pelo Fisco.", "dispositivos": ["Art. 1º: PNCT aplicado de 1º/1 a 28/2/2027", "Art. 2º: retificação das inconsistências até 28/2/2027"], "link": "https://cgibs.gov.br/upload/arquivos/202612/29230731-ato-conjunto-rfb-cgibs-28-29-12-dou.pdf"},
    {"id": "ac29", "tipo": "Ato Conjunto", "nome": "Ato Conjunto RFB/CGIBS nº 29/2026", "data": "2026-12-29", "situacao": "Em vigor", "ementa": "Alíquotas de 2027: CBS de referência 10,5%, cobrada a 10,4% (redução de 0,1 p.p., proporcional nos regimes com alíquota reduzida); IBS 0,1% (0,05% estadual + 0,05% municipal). Alíquotas agregadas dos regimes específicos: serviços financeiros 10,85% (8,85% se houver ISS), FGTS 1%, incorporação no RET 2,08% ou 0,53%, loteamento 3,65% e locação/cessão de imóveis 3,65%. Redutor de 39,7% nas compras públicas; combustíveis deduzem o IBS da CBS. Efeitos para fatos geradores de 2027.", "dispositivos": ["Art. 2º: CBS de referência 10,5%", "Art. 3º: CBS cobrada com redução de 0,1 p.p. (10,4%); § 4º combustíveis", "Art. 4º: IBS 0,05% estadual + 0,05% municipal", "Art. 5º: alíquotas agregadas dos regimes específicos (financeiro, FGTS, imobiliário)", "Art. 6º: redutor de 39,7% nas compras públicas", "Art. 7º: arredondamento ao milésimo"], "link": "https://cgibs.gov.br/upload/arquivos/202612/29230730-ato-conjunto-rfb-cgibs-29-29-12-dou.pdf"},
    {"id": "atc1", "tipo": "Ato Técnico Conjunto", "nome": "Ato Técnico Conjunto RFB/CGIBS nº 1/2026", "data": "2026-07-31", "situacao": "Em vigor", "ementa": "Aprova a documentação técnica dos documentos fiscais eletrônicos e ratifica a documentação publicada antes.", "dispositivos": [], "link": "https://cgibs.gov.br/upload/arquivos/202608/01153321-am-ato-tecnico-conjunto-rfb-e-cgibs-ratificacao-nts-dfes-revisao-assinado.pdf"},
    {"id": "atc2", "tipo": "Ato Técnico Conjunto", "nome": "Ato Técnico Conjunto RFB/CGIBS nº 2/2026", "data": "2026-08-21", "situacao": "Em vigor", "ementa": "Aprova a documentação técnica de documentos fiscais eletrônicos.", "dispositivos": [], "link": "https://cgibs.gov.br/upload/arquivos/202608/24185346-20260821-ato-tecnico-conjunto-n-2-assinado-cgibs.pdf"},
    {"id": "atc3", "tipo": "Ato Técnico Conjunto", "nome": "Ato Técnico Conjunto RFB/CGIBS nº 3/2026", "data": "2026-09-02", "situacao": "Em vigor", "ementa": "Aprova a documentação técnica da Declaração de Regimes Específicos (DeRE).", "dispositivos": [], "link": "https://cgibs.gov.br/upload/arquivos/202609/04223716-ato-tecnico-conjunto-n-3-dere.pdf"},
    {"id": "atc4", "tipo": "Ato Técnico Conjunto", "nome": "Ato Técnico Conjunto RFB/CGIBS nº 4/2026", "data": "2026-08-28", "situacao": "Em vigor", "ementa": "Aprova procedimentos e padrões operacionais da Plataforma Pública do Split Payment.", "dispositivos": [], "link": "https://cgibs.gov.br/upload/arquivos/202609/08090150-minuta-ato-tecnico-conjunto-nba-4-split-assinado-assinado-assinado-1.pdf"},
    {"id": "atc5", "tipo": "Ato Técnico Conjunto", "nome": "Ato Técnico Conjunto RFB/CGIBS nº 5/2026", "data": "2026-09-22", "situacao": "Em vigor", "ementa": "Aprova procedimentos e padrões operacionais da Plataforma Pública do Split Payment (nova etapa).", "dispositivos": [], "link": "https://cgibs.gov.br/upload/arquivos/202609/24094106-ato-tecnico-conjunto-5-rfb-cgibs-assinado-assinado.pdf"},
    {"id": "atc6", "tipo": "Ato Técnico Conjunto", "nome": "Ato Técnico Conjunto RFB/CGIBS nº 6/2026", "data": "2026-09-28", "situacao": "Em vigor", "ementa": "Aprova a documentação técnica da DeRE (nova versão).", "dispositivos": [], "link": "https://cgibs.gov.br/upload/arquivos/202610/01120219-dere-atc-rfb-sufis-cgibs-diretoria-executiva-n-6-de-28-de-setembro-de-2026.pdf"},
    {"id": "atc7", "tipo": "Ato Técnico Conjunto", "nome": "Ato Técnico Conjunto RFB/CGIBS nº 7/2026", "data": "2026-09-28", "situacao": "Em vigor", "ementa": "Aprova a documentação técnica da NFS-e e da NFS-e Via.", "dispositivos": [], "link": "https://cgibs.gov.br/upload/arquivos/202610/01120218-nfse-e-nfsevia-atc-rfb-sufis-cgibs-diretoria-executiva-n-7-de-28-de-setembro-de-2026.pdf"},
    {"id": "atc8", "tipo": "Ato Técnico Conjunto", "nome": "Ato Técnico Conjunto RFB/CGIBS nº 8/2026", "data": "2026-09-29", "situacao": "Em vigor", "ementa": "Aprova a documentação técnica da NF-e, NFC-e, CT-e e demais documentos fiscais.", "dispositivos": [], "link": "https://cgibs.gov.br/upload/arquivos/202610/01120217-nfe-nfc-cte-notas-faturas-e-demais-atc-rfb-sufis-cgibs-diretoria-executiva-n-8-de-29-de-setembro-de-2026.pdf"},
    {"id": "atc9", "tipo": "Ato Técnico Conjunto", "nome": "Ato Técnico Conjunto RFB/CGIBS nº 9/2026", "data": "2026-10-20", "situacao": "Em vigor", "ementa": "Disciplina os trabalhos conjuntos da Receita Federal e da Diretoria Executiva do CGIBS para implementar a reforma.", "dispositivos": [], "link": "https://cgibs.gov.br/upload/arquivos/202610/26090508-20261019-atc-rfb-cgibs-nba-9-2026-assinado-29-as-261026-090221.pdf"},
    {"id": "atc10", "tipo": "Ato Técnico Conjunto", "nome": "Ato Técnico Conjunto RFB/CGIBS nº 10/2026", "data": "2026-10-29", "situacao": "Em vigor", "ementa": "Aprova a documentação técnica de documentos fiscais eletrônicos.", "dispositivos": [], "link": "https://cgibs.gov.br/upload/arquivos/202610/26090508-20261019-atc-rfb-cgibs-nba-9-2026-assinado-29-as-261026-090221.pdf"},
    {"id": "atc11", "tipo": "Ato Técnico Conjunto", "nome": "Ato Técnico Conjunto RFB/CGIBS nº 11/2026", "data": "2026-11-10", "situacao": "Em vigor", "ementa": "Aprova a documentação técnica da Declaração Única de Importação (Duimp).", "dispositivos": [], "link": "https://cgibs.gov.br/upload/arquivos/202611/12145422-ato-tecnico-conjunto-11-duimp.pdf"},
    {"id": "atc12", "tipo": "Ato Técnico Conjunto", "nome": "Ato Técnico Conjunto RFB/CGIBS nº 12/2026", "data": "2026-11-10", "situacao": "Em vigor", "ementa": "Aprova a documentação técnica da Declaração de Importação de Remessa (DIR).", "dispositivos": [], "link": "https://cgibs.gov.br/upload/arquivos/202611/12154837-ato-tecnico-conjunto-12-dir.pdf"},
    {"id": "atc13", "tipo": "Ato Técnico Conjunto", "nome": "Ato Técnico Conjunto RFB/CGIBS nº 13/2026", "data": "2026-11-30", "situacao": "Em vigor", "ementa": "Aprova a documentação técnica de DF-e, da NFS-e e da DeRE.", "dispositivos": [], "link": "https://cgibs.gov.br/upload/arquivos/202612/01174325-ato-tecnico-conjunto-13-2026-dfes-nfse-dere.pdf"},
    {"id": "atc14", "tipo": "Ato Técnico Conjunto", "nome": "Ato Técnico Conjunto RFB/CGIBS nº 14/2026", "data": "2026-12-03", "situacao": "Em vigor", "ementa": "Aprova a documentação técnica de documentos fiscais eletrônicos.", "dispositivos": [], "link": "https://cgibs.gov.br/upload/arquivos/202612/05073640-ato-tecnico-conjunto-atc-14.pdf"},
    {"id": "atc15", "tipo": "Ato Técnico Conjunto", "nome": "Ato Técnico Conjunto RFB/CGIBS nº 15/2026", "data": "2026-12-09", "situacao": "Em vigor", "ementa": "Aprova a documentação técnica da NFS-e.", "dispositivos": [], "link": "https://cgibs.gov.br/upload/arquivos/202612/11072359-ato-tecnico-conjunto-n-15-nfse-vf.pdf"},
    {"id": "atc16", "tipo": "Ato Técnico Conjunto", "nome": "Ato Técnico Conjunto RFB/CGIBS nº 16/2026", "data": "2026-12-15", "situacao": "Em vigor", "ementa": "Aprova a documentação técnica da NF-e (modelo 55) e da NFC-e (modelo 65) com IBS, CBS e IS (NT 2025.002 v1.61).", "dispositivos": [], "link": "https://cgibs.gov.br/upload/arquivos/202612/18063654-acesse-a-nt-2025-002-v1-61-rtc-nf-e-ibs-cbs-is-atc-16-cgibs-e-rfb-1.pdf"},
    {"id": "atc17", "tipo": "Ato Técnico Conjunto", "nome": "Ato Técnico Conjunto RFB/CGIBS nº 17/2026", "data": "2026-12-17", "situacao": "Em vigor", "ementa": "Aprova a documentação técnica de procedimentos e padrões operacionais da Plataforma Pública do Split Payment.", "dispositivos": [], "link": "https://cgibs.gov.br/upload/arquivos/202612/21073949-ato-tecnico-conjunto-atc-17-assinado-assinado-assinado-assinado.pdf"}
  ],

  /* ---------------------------------------------------------------
     CRONOGRAMA (o site marca sozinho o que já passou e o que vem)
     destaque: true = aparece no topo como marco principal
  --------------------------------------------------------------- */
  cronograma: [
    { data: "2023-12-20", titulo: "EC 132/2023 promulgada", texto: "Começa a Reforma Tributária do consumo.", fonte: "EC 132/2023" },
    { data: "2025-01-16", titulo: "LC 214/2025 sancionada", texto: "Institui IBS, CBS e Imposto Seletivo.", fonte: "LC 214/2025" },
    { data: "2026-01-01", titulo: "Ano-teste: CBS 0,9% e IBS 0,1%", texto: "Destaque obrigatório nos documentos fiscais. Valores compensáveis com PIS/Cofins; recolhimento dispensado para quem cumpre as obrigações acessórias.", fonte: "ADCT art. 125; LC 214, art. 348; Ato Conjunto RFB/CGIBS 1/2025", destaque: true },
    { data: "2026-01-13", titulo: "LC 227/2026 sancionada", texto: "Cria o Comitê Gestor do IBS e o processo administrativo do IBS; altera a LC 214.", fonte: "LC 227/2026" },
    { data: "2026-04-29", titulo: "Regulamentos da CBS e do IBS", texto: "Decreto 12.955/2026 (CBS) e Resolução CGIBS 6/2026 (IBS, 30/4).", fonte: "Decreto 12.955/2026; Res. CGIBS 6/2026" },
    { data: "2026-11-04", titulo: "MP 1.399/2026: alíquotas do Imposto Seletivo", texto: "Alíquotas temporárias do IS para 2027.", fonte: "MP 1.399/2026" },
    { data: "2026-12-02", titulo: "Revisão dos regulamentos", texto: "Decreto 13.194/2026 e Resolução CGIBS 23/2026 alteram os regulamentos da CBS e do IBS.", fonte: "Decreto 13.194/2026; Res. CGIBS 23/2026" },
    { data: "2026-12-10", titulo: "CBS 2027: alíquota de referência de 10,5%", texto: "Senado fixa a alíquota de referência e o redutor de 39,7% nas compras públicas.", fonte: "Res. SF 61/2026" },
    { data: "2026-12-15", titulo: "Fim do prazo de opção das cooperativas", texto: "Prazo para optar pelo regime específico das cooperativas (definido por decisão judicial).", fonte: "Regulamentos CBS/IBS" },
    { data: "2026-12-13", titulo: "EC 143/2026: IPI mantido nos produtos do Imposto Seletivo", texto: "IPI só deixa de incidir sobre os produtos do IS quando as alíquotas do IS produzirem efeito; ZFM também mantém o IPI.", fonte: "EC 143/2026; ADCT arts. 126 e 126-A" },
    { data: "2026-12-15", titulo: "Lei 15.588/2026: alíquotas do Imposto Seletivo", texto: "PL 6.155/2026 sancionado sem vetos; fixa as alíquotas do IS para 2027 (também cria a CIDE-Digital).", fonte: "Lei 15.588/2026, cap. IV" },
    { data: "2026-12-18", titulo: "LC 242/2026 altera a LC 214", texto: "Bilhete aéreo tributado pela alíquota da data de emissão; diferimento em resíduos sólidos; regras vigentes a partir de 1º/1/2027.", fonte: "LC 242/2026" },
    { data: "2026-12-21", titulo: "STF homologa o adiamento da Reforma para 1º/3/2027", texto: "Acordo entre União, CGIBS e confederações nas ADIs 8.053 e 8.071, homologado pelo relator com eficácia imediata; aguarda referendo do Plenário.", fonte: "STF, ADIs 8.053 e 8.071; comunicado RFB/CGIBS de 23/12/2026", destaque: true },
    { data: "2027-01-01", titulo: "Destaque com alíquotas reais, ainda em teste", texto: "Documentos fiscais passam a destacar CBS 10,4% e IBS 0,1% (com redutores), sem cobrança até 28/2/2027. PIS/Cofins, IPI e IOF-Seguros seguem normalmente em janeiro e fevereiro. Simples Nacional puro não precisa mudar nada até 28/2.", fonte: "Comunicado RFB/CGIBS de 23/12/2026; acordo no STF", destaque: true },
    { data: "2027-02-28", titulo: "Último dia de PIS/Cofins e fim do período de teste", texto: "Fim do Programa de Conformidade prorrogado (sem penalidade por erros de destaque; último dia para retificar as inconsistências comunicadas) e prazo para comerciais exportadoras se habilitarem à suspensão de CBS/IBS e para regularizar o CNPJ.", fonte: "Comunicado RFB/CGIBS de 23/12/2026; Atos Conjuntos RFB/CGIBS 24 e 28/2026" },
    { data: "2027-03-01", titulo: "Início definitivo da CBS, do IBS e do Imposto Seletivo", texto: "Data declarada improrrogável. PIS/Cofins extintos; IPI zerado (exceto ZFM); IS substitui o IPI nos seus produtos; IBS a 0,1% em 2027 e 2028; créditos de PIS/Cofins de jan.-fev. aproveitáveis na CBS; cashback a partir de março; split payment gradual.", fonte: "Acordo no STF (ADIs 8.053 e 8.071); ADCT arts. 126, 126-A e 127; Lei 15.588/2026", destaque: true },
    { data: "2027-04-16", titulo: "Módulo de ajuste da apuração assistida", texto: "Liberado o módulo definitivo de ajuste simplificado, para a competência de março/2027.", fonte: "Comunicado RFB/CGIBS de 23/12/2026" },
    { data: "2027-05-31", titulo: "Prazo: projeto com alíquotas do IS a partir de 2028", texto: "Executivo deve enviar ao Congresso.", fonte: "Lei 15.588/2026, art. 31" },
    { data: "2027-06-30", titulo: "Drawback: fim da dispensa de habilitação", texto: "Até essa data, a suspensão de CBS/IBS no drawback depende só do ato concessório válido.", fonte: "Ato Conjunto RFB/CGIBS 17/2026, art. 2º" },
    { data: "2029-01-01", titulo: "Começa a substituição de ICMS e ISS pelo IBS", texto: "ICMS e ISS caem 10% em 2029, 20% em 2030, 30% em 2031 e 40% em 2032; o IBS sobe na mesma medida. Começa também a transição de 50 anos da partilha de receitas.", fonte: "ADCT arts. 128 e 131", destaque: true },
    { data: "2033-01-01", titulo: "ICMS e ISS extintos: IBS e CBS plenos", texto: "Fim da transição dos tributos sobre o consumo.", fonte: "ADCT art. 129", destaque: true },
    {data: "2026-08-01", titulo: "Fim da carência de penalidades nos documentos fiscais", texto: "Termina o prazo em que não havia penalidade pela falta dos campos de IBS/CBS (1º dia do 4º mês após a publicação dos regulamentos, em abril/2026).", fonte: "Ato Conjunto RFB/CGIBS 1/2025, art. 3º"},
    {data: "2026-08-03", titulo: "Emissão obrigatória com IBS/CBS: NF-e, NFC-e, CT-e e outros", texto: "NF-e, NFC-e, CT-e, CT-e OS, MDF-e, GTV-e, NF3e, DC-e, NFS-e Via e BP-e (exceto aéreo e metropolitano).", fonte: "Ato Conjunto RFB/CGIBS 4/2026, art. 1º"},
    {data: "2026-10-01", titulo: "Emissão obrigatória: NFS-e (serviços do ISS), NFCom e DIR", texto: "NFS-e para serviços da lista da LC 116 (salvo os adiados), NFCom, Declaração de Importação de Remessa e eventos de tabela da DeRE.", fonte: "Ato Conjunto RFB/CGIBS 4/2026, art. 1º"},
    {data: "2026-12-01", titulo: "NF-e de contribuinte não sujeito ao ICMS", texto: "Começa a obrigatoriedade da NF-e com IBS/CBS para quem não é contribuinte do ICMS.", fonte: "Ato Conjunto RFB/CGIBS 4/2026, art. 1º, § 4º"},
    {data: "2026-12-15", titulo: "DeRE: primeira entrega dos eventos mensais", texto: "Eventos periódicos mensais referentes a novembro/2026.", fonte: "Ato Conjunto RFB/CGIBS 7/2026"},
    {data: "2026-12-29", titulo: "Alíquotas de 2027 e prorrogação do Programa de Conformidade", texto: "Ato Conjunto 29 fixa CBS 10,4% e IBS 0,1% para 2027 e as alíquotas dos regimes financeiro, imobiliário e FGTS. Ato Conjunto 28 estende o PNCT até 28/2/2027 e leva para essa data o prazo de retificação das inconsistências (antes 31/12/2026).", fonte: "Atos Conjuntos RFB/CGIBS 28 e 29/2026"},
    {data: "2027-01-01", titulo: "Documentos fiscais: nova leva obrigatória", texto: "NFS-e dos demais serviços (alínea h); NFGas; NFAg; Duimp; eventos transacionais da DeRE. Locações, condomínios, bens imateriais e Simples Nacional passaram para 1º/3/2027. Produtor rural PF e TAC não contribuintes dispensados do CNPJ até 2028.", fonte: "Atos Conjuntos RFB/CGIBS 4, 7, 8 e 27/2026"},
    {data: "2027-02-15", titulo: "DeRE: eventos mensais de janeiro/2027", texto: "Entrega dos novos eventos periódicos mensais (D-1121 e D-2102).", fonte: "Ato Conjunto RFB/CGIBS 7/2026"},
        {data: "2027-03-01", titulo: "Documentos fiscais: últimos adiados", texto: "NFS-e de locações, condomínios, bens imateriais, plataformas digitais e subitens 1.03, 1.05, 1.09 e 16.01; NF-e ABI (imóveis); BP-e aéreo e metropolitano; todos os documentos do Simples Nacional não optante pelo regime regular.", fonte: "Atos Conjuntos RFB/CGIBS 7 e 27/2026"},
        {data: "2027-04-30", titulo: "Primeiros vencimentos de CBS e IBS (a confirmar)", texto: "O Ato Conjunto 15/2026 fixava o IBS de jan.-mar./2027 para o último dia útil de abril e o saldo estimado no mês seguinte. Com o início em 1º/3/2027, as datas serão ajustadas por novo ato: acompanhar.", fonte: "Ato Conjunto RFB/CGIBS 15/2026; comunicado RFB/CGIBS de 23/12/2026, item 5"}
  ],

  /* Pontos de atenção (aparecem ao lado do cronograma) */
  alertas: [
    "Adiamento: pelo acordo homologado no STF (ADIs 8.053 e 8.071), CBS, IBS e Imposto Seletivo só incidem a partir de 1º/3/2027. Até 28/2/2027 seguem PIS/Cofins, IPI e IOF-Seguros. A decisão do relator vale de imediato, mas ainda passa pelo Plenário (Min. Dino pediu destaque).",
    "Documentos fiscais: o cronograma continua valendo. A partir de 1º/1/2027 o destaque usa as alíquotas reais (CBS 10,4% e IBS 0,1%), ainda como teste. O Ato Conjunto 27/2026 adiou para 1º/3/2027 as NFS-e de locação, condomínio e bens imateriais e todo o Simples Nacional puro.",
    "Recolhimento: as datas do Ato Conjunto 15/2026 (pensadas para início em janeiro) vão ser ajustadas ao início em março; o comunicado de 23/12 diz que os ajustes saem nos próximos dias.",
    "IPI: a EC 143/2026 mantém o IPI sobre produtos do Imposto Seletivo até o IS produzir efeito (agora 1º/3/2027) e sobre os incentivados da ZFM.",
    "Alíquotas de 2027 publicadas (Ato Conjunto 29/2026): CBS 10,4% e IBS 0,1%; serviços financeiros 10,85% (8,85% com ISS), locação e loteamento 3,65%, incorporação no RET 2,08% ou 0,53%, FGTS 1%. Programa de Conformidade prorrogado até 28/2/2027 (Ato Conjunto 28), com o mesmo prazo para retificar inconsistências.",
    "Imóveis: os Atos Conjuntos 20, 21 e 25/2026 trazem alocação de créditos por CIB-Obra, recálculo do redutor de ajuste e valor mínimo de mercado em locações e direitos reais.",
    "Créditos presumidos sobre estoques passam a exigir memória de cálculo e documentos (Decreto 13.194/2026); o Simples Nacional que optar pelo regime regular da CBS também pode usá-los (ADI RFB 10/2026)."
  ],

  /* ---------------------------------------------------------------
     NEWSLETTER SEMANAL (rascunho para clientes)
     Uma edição por semana. ini/fim = período coberto; envio = data
     prevista. destaques[].ids = ids de "legislacao" já comentados
     (as demais normas do período entram sozinhas em "Outras normas").
     Linguagem para o cliente; nunca pôr nome de cliente aqui.
  --------------------------------------------------------------- */
  newsletter: [
    {
      "numero": 1,
      "ini": "2026-12-14",
      "fim": "2026-12-28",
      "envio": "2026-12-29",
      "status": "Rascunho",
      "assunto": "Reforma Tributária adiada para 1º de março de 2027: o que muda para a sua empresa",
      "preheader": "STF homologa acordo; PIS/Cofins seguem até fevereiro; notas fiscais com alíquotas reais (em teste) a partir de 1º de janeiro.",
      "abertura": "Esta é a primeira edição da nossa newsletter semanal sobre a Reforma Tributária do Consumo. As duas últimas semanas trouxeram a maior mudança desde a regulamentação: o início da CBS, do IBS e do Imposto Seletivo foi adiado para 1º de março de 2027. Abaixo, resumimos o que foi publicado, o que muda na prática e as próximas datas.",
      "destaques": [
        {
          "tag": "Adiamento",
          "cor": "#e3232e",
          "ids": [
            "stf-adiamento"
          ],
          "titulo": "CBS, IBS e Imposto Seletivo passam a valer em 1º de março de 2027",
          "texto": "O STF homologou, em 21/12, acordo entre a União, o Comitê Gestor do IBS e as confederações empresariais (ADIs 8.053 e 8.071). A nova data foi declarada definitiva e improrrogável. Até 28/2/2027 continuam PIS/Cofins, IPI e IOF-Seguros, com as mesmas regras e obrigações de hoje. A decisão vale desde já, mas ainda será analisada pelo Plenário do STF.",
          "acao": "Manter a apuração e as escriturações de PIS/Cofins e IPI em janeiro e fevereiro de 2027. Os créditos de PIS/Cofins desses dois meses poderão ser aproveitados na CBS a partir de março.",
          "fonte": "Comunicado conjunto Receita Federal e Comitê Gestor do IBS, 23/12/2026",
          "link": "https://cgibs.gov.br/comite-gestor-do-ibs-e-receita-federal-emitem-comunicado-conjunto-sobre-adiamento-da-reforma-tributaria"
        },
        {
          "tag": "Documentos fiscais",
          "cor": "#242442",
          "ids": [
            "ac27"
          ],
          "titulo": "Notas fiscais: alíquotas reais a partir de 1º de janeiro, ainda em teste",
          "texto": "O cronograma de emissão dos documentos fiscais foi mantido. A partir de 1º/1/2027, o destaque deve usar as alíquotas reais (CBS 10,4% e IBS 0,1%, com redutores), sem cobrança até 28/2/2027. O Ato Conjunto 27/2026 adiou para 1º/3/2027 a NFS-e de locações, condomínios e bens imateriais e todos os documentos do Simples Nacional não optante pelo regime regular.",
          "acao": "Revisar a parametrização do ERP e dos emissores para as alíquotas reais. Erros de destaque até 28/2/2027 não geram penalidade para quem cumpre o Programa de Conformidade.",
          "fonte": "Ato Conjunto RFB/CGIBS 27/2026; comunicado de 23/12/2026",
          "link": "https://cgibs.gov.br/upload/arquivos/202612/23212123-ato-conjunto-rfb-cgibs-27pdf-261223-212048.pdf"
        },
        {
          "tag": "Imposto Seletivo",
          "cor": "#d99a1a",
          "ids": [
            "lei15588",
            "ec143"
          ],
          "titulo": "Alíquotas do Imposto Seletivo definidas; IPI segue nos mesmos produtos até o IS começar",
          "texto": "A Lei 15.588/2026 fixou as alíquotas do Imposto Seletivo para 2027 (veículos, aeronaves, embarcações, bebidas, fumígenos, minerais e apostas). Com o acordo, a cobrança começa em 1º/3/2027. A EC 143/2026 garante que o IPI continue incidindo sobre esses produtos até lá, sem lacuna.",
          "acao": "Fabricantes e importadores de produtos sujeitos ao IS devem preparar o destaque do imposto a partir de março; até lá, só IPI.",
          "fonte": "Lei 15.588/2026; Emenda Constitucional 143/2026",
          "link": "https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2026/lei/l15588.htm"
        },
        {
          "tag": "Comércio exterior",
          "cor": "#1f9e74",
          "ids": [
            "ac16",
            "ac17",
            "ac19",
            "ac24",
            "adirfb9"
          ],
          "titulo": "Exportação, importação e regimes aduaneiros: novas regras e prazo de habilitação",
          "texto": "Comerciais exportadoras e industriais exportadores que quiserem a suspensão de CBS/IBS precisam estar habilitados até 28/2/2027 (Ato 24). O drawback suspensão dispensa habilitação até 30/6/2027 (Ato 17). Também saíram regras para o retorno de bens exportados (Ato 16) e as taxas que entram na base da importação (Ato 19). Habilitações antigas de PIS/Cofins e IPI, como Repetro e Reporto, continuam valendo (ADI RFB 9).",
          "acao": "Quem vende com fim específico de exportação deve pedir a habilitação já em janeiro.",
          "fonte": "Atos Conjuntos RFB/CGIBS 16, 17, 19 e 24/2026; ADI RFB 9/2026",
          "link": "https://cgibs.gov.br/atos-conjuntos"
        },
        {
          "tag": "Imóveis",
          "cor": "#6b4fb0",
          "ids": [
            "ac20",
            "ac21",
            "ac25"
          ],
          "titulo": "Incorporação, loteamento e locação: créditos por obra e valor mínimo de mercado",
          "texto": "Incorporadoras e loteadoras passam a alocar créditos por empreendimento, identificado no CIB-Obra (CNO enquanto o CIB-Obra não opera), e a recalcular o tributo quando o redutor de ajuste usou valores estimados. Em locações e cessões gratuitas ou abaixo do mercado, há valor mínimo mensal de 0,35% a 0,80% do valor de referência (residencial) e de 0,45% a 1% (não residencial).",
          "acao": "Revisar contratos de locação entre partes relacionadas e a estrutura de centros de custo dos empreendimentos.",
          "fonte": "Atos Conjuntos RFB/CGIBS 20, 21 e 25/2026",
          "link": "https://cgibs.gov.br/atos-conjuntos"
        },
        {
          "tag": "Setores",
          "cor": "#3d4fb0",
          "ids": [
            "lc242",
            "adirfb10",
            "ac22",
            "ac23",
            "ac26",
            "ac18"
          ],
          "titulo": "Aviação, resíduos sólidos, seguros, petroquímica e Simples Nacional",
          "texto": "A LC 242/2026 determina que a passagem aérea pague a alíquota da data de emissão do bilhete e cria o diferimento na cadeia de resíduos sólidos. Saíram ainda regras para seguros (Ato 23), nafta para centrais petroquímicas (Ato 26), automóveis para PcD e TEA (Ato 22) e Reporto (Ato 18). Empresas do Simples que optarem pelo regime regular da CBS podem usar o crédito presumido sobre estoques (ADI RFB 10).",
          "acao": "",
          "fonte": "LC 242/2026; ADI RFB 10/2026; Atos Conjuntos RFB/CGIBS 18, 22, 23 e 26/2026",
          "link": "https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp242.htm"
        }
      ],
      "checklist": [
        "Configurar o destaque de CBS (10,4%) e IBS (0,1%) nos documentos fiscais a partir de 1º/1/2027.",
        "Manter PIS/Cofins, IPI e IOF-Seguros em janeiro e fevereiro de 2027, com as escriturações de sempre.",
        "Usar o ambiente piloto da Receita para testar emissão, apuração e pagamento (PCONT e RAD).",
        "Comerciais exportadoras: pedir a habilitação para a suspensão até 28/2/2027.",
        "Regularizar o CNPJ (inclusive o técnico) até 28/2/2027.",
        "Acompanhar o ajuste das datas de recolhimento (Ato Conjunto 15/2026), que será republicado."
      ]
    }
  ],

  /* ---------------------------------------------------------------
     MAPA MENTAL: ramos ao redor do tema central.
     Cada item: t = título, d = explicação, f = fundamento
  --------------------------------------------------------------- */
  mapa: {
    centro: "Reforma Tributária do Consumo",
    ramos: [
      { nome: "Novos tributos", cor: "#e3232e", itens: [
        { t: "CBS", d: "Contribuição federal sobre bens e serviços; substitui PIS e Cofins a partir de 1º/3/2027 (acordo no STF).", f: "CF art. 195, V; LC 214/2025" },
        { t: "IBS", d: "Imposto de estados, DF e municípios; substitui ICMS e ISS até 2033. Administrado pelo Comitê Gestor.", f: "CF art. 156-A; LC 214/2025; LC 227/2026" },
        { t: "Imposto Seletivo", d: "Tributo federal extrafiscal sobre bens e serviços prejudiciais à saúde ou ao meio ambiente. Cobrança a partir de 1º/3/2027 (acordo no STF; a lei previa 2/2/2027).", f: "CF art. 153, VIII; LC 214, arts. 409 e ss.; Lei 15.588/2026" }
      ]},
      { nome: "O que acaba", cor: "#8a8aa8", itens: [
        { t: "PIS e Cofins", d: "Cobrados até 28/2/2027; extintos quando a CBS passa a valer, em 1º/3/2027.", f: "ADCT art. 126; acordo no STF" },
        { t: "IPI", d: "Alíquotas zeradas com a entrada da CBS, exceto produtos incentivados na Zona Franca de Manaus; nos produtos do Imposto Seletivo, o IPI só cessa quando o IS produzir efeito.", f: "ADCT arts. 126 e 126-A (EC 143/2026)" },
        { t: "ICMS e ISS", d: "Reduzidos de 2029 a 2032 e extintos em 2033.", f: "ADCT arts. 128 e 129" }
      ]},
      { nome: "Características", cor: "#3d6fd6", itens: [
        { t: "IVA dual", d: "Dois tributos com a mesma base (CBS federal e IBS subnacional), regras harmonizadas.", f: "CF arts. 156-A e 195, V" },
        { t: "Não cumulatividade plena", d: "Crédito amplo de tudo o que foi pago na etapa anterior, exceto uso e consumo pessoal.", f: "LC 214, arts. 47 e ss." },
        { t: "Princípio do destino", d: "O tributo pertence ao local de consumo, não ao de origem.", f: "CF art. 156-A, § 1º, VII; LC 214/2025" },
        { t: "Cobrança por fora", d: "O tributo não integra a própria base de cálculo; transparência para o consumidor.", f: "CF art. 156-A, § 1º, IX; LC 214, art. 12" }
      ]},
      { nome: "Alíquotas e benefícios", cor: "#d99a1a", itens: [
        { t: "Alíquota de referência", d: "Fixada pelo Senado. CBS 2027: 10,5% (cobrança reduzida em 0,1 p.p.: 10,4%); IBS 0,1% (0,05% estadual + 0,05% municipal). Regimes específicos em 2027: financeiro 10,85%, imóveis (locação e loteamento) 3,65%, FGTS 1%.", f: "ADCT art. 130; Res. SF 61/2026; Ato Conjunto 29/2026" },
        { t: "Redução de 30%", d: "Serviços de profissões intelectuais regulamentadas (advogados, contadores, engenheiros etc.).", f: "LC 214, art. 127" },
        { t: "Redução de 60%", d: "Saúde, educação, alimentos, insumos agropecuários, produções culturais, entre outros.", f: "LC 214, arts. 128 e ss." },
        { t: "Cesta Básica Nacional", d: "Alíquota zero para os itens do Anexo I.", f: "LC 214, art. 125 e Anexo I" },
        { t: "Cashback", d: "Devolução personalizada a famílias de baixa renda do CadÚnico.", f: "LC 214, arts. 112 a 124" }
      ]},
      { nome: "Arrecadação", cor: "#1f9e74", itens: [
        { t: "Split payment", d: "O tributo é separado e recolhido no momento do pagamento. Adoção gradual a partir de 2027.", f: "LC 214, arts. 31 a 35" },
        { t: "Comitê Gestor do IBS", d: "Arrecada, fiscaliza e distribui o IBS entre estados e municípios.", f: "LC 227/2026" },
        { t: "Documentos fiscais", d: "18 documentos fiscais eletrônicos com campos de CBS e IBS, com datas de obrigatoriedade escalonadas de ago./2026 a mar./2027.", f: "Atos Conjuntos RFB/CGIBS 1/2025, 4, 7, 12 e 27/2026" },
        { t: "Recolhimento 2027", d: "Regime transitório de 2027: saldo estimado no mês seguinte e saldo final no 2º mês seguinte. Datas em ajuste após o adiamento para março.", f: "Ato Conjunto RFB/CGIBS 15/2026" },
        { t: "Compras públicas", d: "Redutor de 39,7% em 2027 nas aquisições pela administração pública.", f: "Res. SF 61/2026" }
      ]},
      { nome: "Regimes", cor: "#7b4bc4", itens: [
        { t: "Simples Nacional", d: "Pode recolher CBS/IBS dentro do DAS ou optar pelo regime regular para transferir crédito integral.", f: "LC 214, art. 41" },
        { t: "Regimes específicos", d: "Combustíveis, serviços financeiros, planos de saúde, bens imóveis, cooperativas, bares e restaurantes, hotelaria e turismo, SAF.", f: "LC 214, Título V" },
        { t: "Zona Franca de Manaus", d: "Benefícios mantidos; IPI preservado para produtos incentivados.", f: "LC 214, arts. 439 e ss.; Decreto 13.194/2026" }
      ]},
      { nome: "Transição", cor: "#242442", itens: [
        { t: "2026", d: "Ano-teste: CBS 0,9% e IBS 0,1%, compensáveis e com recolhimento dispensado.", f: "ADCT art. 125" },
        { t: "2027–2028", d: "CBS plena, IS em vigor e IBS a 0,1%, a partir de 1º/3/2027.", f: "ADCT arts. 126 e 127; acordo no STF" },
        { t: "2029–2032", d: "ICMS e ISS caem 10%, 20%, 30% e 40%; o IBS sobe.", f: "ADCT art. 128" },
        { t: "2033", d: "Modelo novo pleno; ICMS e ISS extintos.", f: "ADCT art. 129" }
      ]}
    ]
  }
};
