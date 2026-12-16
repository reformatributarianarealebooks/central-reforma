/**
 * Central da Reforma Tributária · Ventura Advogados
 * Motor de respostas do site: recebe a pergunta + os artigos de lei que o site
 * encontrou, pede ao Gemini (Google, camada GRATUITA) uma resposta que cite só
 * esses dispositivos, e guarda pergunta e resposta numa planilha (histórico da equipe).
 *
 * COMO IMPLANTAR (uma vez só, ~5 minutos):
 * 1. Chave gratuita do Gemini: entre em https://aistudio.google.com/apikey com a conta
 *    Google, clique em "Create API key" e copie a chave. NÃO ative faturamento
 *    (billing) nesse projeto: sem faturamento o uso é sempre gratuito; se passar do
 *    limite diário, o serviço só pausa até o dia seguinte.
 * 2. Crie uma planilha no Google Drive chamada "Central da Reforma – Perguntas".
 * 3. Na planilha: Extensões > Apps Script. Apague o código de exemplo e cole este arquivo. Salve.
 * 4. No Apps Script: ícone de engrenagem (Configurações do projeto) > Propriedades do script >
 *    Adicionar propriedade:
 *      GEMINI_API_KEY = (a chave do passo 1)
 *      SENHA_EQUIPE   = (opcional) uma senha simples; o site pede uma vez a cada pessoa
 * 5. Implantar > Nova implantação > tipo "App da Web" > Executar como: Eu;
 *    Quem pode acessar: Qualquer pessoa. Autorize e copie o URL que termina em /exec.
 * 6. Esse URL vai em SCRIPT_URL no index.html (ou mande para o Claude colocar).
 * Mudou este código? Implantar > Gerenciar implantações > editar > Nova versão (URL não muda).
 */
const ABA = 'Perguntas';
const COLUNAS = ['id', 'data', 'autor', 'pergunta', 'resposta', 'fundamento', 'artigos'];
const MODELO_PADRAO = 'gemini-flash-latest'; // trocar via propriedade GEMINI_MODELO, se precisar

function prop_(k) { return PropertiesService.getScriptProperties().getProperty(k) || ''; }

function aba_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(ABA);
  if (!sh) {
    sh = ss.insertSheet(ABA);
    sh.appendRow(COLUNAS);
    sh.setFrozenRows(1);
    sh.getRange(1, 1, 1, COLUNAS.length).setFontWeight('bold');
  }
  return sh;
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

function senhaOk_(p) {
  const s = prop_('SENHA_EQUIPE');
  return !s || (p && p.senha === s);
}

function doGet(e) {
  const p = (e && e.parameter) || {};
  if (!senhaOk_(p)) return json_({ ok: false, erro: 'senha' });
  const linhas = aba_().getDataRange().getValues().slice(1);
  const itens = linhas.filter(l => l[0] && l[3]).map(l => ({
    id: String(l[0]),
    data: l[1] instanceof Date ? l[1].toISOString() : String(l[1]),
    autor: String(l[2] || ''), pergunta: String(l[3]), resposta: String(l[4] || ''),
    fundamento: String(l[5] || ''), artigos: String(l[6] || '')
  })).reverse().slice(0, 300);
  return json_({ ok: true, ia: !!prop_('GEMINI_API_KEY'), itens: itens });
}

function doPost(e) {
  const p = (e && e.parameter) || {};
  if (!senhaOk_(p)) return json_({ ok: false, erro: 'senha' });
  try {
    if (p.acao === 'termos') return json_(termos_(p.pergunta));
    if (p.acao === 'responder') return json_(responder_(p));
    if (p.acao === 'salvar') { salvar_(JSON.parse(p.item)); return json_({ ok: true }); }
    return json_({ ok: false, erro: 'acao invalida' });
  } catch (err) {
    return json_({ ok: false, erro: String(err && err.message || err) });
  }
}

/* ---------- Gemini ---------- */
function gemini_(sistema, texto, temperatura) {
  const key = prop_('GEMINI_API_KEY');
  if (!key) throw new Error('GEMINI_API_KEY não configurada no Apps Script');
  const modelo = prop_('GEMINI_MODELO') || MODELO_PADRAO;
  const url = 'https://generativelanguage.googleapis.com/v1beta/models/' + modelo + ':generateContent';
  const r = UrlFetchApp.fetch(url, {
    method: 'post', contentType: 'application/json', muteHttpExceptions: true,
    headers: { 'x-goog-api-key': key },
    payload: JSON.stringify({
      systemInstruction: { parts: [{ text: sistema }] },
      contents: [{ role: 'user', parts: [{ text: texto }] }],
      generationConfig: { temperature: temperatura }
    })
  });
  const code = r.getResponseCode();
  const j = JSON.parse(r.getContentText() || '{}');
  if (code === 429) throw new Error('Limite gratuito do Gemini atingido por agora. Tente de novo em alguns minutos.');
  if (code !== 200) throw new Error('Gemini ' + code + ': ' + (j.error && j.error.message || 'erro'));
  const partes = (((j.candidates || [])[0] || {}).content || {}).parts || [];
  return partes.map(x => x.text || '').join('').trim();
}

