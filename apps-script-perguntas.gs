/**
 * Central da Reforma Tributária · Ventura Advogados
 * Guarda as perguntas respondidas (vindas do site) numa planilha do Google,
 * para que toda a equipe veja o mesmo histórico. Gratuito; sem API do ChatGPT.
 *
 * COMO IMPLANTAR (uma vez só):
 * 1. Crie uma planilha no Google Drive chamada "Central da Reforma – Perguntas".
 * 2. Na planilha: Extensões > Apps Script. Apague o código de exemplo e cole este arquivo.
 * 3. Salve. Clique em Implantar > Nova implantação > tipo "App da Web".
 *    - Executar como: Eu
 *    - Quem pode acessar: Qualquer pessoa
 * 4. Autorize e copie o URL que termina em /exec.
 * 5. Cole esse URL em SCRIPT_URL no index.html do site (ou peça ao Claude).
 * Se alterar este código depois: Implantar > Gerenciar implantações > editar > Nova versão
 * (o URL continua o mesmo).
 */
const ABA = 'Perguntas';
const COLUNAS = ['id', 'data', 'autor', 'pergunta', 'resposta', 'fundamento'];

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
  return ContentService.createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

function doGet(e) {
  const sh = aba_();
  const linhas = sh.getDataRange().getValues().slice(1);
  const itens = linhas
    .filter(l => l[0] && l[3])
    .map(l => ({
      id: String(l[0]),
      data: l[1] instanceof Date ? l[1].toISOString() : String(l[1]),
      autor: String(l[2] || ''),
      pergunta: String(l[3]),
      resposta: String(l[4] || ''),
      fundamento: String(l[5] || '')
    }))
    .reverse(); // mais recentes primeiro
  return json_({ ok: true, itens: itens });
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const p = (e && e.parameter) || {};
    if (p.acao !== 'salvar' || !p.item) return json_({ ok: false, erro: 'acao invalida' });
    const it = JSON.parse(p.item);
    const corta = (s, n) => String(s || '').slice(0, n);
    if (!it.pergunta || !it.resposta) return json_({ ok: false, erro: 'faltam campos' });
    aba_().appendRow([
      corta(it.id, 40),
      new Date(),
      corta(it.autor, 80),
      corta(it.pergunta, 5000),
      corta(it.resposta, 45000),
      corta(it.fundamento, 3000)
    ]);
    return json_({ ok: true });
  } finally {
    lock.releaseLock();
  }
}
