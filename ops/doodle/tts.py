import sys,re,sherpa_onnx,soundfile as sf,numpy as np
import os
M=os.environ.get('TTS_MODEL','/home/claude/tts/sherpa-onnx-supertonic-3-tts-int8-2026-05-11/')
_t=None
def tts():
    global _t
    if _t is None:
        c=sherpa_onnx.OfflineTtsConfig(model=sherpa_onnx.OfflineTtsModelConfig(supertonic=sherpa_onnx.OfflineTtsSupertonicModelConfig(
            duration_predictor=M+'duration_predictor.int8.onnx',text_encoder=M+'text_encoder.int8.onnx',vector_estimator=M+'vector_estimator.int8.onnx',
            vocoder=M+'vocoder.int8.onnx',tts_json=M+'tts.json',unicode_indexer=M+'unicode_indexer.bin',voice_style=M+'voice.bin'),num_threads=2))
        _t=sherpa_onnx.OfflineTts(c)
    return _t
NUM={'1':'일','2':'이','3':'삼','4':'사','5':'오','6':'육','7':'칠','8':'팔','9':'구'}
def sino(n):
    n=int(n);
    if n==0: return '영'
    s='';u=[(1000,'천'),(100,'백'),(10,'십')]
    for v,w in u:
        q=n//v
        if q: s+=('' if q==1 else NUM[str(q)])+w; n%=v
    if n: s+=NUM[str(n)]
    return s

NAT={1:'한',2:'두',3:'세',4:'네',5:'다섯',6:'여섯',7:'일곱',8:'여덟',9:'아홉'}
TENS={1:'열',2:'스물',3:'서른',4:'마흔',5:'쉰',6:'예순',7:'일흔',8:'여든',9:'아흔'}
def native(n):
    n=int(n)
    if n>=100 or n==0: return sino(n)
    t,o=divmod(n,10);s=(TENS[t] if t else '')+(NAT[o] if o else '')
    return '스무' if n==20 else s
def norm2(t):
    t=re.sub(r'(\d+)\s*(개|줄|가지|곳|명|번|시|권|편|장|살)(?![가-힣]*년)',lambda m:native(m.group(1))+' '+m.group(2),t)
    t=re.sub(r'(\d)F ',r'\1층 ',t).replace('☎132','국번 없이 백삼십이').replace('GIP-QUANTUM','지아이피 퀀텀').replace('보조24','보조 이십사').replace('ALL-ACCESS','올 액세스').replace('K-','케이 ').replace('CEO','씨이오').replace('SNS','에스엔에스').replace('IR','아이알').replace('PDF','피디에프').replace('GIP','지아이피').replace('?.','?').replace('..','.')
    return t
def norm(t):
    t=norm2(t)
    t=t.replace('①','첫째,').replace('②','둘째,').replace('③','셋째,').replace('—',',').replace('·',', ').replace('(W)','')
    t=t.replace('뽁뽁이','에어캡').replace('KC','케이씨').replace('℃','도').replace('AI','에이아이')
    t=t.replace('2~3번','두세 번').replace('2~3회','두세 번')
    t=re.sub(r'(\d+)~(\d+)번',lambda m:{'2':'두','3':'세'}.get(m.group(1),sino(m.group(1)))+'에서 '+{'3':'세','2':'두'}.get(m.group(2),sino(m.group(2)))+' 번',t)
    t=re.sub(r'(\d+)~(\d+)%',lambda m:sino(m.group(1))+'에서 '+sino(m.group(2))+' 퍼센트',t)
    t=re.sub(r'(\d+)~(\d+)분',lambda m:sino(m.group(1))+'에서 '+sino(m.group(2))+' 분',t)
    t=re.sub(r'(\d+)%',lambda m:sino(m.group(1))+' 퍼센트',t)
    t=re.sub(r'\(([^)]*)\)',r', \1,',t)
    t=t.replace('?','?').replace('!','.')
    return re.sub(r'\s+',' ',t).strip(' ,')
def say(text,out,sid=4,speed=1.05):
    g=sherpa_onnx.GenerationConfig();g.sid=sid;g.num_steps=8;g.speed=speed;g.extra['lang']='ko'
    a=tts().generate(norm(text),g);sf.write(out,np.array(a.samples),a.sample_rate);return len(a.samples)/a.sample_rate
if __name__=='__main__':
    print(norm(sys.argv[1]));print(say(sys.argv[1],sys.argv[2],int(sys.argv[3]) if len(sys.argv)>3 else 4))
