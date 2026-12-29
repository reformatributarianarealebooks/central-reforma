"""Monta base/legislacao.json (texto integral por artigo) a partir das versões
compiladas da Câmara. Uso, dentro da pasta do site:
    python -I -X utf8 ferramentas/montar_base.py
Baixa os textos atualizados, divide por artigo e grava base/legislacao.json."""
import os, urllib.request
# cabeçalhos de navegador: CGIBS e Planalto recusam pedidos com User-Agent curto
HDR={'User-Agent':'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36','Accept':'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8','Accept-Language':'pt-BR,pt;q=0.9'}
FONTES = {
 'lc214.html': 'https://www2.camara.leg.br/legin/fed/leicom/2025/leicomplementar-214-16-janeiro-2025-796905-normaatualizada-pl.html',
 'lc227.html': 'https://www2.camara.leg.br/legin/fed/leicom/2026/leicomplementar-227-13-janeiro-2026-798657-normaatualizada-pl.html',
 'cf.html':    'https://www2.camara.leg.br/legin/fed/consti/1988/constituicao-1988-5-outubro-1988-322142-normaatualizada-pl.html',
 'adct.html':  'https://www2.camara.leg.br/legin/fed/conadc/1988/constituicao.adct-1988-5-outubro-1988-322234-normaatualizada-pl.html',
}
os.makedirs('ferramentas/_fontes', exist_ok=True)
os.chdir('ferramentas/_fontes')
for nome, url in FONTES.items():
    req = urllib.request.Request(url, headers=HDR)
    open(nome, 'wb').write(urllib.request.urlopen(req, timeout=120).read())
    print('baixado', nome)
import re, html, json, sys
def texto(f):
    s=open(f,encoding='utf-8').read()
    s=re.sub(r'(?is)<(script|style|head).*?</\1>','',s)
    s=re.sub(r'(?i)<br\s*/?>|</p>|</div>|</h\d>|</tr>',' \n',s)
    t=html.unescape(re.sub(r'<[^>]+>',' ',s))
    t=t.replace('\xad','')
    return re.sub(r'\s+',' ',t)
HEAD=re.compile(r'\s(T[ÍI]TULO|CAP[ÍI]TULO|Se[çc][ãa]o|SE[ÇC][ÃA]O|Subse[çc][ãa]o|LIVRO)\s+[IVXLCDM]+[\s\S]*$')
ART=re.compile(r'(?<![\w"“\'])Art\.\s?(\d{1,3}(?:\.\d{3})?)\s?(º|°|o)?(-[A-Z]{1,2})?\s?\.?\s')
def artigos(t, lei, prefixo='', ini=1):
    out=[]; prev=ini-1; cur=None; heading=''
    pos=[]
    for m in ART.finditer(t):
        n=int(m.group(1).replace('.','')); suf=m.group(3) or ''
        if n==prev+1 or (n==prev and suf) or (n==prev and not pos):
            pos.append((m.start(),n,suf)); prev=n
    for i,(p,n,suf) in enumerate(pos):
        fim=pos[i+1][0] if i+1<len(pos) else len(t)
        corpo=t[p:fim].strip()
        h=HEAD.search(corpo)
        prox_head=''
        if h and i+1<len(pos):
            prox_head=corpo[h.start():].strip(); corpo=corpo[:h.start()].strip()
        out.append({'lei':lei,'art':prefixo+str(n)+suf,'sec':heading[:160],'txt':corpo})
        if prox_head: heading=prox_head
    return out
