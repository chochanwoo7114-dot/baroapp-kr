#!/usr/bin/env python3
"""GIP 쇼츠 엔진 3 — 첫 2초 훅 + 실제 화면 + 목소리에 맞춘 자막.
사용: python3 make.py <id ...|all> [--out 폴더]   (목록은 specs.json)
필요: playwright(chromium)·ffmpeg·sherpa-onnx + TTS_MODEL 폴더, 화면은 SITE 로 연 실제 페이지에서 찍음.
품질 검사에서 하나라도 걸리면 파일을 내보내지 않음."""
import json,os,re,subprocess,sys,base64,pathlib,urllib.request
import numpy as np,soundfile as sf
from playwright.sync_api import sync_playwright
H=pathlib.Path(__file__).parent;sys.path.insert(0,str(H.parent/'doodle'));import tts
FPS=30;SITE=os.environ.get('SITE','https://www.gipax.kr')
BAN=re.compile(r'최초|최고|유일|1위|보장|무조건|100%|벤치마킹')
def b64(p): return 'data:image/%s;base64,'%('png' if str(p).endswith('png') else 'jpeg')+base64.b64encode(open(p,'rb').read()).decode()
def chunks(v,lim=15):
    out=[];c=''
    for w in v.split():
        if c and len(c)+len(w)+1>lim: out.append(c);c=w
        else: c=(c+' '+w).strip()
        if re.search(r'[.?!,]$',c) and len(c)>=6: out.append(c);c=''
    if c: out.append(c)
    return [re.sub(r'[.,]$','',x) for x in out]
VO=dict(nar=5,boss=6,man=7,client=9,staff=1,lady=2)   # 배역별 목소리
def sfx(n,sr,cuts,hits,rng=np.random.default_rng(3)):
    b=np.zeros(n)
    def add(t,x):
        i=max(0,int(t*sr));k=min(len(x),n-i)
        if k>0: b[i:i+k]+=x[:k]
    for c in cuts:   # 컷마다 휙
        L=int(.2*sr);u=np.linspace(0,1,L);x=np.convolve(rng.normal(0,1,L),np.ones(9)/9,'same')*np.sin(np.pi*u)**2;add(c-.12,x*.16)
    for h in hits:   # 강조 컷에 쿵
        L=int(.45*sr);u=np.arange(L)/sr;add(h,np.sin(2*np.pi*(48*u+26*(1-np.exp(-u*18))/18*4))*np.exp(-u*8)*.5)
    u=np.arange(n)/sr;bt=.5;ph=u%bt;b+=np.sin(2*np.pi*55*u)*np.exp(-ph*9)*.07+np.where((u%1)>=.5,1,0)*np.convolve(rng.normal(0,1,n),[.5,-.5],'same')*np.exp(-(u%.5)*40)*.02
    return b
