# GIP 40개 홈 검증 100 (qa40)

- 대상: shared/call-kb.json 의 40개 홈 · 홈마다 100가지 항목(PC 1280px + 휴대폰 390px)
- 자동 실행: GitHub Actions `qa40` — 하루 3번(KST 07:43·13:43·19:43), 실제 사이트 검사 → ops/qa40/report.json·report.md 갱신
- 자동 수정: Claude 예약 작업이 하루 3번(KST 08:37·14:37·20:37) report.json 을 읽고 실패를 고친 뒤 다시 검사
- 손으로 실행: `python3 ops/qa40/qa40.py --local <저장소들 상위 폴더> [--only 이름] [--part 0/2]`

항목 구성: A 열림·머리 정보 20 · B 내용 품질 20 · C 동작·화면 25 · D 연결·보안 20 · E 도메인 공통 15
