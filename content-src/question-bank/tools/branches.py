import sys,subprocess
sys.path.insert(0,sys.argv[1]); from gap import load
base,_,_=load('origin/main'); bids=set(base)
refs=subprocess.check_output(['git','-C','/home/user/CloudWalker-App','for-each-ref','--format=%(refname:short)','refs/remotes/']).decode().split()
for r in refs:
    if r in('origin/main','origin/HEAD','origin'): continue
    try:
        b,_,_=load(r)
    except Exception as e: print(r,'ERR',str(e)[:80]); continue
    new=set(b)-bids
    merged=subprocess.run(['git','-C','/home/user/CloudWalker-App','merge-base','--is-ancestor',r,'origin/main']).returncode==0
    print(r,'merged' if merged else 'OPEN','new ids:',len(new),sorted(new)[:3])
