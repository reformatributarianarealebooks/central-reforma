# Roteiro de atualização · Central da Reforma Tributária

Site: https://reformatributarianarealebooks.github.io/central-reforma/
Pasta: `OneDrive\Área de Trabalho\MDUTRA\Radar da Reforma\central-reforma-github`
Repo: reformatributarianarealebooks/central-reforma (branch main, Pages na raiz)

Tudo o que muda fica em **dados.js**. O index.html só lê esse arquivo.

## Rodada de verificação (seguir à risca)

1. Pesquisar normas novas da Reforma Tributária publicadas desde `atualizadoEm` (em dados.js):
   - Planalto / DOU: leis complementares, leis, MPs e decretos sobre IBS, CBS, Imposto Seletivo
   - Senado: resoluções (alíquotas de referência), andamento de PL/PLP da Reforma
   - Receita Federal e CGIBS (cgibs.gov.br): resoluções do Comitê Gestor, atos conjuntos RFB/CGIBS, instruções normativas, notas técnicas de DF-e relevantes
   - Projetos já listados como "Em tramitação" em dados.js: checar se foram aprovados, sancionados (com número da lei) ou arquivados
2. Conferir cada achado em fonte oficial ou em pelo menos duas fontes confiáveis. Não incluir boato nem minuta.
3. Para cada norma nova, acrescentar um objeto em `legislacao` (id, tipo, nome, data, situacao, ementa, dispositivos, link oficial).
   - Norma alterada por outra: mudar `situacao` para "Alterada" e citar a alteradora na ementa.
   - Projeto virou lei: mudar para "Em vigor" com o número novo, ou criar a entrada da lei e marcar o projeto.
4. Se a norma criar ou mudar data/prazo, acrescentar ou corrigir o item em `cronograma` (e `destaque: true` se for marco grande). Atualizar `alertas` e o `mapa` se mudar alíquota, regime ou conceito.
5. Atualizar `atualizadoEm` para a data de hoje (mesmo se nada mudou).
6. Validar: `node -e "global.window={};require('./dados.js');console.log('ok',window.DADOS.legislacao.length)"`
7. `git add -A && git commit -m "Atualização da base: <resumo ou 'sem novidades'>" && git push`
8. Registrar no fim deste arquivo, em "Histórico", uma linha: data · o que entrou.

## Histórico
- 2026-12-16 · Criação do site. Base inicial com 13 normas e projetos (EC 132 até Res. SF 61/2026).