function termos_(pergunta) {
  const sis = 'Você ajuda a localizar dispositivos na legislação da Reforma Tributária do consumo (EC 132/2023, LC 214/2025, LC 227/2026, regulamentos e Atos Conjuntos RFB/CGIBS).';
  const txt = 'Pergunta: ' + String(pergunta).slice(0, 2000) +
    '\n\nResponda em exatamente duas linhas, sem mais nada:\n' +
    'TERMOS: até 15 palavras ou expressões como aparecem no texto da lei (vocabulário legal), separadas por vírgula\n' +
    'ARTIGOS: números de artigos da LC 214/2025 provavelmente relevantes, separados por vírgula (ou vazio)';
  const out = gemini_(sis, txt, 0);
  const t = (out.match(/TERMOS:\s*(.*)/i) || [])[1] || '';
  const a = (out.match(/ARTIGOS:\s*(.*)/i) || [])[1] || '';
  return { ok: true, termos: t, artigos: (a.match(/\d+(?:-[A-Z])?/g) || []).slice(0, 8) };
}

function responder_(p) {
  const artigos = JSON.parse(p.artigos || '[]');
  const hoje = Utilities.formatDate(new Date(), 'America/Sao_Paulo', 'dd/MM/yyyy');
  const sis =
    'Você é o assistente jurídico da equipe tributária do Ventura Advogados, especialista na Reforma Tributária do consumo (IBS, CBS e Imposto Seletivo). Data de hoje: ' + hoje + '.\n' +
    'REGRAS:\n' +
    '1. Responda SOMENTE com base nos TRECHOS DE LEGISLAÇÃO e nas ATUALIZAÇÕES RECENTES fornecidos. Não cite artigo, lei ou número que não esteja nos trechos.\n' +
    '2. Para cada afirmação, indique a norma e o dispositivo exato (art., §, inciso, alínea), ex.: "LC 214/2025, art. 127, § 1º".\n' +
    '3. Quando um ato altera outro (ex.: Ato Conjunto 7/2026 altera o Ato Conjunto 4/2026), vale a redação mais recente; diga qual data/regra está em vigor.\n' +
    '4. Se os trechos não forem suficientes para responder com segurança, diga isso claramente e indique o que falta verificar. Nunca invente.\n' +
    '5. Diga desde quando a regra vale, quando o texto permitir (atenção às regras de transição 2026-2033).\n' +
    '6. Português claro, para advogados. Formato:\n' +
    '**Resposta direta:** 2 a 4 linhas.\n' +
    '**Explicação:** tópicos curtos com o dispositivo de cada um.\n' +
    '**Atenção:** exceções, pendências de regulamentação ou divergências (omita se não houver).\n' +
    'Última linha, obrigatória: FUNDAMENTO: lista dos dispositivos usados, separados por ponto e vírgula.';
  const blocos = artigos.map(a => '### ' + a.lei + ', ' + (/^Anexo/.test(a.art) ? a.art : 'art. ' + a.art) +
    (a.sec ? ' (' + a.sec + ')' : '') + '\n' + String(a.txt).slice(0, 6000)).join('\n\n');
  const txt = 'PERGUNTA:\n' + String(p.pergunta).slice(0, 3000) +
    '\n\nATUALIZAÇÕES RECENTES (resumos de normas posteriores, use se pertinente):\n' + String(p.recentes || '').slice(0, 6000) +
    '\n\nTRECHOS DE LEGISLAÇÃO (texto compilado oficial):\n' + blocos;
  const resposta = gemini_(sis, txt, 0.2);
  const fund = ((resposta.match(/FUNDAMENTO\s*[:：]\s*([\s\S]+)$/i) || [])[1] || '').replace(/\*/g, '').trim();
  const item = {
    id: Date.now().toString(36), pergunta: p.pergunta, resposta: resposta, fundamento: fund,
    autor: p.autor || '', artigos: artigos.map(a => a.lei + ' ' + a.art).join('; ')
  };
  salvar_(item);
  return { ok: true, resposta: resposta, fundamento: fund, id: item.id };
}

function salvar_(it) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const c = (s, n) => String(s || '').slice(0, n);
    aba_().appendRow([c(it.id, 40), new Date(), c(it.autor, 80), c(it.pergunta, 5000),
      c(it.resposta, 45000), c(it.fundamento, 3000), c(it.artigos, 3000)]);
  } finally { lock.releaseLock(); }
}