todos=[]
t=texto('lc214.html'); i=t.find('Art. 1º'); a=artigos(t[i:],'LC 214/2025'); todos+=a; print('LC214',len(a),a[-1]['art'])
t=texto('lc227.html'); i=t.find('Art. 1º'); a=artigos(t[i:],'LC 227/2026'); todos+=a; print('LC227',len(a),a[-1]['art'])
t=texto('cf.html'); main=artigos(t[t.find('Art. 1º'):],'CF/1988')
t=texto('adct.html'); adct=artigos(t[t.find('Art. 1º'):],'ADCT')
print('CF',len(main),main[-1]['art'],'ADCT',len(adct),adct[-1]['art'])
def num(a): return int(re.match(r'\d+',a['art']).group())
todos+=[a for a in main if 145<=num(a)<=162 or num(a)==195]
todos+=[a for a in adct if num(a)>=124]
json.dump(todos,open('../../base/legislacao.json','w',encoding='utf-8'),ensure_ascii=False)
print(len(todos), sum(len(x['txt']) for x in todos))
# separar anexos da LC 214
d=json.load(open('../../base/legislacao.json',encoding='utf-8'))
for k,a in enumerate(d):
    if a['lei']=='LC 214/2025' and a['art']=='544':
        t=a['txt']; ms=list(re.finditer(r'ANEXO ([IVXL]+)\b',t))
        # só os anexos após a assinatura
        ass=t.find('Brasília,')
        R={'I':1,'V':5,'X':10,'L':50}
        def rom(x):
            v=0
            for i,c in enumerate(x): v+= -R[c] if i+1<len(x) and R[x[i+1]]>R[c] else R[c]
            return v
        sel=[];prev=0
        for m in ms:
            if m.start()>ass and rom(m.group(1))==prev+1: sel.append(m); prev+=1
        ms=sel
        a['txt']=t[:ass].strip(); a['sec']='Disposições finais'
        anexos=[]
        for i,m in enumerate(ms):
            fim=ms[i+1].start() if i+1<len(ms) else len(t)
            anexos.append({'lei':'LC 214/2025','art':'Anexo '+m.group(1),'sec':'Anexos','txt':t[m.start():fim].strip()})
        d[k+1:k+1]=anexos; print('anexos',[x['art'] for x in anexos])
        break
for a in d:
    a['sec']=re.sub(r'\s+',' ',a['sec']).strip()[:140]
json.dump(d,open('../../base/legislacao.json','w',encoding='utf-8'),ensure_ascii=False,separators=(',',':'))

# ---------- Atos Conjuntos RFB/CGIBS (lista oficial do Comitê Gestor) ----------
import pymupdf, html as _h
def atos_conjuntos():
    req=urllib.request.Request('https://cgibs.gov.br/atos-conjuntos',headers=HDR)
    pg=urllib.request.urlopen(req,timeout=120).read().decode('utf-8','replace')
    pg=re.sub(r'(?is)<(script|style).*?</\1>','',pg)
    pg=re.sub(r'(?is)<a[^>]+href="([^"]+\.pdf)"[^>]*>',lambda m:'\n@@LINK '+m.group(1)+'\n',pg)
    t=_h.unescape(re.sub(r'<[^>]+>','\n',pg)).replace('\xa0',' ')
    out=[]
    for b in re.split(r'\n(?=ATO CONJUNTO RFB/CGIBS N)',t)[1:]:
        tit=b.strip().split('\n')[0].strip(); m=re.search(r'N[ºo°]\s*(\d+),? DE .*?(\d{4})',tit)
        lk=re.search(r'@@LINK (\S+)',b)
        if not (m and lk): continue
        url=lk.group(1); url=('https://cgibs.gov.br'+url) if url.startswith('/') else url
        nome=f'Ato Conjunto RFB/CGIBS {m.group(1)}/{m.group(2)}'
        try:
            pdf=urllib.request.urlopen(urllib.request.Request(url,headers=HDR),timeout=120).read()
            txt=' '.join(pg_.get_text() for pg_ in pymupdf.open(stream=pdf,filetype='pdf'))
        except Exception as e:
            print('falhou',nome,e); continue
        txt=re.sub(r'\s+',' ',txt).replace('\xad','')
        i=txt.find('Art. 1')
        if i<0: print('sem texto (PDF digitalizado):',nome); continue
        arts=artigos(txt[i:],nome)
        for a in arts: a['sec']=tit[:140]
        out+=arts; print(nome,len(arts),'artigos')
    return out
d=json.load(open('../../base/legislacao.json',encoding='utf-8'))
d=[a for a in d if not a['lei'].startswith('Ato Conjunto')]+atos_conjuntos()

