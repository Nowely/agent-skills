import re,sys,os,subprocess
D='/tmp/entrust/agent-skills/run-f9457f71c265/iter1/review'
txt=open(D+'/printout.txt').read()
root='/home/user/agent-skills'
def resolve(p):
    if p in('task.md','discussion.md'): return D+'/'+p
    if p.startswith('logs/') or p.startswith('helpers/'): return D+'/'+p
    return root+'/'+p
def show(p):
    try:
        return subprocess.run(['git','-C',root,'show','08ee1d4:'+p],capture_output=True,text=True).stdout
    except: return ''
norm=lambda s:re.sub(r'\s+',' ',s).strip()
pat=re.compile(r'`?([\w./\-]+\.(?:md|mjs|txt|json)):(\d+)(?:-(\d+))?`?[^“\n]{0,40}?“([^”]+)”')
bad=0;n=0
for m in pat.finditer(txt):
    p,a,b,q=m.group(1),int(m.group(2)),m.group(3),m.group(4)
    f=resolve(p)
    if not os.path.exists(f):
        print('NOFILE',p); continue
    lines=open(f,errors='replace').read().split('\n')
    # pyth: allow lines a-1..a+4
    win=norm(' '.join(lines[max(0,a-1):int(b or a)+1]))
    qq=norm(q)
    n+=1
    if qq not in win:
        # try whole file
        whole=qq in norm(' '.join(lines))
        print('MISS',p,a,'| whole-file' if whole else '| absent','|',qq[:90])
        bad+=1
print(n,bad)
