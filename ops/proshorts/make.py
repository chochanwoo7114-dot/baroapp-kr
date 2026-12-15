#!/usr/bin/env python3
"""전문직 1분 쇼츠 자동 생성기 (GIP PRO SHORTS)
사용: python3 make.py spec.json out_dir
spec: {brand, profession, title, hook, points:[3], cta, note}
출력: <id>.mp4 (1080x1920, 60초, 자막형) + <id>-thumb.jpg (1280x720)
규정 점검(check)에 걸리면 만들지 않고 이유를 출력한다."""
import json, sys, os, re, subprocess
from PIL import Image, ImageDraw, ImageFont
W,H=1080,1920
F={k:f'/usr/share/fonts/opentype/noto/NotoSansCJK-{v}.ttc' for k,v in (('B','Black'),('b','Bold'),('r','Regular'))}
PAL={'의료':((14,32,44),(64,196,180)),'피부과':((40,22,32),(240,150,170)),'변호사':((16,20,38),(201,162,75)),
     '세무사':((18,30,22),(120,200,120)),'기타':((20,17,10),(201,162,75))}
BAN={'공통':['100%','무조건','보장','확실','최고','최초','유일','1위','완벽'],
     '의료':['완치','부작용 없','전후','후기','경험담','무통','통증 없','할인','이벤트','특가','기적'],
     '피부과':['완치','부작용 없','전후','후기','경험담','무통','통증 없','할인','이벤트','특가','기적','영구'],
     '변호사':['승소 보장','전액 환불','최저가','무료 상담','무료 법률상담','전문 변호사','반드시 이깁'],
     '세무사':['세금 0원','추징 없','무조건 환급']}
def check(sp):
    t=' '.join([sp['title'],sp['hook'],*sp['points'],sp['cta']])
    p=sp['profession']; bad=[w for w in BAN['공통']+BAN.get(p,[]) if w in t]
    return bad
def f(k,s): return ImageFont.truetype(F[k],s)
def wrap(d,t,font,mw):
    out=[]
    for para in t.split('\n'):
        line=''
        for w in para.split(' '):
            cand=(line+' '+w).strip()
            if d.textlength(cand,font=font)<=mw: line=cand; continue
            if line: out.append(line)
            line=w
            while d.textlength(line,font=font)>mw:
                k=len(line)
                while k>1 and d.textlength(line[:k],font=font)>mw: k-=1
                out.append(line[:k]); line=line[k:]
        out.append(line)
    return out
def center(d,lines,font,y,fill,gap=1.38):
    for i,l in enumerate(lines):
        w=d.textlength(l,font=font); d.text(((W-w)/2,y+i*font.size*gap),l,font=font,fill=fill)
def frame(sp,bg,ac,step):
    im=Image.new('RGB',(W,H),bg); d=ImageDraw.Draw(im)
    d.rectangle([0,0,W,14],fill=ac); d.text((70,90),sp['brand'],font=f('b',40),fill=ac)
    d.text((70,H-130),sp.get('note') or '정보 제공 목적 · 개별 상황은 상담이 필요합니다',font=f('r',28),fill=(175,175,175))
    if step: d.text((W-200,90),step,font=f('b',40),fill=(200,200,200))
    return im,d
def build(sp,out):
    bad=check(sp)
    if bad: print('BLOCK 규정 점검 실패:',', '.join(bad)); return False
    bg,ac=PAL.get(sp['profession'],PAL['기타']); cream=(245,240,230)
    os.makedirs(out,exist_ok=True); sid=sp.get('id') or re.sub(r'\W+','-',sp['title'])[:30]
    S=[]
    im,d=frame(sp,bg,ac,''); center(d,wrap(d,sp['hook'],f('B',96),930),f('B',96),700,cream); S.append((im,6))
    for i,pt in enumerate(sp['points'][:3]):
        im,d=frame(sp,bg,ac,f'{i+1}/3'); center(d,[f'POINT {i+1}'],f('b',46),560,ac)
        center(d,wrap(d,pt,f('B',78),900),f('B',78),680,cream); S.append((im,15))
    im,d=frame(sp,bg,ac,''); center(d,wrap(d,sp['cta'],f('B',80),900),f('B',80),720,ac)
    center(d,['더 자세한 기사는 thedailymoney.com에서 확인'],f('b',34),1250,(200,200,200)); S.append((im,9))
    args=[];fc=''
    for i,(im,dur) in enumerate(S):
        p=f'{out}/_s{i}.png'; im.save(p); args+=['-loop','1','-framerate','30','-t',str(dur+0.6),'-i',p]
        fc+=f'[{i}:v]scale={W}:{H},setsar=1,format=yuv420p[v{i}];'
    cur='v0';off=S[0][1]
    for i in range(1,len(S)):
        fc+=f'[{cur}][v{i}]xfade=transition=fade:duration=0.6:offset={off:.2f}[x{i}];'; cur=f'x{i}'; off+=S[i][1]
    tot=off+0.6
    fc+=f"aevalsrc='0.04*sin(2*PI*196*t)*(0.6+0.4*sin(2*PI*0.2*t))+0.03*sin(2*PI*246.94*t)':s=44100:d={tot:.2f},afade=t=in:d=1,afade=t=out:st={tot-1.5:.2f}:d=1.5[a]"
    subprocess.run(['ffmpeg','-y','-loglevel','error',*args,'-filter_complex',fc,'-map',f'[{cur}]','-map','[a]','-t',f'{tot:.2f}',
        '-c:v','libx264','-preset','veryfast','-crf','22','-pix_fmt','yuv420p','-c:a','aac','-b:a','96k','-movflags','+faststart',f'{out}/{sid}.mp4'],check=True)
    th=Image.new('RGB',(1280,720),bg); d=ImageDraw.Draw(th); d.rectangle([0,0,1280,12],fill=ac)
    d.text((60,60),sp['brand'],font=f('b',40),fill=ac); y=150
    for l in wrap(d,sp['title'],f('B',96),1160)[:3]: d.text((60,y),l,font=f('B',96),fill=cream); y+=120
    th.save(f'{out}/{sid}-thumb.jpg',quality=90)
    for i in range(len(S)): os.remove(f'{out}/_s{i}.png')
    print('OK',f'{out}/{sid}.mp4',f'{tot:.1f}s'); return True
if __name__=='__main__':
    sp=json.load(open(sys.argv[1])); sys.exit(0 if build(sp,sys.argv[2]) else 2)
