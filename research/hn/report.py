import json,collections,re
G=json.load(open('gaps.json'))
EXIST={'cars','consoles','music','tvs','home','appliances','orphans','bikes','pcs','phones','medical','tools'}
def base(c): return c.replace('NEW ','').split(' (')[0]
def isnew(c): return base(c) not in EXIST
# fold e-readers variants & NEW prefix
for r in G:
  c=r['cat'].replace('NEW ','')
  r['C']=c
cats=collections.defaultdict(list)
for r in G: cats[r['C']].append(r)
def line(r): 
  t=r['title'].replace('|','/'); u=r['url'] if r['url'].startswith('http') else 'https://news.ycombinator.com/item?id='+r['hn_id']
  hn='https://news.ycombinator.com/item?id='+r['hn_id']
  flag=' *(news only)*' if 'news only' in r['note'].lower() else ''
  part=' *(brand partly covered)*' if r['in_index']=='partly' else ''
  return f"- **{r['points']}** [{t}]({u}) ([HN]({hn})), {r['brand']}{part}{flag}"
out=["# Hacker News sweep: what the index is missing","",
"Swept 27 November 2026. Four parallel sweeps (firmware/root, reverse engineering, repair and control fights, ~100 device nouns), 460 logged queries against the Algolia HN API, stories since 1 January 2025. Logs: `hn/*-queries.md`; raw rows: `hn/*.tsv`.","",
f"**{len(G)+110} unique stories** about retail hardware; **110** already in the index, **{sum(r['in_index']=='partly' for r in G)}** cover a brand the index has but not this story, **{sum(r['in_index']=='no' for r in G)}** are new.","",
"Points are HN points (the highest of duplicate submissions). Limits: WebFetch truncated very large result pages, so low-point stories on broad queries may be missing; `partly`/`no` are the sweeps' own judgement.","",
"## 1. Missing categories (no listing in the index today)",""]
newc=sorted([(c,l) for c,l in cats.items() if isnew(c)],key=lambda kv:-sum(x['points'] for x in kv[1]))
out.append("| Category | Stories | Points | Leading brands |"); out.append("|---|---|---|---|")
for c,l in newc:
  b=collections.Counter()
  for x in l: b[x['brand'].split('/')[0].split('(')[0].strip() or '?']+=x['points']
  out.append(f"| {c} | {len(l)} | {sum(x['points'] for x in l)} | {', '.join(k for k,v in b.most_common(4) if k and k.lower() not in ('various','unknown','?'))} |")
out.append("")
for c,l in newc[:14]:
  out.append(f"### {c}"); out.append("")
  for r in sorted(l,key=lambda x:-x['points'])[:8]: out.append(line(r))
  out.append("")
out.append("## 2. Gaps inside existing categories"); out.append("")
for c in ['phones','pcs','consoles','cars','home','orphans','tvs','appliances','tools','medical','music','bikes']:
  l=[r for r in cats.get(c,[])]
  if not l: continue
  no=[r for r in l if r['in_index']=='no']
  b=collections.Counter()
  for x in no: b[x['brand'].split('/')[0].split('(')[0].strip()]+=x['points']
  out.append(f"### {c}: {len(no)} new stories, {sum(x['points'] for x in no)} points ({len(l)-len(no)} more on brands already covered)")
  out.append("")
  out.append("Uncovered brands: "+', '.join(f"{k} ({v})" for k,v in b.most_common(12) if k and k.lower() not in ('various','unknown','(various)','(general)','')))
  out.append("")
  for r in sorted(no,key=lambda x:-x['points'])[:10]: out.append(line(r))
  out.append("")
out.append("## 3. The 40 biggest stories the index does not have"); out.append("")
for r in sorted([r for r in G if r['in_index']=='no'],key=lambda x:-x['points'])[:40]: out.append(line(r)+f" · {r['C']}")
out.append("")
open('HN-SWEEP.md','w').write('\n'.join(out))
print(len(out),'lines')