def build(sp,out,br):
    w=out/'_w'/sp['id'];w.mkdir(parents=True,exist_ok=True);txt=' '.join(s['say'] for s in sp['sc'])+sp['title']
    if BAN.search(txt): raise SystemExit(f"{sp['id']} 금지 표현: {BAN.search(txt).group(0)}")
    for s in sp['sc']:   # {화면 글|읽는 말}
        s['read']=re.sub(r'\{[^|]*\|([^}]*)\}',r'\1',s['say']);s['say']=re.sub(r'\{([^|]*)\|[^}]*\}',r'\1',s['say'])
    A=[];sr=44100;t=0;caps=[];sc=[]
    for i,s in enumerate(sp['sc']):
        f=w/f'{i}.wav';tts.say(s.get('read') or s['say'],str(f),sid=VO.get(s.get('who'),sp.get('voice',4)),speed=s.get('speed',sp.get('speed',1.16)));a,sr=sf.read(f)
        nz=np.where(np.abs(a)>.012)[0];a=a[max(0,nz[0]-int(.02*sr)):nz[-1]+int(.05*sr)] if len(nz) else a
        a=a[:,0] if a.ndim>1 else a
        L=len(a)/sr;d=L+(.12 if i<len(sp['sc'])-1 else 1.1);ch=chunks(s['say']);n=sum(len(x)+1 for x in ch);p=t
        for x in ch: q=p+L*(len(x)+1)/n;caps.append(dict(a=p,b=q+.02,x=x));p=q
        v=dict(s.get('v') or {})
        if v.get('page'):
            g=br.new_page(viewport=dict(width=390,height=844),device_scale_factor=2,is_mobile=True,has_touch=True);g.goto(SITE+v['page'],wait_until='load',timeout=60000);g.wait_for_timeout(v.get('wait',3500))
            g.add_style_tag(content='[id^=gcd],#gip-qm,.gip-fab,#gip-call,[class*=float],[id*=float]{visibility:hidden!important}')
            if v.get('sel'):
                y=g.evaluate("s=>{const e=document.querySelector(s);return e?e.getBoundingClientRect().top+scrollY:-1}",v['sel'])
                if y<0: raise SystemExit(f"{sp['id']} 화면 요소 없음 {v['sel']}")
            else: y=0
            for js in v.get('js',[]): g.evaluate(js);g.wait_for_timeout(500)
            h=844*2 if not v.get('tall') else v['tall'];g.evaluate('y=>scrollTo(0,y)',max(0,y-70));g.wait_for_timeout(700)
            y=max(0,y-70);tot=g.evaluate('document.documentElement.scrollHeight');h=min(h,tot-y);g.evaluate("()=>{for(const e of document.querySelectorAll('body *')){const p=getComputedStyle(e).position;if(p=='fixed')e.style.visibility='hidden';if(p=='sticky')e.style.position='static'}}")
            fn=w/f'{i}.jpg';g.screenshot(path=str(fn),type='jpeg',quality=90,full_page=True,clip=dict(x=0,y=y,width=390,height=h));g.close()
            v['img']=b64(fn);v['y1']=max(0,h*620/390-1290) if v.get('y1') is None else v['y1']
        elif v.get('img'): v['img']=b64(H/v['img'] if not os.path.isabs(v['img']) else v['img'])
        if v.get('p'): v['p']=[b64(H/x if not os.path.isabs(x) else x) for x in v['p']]
        if v.get('t')=='clip':
            cf=pathlib.Path(v['file']);cf=cf if cf.is_absolute() else H/'clips'/cf
            fd=w/f'c{i}';fd.mkdir(exist_ok=True);subprocess.run(['ffmpeg','-v','error','-y','-ss',str(v.get('ss',0)),'-t',str(d),'-i',str(cf),'-vf','fps=30,scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920','-q:v','4',str(fd/'%04d.jpg')],check=True);v['f']=['file://'+str(x) for x in sorted(fd.glob('*.jpg'))]
        sh=s.get('shots')
        if sh:   # 한 대사를 여러 샷으로 쪼갬
            W=[x.get('w',1) for x in sh];q=t
            for x,wt in zip(sh,W): e=d*wt/sum(W);sc.append(dict(t0=q,d=e,v=x));q+=e
        else: sc.append(dict(t0=t,d=d,v=v))
        A.append(np.concatenate([a,np.zeros(int(d*sr)-len(a))]));t+=d
    au=np.concatenate(A);hop=sr//30;env=[float(np.sqrt((au[k:k+hop]**2).mean())) for k in range(0,len(au),hop)];mx=np.percentile(env,95) or 1;env=[round(min(1,max(0,e/mx-.12)),2) for e in env]
    hits=[x['t0'] for x in sc if x['v'].get('cam') in('crash','shake') or x['v'].get('t') in('num',) or x['v'].get('flash')];mix=au/max(.01,np.abs(au).max())*.8+sfx(len(au),sr,[x['t0'] for x in sc[1:]],hits);sf.write(w/'a.wav',mix/max(1,np.abs(mix).max()),sr);pal=sp['pal'];S=dict(env=env,pal=pal,tag=sp['tag'],note=sp.get('note',''),sc=sc,cap=caps,dur=t)
    g=br.new_page(viewport=dict(width=1080,height=1920));errs=[];g.on('pageerror',lambda e:errs.append(str(e)));g.goto('file://'+str(H/'stage.html'));g.evaluate('S=>load(S)',S);g.evaluate('ready()')
    tmp=w/'v.tmp.mp4';ff=subprocess.Popen(['ffmpeg','-v','error','-y','-f','image2pipe','-framerate',str(FPS),'-c:v','mjpeg','-i','-','-i',str(w/'a.wav'),'-af','loudnorm=I=-14:TP=-1.5:LRA=7','-ar','44100','-c:v','libx264','-preset','veryfast','-crf','19','-pix_fmt','yuv420p','-c:a','aac','-b:a','160k','-movflags','+faststart','-shortest',str(tmp)],stdin=subprocess.PIPE)
    n=int(t*FPS);keep={0:'0',int(.9*FPS):'1'}
    for k in range(n):
        g.evaluate('t=>at(t)',k/FPS);j=g.screenshot(type='jpeg',quality=92);ff.stdin.write(j)
        if k==int(1.2*FPS): open(out/f"{sp['id']}.jpg",'wb').write(j)
    ff.stdin.close();ff.wait();g.close()
    # 품질 검사
    q=subprocess.run(['ffmpeg','-i',str(tmp),'-vf','freezedetect=n=0.0008:d=2.5','-af','silencedetect=noise=-45dB:d=1.2','-f','null','-'],capture_output=True,text=True).stderr
    bad=[];
    if errs: bad.append('화면 오류 '+errs[0])
    if 'freeze_start' in q: bad.append('2.5초 넘게 멈춘 화면')
    if len(re.findall('silence_start',q))>1: bad.append('중간 무음')
    if len(sc)/t<.42: bad.append(f'컷이 적음 {len(sc)}컷/{t:.0f}초')
    if not 12<=t<=58: bad.append(f'길이 {t:.0f}초')
    if bad: print(sp['id'],'불합격',bad);return None
    os.replace(tmp,out/f"{sp['id']}.mp4");print(sp['id'],f'{t:.1f}초 합격',(out/f"{sp['id']}.mp4").stat().st_size//1024,'KB',flush=True);return t
if __name__=='__main__':
    a=sys.argv[1:];out=pathlib.Path('out')
    if '--out' in a: i=a.index('--out');out=pathlib.Path(a[i+1]);a=a[:i]+a[i+2:]
    out=out.resolve();out.mkdir(parents=True,exist_ok=True);L=json.load(open(H/'specs.json',encoding='utf-8'));P=json.load(open(H/'palettes.json'))
    with sync_playwright() as p:
        br=p.chromium.launch()
        for sp in L:
            if a!=['all'] and sp['id'] not in a: continue
            sp['pal']=P[sp['pal']];build(sp,out,br)
        br.close()
