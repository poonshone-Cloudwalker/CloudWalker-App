import sys,re,json,collections,math
sys.path.insert(0,sys.argv[1]); from gap import load
bank,exams,packs=load('origin/main')
by=collections.defaultdict(list)
for q in bank.values(): by[q['exam_code']].append(q)
def dn(q):
    if q.get('domain_number') not in (None,''): return int(q['domain_number']),'field'
    m=re.match(r'\s*(?:Domain\s*)?(\d+)',str(q.get('domain','')))
    return (int(m.group(1)),'text') if m else (None,'none')
def targets(w,N=300):
    tot=sum(w.values()); raw={k:N*v/tot for k,v in w.items()}
    fl={k:math.floor(x) for k,x in raw.items()}; rem=N-sum(fl.values())
    for k in sorted(raw,key=lambda k:-(raw[k]-fl[k]))[:rem]: fl[k]+=1
    return fl
out=[];grand=0
for code in sorted(by):
    qs=by[code]; w={int(k):v for k,v in exams[code]['domain_weights'].items()}
    c=collections.Counter(); src=collections.Counter(); unm=[]
    names={}
    for q in qs:
        n,s=dn(q); src[s]+=1
        if n is None: unm.append(q['id'])
        else: c[n]+=1; names.setdefault(n,q['domain'])
    t=targets(w); short={k:t[k]-c[k] for k in t}
    pref=exams[code].get('id_prefix'); nums=[int(m.group(1)) for q in qs for m in [re.search(r'-(\d+)$',q['id'])] if m]
    grand+=sum(max(0,v) for v in short.values())
    out.append(dict(code=code,total=len(qs),wsum=sum(w.values()),weights=w,cur=dict(c),tgt=t,short=short,names=names,src=dict(src),unmapped=unm,prefix=pref,maxid=max(nums),newtotal=300-len(qs)))
json.dump(out,open(sys.argv[1]+'/gap.json','w'),indent=1)
for o in out:
    print(f"\n{o['code']} total={o['total']} wsum={o['wsum']} prefix={o['prefix']} maxid={o['maxid']} dnsrc={o['src']} unmapped={len(o['unmapped'])}")
    for k in sorted(o['tgt']): print(f"  D{k} {o['names'].get(k,'?')[:60]:60} w={o['weights'][k]:>5} cur={o['cur'].get(k,0):>4} tgt={o['tgt'][k]:>4} short={o['short'][k]:>4}")
print('grand shortfall',grand)
