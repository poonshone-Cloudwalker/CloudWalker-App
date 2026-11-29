import json,glob,re,sys,subprocess,collections
R='/home/user/CloudWalker-App'
def git_json(ref,path):
    return json.loads(subprocess.check_output(['git','-C',R,'show',f'{ref}:{path}']))
def load(ref='origin/main'):
    head=git_json(ref,'src/content/bank/bank-head.json'); F=head['fields']
    files=subprocess.check_output(['git','-C',R,'ls-tree','--name-only',ref,'src/content/bank/']).decode().split()
    bank={}
    for f in sorted(files):
        if 'chunk' in f:
            for r in git_json(ref,f): d=dict(zip(F,r)); bank[d['id']]=d
    exams={e['code']:e for e in head['meta']['exams']}
    packs={}
    for f in subprocess.check_output(['git','-C',R,'ls-tree','--name-only',ref,'content-packs/']).decode().split():
        if f.endswith('index.json'): continue
        p=git_json(ref,f); packs[f]=p; c=p['content']
        for e in c.get('exams',[]): exams.setdefault(e['code'],e)
        for q in c.get('questions',[]):
            bank[q['id']]={**bank.get(q['id'],{}),**q}
    return bank,exams,packs
if __name__=='__main__':
    bank,exams,packs=load(sys.argv[1] if len(sys.argv)>1 else 'origin/main')
    by=collections.defaultdict(list)
    for q in bank.values(): by[q['exam_code']].append(q)
    for code in sorted(by): 
        qs=by[code]; st=collections.Counter(q.get('reviewStatus','-') for q in qs); og=collections.Counter(q.get('origin','builtin') for q in qs)
        print(code,len(qs),dict(st),dict(og),'weights' ,exams.get(code,{}).get('domain_weights'))
