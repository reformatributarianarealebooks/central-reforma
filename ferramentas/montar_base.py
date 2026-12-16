"""Monta base/legislacao.json (texto integral por artigo) a partir das versões
compiladas da Câmara. Uso, dentro da pasta do site:
    python -I -X utf8 ferramentas/montar_base.py
Baixa os textos atualizados, divide por artigo e grava base/legislacao.json."""
import os, urllib.request
FONTES = {
 'lc214.html': 'https://www2.camara.leg.br/legin/fed/leicom/2025/leicomplementar-214-16-janeiro-2025-796905-normaatualizada-pl.html',
 'lc227.html': 'https://www2.camara.leg.br/legin/fed/leicom/2026/leicomplementar-227-13-janeiro-2026-798657-normaatualizada-pl.html',
 'cf.html':    'https://www2.camara.leg.br/legin/fed/consti/1988/constituicao-1988-5-outubro-1988-322142-normaatualizada-pl.html',
 'adct.html':  'https://www2.camara.leg.br/legin/fed/conadc/1988/constituicao.adct-1988-5-outubro-1988-322234-normaatualizada-pl.html',
}
os.makedirs('ferramentas/_fontes', exist_ok=True)
os.chdir('ferramentas/_fontes')
for nome, url in FONTES.items():
    req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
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
