#!/usr/bin/env python3
"""목소리를 다시 받아 적어 대본과 비교 — 잘못 읽은 문장 찾기. 사용: hear.py 작업폴더(_w) ASR모델폴더"""
import sys,glob,json,re,difflib,pathlib,sherpa_onnx,soundfile as sf
H=pathlib.Path(__file__).parent;W,M=sys.argv[1:3];g=lambda k:sorted(glob.glob(f'{M}/{k}*.onnx'),key=len)[0]
r=sherpa_onnx.OfflineRecognizer.from_transducer(encoder=g('encoder'),decoder=g('decoder'),joiner=g('joiner'),tokens=f'{M}/tokens.txt')
n=lambda t:re.sub(r'[^가-힣]','',t)
for s in json.load(open(H/'specs.json')):
    for i,x in enumerate(s['sc']):
        f=f"{W}/{s['id']}/{i}.wav"
        a,sr=sf.read(f,dtype='float32');a=a[:,0] if a.ndim>1 else a;st=r.create_stream();st.accept_waveform(sr,a);r.decode_stream(st)
        t=n(re.sub(r'\{[^|]*\|([^}]*)\}',r'\1',x['say']));h=n(st.result.text);q=difflib.SequenceMatcher(None,t,h).ratio()
        if q<.8: print(s['id'],i,round(q,2),'|',t,'|',h)