# ---------- Leis do Planalto (só os trechos da Reforma) e comunicados oficiais ----------
def baixa(url):
    b=urllib.request.urlopen(urllib.request.Request(url,headers=HDR),timeout=120).read()
    for enc in ('utf-8','cp1252'):
        try: s=b.decode(enc); break
        except UnicodeDecodeError: pass
    s=re.sub(r'(?is)<(script|style|head).*?</\1>','',s)
    s=re.sub(r'(?is)<(strike|s|del)\b.*?</\1>','',s)   # texto revogado/alterado riscado
    s=re.sub(r'(?i)<br\s*/?>|</p>|</div>|</h\d>|</tr>',' \n',s)
    t=_h.unescape(re.sub(r'<[^>]+>',' ',s)).replace('\xad','').replace('\xa0',' ')
    return re.sub(r'\s+',' ',t)
PLANALTO=[  # (rótulo, url, primeiro art., último art. ou None, seção)
 ('Lei 15.588/2026','https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2026/lei/l15588.htm',17,32,'Capítulo IV: Regime de Implementação Gradual do Imposto Seletivo (efeitos a partir de 2/2/2027 pela lei; 1º/3/2027 pelo acordo no STF)'),
 ('Lei 15.588/2026','https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2026/lei/l15588.htm',40,40,'Disposições finais: produção de efeitos'),
 ('LC 242/2026','https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp242.htm',1,None,'LC 242/2026: transporte aéreo, resíduos sólidos, PDP do SUS, fomento cultural (altera a LC 214)'),
]
cache={}
d=[a for a in d if a['lei'] not in {x[0] for x in PLANALTO} and not a['lei'].startswith('Comunicado')]
for lei,url,ini,fim,sec in PLANALTO:
    try:
        t=cache.get(url) or baixa(url); cache[url]=t
    except Exception as e:
        print('falhou',lei,e); continue
    i=t.find('Art. 1'); arts=artigos(t[i:],lei)
    arts=[a for a in arts if int(re.match(r'\d+',a['art']).group())>=ini and (fim is None or int(re.match(r'\d+',a['art']).group())<=fim)]
    for a in arts: a['sec']=sec[:140]; a['txt']=a['txt'][:6000]
    d+=arts; print(lei,len(arts),'artigos')
COMUNICADOS=[('Comunicado RFB/CGIBS 23/12/2026','https://cgibs.gov.br/comite-gestor-do-ibs-e-receita-federal-emitem-comunicado-conjunto-sobre-adiamento-da-reforma-tributaria','Adiamento da Reforma para 1º/3/2027 (acordo homologado no STF, ADIs 8.053 e 8.071)')]
for lei,url,sec in COMUNICADOS:
    try: t=baixa(url)
    except Exception as e: print('falhou',lei,e); continue
    a=t.find('Em cumprimento ao Acordo'); b=t.find('PERGUNTAS E RESPOSTAS',a); c=min([k for k in (t.find(m,b) for m in (' Institucional Quem somos',' Utilizamos cookies',' Termos de Uso')) if k>0] or [len(t)])
    if a<0 or b<0: print('comunicado: estrutura mudou',lei); continue
    itens=re.split(r'\s(?=\d\.(?:\d\.)?\s)',t[a:b])
    out=[{'lei':lei,'art':'introdução','sec':sec,'txt':itens[0].strip()}]
    out+=[{'lei':lei,'art':'item '+x.split(' ',1)[0].rstrip('.'),'sec':sec,'txt':x.strip()} for x in itens[1:]]
    for k,q in enumerate(re.split(r'(?=Pergunta:)',t[b:c])[1:],1):
        out.append({'lei':lei,'art':f'pergunta {k}','sec':sec+' · Perguntas e respostas','txt':q.strip()[:4000]})
    d+=out; print(lei,len(out),'trechos')
json.dump(d,open('../../base/legislacao.json','w',encoding='utf-8'),ensure_ascii=False,separators=(',',':'))
print('total',len(d))
