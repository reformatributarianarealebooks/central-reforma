# Roteiro de atualização · Central da Reforma Tributária

Site: https://reformatributarianarealebooks.github.io/central-reforma/
Pasta: `OneDrive\Área de Trabalho\MDUTRA\Radar da Reforma\central-reforma-github`
Repo: reformatributarianarealebooks/central-reforma (branch main, Pages na raiz)

Tudo o que muda fica em **dados.js**. O index.html só lê esse arquivo.

## Rodada de verificação (seguir à risca)

1. Pesquisar normas novas da Reforma Tributária publicadas desde `atualizadoEm` (em dados.js):
   - Planalto / DOU: leis complementares, leis, MPs e decretos sobre IBS, CBS, Imposto Seletivo
   - Senado: resoluções (alíquotas de referência), andamento de PL/PLP da Reforma
   - Receita Federal e CGIBS: resoluções do Comitê Gestor, instruções normativas e, SEMPRE, as listas oficiais https://cgibs.gov.br/atos-conjuntos e https://cgibs.gov.br/atos-tecnicos-conjuntos (comparar com os ids ac*/atc* de dados.js; cada ato novo entra com resumo próprio, data, situação e link do PDF; se um ato alterar outro, marcar o alterado como "Alterada" e acrescentar o par em ALTERACOES no index.html)
   - Projetos já listados como "Em tramitação" em dados.js: checar se foram aprovados, sancionados (com número da lei) ou arquivados
2. Conferir cada achado em fonte oficial ou em pelo menos duas fontes confiáveis. Não incluir boato nem minuta.
3. Para cada norma nova, acrescentar um objeto em `legislacao` (id, tipo, nome, data, situacao, ementa, dispositivos, link oficial).
   - Norma alterada por outra: mudar `situacao` para "Alterada" e citar a alteradora na ementa.
   - Projeto virou lei: mudar para "Em vigor" com o número novo, ou criar a entrada da lei e marcar o projeto.
4. Se a norma criar ou mudar data/prazo, acrescentar ou corrigir o item em `cronograma` (e `destaque: true` se for marco grande). Atualizar `alertas` e o `mapa` se mudar alíquota, regime ou conceito.
5. **Base de texto integral (motor de perguntas):** se saiu norma que altera a LC 214/2025, a LC 227/2026 ou a CF/ADCT, rodar `python -I -X utf8 ferramentas/montar_base.py` (baixa da Câmara as versões compiladas e regrava `base/legislacao.json`). Conferir que a Câmara já incorporou a alteração (procurar "(Redação dada pela ..." com a norma nova). Se surgir lei complementar NOVA da Reforma, acrescentar a fonte em FONTES no script. Ato Conjunto novo: basta rodar o mesmo script, que baixa sozinho todos os Atos Conjuntos da lista do CGIBS. Lei ordinária ou complementar nova do Planalto com trecho da Reforma: acrescentar em PLANALTO no script (url, artigos inicial e final); comunicado oficial relevante (RFB/CGIBS): acrescentar em COMUNICADOS. O CGIBS e o Planalto recusam curl com User-Agent curto: usar sempre os cabeçalhos HDR do script (no terminal, curl com -H "User-Agent: Mozilla/5.0 (Windows NT 10.0; Win64; x64) ... Chrome/131.0 Safari/537.36" e Accept/Accept-Language). Demais normas infralegais (decretos, resoluções, atos técnicos) entram só como resumo em `legislacao` de dados.js: o motor manda os resumos de 2026 em diante à IA como "atualizações recentes".
6. Atualizar `atualizadoEm` para a data de hoje (mesmo se nada mudou).
7. Validar: `node -e "global.window={};require('./dados.js');console.log('ok',window.DADOS.legislacao.length)"`
8. `git add -A && git commit -m "Atualização da base: <resumo ou 'sem novidades'>" && git push`
9. Registrar no fim deste arquivo, em "Histórico", uma linha: data · o que entrou.

