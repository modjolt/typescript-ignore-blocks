"""Packs TypeScript 7.0.2 and 6.0.3 with the change. Every file that is not changed comes from Microsoft's npm packages.

python3 -I pack.py <url the files will be served from> <output folder>      run in a folder with orig/ (npm pack), bin7/ and ts6/ (the builds)
"""
import json, os, shutil, sys, tarfile
R=os.getcwd(); base=sys.argv[1]; out=os.path.join(R,sys.argv[2])
assert not os.path.exists(out); os.makedirs(out)
REPO='https://github.com/modjolt/typescript-ignore-blocks'
NOTE='''This is not a release by Microsoft. It is TypeScript %s from npm with one change: block and error code
forms of @ts-ignore and @ts-expect-error. Changed files: %s.
The change, its source and how it was built: '''+REPO+'''
TypeScript is made by Microsoft and licensed under the Apache License 2.0, see LICENSE%s.
'''
def pack(src,name,ver,changed,edit=None,files=()):
    d=os.path.join(out,'x',name); os.makedirs(d)
    with tarfile.open(os.path.join(R,'orig',src)) as t: t.extractall(d,filter='data')
    p=os.path.join(d,'package')
    for a,b in files: shutil.copyfile(os.path.join(R,a),os.path.join(p,b))
    j=json.load(open(os.path.join(p,'package.json')))
    j['version']=ver+'+blocks.1'; j['description']='TypeScript %s with block and error code forms of @ts-ignore and @ts-expect-error. Not a release by Microsoft.'%ver
    j['homepage']=REPO; j['bugs']={'url':REPO+'/issues'}; j['repository']={'type':'git','url':'git+'+REPO+'.git'}; j.pop('gitHead',None); j.pop('publishConfig',None); j.pop('devDependencies',None); j.pop('scripts',None)
    if 'files' in j: j['files'].append('CHANGES.txt')
    if edit: edit(j,p)
    json.dump(j,open(os.path.join(p,'package.json'),'w'),indent=4); 
    open(os.path.join(p,'CHANGES.txt'),'w').write(NOTE%(ver,changed,'.txt' if ver[0]=='6' else ''))
    for r,_,fs in os.walk(p):
        for f in fs:
            q=os.path.join(r,f); x=f in('tsc','tsc.exe','tsserver'); os.chmod(q,0o755 if x else 0o644)
    tgz=os.path.join(out,name+'.tgz')
    def fix(i): i.uid=i.gid=0; i.uname=i.gname=''; i.mtime=1766000000; return i
    with tarfile.open(tgz,'w:gz',compresslevel=9) as t: t.add(p,'package',filter=fix)
    print(os.path.getsize(tgz),os.path.basename(tgz))
G={'win32':'windows','x64':'amd64'}
P=['darwin-arm64','darwin-x64','linux-x64','linux-arm64','win32-x64','win32-arm64']
for p in P:
    o,a=p.split('-'); exe='tsc.exe' if o=='win32' else 'tsc'
    pack('typescript-typescript-%s-7.0.2.tgz'%p,'typescript-7.0.2-'+p,'7.0.2','lib/'+exe,files=[('bin7/%s-%s/%s'%(G.get(o,o),G.get(a,a),exe),'lib/'+exe)])
def deps(j,p): j['optionalDependencies']={'@typescript/typescript-'+x:'%s/typescript-7.0.2-%s.tgz'%(base,x) for x in P}
pack('typescript-7.0.2.tgz','typescript-7.0.2','7.0.2','the compiler itself, in the package for your platform',deps)
def ver(j,p):
    for f in('_tsc.js','typescript.js'):
        q=os.path.join(p,'lib',f); s=open(q,newline='').read(); a='var version = "6.0.3";'; assert s.count(a)==1
        open(q,'w',newline='').write(s.replace(a,'var version = "6.0.3+blocks.1";'))
pack('typescript-6.0.3.tgz','typescript-6.0.3','6.0.3','lib/_tsc.js, lib/typescript.js',ver,[('ts6/built/local/_tsc.js','lib/_tsc.js'),('ts6/built/local/typescript.js','lib/typescript.js')])
shutil.rmtree(os.path.join(out,'x'))
