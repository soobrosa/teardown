import csv,re,collections,json
NORM={'audio':'audio','audio-players':'audio','portable-audio':'audio','speakers':'audio','audio-speakers':'audio',
 'test-equipment':'test-equipment','test-instruments':'test-equipment','lab-instruments':'test-equipment',
 'smart-bed':'smart-beds','smart-beds':'smart-beds','arcade':'commercial-equipment','arcade-amusement':'commercial-equipment',
 'commercial-equipment':'commercial-equipment','payment-terminals':'commercial-equipment','electronic-shelf-labels':'commercial-equipment',
 'workshop-tools':'workshop-tools','hand-tools':'workshop-tools','retro-handhelds':'consoles','tablets':'e-readers',
 'alpr-cameras':'public-infrastructure','trains':'public-infrastructure','voip-phones':'pcs','nas':'pcs (NAS)','laptops':'pcs (laptops)','chips':'chips'}
rows={}
for f in ['firmware','reveng','fights','devices']:
  for r in csv.DictReader(open(f+'.tsv'),delimiter='\t'):
    try: r['points']=int(re.sub(r'\D','',r['points']) or 0)
    except: r['points']=0
    c=r['category'].strip()
    if c.startswith('NEW:'): c=NORM.get(c[4:],'NEW '+c[4:]) if c[4:] in NORM else 'NEW '+c[4:]
    r['cat']=c; r['src']=f
    k=r['hn_id'].strip() or r['url']
    if k in rows:
      if r['in_index']=='yes' or rows[k]['in_index']=='yes': rows[k]['in_index']='yes'
      continue
    rows[k]=r
# url dedupe
byurl={}
for k,r in list(rows.items()):
  u=re.sub(r'^https?://(www\.)?','',r['url']).rstrip('/').lower()
  if 'news.ycombinator.com' in u: u=k
  if u in byurl:
    o=byurl[u]
    if r['points']>o['points']: o['points']=r['points']
    if r['in_index']=='yes': o['in_index']='yes'
    o.setdefault('subs',0); o['subs']+=1
    del rows[k]
  else: byurl[u]=r
R=list(rows.values())
print('unique stories',len(R),'| yes',sum(r['in_index']=='yes' for r in R),'partly',sum(r['in_index']=='partly' for r in R),'no',sum(r['in_index']=='no' for r in R))
gap=[r for r in R if r['in_index']!='yes']
json.dump(gap,open('gaps.json','w'))
cats=collections.defaultdict(list)
for r in gap: cats[r['cat']].append(r)
order=sorted(cats.items(),key=lambda kv:-sum(x['points'] for x in kv[1]))
for c,l in order[:45]:
  no=[x for x in l if x['in_index']=='no']
  b=collections.Counter()
  for x in no: b[x['brand'].split('/')[0].strip()]+=x['points']
  print(f"{c:28} {len(l):4} stories {sum(x['points'] for x in l):6} pts | no {len(no):3} | brands: "+', '.join(f'{k} {v}' for k,v in b.most_common(6)))
