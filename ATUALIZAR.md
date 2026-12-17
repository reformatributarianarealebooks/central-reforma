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
5. **Base de texto integral (motor de perguntas):** se saiu norma que altera a LC 214/2025, a LC 227/2026 ou a CF/ADCT, rodar `python -I -X utf8 ferramentas/montar_base.py` (baixa da Câmara as versões compiladas e regrava `base/legislacao.json`). Conferir que a Câmara já incorporou a alteração (procurar "(Redação dada pela ..." com a norma nova). Se surgir lei complementar NOVA da Reforma, acrescentar a fonte em FONTES no script. Ato Conjunto novo: basta rodar o mesmo script, que baixa sozinho todos os Atos Conjuntos da lista do CGIBS. Demais normas infralegais (decretos, resoluções, atos técnicos) entram só como resumo em `legislacao` de dados.js: o motor manda os resumos de 2026 em diante à IA como "atualizações recentes".
6. Atualizar `atualizadoEm` para a data de hoje (mesmo se nada mudou).
7. Validar: `node -e "global.window={};require('./dados.js');console.log('ok',window.DADOS.legislacao.length)"`
8. `git add -A && git commit -m "Atualização da base: <resumo ou 'sem novidades'>" && git push`
9. Registrar no fim deste arquivo, em "Histórico", uma linha: data · o que entrou.

## Histórico
- 2026-12-16 · Criação do site. Base inicial com 13 normas e projetos (EC 132 até Res. SF 61/2026).
- 2026-12-16 · Motor de perguntas: busca no texto integral (836 dispositivos) + resposta pelo Gemini gratuito via Apps Script (substitui o ChatGPT).
- 2026-12-16 · Incluídos os 15 Atos Conjuntos RFB/CGIBS (texto integral no motor de perguntas, exceto o nº 2, PDF digitalizado) e os 15 Atos Técnicos Conjuntos (resumo + link); cronograma com prazos dos Atos 1, 4, 5, 7, 8 e 15.
- 2026-12-17 · Sem novidades (conferidas as listas de Atos Conjuntos, Atos Técnicos e Resoluções do CGIBS; Res. CGIBS 24/2026 é administrativa e não entrou; PL 6.155/2026 segue em tramitação).
