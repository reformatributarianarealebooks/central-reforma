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
    {"id": "ac4", "tipo": "Ato Conjunto", "nome": "Ato Conjunto RFB/CGIBS nº 4/2026", "data": "2026-07-30", "situacao": "Alterada", "ementa": "Datas de início da obrigatoriedade de emissão dos documentos fiscais eletrônicos com IBS e CBS (art. 112 dos regulamentos). Alterado pelo Ato Conjunto 7/2026.", "dispositivos": ["NF-e, NFC-e, CT-e, CT-e OS, MDF-e, GTV-e, NF3e, DC-e, NFS-e Via: 3/8/2026", "NFS-e (serviços sujeitos ao ISS em geral), NFCom, DIR, DeRE (tabelas): 1º/10/2026", "NF-e de contribuinte não sujeito ao ICMS: 1º/12/2026", "Duimp: 1º/1/2027", "Simples Nacional e demais datas: ver Ato Conjunto 7/2026"], "link": "https://cgibs.gov.br/upload/arquivos/202607/31091735-20260730-16h30-ato-conjunto-rfb-cgibs-na-c2-ba-4-260731-090909.pdf"},
    {"id": "ac5", "tipo": "Ato Conjunto", "nome": "Ato Conjunto RFB/CGIBS nº 5/2026", "data": "2026-08-12", "situacao": "Em vigor", "ementa": "Programa Nacional de Conformidade Tributária (PNCT) de 2026: adaptação assistida à emissão de documentos fiscais, com garantias para quem cumpre as obrigações acessórias.", "dispositivos": ["Art. 2º: enquadramento no PNCT e critérios alternativos", "Art. 2º, § 1º, III: retificar inconsistências comunicadas até 31/12/2026", "Art. 2º, § 2º: comunicações não excluem a espontaneidade"], "link": "https://cgibs.gov.br/upload/arquivos/202608/13065932-ato-conjunto-rfb-cgibs-n-c2-ba-5-2026-regulamenta-o-programa-nacional-de-conformidade-tributaria-docx-assinado.pdf"},
    {"id": "ac6", "tipo": "Ato Conjunto", "nome": "Ato Conjunto RFB/CGIBS nº 6/2026", "data": "2026-08-28", "situacao": "Em vigor", "ementa": "Dispensa o nanoempreendedor da inscrição no CNPJ e da emissão de documentos fiscais da CBS e do IBS, salvo se optar pelo regime regular. Efeitos até 31/12/2028.", "dispositivos": ["Art. 2º: dispensa para o nanoempreendedor", "Art. 3º: efeitos até 31/12/2028"], "link": "https://cgibs.gov.br/upload/arquivos/202608/28193542-ade-rfb-cgibs-n-6-28-8-2026-com-paragrafo-unico-assinado.pdf"},
    {"id": "ac7", "tipo": "Ato Conjunto", "nome": "Ato Conjunto RFB/CGIBS nº 7/2026", "data": "2026-11-11", "situacao": "Em vigor", "ementa": "Altera o Ato Conjunto 4/2026 e adia várias datas de emissão obrigatória de documentos fiscais eletrônicos para 2027.", "dispositivos": ["NFS-e de locação, condomínio, bens imateriais e demais serviços: 1º/1/2027", "NFS-e de plataformas digitais e subitens 1.03, 1.05, 1.09 e 16.01: 1º/3/2027", "NFGas e NFAg: 1º/1/2027; NF-e ABI e BP-e aéreo/metropolitano: 1º/3/2027", "Simples Nacional: 1º/1/2027 (NFS-e, alíneas d a h) e 1º/3/2027 (demais)", "DeRE: eventos mensais em 15/12/2026 e 15/2/2027; eventos transacionais em 1º/1/2027"], "link": "https://cgibs.gov.br/upload/arquivos/202611/13061456-ato-conjunto-7-rfb-cgibs-alteracao-ato-4.pdf"},
    {"id": "ac8", "tipo": "Ato Conjunto", "nome": "Ato Conjunto RFB/CGIBS nº 8/2026", "data": "2026-11-13", "situacao": "Em vigor", "ementa": "Dispensa, de 1º/1/2027 a 31/12/2028, a inscrição no CNPJ do produtor rural pessoa física e do transportador autônomo de carga não contribuintes de IBS e CBS.", "dispositivos": ["Art. 2º: dispensa temporária (2027-2028)"], "link": "https://cgibs.gov.br/upload/arquivos/202611/18223257-ato-conjunto-n-8-2026-dispensa-cnpj-pf-2028-e-tac-assinado-1.pdf"},
    {"id": "ac9", "tipo": "Ato Conjunto", "nome": "Ato Conjunto RFB/CGIBS nº 9/2026", "data": "2026-12-01", "situacao": "Em vigor", "ementa": "PNCT de 2027: prevenção de litígios, harmonização interpretativa, autorregularização e assistência técnica no período de transição.", "dispositivos": ["Regras do Programa Nacional de Conformidade Tributária para 2027"], "link": "https://cgibs.gov.br/upload/arquivos/202612/01174348-ato-conjunto-rfb-cgibs-9-01-12-docx.pdf"},
    {"id": "ac10", "tipo": "Ato Conjunto", "nome": "Ato Conjunto RFB/CGIBS nº 10/2026", "data": "2026-12-04", "situacao": "Em vigor", "ementa": "Posterga o pagamento de CBS e IBS na importação em remessas internacionais no Regime de Tributação Simplificada (RTS): até o 21º dia após o pagamento ao serviço postal ou após a liberação no Siscomex Remessa (courier OEA).", "dispositivos": ["Art. 2º: prazos de recolhimento no RTS"], "link": "https://cgibs.gov.br/upload/arquivos/202612/08111234-ato-conjunto-rfb-cgibs-10-4-12-dou-261208-111217.pdf"},
    {"id": "ac11", "tipo": "Ato Conjunto", "nome": "Ato Conjunto RFB/CGIBS nº 11/2026", "data": "2026-12-09", "situacao": "Em vigor", "ementa": "Procedimento para estimar o valor de mercado do imóvel para o redutor de ajuste (art. 375, § 2º, dos regulamentos).", "dispositivos": ["Estimativa do valor de mercado de bens imóveis"], "link": "https://cgibs.gov.br/upload/arquivos/202612/11072133-ato-conjunto-rfb-cgibs-11-09-12-2026-dou-1.pdf"},
    {"id": "ac12", "tipo": "Ato Conjunto", "nome": "Ato Conjunto RFB/CGIBS nº 12/2026", "data": "2026-12-09", "situacao": "Em vigor", "ementa": "Consolida as regras de emissão dos documentos fiscais eletrônicos (arts. 113 e 114 dos regulamentos). Não altera incidência, base, alíquota nem sujeição passiva.", "dispositivos": ["Regras de emissão dos DF-e da CBS e do IBS"], "link": "https://cgibs.gov.br/upload/arquivos/202612/14071000-ato-conjunto-rfb-cgibs-12-09-12-dou-958751507-0-1.pdf"},
    {"id": "ac13", "tipo": "Ato Conjunto", "nome": "Ato Conjunto RFB/CGIBS nº 13/2026", "data": "2026-12-14", "situacao": "Em vigor", "ementa": "Atualização monetária pelo IPCA dos valores previstos nos regulamentos da CBS e do IBS (limites de receita, patrimônio líquido, valores de imóveis etc.) e divulgação dos valores atualizados.", "dispositivos": ["Valores dos regulamentos atualizados pelo IPCA"], "link": "https://cgibs.gov.br/upload/arquivos/202612/15064906-ato-conjunto-rfb-cgibs-13.pdf"},
    {"id": "ac14", "tipo": "Ato Conjunto", "nome": "Ato Conjunto RFB/CGIBS nº 14/2026", "data": "2026-12-14", "situacao": "Em vigor", "ementa": "Fatores de redução e margens presumidas na importação de serviços financeiros remunerados por margem, a partir de 1º/1/2027 (ex.: crédito e TVM 85%/15%; seguros 58%/42%).", "dispositivos": ["Art. 1º: tabela de fatores de redução e margens", "Efeitos a partir de 1º/1/2027"], "link": "https://cgibs.gov.br/upload/arquivos/202612/16081726-ato-conjunto-rfb-cgibs-14.pdf"},
    {"id": "ac15", "tipo": "Ato Conjunto", "nome": "Ato Conjunto RFB/CGIBS nº 15/2026", "data": "2026-12-14", "situacao": "Em vigor", "ementa": "Regime transitório de recolhimento da CBS e do IBS para as apurações de janeiro a outubro de 2027: IBS de jan. a mar./2027 pago até o último dia útil de abril/2027; saldo estimado até o último dia útil do mês seguinte; saldo final no último dia útil (jan.-mai.) ou no dia 15 (jun.-out.) do 2º mês seguinte.", "dispositivos": ["Art. 2º: IBS de jan. a mar./2027 até o último dia útil de abr./2027", "Art. 3º: vencimentos do saldo a recolher", "Art. 4º: recolhimento do saldo estimado e dispensa (§ 8º)", "Art. 7º: não se aplica à importação de bens materiais"], "link": "https://cgibs.gov.br/upload/arquivos/202612/16081724-ato-conjunto-rfb-cgibs-15-14-12-dou.pdf"},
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
    {"id": "atc15", "tipo": "Ato Técnico Conjunto", "nome": "Ato Técnico Conjunto RFB/CGIBS nº 15/2026", "data": "2026-12-09", "situacao": "Em vigor", "ementa": "Aprova a documentação técnica da NFS-e.", "dispositivos": [], "link": "https://cgibs.gov.br/upload/arquivos/202612/11072359-ato-tecnico-conjunto-n-15-nfse-vf.pdf"}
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
    { data: "2027-01-01", titulo: "CBS passa a valer; PIS e Cofins extintos", texto: "CBS cobrada com a alíquota de referência reduzida em 0,1 ponto percentual; IPI zerado (exceto produtos com industrialização incentivada na ZFM); IBS a 0,1% em 2027 e 2028; split payment começa de forma gradual.", fonte: "ADCT arts. 126 e 127; LC 214; Res. SF 61/2026", destaque: true },
    { data: "2027-02-02", titulo: "Início da cobrança do Imposto Seletivo", texto: "Alíquotas temporárias da MP 1.399/2026.", fonte: "MP 1.399/2026", destaque: true },
    { data: "2027-05-31", titulo: "Prazo: projeto com alíquotas do IS a partir de 2028", texto: "Executivo deve enviar ao Congresso.", fonte: "MP 1.399/2026" },
    { data: "2029-01-01", titulo: "Começa a substituição de ICMS e ISS pelo IBS", texto: "ICMS e ISS caem 10% em 2029, 20% em 2030, 30% em 2031 e 40% em 2032; o IBS sobe na mesma medida. Começa também a transição de 50 anos da partilha de receitas.", fonte: "ADCT arts. 128 e 131", destaque: true },
    { data: "2033-01-01", titulo: "ICMS e ISS extintos: IBS e CBS plenos", texto: "Fim da transição dos tributos sobre o consumo.", fonte: "ADCT art. 129", destaque: true },
    {data: "2026-08-01", titulo: "Fim da carência de penalidades nos documentos fiscais", texto: "Termina o prazo em que não havia penalidade pela falta dos campos de IBS/CBS (1º dia do 4º mês após a publicação dos regulamentos, em abril/2026).", fonte: "Ato Conjunto RFB/CGIBS 1/2025, art. 3º"},
    {data: "2026-08-03", titulo: "Emissão obrigatória com IBS/CBS: NF-e, NFC-e, CT-e e outros", texto: "NF-e, NFC-e, CT-e, CT-e OS, MDF-e, GTV-e, NF3e, DC-e, NFS-e Via e BP-e (exceto aéreo e metropolitano).", fonte: "Ato Conjunto RFB/CGIBS 4/2026, art. 1º"},
    {data: "2026-10-01", titulo: "Emissão obrigatória: NFS-e (serviços do ISS), NFCom e DIR", texto: "NFS-e para serviços da lista da LC 116 (salvo os adiados), NFCom, Declaração de Importação de Remessa e eventos de tabela da DeRE.", fonte: "Ato Conjunto RFB/CGIBS 4/2026, art. 1º"},
    {data: "2026-12-01", titulo: "NF-e de contribuinte não sujeito ao ICMS", texto: "Começa a obrigatoriedade da NF-e com IBS/CBS para quem não é contribuinte do ICMS.", fonte: "Ato Conjunto RFB/CGIBS 4/2026, art. 1º, § 4º"},
    {data: "2026-12-15", titulo: "DeRE: primeira entrega dos eventos mensais", texto: "Eventos periódicos mensais referentes a novembro/2026.", fonte: "Ato Conjunto RFB/CGIBS 7/2026"},
    {data: "2026-12-31", titulo: "PNCT 2026: prazo para corrigir inconsistências", texto: "Para continuar no programa de conformidade, retificar até 31/12/2026 as inconsistências comunicadas pelo Fisco.", fonte: "Ato Conjunto RFB/CGIBS 5/2026, art. 2º, § 1º, III"},
    {data: "2027-01-01", titulo: "Documentos fiscais: nova leva obrigatória", texto: "NFS-e de locações, condomínios, bens imateriais e demais serviços; NFGas; NFAg; Duimp; Simples Nacional (NFS-e); eventos transacionais da DeRE. Produtor rural PF e TAC não contribuintes dispensados do CNPJ até 2028.", fonte: "Atos Conjuntos RFB/CGIBS 4, 7 e 8/2026"},
    {data: "2027-02-15", titulo: "DeRE: eventos mensais de janeiro/2027", texto: "Entrega dos novos eventos periódicos mensais (D-1121 e D-2102).", fonte: "Ato Conjunto RFB/CGIBS 7/2026"},
    {data: "2027-02-26", titulo: "1º recolhimento do saldo estimado de CBS e IBS", texto: "Saldo estimado de janeiro/2027 vence no último dia útil do mês seguinte (dispensado se pagar o saldo integral até essa data).", fonte: "Ato Conjunto RFB/CGIBS 15/2026, art. 4º"},
    {data: "2027-03-01", titulo: "Documentos fiscais: últimos adiados", texto: "NFS-e de plataformas digitais e subitens 1.03, 1.05, 1.09 e 16.01; NF-e ABI (imóveis); BP-e aéreo e metropolitano; demais documentos do Simples Nacional.", fonte: "Ato Conjunto RFB/CGIBS 7/2026"},
    {data: "2027-03-31", titulo: "Vencimento do saldo da CBS de janeiro/2027", texto: "Para jan. a mai./2027, o saldo da CBS vence no último dia útil do 2º mês seguinte.", fonte: "Ato Conjunto RFB/CGIBS 15/2026, art. 3º, I"},
    {data: "2027-04-30", titulo: "Vencimento do IBS de janeiro a março/2027", texto: "Saldo a recolher do IBS dos três primeiros meses de 2027 pago até o último dia útil de abril.", fonte: "Ato Conjunto RFB/CGIBS 15/2026, art. 2º"}
  ],

  /* Pontos de atenção (aparecem ao lado do cronograma) */
  alertas: [
    "Recolhimento em 2027 (Ato Conjunto 15/2026): de jan. a out./2027 há pagamento do saldo estimado até o último dia útil do mês seguinte e do saldo final no 2º mês seguinte; o IBS de jan. a mar./2027 vence em 30/4/2027.",
    "Documentos fiscais: o Ato Conjunto 7/2026 adiou várias obrigações para 1º/1 e 1º/3/2027 (NFS-e de locação, condomínio, plataformas digitais; NF-e ABI; Simples Nacional). Confira a data de cada documento.",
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
        { t: "Documentos fiscais", d: "18 documentos fiscais eletrônicos com campos de CBS e IBS, com datas de obrigatoriedade escalonadas de ago./2026 a mar./2027.", f: "Atos Conjuntos RFB/CGIBS 1/2025, 4, 7 e 12/2026" },
        { t: "Recolhimento 2027", d: "Regime transitório de jan. a out./2027: saldo estimado no mês seguinte e saldo final no 2º mês seguinte.", f: "Ato Conjunto RFB/CGIBS 15/2026" },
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
