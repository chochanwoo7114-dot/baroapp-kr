# 바로앱 제작 도구 (_build)

밑줄로 시작하는 폴더라 홈페이지에는 공개되지 않습니다.

새 앱 추가 순서
1. `_build/apps_src.py` 에 `APPS["아이디"] = dict(title, desc, body, js, note)` 추가
2. `data/apps.json` 의 apps 배열에 같은 아이디로 한 줄 추가 (floor 1F~4F, links 는 data/products.json 의 id, batch 는 직전 값 + 1)
3. 저장소 최상위에서 실행
   python3 _build/build_apps.py .
   python3 _build/build_home.py .
4. 모든 앱을 브라우저로 열어 오류·결과·휴대폰 가로 넘침 점검 후 커밋·푸시

품질 원칙: 앱마다 실제로 다른 문제를 풀 것(이름만 바꾼 복제 금지), 계산은 손으로 검산, 금융 도구는 교육용 고지 유지, 정책·제도 정보는 이름만 안내하고 금액·자격은 공식 기관 확인 안내.
