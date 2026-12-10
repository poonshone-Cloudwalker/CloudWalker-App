import json,sys
pack,lo,hi,title,out=sys.argv[1],sys.argv[2],sys.argv[3],sys.argv[4],sys.argv[5]
p=json.load(open(pack))
L=[f'# {title}','','All drafts (`origin: generated-practice`, `reviewStatus: draft`). Bold = correct answer.','']
for q in p['content']['questions']:
    if not (lo<=q['id']<=hi): continue
    sk=[t for t in q['tags'] if t.startswith('skill-')]
    if sk: obj='Skill '+sk[0][6:].replace('-','.')
    else: obj=[t for t in q['tags'] if t.startswith('obj-')][0][4:]; obj=obj[0]+'.'+obj[2:].replace('-','')
    L.append(f"## {q['id']} · {obj} · {q['question_type']} · {q['difficulty']}"); L.append(q['question']); L.append('')
    for i,o in enumerate(q['options']):
        c=i==q['correct_index']
        L.append(f"- {'**' if c else ''}{'ABCD'[i]}. {o}{'**' if c else ''}"+('' if c else f"  \n  _Why not:_ {q['distractor_rationales'][i]}"))
    L+=['',f"**Why:** {q['correct_rationale']}",'']
    L.append('Docs: '+(', '.join(f"[{l['title'].split(' | ')[0]}]({l['url']})" for l in q['docLinks']) or '_none confirmed for this question_')); L.append('')
open(out,'w').write('\n'.join(L))