## Newsletter semanal (clientes)
Seção "Newsletter" do site: rascunho visual montado a partir de `newsletter` em dados.js.
1. Toda semana, depois da rodada de verificação, acrescentar uma edição em `newsletter` (numero seguinte; ini = dia seguinte ao fim da edição anterior; fim = domingo; envio = data prevista; status "Rascunho").
2. Escrever para o CLIENTE (linguagem simples, sem jargão interno): assunto, preheader, abertura, até 6 destaques (tag, cor, ids das normas de `legislacao` comentadas, titulo, texto, acao, fonte, link) e checklist "O que fazer agora". As demais normas do período e as próximas datas do cronograma entram sozinhas.
3. Semana sem edição escrita: o site mostra um rascunho automático com as normas novas; serve de ponto de partida.
4. Nunca pôr nome de cliente nem e-mail em dados.js (o site é público). A lista de destinatários fica em `Radar da Reforma\newsletter-clientes\destinatarios.csv`, fora do repositório.
5. Envio: só com o "ok" da equipe na semana. No site, "Copiar e-mail para o Outlook" + "Copiar assunto"; clientes em Cco.

## Pendências a acompanhar
- Ajuste do Ato Conjunto 15/2026 (datas de recolhimento) ao início em 1º/3/2027: o comunicado RFB/CGIBS de 23/12/2026 promete o ajuste. Quando sair, corrigir o item do cronograma de 2027-04-30, o alerta de recolhimento e o prefixo "ATENÇÃO" do Ato 15 em carregarBase (index.html). (O Ato 5 já foi ajustado pelo Ato Conjunto 28/2026.)
- Referendo do Plenário do STF sobre o acordo (ADIs 8.053 e 8.071; Min. Dino pediu destaque). Se o Plenário mudar a decisão, revisar cronograma, alertas e mapa.
- Instrução normativa da Receita sobre o aproveitamento, na CBS, dos créditos de PIS/Cofins de jan.-fev./2027.

## Histórico
- 2026-12-16 · Criação do site. Base inicial com 13 normas e projetos (EC 132 até Res. SF 61/2026).
- 2026-12-16 · Motor de perguntas: busca no texto integral (836 dispositivos) + resposta pelo Gemini gratuito via Apps Script (substitui o ChatGPT).
- 2026-12-16 · Incluídos os 15 Atos Conjuntos RFB/CGIBS (texto integral no motor de perguntas, exceto o nº 2, PDF digitalizado) e os 15 Atos Técnicos Conjuntos (resumo + link); cronograma com prazos dos Atos 1, 4, 5, 7, 8 e 15.
- 2026-12-17 · Sem novidades (conferidas as listas de Atos Conjuntos, Atos Técnicos e Resoluções do CGIBS; Res. CGIBS 24/2026 é administrativa e não entrou; PL 6.155/2026 segue em tramitação).
- 2026-12-29 · Adiamento da Reforma para 1º/3/2027 (acordo homologado no STF, ADIs 8.053 e 8.071, e comunicado RFB/CGIBS de 23/12); EC 143/2026 (IPI nos produtos do IS); Lei 15.588/2026 (ex-PL 6.155, alíquotas do IS); LC 242/2026 (transporte aéreo e resíduos sólidos); ADI RFB 9 e 10/2026; Atos Conjuntos 16 a 27 (o 27 adia NFS-e de locação, condomínio, bens imateriais e o Simples Nacional para 1º/3/2027) e Atos Técnicos 16 e 17. Cronograma, alertas e mapa revistos; base de texto integral com 1.241 dispositivos.
- 2026-12-29 · Criada a seção Newsletter (rascunho visual para clientes, cópia para o Outlook, prévia em computador/celular); edição nº 1 (14 a 28/12/2026) sobre o adiamento e as normas do período. Lista de clientes guardada fora do repositório.
- 2026-12-30 · Atos Conjuntos 28/2026 (Programa de Conformidade estendido a 1º/1–28/2/2027; retificação de inconsistências até 28/2/2027; Ato 5 marcado como "Alterada") e 29/2026 (alíquotas de 2027: CBS 10,4%, IBS 0,05% + 0,05%, regimes financeiro, imobiliário e FGTS, redutor de 39,7%). Cronograma, alertas e mapa ajustados; base de texto integral com 1.252 dispositivos. Plenário do STF ainda não julgou o acordo.
