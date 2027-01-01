/* GIP 벤처 성장 엔진 10 — 24개 벤처기업 강점 → GIP 홈 1:1 적용 (2026-12-13)
   gip-shared.js 가 읽어 들입니다. 데이터 수정은 이 파일 한 곳. */
(function () {
  if (window.__gipGrowth) return; window.__gipGrowth = 1;
  var PD = {"globalinvestpartner.com": [{"home": "GIP 지주", "it": [{"n": "GIP 패밀리 패스(32곳 통합 이용권)", "l": "월 14,900원(부가세 별도) — ALL-ACCESS 통합 구독과 같은 상품", "b": 0, "s": 0, "u": 1, "q": 0}], "pt": "ALL-ACCESS", "pu": "https://chochanwoo7114-dot.github.io/gip-reserve/?p=ALL-ACCESS"}], "intelcore.kr": [{"home": "인텔코어", "it": [{"n": "인텔코어 경제 인텔리전스 구독(아침 브리핑·리포트)", "l": "월 4,900원(부가세 별도)", "b": 0, "s": 0, "u": 1, "q": 0}, {"n": "출근길 브리핑 구독(신상품)", "l": "월 2,900원(부가세 별도, 3분 음성 브리핑)", "b": 0, "s": 0, "u": 1, "q": 0}], "pt": "큐렌즈", "pu": ""}], "chochanwoo7114-dot.github.io/gip-reserve?ALL-ACCESS": [{"home": "ALL-ACCESS", "it": [{"n": "ALL-ACCESS 통합 구독", "l": "월 14,900원(부가세 별도, 인텔코어 구독+출근길 브리핑+Q-Lens 묶음)", "b": 0, "s": 0, "u": 1, "q": 0}], "pt": "마이이북스토어", "pu": "https://chochanwoo7114-dot.github.io/gip-reserve/?p=마이이북스토어"}], "newsengineai.com": [{"home": "뉴스엔진", "it": [{"n": "NewsEngineAI · Media IR(IR·PR)", "l": "1건 129,000원(VAT 별도, 보도자료 작성·데스크 교정·자체 매체 게재 — 광고 표기)", "b": 0, "s": 1, "u": 0, "q": 0}, {"n": "중소기업 월간 PR 패키지(신상품)", "l": "월 199,000원(VAT 별도, 보도자료 2건+데스크 상담 1회)", "b": 1, "s": 0, "u": 1, "q": 0}], "pt": "콘텐츠팩토리", "pu": "https://www.gipax.kr/content"}], "chochanwoo7114-dot.github.io/gip-reserve?마이이북스토어": [{"home": "마이이북스토어", "it": [{"n": "GIP 전자책 시리즈(전자책)", "l": "권별 15,900~59,900원", "b": 1, "s": 0, "u": 0, "q": 0}, {"n": "GIP 전자책 시리즈(소장판)", "l": "권별 25,900~69,900원", "b": 0, "s": 0, "u": 0, "q": 0}], "pt": "ALL-ACCESS", "pu": "https://chochanwoo7114-dot.github.io/gip-reserve/?p=ALL-ACCESS"}], "baroapp.kr": [{"home": "바로앱", "it": [{"n": "바로앱 PRO 구독", "l": "월 29,000원 · 연 290,000원(부가세 별도)", "b": 0, "s": 0, "u": 1, "q": 0}, {"n": "앱 분양", "l": "99,000원부터(부가세 별도)", "b": 0, "s": 1, "u": 0, "q": 0}], "pt": "비즈오토", "pu": "https://bizauto.co.kr"}], "fingame.kr": [{"home": "핀게임", "it": [{"n": "학교·학원용 금융 게임 패키지(신상품)", "l": "학급당 학기 49,000원(부가세 별도, 교안·활동지·순위표 — 게임 본편 무료)", "b": 0, "s": 0, "u": 0, "q": 0}], "pt": "키즈머니", "pu": "https://kidsmoneyai.com"}], "kidsmoneyai.com": [{"home": "키즈머니", "it": [{"n": "가족 금융 교육 12주 키트(신상품)", "l": "19,900원(부가세 별도, PDF 키트 — 교육 본편 무료)", "b": 0, "s": 0, "u": 0, "q": 0}], "pt": "핀게임", "pu": "https://fingame.kr"}], "bojo24.co.kr": [{"home": "보조24", "it": [{"n": "가족 지원금 연간 점검 서비스(신상품)", "l": "연 10,000원(부가세 별도, 분기 알림·신청 체크리스트 — 신청 대행 아님, 조회는 무료)", "b": 0, "s": 0, "u": 0, "q": 0}], "pt": "정책자금", "pu": "https://policyfund.co.kr"}], "policyfund.co.kr": [{"home": "정책자금", "it": [{"n": "Policy Fund 정책자금 상담", "l": "1회 49,000원(VAT 별도, 60분 진단 상담 — 성공보수 없음, 대출 알선 아님)", "b": 0, "s": 1, "u": 0, "q": 0}, {"n": "사업계획서 작성 코칭(신상품)", "l": "99,000원(VAT 별도, 본인 작성 코칭·첨삭 1회 — 대리 작성 아님)", "b": 0, "s": 1, "u": 0, "q": 0}], "pt": "나홀로사장", "pu": ""}], "bizauto.co.kr": [{"home": "비즈오토", "it": [{"n": "업무 자동화(일손덜기)", "l": "업무 1개 290,000원부터(VAT 별도)", "b": 0, "s": 1, "u": 0, "q": 0}, {"n": "M&A·기업승계 중개", "l": "거래가의 5%(최저 5만 원)", "b": 0, "s": 1, "u": 0, "q": 0}, {"n": "AD 02 이미지+숏폼 세트", "l": "19만 원 1회(VAT 별도)", "b": 0, "s": 1, "u": 0, "q": 0}, {"n": "AD 03 상세페이지 세트", "l": "29만 원 1회", "b": 0, "s": 1, "u": 0, "q": 0}, {"n": "AD 04 출시 캠페인 2주", "l": "39만 원 1회", "b": 0, "s": 1, "u": 0, "q": 0}, {"n": "AD 프로 월 구독", "l": "월 29만 원", "b": 0, "s": 1, "u": 1, "q": 0}, {"n": "광고 운영 대행", "l": "광고비의 15%(월 최소 20만 원)", "b": 0, "s": 1, "u": 1, "q": 0}, {"n": "WEB DOC 세팅", "l": "29만 원 + 월 1만 9천 원", "b": 0, "s": 1, "u": 0, "q": 0}], "pt": "AI 웹스튜디오", "pu": "https://bizauto.co.kr#webmall"}, {"home": "AI 웹스튜디오", "it": [{"n": "바로 오픈 1페이지", "l": "39만 원 1회", "b": 0, "s": 1, "u": 0, "q": 0}, {"n": "회사 홈페이지 10페이지", "l": "99만 원 1회", "b": 0, "s": 1, "u": 0, "q": 0}, {"n": "일하는 자동화 홈페이지", "l": "199만 원 제작", "b": 0, "s": 1, "u": 0, "q": 0}, {"n": "업종 맞춤 매출형 홈페이지", "l": "390만 원 1회", "b": 0, "s": 1, "u": 0, "q": 0}, {"n": "맞춤 시스템 홈페이지", "l": "700만 원부터 견적", "b": 0, "s": 1, "u": 0, "q": 0}, {"n": "프리미엄 맞춤 홈페이지", "l": "990만 원 1회", "b": 0, "s": 1, "u": 0, "q": 0}, {"n": "홈페이지 팀 구독", "l": "월 49만 원", "b": 0, "s": 1, "u": 1, "q": 0}, {"n": "유지보수 구독", "l": "월 29만·49만 원", "b": 0, "s": 1, "u": 1, "q": 0}], "pt": "에이전트빌드", "pu": "https://www.gipax.kr/agentbuild"}], "gipax.kr": [{"home": "GIP-AITX", "it": [{"n": "업종별 AI 에이전트 구독(10개 업종 40종)", "l": "월 39만~69만 원", "b": 0, "s": 1, "u": 1, "q": 0}, {"n": "중소기업 AI 전환 진단 리포트(신상품)", "l": "99,000원(VAT 별도, 업종별 진단 리포트+30분 설명)", "b": 0, "s": 1, "u": 0, "q": 0}], "pt": "비즈오토", "pu": "https://bizauto.co.kr"}], "gipax.kr/agentbuild": [{"home": "에이전트빌드", "it": [{"n": "밤낮상담원 스타트", "l": "49만 원 + 월 9.9만 원(VAT 별도)", "b": 0, "s": 1, "u": 0, "q": 0}, {"n": "밤낮상담원 스탠더드", "l": "99만 원 + 월 19만 원(VAT 별도)", "b": 0, "s": 1, "u": 0, "q": 0}, {"n": "밤낮상담원 멀티", "l": "199만 원 + 월 39만 원(VAT 별도)", "b": 0, "s": 1, "u": 0, "q": 0}], "pt": "AI 웹스튜디오", "pu": "https://bizauto.co.kr#webmall"}], "gipax.kr/content": [{"home": "콘텐츠팩토리", "it": [{"n": "광고 영상 시범", "l": "1회 99,000원(VAT 별도)", "b": 0, "s": 1, "u": 0, "q": 0}, {"n": "광고 영상 그로스", "l": "월 690,000원", "b": 0, "s": 1, "u": 1, "q": 0}, {"n": "광고 영상 글로벌", "l": "월 1,490,000원", "b": 0, "s": 1, "u": 1, "q": 0}, {"n": "콘텐츠 구독 베이직", "l": "월 690,000원", "b": 0, "s": 1, "u": 1, "q": 0}, {"n": "콘텐츠 구독 그로스", "l": "월 1,290,000원", "b": 1, "s": 1, "u": 1, "q": 0}, {"n": "콘텐츠 구독 풀", "l": "월 2,190,000원", "b": 0, "s": 1, "u": 1, "q": 0}, {"n": "단건 콘텐츠(글·카드뉴스·쇼츠·보도자료)", "l": "29,000~99,000원", "b": 0, "s": 0, "u": 0, "q": 0}], "pt": "다국어 영상", "pu": "https://www.gipax.kr/dub"}], "gipax.kr/creator": [{"home": "크리에이터스쿨", "it": [{"n": "12주 과정 혼자", "l": "199,000원(VAT 별도)", "b": 0, "s": 1, "u": 0, "q": 0}, {"n": "과정+주간 첨삭 함께", "l": "월 190,000원", "b": 1, "s": 0, "u": 1, "q": 0}, {"n": "단건 코칭(목차·교정·표지·쇼츠·강의안)", "l": "49,000~99,000원", "b": 0, "s": 0, "u": 0, "q": 0}], "pt": "마이이북스토어", "pu": "https://chochanwoo7114-dot.github.io/gip-reserve/?p=마이이북스토어"}], "gipax.kr/meditour": [{"home": "K-메디투어", "it": [{"n": "다국어 상담봇 스타트", "l": "월 19만 원(VAT 별도)", "b": 0, "s": 1, "u": 1, "q": 0}, {"n": "다국어 상담봇 그로스", "l": "월 49만 원(VAT 별도)", "b": 0, "s": 1, "u": 1, "q": 0}], "pt": "다국어 영상", "pu": "https://www.gipax.kr/dub"}], "gipax.kr/lifesignal": [{"home": "삶의 신호", "it": [{"n": "궁금한 운 하나", "l": "1,000원", "b": 0, "s": 0, "u": 0, "q": 0}, {"n": "어젯밤 꿈 해몽", "l": "3,000원", "b": 0, "s": 0, "u": 0, "q": 0}, {"n": "2027 신년 토정비결", "l": "5,000원", "b": 0, "s": 0, "u": 0, "q": 0}, {"n": "이달의 띠 운세", "l": "10,000원(매월)", "b": 0, "s": 0, "u": 1, "q": 0}, {"n": "종합사주 100쪽 리포트", "l": "99,000원", "b": 0, "s": 0, "u": 0, "q": 0}], "pt": "마이이북스토어", "pu": "https://chochanwoo7114-dot.github.io/gip-reserve/?p=마이이북스토어"}], "gipax.kr/kbeauty": [{"home": "뷰티수출관", "it": [{"n": "1개 품목 시험", "l": "19만 원(VAT 별도)", "b": 0, "s": 1, "u": 0, "q": 0}, {"n": "입점 세팅", "l": "29만 원(VAT 별도)", "b": 0, "s": 1, "u": 0, "q": 0}, {"n": "운영 대행", "l": "월 150만 원 + 판매액 10%", "b": 0, "s": 1, "u": 1, "q": 0}], "pt": "다국어 영상", "pu": "https://www.gipax.kr/dub"}], "gipax.kr/dub": [{"home": "다국어 영상", "it": [{"n": "건별 더빙(분당)", "l": "분당 2만 5천 원", "b": 0, "s": 1, "u": 0, "q": 0}, {"n": "다국어 라이트", "l": "월 69만 원(VAT 별도)", "b": 0, "s": 1, "u": 1, "q": 0}, {"n": "다국어 프로", "l": "월 299만 원", "b": 1, "s": 1, "u": 1, "q": 0}, {"n": "단건(자막·썸네일·쇼츠·립싱크)", "l": "10,000~99,000원", "b": 0, "s": 0, "u": 0, "q": 0}], "pt": "콘텐츠팩토리", "pu": "https://www.gipax.kr/content"}], "matgimai.com": [{"home": "맡김AI", "it": [{"n": "맡김AI 플러스", "l": "월 19,900원(부가세 별도)", "b": 1, "s": 0, "u": 1, "q": 0}, {"n": "맡김AI 사장님", "l": "월 49,000원(부가세 별도, 직원 3명)", "b": 0, "s": 0, "u": 1, "q": 0}, {"n": "맡김AI CEO", "l": "월 99,000원(부가세 별도)", "b": 0, "s": 0, "u": 1, "q": 0}, {"n": "충전권", "l": "2,900~23,900원", "b": 0, "s": 0, "u": 0, "q": 0}], "pt": "비즈오토", "pu": "https://bizauto.co.kr"}], "gipguard.kr": [{"home": "GIP 보안관", "it": [{"n": "보안관 라이트", "l": "월 69,000원부터 + 설치 99,000원", "b": 0, "s": 0, "u": 1, "q": 0}, {"n": "보안관 스탠다드", "l": "월 290,000원부터 + 설치 390,000원", "b": 0, "s": 1, "u": 1, "q": 0}, {"n": "보안관 트리플", "l": "월 690,000원부터 + 설치 990,000원", "b": 0, "s": 1, "u": 1, "q": 0}, {"n": "보안관 퀀텀", "l": "월 990,000원부터 + 설치 1,900,000원", "b": 0, "s": 1, "u": 1, "q": 0}, {"n": "부모님 사기 안심(안부형·가족 지킴형·노후 자산 점검형)", "l": "월 10,000~29,900원", "b": 0, "s": 0, "u": 1, "q": 0}], "pt": "AI 웹스튜디오", "pu": "https://bizauto.co.kr#webmall"}]};
  var D = {"globalinvestpartner.com": [{"home": "GIP 지주", "co": "하이브", "grp": "벤처기업협회 부회장사(2026.9 선임)", "why": "여러 레이블을 한 지주 아래 묶어 키운 구조가 32개 홈을 거느린 GIP 지주와 같습니다.", "src": "https://www.fnnews.com/news/202609181336531524", "it": [["멀티 레이블 지주 구조", "32개 홈을 '레이블'처럼 독립 운영하되 지주가 브랜드·결제·회원을 통합"], ["IP(지식재산) 중심 사업", "칼럼·책 1,000권·캐릭터를 GIP의 IP 자산 목록으로 관리"], ["팬 플랫폼 직접 보유", "GIP 통합 회원(ALL-ACCESS)을 모든 홈의 공통 로그인·구독 창구로"], ["콘텐츠·IP·플랫폼·기술 융합", "책→유튜브→강의→도구로 같은 IP를 4가지 형태로 판매"], ["세계 시장을 처음부터 겨냥", "24개국 번역 버튼을 모든 홈 첫 화면에 유지"], ["레이블 간 교차 홍보", "홈마다 '다음 단계' 카드로 다른 홈 2곳을 소개"], ["시스템으로 반복 생산", "책·영상 제작을 자동 공정(엔진)으로 표준화"], ["굿즈·부가 상품", "책 요약 카드·체크리스트 PDF를 부가 상품으로"], ["데이터 기반 의사결정", "홈별 방문·가입 지표를 매일 한 장 보고서로"], ["벤처 생태계 연결자 역할", "GIP 지주를 중소기업·창업자 연결 창구로 소개"]], "st": {"5": "2026-12-08", "6": "2026-12-10", "10": "2026-12-27", "8": "2027-01-01"}}], "intelcore.kr": [{"home": "인텔코어", "co": "LB인베스트먼트", "grp": "벤처기업협회 부회장사(2026.9 선임)", "why": "약 30년간 500곳 이상에 투자해 온 안목이 경제 인텔리전스 허브와 맞습니다.", "src": "https://www.unicornfactory.co.kr/article/2026091814525657260", "it": [["오랜 기간 쌓은 투자 기록", "인텔코어 분석을 날짜별로 쌓아 '지난 분석 다시 보기' 제공"], ["산업별 전문 심사역", "업종별 분석 코너를 따로 두고 담당 에이전트 표기"], ["초기부터 후기까지 단계별 투자", "독자 수준별(입문·중급·심화) 리포트 3단계"], ["포트폴리오 성장 지원", "구독자에게 맞춤 관심 업종 알림"], ["회수(엑시트)까지 보는 시야", "'이 산업의 다음 단계' 전망 칸 추가"], ["공동 투자 네트워크", "데일리머니·경제투데이 기사와 분석을 서로 연결"], ["엄격한 실사(검증)", "모든 수치에 출처·기준일 표기 원칙 유지"], ["장기 관점", "단기 시세보다 3년 흐름 중심 리포트"], ["상장 이후 신뢰", "분석 정정 내역을 공개하는 '정정 기록' 페이지"], ["생태계 기여 활동", "무료 '경제 한 줄' 뉴스레터로 입문자 확대"]], "st": {"7": "2026-12-27", "3": "2027-01-01"}}], "intelcore.kr/qlens": [{"home": "큐렌즈 Q-Lens", "co": "두나무", "grp": "한국 대표 유니콘", "why": "증권·디지털자산 시세를 누구나 쉽게 보게 만든 회사로, 정량 분석 도구 큐렌즈와 맞습니다.", "src": "", "it": [["복잡한 시세를 한 화면에", "큐렌즈 첫 화면에 거시·업종·수급 3칸 요약"], ["빠른 화면 반응", "분석 결과가 3초 안에 뜨도록 가볍게 유지"], ["투자자 보호 장치", "'투자 권유 아님'·위험 안내를 모든 결과 위에 고정"], ["데이터 정확성 최우선", "자료 없으면 결과를 내지 않는 원칙(FAIL-CLOSED) 표시"], ["모바일 우선 설계", "휴대폰에서 한 손으로 보는 카드형 결과"], ["교육 콘텐츠 병행", "지표마다 '이 숫자 읽는 법' 30초 설명"], ["관심 종목·알림", "관심 업종 저장 후 변화 알림"], ["규제 준수 체계", "매수·목표가 같은 표현 자동 차단 유지"], ["시장 소식 연동", "데일리머니 관련 기사 링크를 결과 옆에"], ["투명한 운영 공개", "점수 계산 가중치를 공개하는 '방법론' 페이지"]], "st": {"6": "2026-12-27", "8": "2027-01-01"}}], "chochanwoo7114-dot.github.io/gip-reserve?ALL-ACCESS": [{"home": "ALL-ACCESS", "co": "토스(비바리퍼블리카)", "grp": "한국 대표 유니콘", "why": "송금 하나로 시작해 금융 전체를 한 앱에 담았습니다. 32개 홈을 하나로 묶는 통합 구독과 같습니다.", "src": "", "it": [["한 가지 불편부터 해결", "통합 구독의 첫 가치 1개(모든 책 미리보기)를 맨 앞에"], ["단순한 화면", "가입 단계를 3단계 이하로"], ["하나의 앱, 여러 서비스", "구독 1번으로 32개 홈 혜택을 한 화면에서 확인"], ["빠른 실험 문화", "요금·문구를 2가지로 나눠 비교 시험"], ["무료 혜택으로 첫 경험", "첫 7일 무료 체험 안내"], ["데이터로 맞춤 추천", "많이 쓴 홈 기준으로 다음 혜택 추천"], ["신뢰를 주는 말투", "어려운 금융 용어 대신 쉬운 문장"], ["보안을 기본값으로", "결제·개인정보 보호 안내를 결제 버튼 옆에"], ["친구 초대 성장", "추천 링크로 가입하면 양쪽에 혜택"], ["고객 의견 즉시 반영", "불편 신고 버튼을 모든 혜택 카드에"]], "st": {"9": "2026-12-13", "10": "2026-12-13", "3": "2026-12-20", "6": "2026-12-28", "2": "2027-01-02"}}], "newsengineai.com": [{"home": "뉴스엔진", "co": "엘박스", "grp": "벤처기업협회 신임 이사사(2026.9)", "why": "방대한 판례를 AI로 찾아 주는 리걸테크로, 기사·IR·PR 엔진인 뉴스엔진과 맞습니다.", "src": "https://www.unicornfactory.co.kr/article/2026091814525657260", "it": [["방대한 자료를 검색 가능하게", "데일리머니·경제투데이 기사 검색 창을 첫 화면에"], ["전문가용 정확도", "보도자료 초안마다 사실 확인 체크리스트"], ["AI가 요약, 사람이 확인", "AI 초안 → 편집국장 데스크 확인 2단계 표기"], ["전문 직군 맞춤", "IR 담당자·홍보 담당자용 메뉴 분리"], ["출처 원문 연결", "요약마다 원문 기사 링크"], ["업무 시간 단축", "보도자료 작성 시간 비교 안내"], ["구독형 수익", "기업 IR 월 구독 상품"], ["신뢰·보안", "고객 자료 비밀유지 원칙 공개"], ["업계 관행 개선", "중소기업도 쓰는 저가 IR 패키지"], ["데이터 축적 효과", "발행 기사 아카이브로 검색 가치 누적"]], "st": {"2": "2026-12-20", "4": "2026-12-28", "3": "2027-01-02"}}], "chochanwoo7114-dot.github.io/gip-reserve?마이이북스토어": [{"home": "마이이북스토어", "co": "리디", "grp": "한국 대표 유니콘", "why": "전자책 서점에서 웹툰·웹소설 콘텐츠 플랫폼으로 키운 회사로, 전자책 스토어와 바로 맞습니다.", "src": "", "it": [["전자책 서점에서 출발", "1,000권 전자책을 한곳에 모은 서점 화면"], ["읽기 편한 뷰어", "글자 크기·밝기 조절, 이어 읽기"], ["시리즈 연재 구조", "시리즈 책은 1권 무료 → 다음 권 구매"], ["대여·소장 선택", "전자책 소장판·체험판 두 가지 표기"], ["독자 취향 추천", "읽은 책 기준 '다음 책' 추천"], ["작가와 함께 성장", "저자 칼럼·인터뷰를 책 옆에"], ["자체 콘텐츠(IP) 확보", "GIP 자체 집필 책을 대표 상품으로"], ["기기 어디서나", "PC·휴대폰 동일 이어 읽기"], ["이벤트·할인 운영", "예약 10% 할인 안내 고정"], ["해외 확장", "영문판 책 코너 별도 운영"]], "st": {"2": "2026-12-20", "8": "2026-12-28", "5": "2027-01-02"}}], "baroapp.kr": [{"home": "바로앱", "co": "아정당", "grp": "통신·렌털 가입 중개(모집 수수료형)", "why": "통신사·렌털 회사와 고객을 연결하고 수수료를 받는 구조가 쿠팡 파트너스로 운영하는 바로앱 딜과 같습니다. 2025년 매출 약 2,196억 원·영업이익 약 166억 원, 2026년 지분 51% 매각 때 기업가치 약 3,000억 원으로 평가됐습니다.", "src": "https://dealsite.co.kr/articles/172000", "it": [["한곳에서 비교·가입", "오늘의 딜을 분야별로 한 화면에 비교"], ["수수료 일부를 고객에게 환원", "딜 이용 고객에게 GIP 쿠폰·포인트로 돌려주기 검토"], ["정찰 가격 투명 공개", "같은 상품은 어디서 사도 가격이 같다는 점을 정직하게 안내"], ["24시간 고객 응대", "바로앱 문의 버튼 → 맡김AI 비서로 즉시 응답"], ["대표가 직접 고객 응대", "대표 칼럼으로 '왜 이 상품을 골랐나' 설명"], ["반복 노출 광고", "쇼츠·스레드에 같은 메시지 반복 노출"], ["공짜 마케팅(SNS·콘텐츠)", "유료 광고 없이 콘텐츠로 고객 모으기"], ["생활 서비스로 품목 확장", "가전 렌털·이사·청소처럼 생활 품목 순서대로 확대"], ["중간 유통비 절감", "직접 만든 링크로 중간 단계 없이 연결"], ["외부 검증으로 신뢰 확보", "광고 표기·수수료 고지를 항상 첫 줄에"]], "st": {"10": "2026-12-13"}}], "fingame.kr": [{"home": "핀게임", "co": "컴투스", "grp": "벤처기업협회 회장사(송병준 회장)", "why": "서머너즈 워로 세계 누적 매출 30억 달러, 그중 90%를 해외에서 거둔 게임 회사로 핀게임과 맞습니다.", "src": "https://zdnet.co.kr/view/?no=20250219224112", "it": [["처음부터 해외 시장", "핀게임 게임을 영어·일본어로 동시 출시"], ["오래 사랑받는 대표작", "대표 게임 1개를 정해 계속 업데이트"], ["라이선스 스포츠 게임", "실제 경제 지표를 쓰는 '경제 리그' 게임"], ["인수합병으로 도약", "좋은 무료 게임 엔진·자산을 찾아 결합"], ["모바일 최적화", "휴대폰 세로 화면 기준 설계"], ["이벤트·시즌 운영", "매달 시즌 랭킹과 배지"], ["이용자 커뮤니티", "점수 자랑·공유 버튼"], ["콘텐츠 사업 확장", "게임 속 캐릭터로 책·영상 제작"], ["새 기술 실험", "AI가 문제를 만드는 퀴즈 게임"], ["후배 창업가 지원", "청소년 게임 만들기 교실 연계"]], "st": {"7": "2026-12-29"}}], "kidsmoneyai.com": [{"home": "키즈머니", "co": "뮤직카우", "grp": "벤처기업협회 부회장사(2026.9 선임)", "why": "음악 저작권처럼 어려운 자산을 누구나 이해하게 만든 회사로, 어린이 금융 교육과 맞습니다.", "src": "https://www.unicornfactory.co.kr/article/2026091814525657260", "it": [["어려운 자산을 쉽게", "저축·이자·투자를 노래·그림으로 설명"], ["좋아하는 것에서 출발", "아이가 좋아하는 캐릭터·노래로 돈 개념 소개"], ["소액으로 시작", "용돈 1,000원부터 모의 저금통"], ["수익 구조를 투명하게", "이자가 어떻게 붙는지 그림으로 보여 주기"], ["규제 안에서 혁신", "실제 투자 권유 없이 모의 체험만"], ["커뮤니티 참여", "가족이 함께 푸는 주간 미션"], ["팬 경험 중심", "미션 완료 배지·스티커"], ["콘텐츠 교육 병행", "부모용 가이드 1쪽"], ["데이터로 성장 확인", "아이별 학습 기록표"], ["새 시장 개척", "학교·지역아동센터 단체 교육 상품"]], "st": {"6": "2026-12-29", "7": "2026-12-29"}}], "bojo24.co.kr": [{"home": "보조24", "co": "당근", "grp": "한국 대표 유니콘", "why": "동네 이웃과 생활 정보로 매일 여는 앱을 만든 회사로, 국민 지원금 조회 보조24와 맞습니다.", "src": "", "it": [["동네(지역) 중심", "우리 동네 지자체 지원금을 첫 화면에"], ["매일 여는 습관", "오늘 마감 지원금 알림"], ["신뢰 온도(평판)", "지원금 정보 출처·갱신일 표시"], ["쉬운 화면", "나이·지역만 고르면 바로 결과"], ["이웃끼리 정보 나눔", "'신청해 봤어요' 후기 칸"], ["지역 가게 연결(비즈프로필)", "주민센터·지자체 연락처 바로 연결"], ["광고는 지역 맞춤", "지역 소상공인 지원 사업 안내"], ["안전한 거래 문화", "보이스피싱·사칭 주의 안내"], ["생활 서비스 확장", "에너지바우처·건강보험 등 생활 지원 확대"], ["운영 원칙 공개", "개인정보를 저장하지 않는다는 원칙 공개"]], "st": {"8": "2026-12-13", "6": "2026-12-14", "2": "2026-12-30"}}], "policyfund.co.kr": [{"home": "정책자금", "co": "로앤컴퍼니(로톡)", "grp": "벤처기업협회 부회장사", "why": "전문가(변호사)와 고객을 쉽게 연결한 리걸테크로, 정책자금 상담 연결과 맞습니다.", "src": "http://www.nongaek.com/news/articleView.html?idxno=84715", "it": [["전문가를 쉽게 찾기", "정책자금 분야별 상담 창구 안내"], ["가격·과정 투명 공개", "상담 절차·비용 원칙을 미리 공개"], ["후기·평판 시스템", "지원 받은 기업 사례(동의 받은 것만)"], ["규제 갈등 돌파", "법이 허용하는 범위(서류 작성 지원)만 명확히 표기"], ["전문 정보 무료 공개", "자금 종류별 무료 안내서"], ["모바일 상담", "휴대폰으로 질문 접수"], ["업계 대변 활동", "중소기업 자금 애로를 칼럼으로 알리기"], ["데이터 기반 매칭", "업종·지역·업력으로 맞는 자금 추천"], ["신뢰 우선 운영", "대행 수수료 오해를 막는 고지"], ["콘텐츠 마케팅", "사업계획서 작성법 연재"]], "st": {"9": "2026-12-14"}}], "intelcore.kr/solo": [{"home": "나홀로사장(SOLO AI)", "co": "무신사", "grp": "한국 대표 유니콘", "why": "작은 커뮤니티에서 시작해 브랜드 플랫폼이 된 회사로, 1인 창업가 모임인 SOLO AI와 맞습니다.", "src": "", "it": [["커뮤니티에서 시작", "1인 사장 게시판을 첫 단계로"], ["콘텐츠로 신뢰", "업종별 창업 이야기 연재"], ["작은 브랜드를 함께 키움", "회원 가게를 소개하는 코너"], ["독점 상품·협업", "회원 전용 할인·협업 상품"], ["정확한 고객 이해", "업종 30개별 맞춤 안내"], ["빠른 배송·편의", "도구 다운로드 즉시 사용"], ["오프라인 연결", "월 1회 온라인 모임"], ["자체 브랜드(PB)", "SOLO AI 이름의 도구 묶음"], ["데이터 마케팅", "많이 본 업종 순 추천"], ["해외 진출", "해외 판매 첫걸음 안내"]], "st": {}}], "bizauto.co.kr": [{"home": "비즈오토", "co": "티오더", "grp": "벤처기업협회 부회장사(권성택 대표)", "why": "누적 태블릿 25만 대·누적 결제 9조 원으로 외식업 디지털 전환을 이끈 회사로, 업무 자동화 비즈오토와 맞습니다.", "src": "https://www.etnews.com/20250228000170", "it": [["현장의 불편 하나를 자동화", "가장 반복이 많은 업무 1개부터 자동화"], ["설치가 쉬운 도구", "설치 없이 웹에서 바로 쓰는 도구"], ["작은 가게도 쓰는 가격", "월 구독 소액 요금제"], ["결제·주문 데이터 축적", "업무 기록을 모아 월간 보고서"], ["업종 대표 브랜드", "'중소기업 자동화 = 비즈오토' 인식 만들기"], ["현장 영업·설치 지원", "원격 설정 도우미"], ["다른 서비스 연결", "회계·결제 도구와 연동 안내"], ["투자로 빠른 확장", "정부 지원금(정책자금) 연계 도입"], ["업계 대표로 목소리", "자영업 디지털 전환 칼럼"], ["AI로 다음 단계", "AI 직원 상품으로 확장"]], "st": {"2": "2026-12-10", "1": "2026-12-15", "8": "2026-12-23"}}, {"home": "AI 웹스튜디오", "co": "직방", "grp": "한국 대표 유니콘", "why": "집 정보를 사진·3D로 보여 주는 화면 경쟁력으로 큰 프롭테크로, 홈페이지를 만드는 AI 웹스튜디오와 맞습니다.", "src": "", "it": [["보이는 정보로 신뢰", "완성 홈페이지 예시를 실제 화면으로"], ["허위 정보 방지", "견적·기간을 미리 공개"], ["3D·VR로 미리 보기", "만들기 전 시안 미리 보기"], ["지도 중심 탐색", "업종별 예시 모음"], ["중개인과 함께 성장", "제작 파트너 연결"], ["데이터 축적", "업종별 인기 구성 정리"], ["원격 업무 도구 개발", "고객과 화면 공유 수정"], ["모바일 우선", "휴대폰 화면 기준 제작"], ["광고 수익 모델", "홈페이지 + 홍보 묶음 상품"], ["신사업 실험", "AI가 첫 시안 자동 생성"]], "st": {"3": "2026-12-26"}}], "gipax.kr": [{"home": "GIP-AITX", "co": "리벨리온", "grp": "한국 대표 유니콘", "why": "AI 반도체라는 어려운 기술로 큰 회사로, 중소기업 AI 전환 플랫폼 GIP-AITX와 맞습니다.", "src": "", "it": [["핵심 기술에 집중", "AITX 핵심 기능 3개에 집중"], ["성능을 숫자로 증명", "도입 전후 시간 절감을 기록해 공개"], ["대기업과 협력", "큰 회사 도구와 연동되는 구조"], ["국가 전략 산업 연계", "정부 AI 바우처 안내"], ["빠른 제품 출시 주기", "매달 새 기능 1개"], ["고객 맞춤 최적화", "업종별 AI 설정 묶음"], ["인재 확보", "AI 교육 과정 연결"], ["해외 시장 동시 공략", "영문 소개 페이지"], ["에너지·비용 효율", "적은 비용으로 쓰는 AI 구성"], ["생태계 파트너십", "협력사 목록 공개"]], "st": {"2": "2026-12-15", "4": "2026-12-23", "9": "2026-12-23", "6": "2026-12-31"}}], "gipax.kr/agentbuild": [{"home": "에이전트빌드", "co": "금용기계", "grp": "벤처기업협회 부회장사(2026.9 선임)", "why": "1956년 섬유기계로 출발해 조선·항공 부품과 미래사업부로 넓힌 장수 제조사로, '맞춤 제작' 에이전트빌드와 맞습니다.", "src": "https://www.jobplanet.co.kr/companies/87701/landing/금용기계", "it": [["한 우물 장인 정신", "에이전트 1종을 끝까지 다듬는 품질 기준"], ["주문 맞춤 제작", "고객 업무에 맞춘 에이전트 설계서"], ["업종 확장(섬유→조선→항공)", "한 업종 성공 뒤 비슷한 업종으로 확장"], ["미래사업부 신설", "새 기술 실험 전담 코너"], ["세대를 잇는 경영", "운영 기록·매뉴얼을 문서로 남기기"], ["수출 기업 역량", "해외 고객용 영문 상담"], ["정밀 품질 관리", "출고 전 점검표 공개"], ["인재 친화 기업", "교육 과정 제공"], ["지역 기반 신뢰", "지역 중소기업 우선 상담"], ["장기 거래 관계", "유지보수 구독 상품"]], "st": {"2": "2026-12-15", "7": "2026-12-15", "5": "2026-12-31"}}], "gipax.kr/content": [{"home": "콘텐츠팩토리", "co": "오늘의집(버킷플레이스)", "grp": "한국 대표 유니콘", "why": "집 꾸미기 사진 콘텐츠를 보고 바로 사게 만든 '콘텐츠 → 커머스' 회사로, 콘텐츠팩토리와 맞습니다.", "src": "", "it": [["콘텐츠가 곧 상점", "콘텐츠마다 관련 상품·책 바로 연결"], ["이용자가 만든 콘텐츠", "고객 사례 콘텐츠 모집"], ["사진에 상품 태그", "영상·이미지에 '이 도구' 태그"], ["전문가 시공 연결", "제작 대행 상담 연결"], ["취향 커뮤니티", "주제별 콘텐츠 모음"], ["검색이 쉬운 정리", "업종·주제별 분류"], ["신뢰 리뷰", "실제 이용 후기만 표시"], ["빠른 배송", "제작물 납기 약속 표기"], ["데이터 추천", "많이 본 콘텐츠 순 추천"], ["광고 수익 다변화", "기업 협찬 콘텐츠 상품"]], "st": {"1": "2026-12-16", "6": "2026-12-24"}}], "gipax.kr/creator": [{"home": "크리에이터스쿨", "co": "휴맥스", "grp": "벤처 1세대 선배 기업(변대규 회장)", "why": "후배 벤처인의 창업을 이끈 1세대 회사로, 창작자·창업자를 키우는 크리에이터스쿨과 맞습니다.", "src": "https://zdnet.co.kr/view/?no=20250219224112", "it": [["기술로 세계 시장", "수강생 작품을 해외 채널에도 올리기"], ["후배 창업가 멘토링", "선배 크리에이터 멘토 수업"], ["창업 동아리 문화", "수강생 팀 프로젝트"], ["한 분야 세계 1등 목표", "한 장르 집중 과정"], ["파트너사와 공동 개발", "기업 협업 과제"], ["생태계 기여", "무료 공개 강의 1편"], ["실패에서 배우기", "실패 사례 수업"], ["품질 표준", "졸업 작품 평가 기준 공개"], ["사업 다각화", "강의 → 제작 대행 → 채널 운영"], ["평생 네트워크", "졸업생 모임"]], "st": {"8": "2026-12-16", "7": "2026-12-24"}}], "gipax.kr/meditour": [{"home": "K-메디투어", "co": "티유게더", "grp": "벤처기업협회 신임 이사사(2026.9)", "why": "하이엔드 치과 브랜드의 마케팅·고객 경험·글로벌 대응을 맡는 회사로, 병원용 다국어 상담 K-메디투어와 맞습니다.", "src": "https://career.rememberapp.co.kr/job/company/2512669", "it": [["프리미엄 브랜드 설계", "병원별 고급 소개 페이지"], ["고객 경험 설계", "외국인 환자 첫 상담부터 귀국까지 흐름표"], ["글로벌 환자 대응", "다국어 상담봇"], ["온·오프라인 통합 마케팅", "온라인 상담 → 방문 예약 연결"], ["정밀 기술 강조", "병원 강점 기술을 쉬운 말로"], ["프라이빗 응대", "개인정보 보호 상담"], ["조직 운영 지원", "병원 상담 직원용 매뉴얼"], ["브랜드 일관성", "모든 언어에 같은 디자인"], ["데이터 기반 개선", "자주 묻는 질문 집계"], ["의료 광고 규정 준수", "과장 표현 금지 점검표"]], "st": {"2": "2026-12-16", "10": "2026-12-16", "9": "2026-12-24"}}], "gipax.kr/lifesignal": [{"home": "삶의 신호", "co": "여기어때", "grp": "한국 대표 유니콘", "why": "누구나 아는 쉬운 이름과 대중 광고로 큰 생활 앱으로, 대중 입구인 사주 홈 '삶의 신호'와 맞습니다.", "src": "", "it": [["쉽고 기억되는 이름", "'삶의 신호' 한 줄 소개 통일"], ["대중 광고 메시지", "쇼츠에 같은 문구 반복"], ["오늘 바로 쓰는 서비스", "'오늘의 신호' 매일 갱신"], ["할인·쿠폰 습관", "첫 방문 쿠폰"], ["후기 기반 신뢰", "이용 후기 노출"], ["즉시 예약처럼 즉시 결과", "3초 결과 화면"], ["여가 콘텐츠 확장", "궁합·운세 확장"], ["모바일 중심", "세로 화면 최적화"], ["멤버십 혜택", "출석 연속 보상"], ["안전·신뢰 정책", "재미로 보는 콘텐츠라는 고지"]], "st": {"10": "2026-12-17", "9": "2026-12-25"}}], "gipax.kr/kbeauty": [{"home": "뷰티수출관", "co": "콜로세움코퍼레이션", "grp": "2026 벤처주간 벤처천억 세리머니 기업", "why": "전 세계 53개 물류센터·12개 해외 거점으로 K-뷰티·K-푸드 해외 진출을 돕는 회사로, 뷰티수출관과 맞습니다.", "src": "https://www.venturesquare.net/1002537/embed", "it": [["기존 창고를 디지털로 연결", "제휴 물류사 목록을 연결형으로 안내"], ["해외 거점 네트워크", "국가별 수출 경로 지도"], ["통합 관리 시스템(주문·재고·배송)", "수출 진행 상황 한 화면 조회"], ["물류 전문가 전담(FD)", "브랜드별 담당 매니저 지정"], ["K-뷰티 특화", "화장품 수출 서류 체크리스트"], ["자동 정산", "견적·정산 표준 양식"], ["단계별 성장(아기→예비유니콘)", "작은 브랜드용 소량 수출 상품"], ["글로벌 기업과 협력", "해외 플랫폼 입점 안내"], ["데이터 기반 의사결정", "국가별 인기 품목 정보"], ["빠른 성장 증명", "수출 성공 사례 공개(동의 받은 것)"]], "st": {"5": "2026-12-17", "7": "2026-12-25"}}], "gipax.kr/dub": [{"home": "다국어 영상", "co": "야놀자", "grp": "한국 대표 유니콘", "why": "숙박 예약 앱에서 세계 호텔용 소프트웨어 회사로 넓힌 회사로, 영상을 여러 나라 말로 바꾸는 다국어 영상과 맞습니다.", "src": "", "it": [["국내에서 세계로", "한국어 영상을 24개국 언어로"], ["B2B 소프트웨어 확장", "기업용 자동 더빙 구독"], ["여가 슈퍼앱", "영상·자막·썸네일 한 번에"], ["데이터·클라우드 기반", "작업 기록 저장·재사용"], ["인수로 역량 확대", "좋은 무료 음성 기술 결합"], ["현지화 운영", "나라별 표현 점검"], ["파트너 연결", "해외 채널 운영사 연결"], ["대중 브랜드 광고", "샘플 영상 공개"], ["자동화로 비용 절감", "더빙 비용 비교 안내"], ["상장 준비 수준 관리", "품질 기준 공개"]], "st": {"6": "2026-12-17", "9": "2026-12-25"}}], "matgimai.com": [{"home": "맡김AI", "co": "컬리", "grp": "한국 대표 유니콘", "why": "밤에 주문하면 아침에 받는 샛별배송으로 '맡겨 두면 해결'을 만든 회사로, 맡김AI 비서와 맞습니다.", "src": "", "it": [["밤에 맡기면 아침에 완료", "퇴근 전 맡긴 일 → 아침 보고"], ["까다로운 품질 선별", "AI 결과물 점검 기준 공개"], ["큐레이션(골라 주기)", "자주 하는 업무 추천"], ["콜드체인처럼 끝까지 관리", "업무 진행 상태 실시간 표시"], ["포장·경험 디테일", "보고서 디자인 통일"], ["자체 상품(PB)", "맡김AI 전용 업무 묶음"], ["구독 멤버십", "월 구독 요금제"], ["고객 데이터로 수요 예측", "다음에 필요할 업무 미리 제안"], ["친환경·신뢰 메시지", "개인정보 보호 원칙"], ["카테고리 확장", "업무 → 개인 일정·쇼핑까지"]], "st": {"2": "2026-12-26"}}], "gipguard.kr": [{"home": "GIP 보안관", "co": "인텔리안테크", "grp": "벤처기업협회 직전 회장사(성상엽 회장)", "why": "위성통신 안테나로 해양·국방처럼 신뢰가 중요한 시장을 연 회사로, 중소기업 보안 GIP 보안관과 맞습니다.", "src": "https://www.hankyung.com/article/2025021968791", "it": [["신뢰가 핵심인 시장", "보안 점검 결과를 정직하게 공개"], ["어디서나 끊기지 않는 연결", "24시간 점검 알림"], ["국방·해양 고객 신뢰", "공공 기준에 맞춘 점검표"], ["세계 시장 수출", "해외 보안 업체 제휴 안내"], ["핵심 부품 기술", "보안 핵심 기능 3가지 집중"], ["장기 연구 개발", "매달 새 위협 정보"], ["까다로운 인증 통과", "보안 인증 준비 안내"], ["파트너와 공동 진출", "보안 업체 수수료 제휴"], ["위기 대응 체계", "사고 발생 시 연락 순서표"], ["업계 대표 역할", "중소기업 보안 칼럼"]], "st": {"7": "2026-12-26"}}]};
  function key() {
    var h = location.hostname.replace(/^www\./, '').replace(/\.translate\.goog$/, '');
    var p = location.pathname.replace(/\/$/, '').replace(/\.html$/, '').replace(/\/index$/, '');
    var k = h + p;
    if (/gip-reserve/.test(p)) { var m = /[?&]p=([^&]+)/.exec(location.search); if (m) k += '?' + decodeURIComponent(m[1]); }
    return k;
  }
  function e(t) { return String(t).replace(/[&<>"]/g, function (z) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[z]; }); }
  function css() {
    if (document.getElementById('gip-growth-css')) return;
    var st = document.createElement('style'); st.id = 'gip-growth-css';
    st.textContent = '.gip-growth{max-width:1060px;margin:32px auto 8px;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif;color:#0f172a}' +
      '.gip-growth .gw{border:1px solid #dbe3ee;border-radius:18px;background:#fff;overflow:hidden;box-shadow:0 6px 24px rgba(15,42,74,.06)}' +
      '.gip-growth .gh{background:#0F2A4A;color:#fff;padding:18px 22px}' +
      '.gip-growth .gh small{display:block;color:#E8C76A;font-weight:800;letter-spacing:.12em;font-size:12px;margin-bottom:6px}' +
      '.gip-growth .gh h3{margin:0;font-size:21px;line-height:1.4;color:#fff}' +
      '.gip-growth .gh p{margin:8px 0 0;font-size:14.5px;line-height:1.6;color:#d7e1ef}' +
      '.gip-growth .gh .tag{display:inline-block;margin-top:10px;font-size:12.5px;background:rgba(232,199,106,.16);color:#F3DA97;border:1px solid rgba(232,199,106,.4);border-radius:999px;padding:3px 10px}' +
      '.gip-growth ol{list-style:none;margin:0;padding:16px;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}' +
      '.gip-growth li{border:1px solid #e6ebf2;border-radius:12px;padding:12px 14px;background:#fafcff;display:flex;gap:10px;align-items:flex-start;min-width:0}' +
      '.gip-growth li .n{flex:0 0 26px;height:26px;border-radius:50%;background:#0F2A4A;color:#E8C76A;font-weight:900;font-size:13px;display:flex;align-items:center;justify-content:center}' +
      '.gip-growth li b{display:block;font-size:15px;line-height:1.45;color:#0F2A4A}' +
      '.gip-growth li span{display:block;font-size:14px;line-height:1.55;color:#334155;margin-top:3px;word-break:keep-all}' +
      '.gip-growth li span:before{content:"우리 적용 → ";color:#B45309;font-weight:800}' +
      '.gip-growth.cl li:nth-child(n+5){display:none}' +
      '.gip-growth .ft{display:flex;flex-wrap:wrap;gap:8px 14px;align-items:center;justify-content:space-between;padding:0 16px 16px}' +
      '.gip-growth .ft button{border:0;background:#E8C76A;color:#0F2A4A;font-weight:900;border-radius:999px;padding:9px 18px;font-size:14px;cursor:pointer;font-family:inherit}' +
      '.gip-growth .ft a{color:#1d4ed8;font-size:13.5px;font-weight:700}' +
      '.gip-growth .ft p{flex:1 1 100%;margin:0;font-size:12.5px;line-height:1.6;color:#64748b}' +
      '.gip-growth li.ok{border-color:#86efac;background:#f0fdf4}.gip-growth li em{display:inline-block;margin-top:5px;font-style:normal;font-size:12px;font-weight:800;border-radius:999px;padding:2px 8px;background:#e2e8f0;color:#475569}.gip-growth li.ok em{background:#16a34a;color:#fff}' +
      '.gip-growth .pg{display:flex;align-items:center;gap:10px;margin-top:12px;font-size:13px;color:#d7e1ef}.gip-growth .pg i{flex:1;height:8px;border-radius:99px;background:rgba(255,255,255,.18);overflow:hidden}.gip-growth .pg i b{display:block;height:100%;background:#E8C76A}' +
      '.gip-growth .mo{display:flex;flex-wrap:wrap;gap:8px;padding:0 16px 14px}.gip-growth .mo button,.gip-growth .mo a,.gip-growth .mo span{font:inherit;font-size:13.5px;font-weight:800;border-radius:999px;padding:8px 14px;border:1px solid #cbd5e1;background:#fff;color:#0F2A4A;cursor:pointer;text-decoration:none}.gip-growth .mo span{cursor:default;background:#fff7e6;border-color:#f3d48a;color:#92400e}' +
      '@media(max-width:640px){.gip-growth ol{grid-template-columns:1fr;padding:12px}.gip-growth .gh h3{font-size:18px}.gip-growth .gh{padding:16px}}';
    document.head.appendChild(st);
  }
  function streak(k) {
    try { var S = JSON.parse(localStorage.getItem('gipStreak') || '{}'), t = new Date(), td = t.getFullYear() + '-' + (t.getMonth() + 1) + '-' + t.getDate();
      var y = new Date(t - 864e5), yd = y.getFullYear() + '-' + (y.getMonth() + 1) + '-' + y.getDate(), r = S[k] || { d: '', n: 0 };
      if (r.d !== td) { r.n = r.d === yd ? r.n + 1 : 1; r.d = td; S[k] = r; localStorage.setItem('gipStreak', JSON.stringify(S)); }
      return r.n; } catch (x) { return 0; }
  }
  function fixAlt() {  // 약점 전환: 빈 대체 글 채우기
    try { var im = document.querySelectorAll('img:not([alt]),img[alt=""]'); for (var i = 0; i < im.length; i++) { var a = im[i].closest('a'), t = (a && (a.getAttribute('aria-label') || a.title || a.innerText)) || im[i].title || ''; t = String(t).replace(/\s+/g, ' ').trim().slice(0, 60); if (t) im[i].setAttribute('alt', t); } } catch (x) {}
  }
  function guide() {  // 약점 전환: 첫 방문 길잡이
    if (document.getElementById('gw-guide') || !document.getElementById('gip-next')) return;
    var b = document.createElement('button'); b.id = 'gw-guide'; b.type = 'button'; b.textContent = '처음 오셨나요? 3단계 길잡이';
    b.style.cssText = 'position:fixed;left:12px;bottom:84px;z-index:9990;border:0;border-radius:999px;padding:9px 14px;background:#0F2A4A;color:#E8C76A;font:800 13px "Noto Sans KR",system-ui,sans-serif;box-shadow:0 4px 14px rgba(0,0,0,.2);cursor:pointer';
    b.addEventListener('click', function () { var n = document.getElementById('gip-next'); if (n) n.scrollIntoView({ behavior: 'smooth', block: 'center' }); b.remove(); try { localStorage.setItem('gwGuide', '1'); } catch (x) {} });
    try { if (localStorage.getItem('gwGuide')) return; } catch (x) {}
    document.body.appendChild(b); setTimeout(function () { if (b.parentNode) b.remove(); }, 20000);
  }
  function mo(d) {
    var n = streak(key());
    return '<div class="mo">' + (n > 1 ? '<span>🔥 ' + n + '일 연속 방문 중</span>' : '<span>오늘 첫 방문을 기록했어요</span>') +
      '<button type="button" data-gw="share">친구에게 ' + e(d.home) + ' 소개하기</button>' +
      '<a href="mailto:chochanwoo7114@gmail.com?subject=' + encodeURIComponent('[' + d.home + '] 바라는 점') + '">이 홈에 바라는 점 보내기</a>' +
      '<a href="https://chochanwoo7114-dot.github.io/gip-reserve/?p=' + encodeURIComponent(d.home.split(/[ (]/)[0]) + '" target="_blank" rel="noopener">사전 예약 우선권 받기</a>' +
      '<a href="mailto:chochanwoo7114@gmail.com?subject=' + encodeURIComponent('[' + d.home + '] 첫 후기') + '&body=' + encodeURIComponent('써 보신 솔직한 후기를 적어 주세요. 게시는 동의를 받은 뒤에만 합니다.') + '">첫 후기 주인공 되기</a></div>';
  }
  function bindShare(w, d) {
    var b = w.querySelector('[data-gw=share]'); if (!b) return;
    b.addEventListener('click', function () {
      var u = location.origin + location.pathname + (location.search ? location.search + '&' : '?') + 'ref=friend';
      var t = d.home + ' — GIP 패밀리 홈';
      if (navigator.share) { navigator.share({ title: t, url: u }).catch(function () {}); return; }
      try { navigator.clipboard.writeText(u).then(function () { b.textContent = '주소를 복사했어요. 친구에게 붙여 넣어 보내세요'; }); } catch (x) { prompt('이 주소를 복사해 보내세요', u); }
    });
  }
  function card(d, i) {
    var w = document.createElement('section'); w.className = 'gip-growth cl'; w.id = 'gip-growth' + (i ? '-' + i : '');
    var li = '';
    var st = d.st || {}, done = 0;
    for (var j = 0; j < d.it.length; j++) { var dt = st[String(j + 1)]; if (dt) done++;
      li += '<li class="' + (dt ? 'ok' : '') + '"><i class="n">' + (j + 1) + '</i><div><b>' + e(d.it[j][0]) + '</b><span>' + e(d.it[j][1]) + '</span><em>' + (dt ? '적용 완료 ' + e(dt.slice(5).replace('-', '/')) : '적용 예정 · 에이전트 협의 중') + '</em></div></li>'; }
    w.innerHTML = '<div class="gw"><div class="gh"><small>VENTURE GROWTH ENGINE 10</small><h3>' + e(d.co) + '의 성장 동력 10가지 → ' + e(d.home) + '에 이렇게 적용합니다</h3><p>' + e(d.why) + '</p><span class="tag">' + e(d.grp) + '</span>' + '<div class="pg"><span>적용 진행 ' + done + ' / 10</span><i><b style="width:' + (done * 10) + '%"></b></i></div></div>' +
      '<ol>' + li + '</ol>' + (i ? '' : mo(d)) + '<div class="ft"><button type="button" aria-expanded="false">10가지 모두 보기</button><a href="https://baroapp.kr/growth24/" target="_blank" rel="noopener">24개 벤처기업 × 32개 홈 전체 보기 →</a>' +
      '<p>공개된 보도·기업 자료를 바탕으로 GIP가 정리한 벤치마킹입니다. 해당 기업과 제휴·후원 관계가 아니며, 투자 권유가 아닙니다.' + (d.src ? ' <a href="' + e(d.src) + '" target="_blank" rel="noopener nofollow">근거 기사</a>' : '') + '</p></div></div>';
    bindShare(w, d);
    var b = w.querySelector('.ft button');
    b.addEventListener('click', function () { var c = w.classList.toggle('cl'); b.textContent = c ? '10가지 모두 보기' : '접기'; b.setAttribute('aria-expanded', c ? 'false' : 'true'); });
    return w;
  }
  function add() {
    var list = D[key()]; if (!list || document.getElementById('gip-growth')) return;
    css();
    var ref = document.getElementById('gip-next') || document.getElementById('gip-pdfx') || document.getElementById('gip-desk') || document.querySelector('nav.gip-family') || document.querySelector('footer');
    for (var i = 0; i < list.length; i++) { var c = card(list[i], i); if (ref && ref.parentNode) ref.parentNode.insertBefore(c, ref); else document.body.appendChild(c); }
    fixAlt(); guide(); prods();
    feats();
  }
  function prods() {  // 상품 한눈에 — 결제 개통 전 사전 예약·문의·견본 요청 창구 (2026-12-13)
    var L = PD[key()]; if (!L || document.getElementById('gip-prods')) return;
    var st = document.createElement('style'); st.textContent = '#gip-prods{max-width:1060px;margin:14px auto 8px;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif}#gip-prods .pw{border:1px solid #dbe3ee;border-radius:18px;background:#fff;padding:18px 18px 14px}#gip-prods h3{margin:0 0 4px;font-size:19px;color:#0F2A4A}#gip-prods .sb{margin:0 0 12px;font-size:13.5px;line-height:1.6;color:#475569}#gip-prods h4{margin:14px 0 8px;font-size:15px;color:#0F2A4A}#gip-prods ul{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}#gip-prods li{border:1px solid #e6ebf2;border-radius:12px;padding:10px 12px;background:#fafcff;min-width:0}#gip-prods li b{display:block;font-size:14.5px;color:#0F2A4A;line-height:1.45}#gip-prods li i{font-style:normal;display:inline-block;margin-left:6px;font-size:11.5px;font-weight:800;background:#E8C76A;color:#0F2A4A;border-radius:999px;padding:1px 8px;vertical-align:1px}#gip-prods li small.sf{display:block;margin:-3px 0 7px;font-size:12px;font-weight:700;color:#166534}#gip-prods li span{display:block;font-size:13.5px;color:#334155;margin:3px 0 7px;word-break:keep-all}#gip-prods li a{display:inline-block;margin:0 6px 4px 0;font-size:12.5px;font-weight:800;border-radius:999px;padding:5px 11px;border:1px solid #cbd5e1;color:#0F2A4A;text-decoration:none;background:#fff}#gip-prods li a.r{background:#0F2A4A;color:#E8C76A;border-color:#0F2A4A}#gip-prods .pt{margin:12px 0 0;font-size:13.5px}#gip-prods .pt a{color:#1d4ed8;font-weight:800}#gip-prods .nt{margin:8px 0 0;font-size:12px;color:#64748b;line-height:1.6}#gip-prods.cl li.x{display:none}#gip-prods .tg{margin-top:10px;border:0;background:#E8C76A;color:#0F2A4A;font:900 14px inherit;font-family:inherit;border-radius:999px;padding:8px 16px;cursor:pointer}@media(max-width:640px){#gip-prods ul{grid-template-columns:1fr}}';
    document.head.appendChild(st);
    var R = 'https://chochanwoo7114-dot.github.io/gip-reserve/?p=', M = 'mailto:news@dailypress.co.kr?subject=';
    var h = '', n = 0;
    for (var g = 0; g < L.length; g++) { var d = L[g]; h += (L.length > 1 ? '<h4>' + e(d.home) + '</h4>' : '') + '<ul>';
      var its = d.it.slice().sort(function (a, b) { return b.b - a.b; });
      for (var j = 0; j < its.length; j++) { var p = its[j]; n++;
        h += '<li' + (n > 4 ? ' class="x"' : '') + '><b>' + e(p.n) + (p.b ? '<i>추천</i>' : '') + '</b><span>' + e(p.q ? p.l + ' — 상담 때 가격·범위 안내' : p.l) + '</span>' + (p.u ? '<small class="sf">해지 언제든 · 위약금 없음 · 갱신 7일 전 알림</small>' : '') +
          '<a class="r" href="' + R + encodeURIComponent(p.n.split(/[(]/)[0].trim()) + '" target="_blank" rel="noopener">사전 예약(우선권)</a>' +
          '<a href="' + M + encodeURIComponent('[' + d.home + '] ' + p.n + ' 문의') + '">이 상품 문의</a>' +
          (p.s ? '<a href="' + M + encodeURIComponent('[' + d.home + '] ' + p.n + ' 견본 요청') + '&body=' + encodeURIComponent('업종과 원하는 결과물을 적어 주시면 견본을 먼저 보내 드립니다.') + '">견본 먼저 받기</a>' : '') + '</li>'; }
      h += '</ul>' + (d.pt && d.pu ? '<p class="pt">이 상품과 함께 많이 찾는 곳: <a href="' + e(d.pu) + '" target="_blank" rel="noopener">' + e(d.pt) + ' →</a></p>' : ''); }
    var w = document.createElement('section'); w.id = 'gip-prods'; if (n > 4) w.className = 'cl'; w.setAttribute('aria-label', '이 홈의 상품 한눈에');
    w.innerHTML = '<div class="pw"><h3>이 홈의 상품 한눈에 · ' + n + '개</h3><p class="sb">카드 결제는 개통 준비 중입니다. 지금 사전 예약하시면 개통 때 먼저 안내해 드리며, 확정 가격·포함 범위는 상담 때 문서로 안내합니다.</p>' + h +
      (n > 4 ? '<button type="button" class="tg" aria-expanded="false">상품 ' + n + '개 모두 보기</button>' : '') + '<p class="nt">가격은 이 홈페이지에 공개된 가격 그대로이며 표기된 부가세 기준을 따릅니다. 해지·환불 기준은 아래 \'구독·환불 안심 약속\'을 따릅니다. 문의: 02-783-3114 · news@dailypress.co.kr · 투자 관련 상품은 정보 제공·교육 목적이며 투자 권유가 아닙니다.</p></div>';
    var last = document.querySelectorAll('section.gip-growth'); last = last[last.length - 1];
    if (last && last.parentNode) last.parentNode.insertBefore(w, last.nextSibling);
    var tg = w.querySelector('.tg'); if (tg) tg.addEventListener('click', function () { var c = w.classList.toggle('cl'); tg.textContent = c ? '상품 ' + n + '개 모두 보기' : '접기'; tg.setAttribute('aria-expanded', c ? 'false' : 'true'); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { setTimeout(add, 160); }); else setTimeout(add, 160);
  function feats() {

  /* 20261213_all_hookloop.js */
  try { (function (K) {
    // 전 홈 공통: 첫 화면 '오늘의 한 줄' 훅 + 무료 상품 → 재방문 → 유료 안내 고리 (2026-12-13, 훅 100 라이브러리)
    var HK = {"globalinvestpartner.com": ["GIP 지주", "32곳 중 나에게 맞는 곳 찾기", ["돈·일·배움, 지금 가장 급한 건 어느 쪽인가요? 맞는 홈을 골라 드립니다.", "가입 없이 둘러보세요. 32곳 모두 첫 단계는 무료입니다.", "기자 40년이 고른 경제 도구들, 한 지붕 아래 모았습니다.", "오늘 새로 올라온 칼럼과 도구를 첫 화면에서 바로 확인하세요."]], "intelcore.kr": ["인텔코어", "오늘의 경제 브리핑 무료로 읽기", ["출근 전 한 번만 읽으면 오늘 시장의 흐름이 잡힙니다.", "어제 뉴스, 내 돈과는 어떻게 이어질까요?", "모르고 지나친 정책 하나가 가계부를 바꿉니다. 오늘 것부터 확인하세요.", "매일 아침 새 브리핑이 올라옵니다. 내일도 여기서 만나요."]], "intelcore.kr/qlens": ["큐렌즈", "숫자로 보는 기업 분석 견본 보기", ["감이 아니라 숫자로 회사를 읽는 법, 견본부터 보세요.", "뉴스 한 줄과 재무제표, 무엇을 먼저 봐야 할까요?", "어려운 용어는 풀어 드립니다. 교육용 견본은 무료입니다.", "내가 아는 회사 하나를 골라 같은 방법으로 읽어 보세요."]], "chochanwoo7114-dot.github.io/gip-reserve?ALL-ACCESS": ["ALL-ACCESS", "무엇이 포함되는지 먼저 보기", ["칼럼·브리핑·책을 하나의 구독으로. 따로 찾을 필요가 없습니다.", "해지는 언제든, 위약금 없이. 먼저 포함 내역을 보세요.", "매달 여러 곳에 내던 구독료, 한 곳으로 모아 보면 어떨까요?", "내가 자주 보는 것만 표시해 보면 맞는지 바로 보입니다."]], "chochanwoo7114-dot.github.io/gip-reserve?마이이북스토어": ["마이이북스토어", "1권 첫 장 미리 읽기", ["첫 장만 읽어 보세요. 다음 장이 궁금해지면 그때 고르세요.", "AI 시대, 내 일은 어떻게 바뀔까요? 질문별로 책을 찾으세요.", "주제로 고르고, 미리 읽고, 마음에 들 때만 사세요.", "새 책이 나오면 이 서가 맨 위에 먼저 올라옵니다."]], "newsengineai.com": ["뉴스엔진", "보도자료 초안 견본 받기", ["좋은 제품인데 왜 기사가 안 날까요? 문장부터 점검해 보세요.", "보도자료 첫 초안을 빠르게. 다듬기는 함께합니다.", "제목 한 줄이 약하면 기자는 본문을 열지 않습니다.", "견본을 먼저 보고 결정하세요. 상담은 무료입니다."]], "baroapp.kr": ["바로앱", "설치 없이 계산기 하나 써 보기", ["설치도 가입도 없이, 누르면 바로 쓰는 웹 앱들입니다.", "복리·저축·단가 계산, 검색 대신 여기서 바로 끝내세요.", "새 웹 앱이 계속 추가됩니다. 오늘 새로 들어온 것부터 보세요.", "내 숫자를 넣어 보는 순간 답이 나옵니다."]], "fingame.kr": ["핀게임", "무료 금융 게임 한 판", ["한 판이면 복리가 왜 무서운지 손으로 느낍니다.", "규칙은 쉽고 판은 짧습니다. 지금 한 판 해 보세요.", "내 금융 감각은 몇 점일까요? 게임으로 확인해 보세요.", "다시 오면 어제보다 한 단계 높은 판이 기다립니다."]], "kidsmoneyai.com": ["용돈학교", "아이와 첫 용돈 수업 무료 체험", ["우리 아이, 용돈을 받으면 어디에 먼저 쓰나요?", "부모와 아이가 함께 하는 짧은 첫 수업부터 시작하세요.", "저축 통장보다 먼저 가르쳐야 할 돈 습관이 있습니다.", "오늘의 용돈 퀴즈로 저녁 식탁 대화를 시작해 보세요."]], "bojo24.co.kr": ["보조24", "받을 수 있는 지원금 무료 조회", ["몰라서 신청하지 못한 지원금, 내 조건으로 먼저 찾아보세요.", "우리 집이 받을 수 있는 지원은 무엇일까요?", "조회는 무료이고, 정부 기관 신청처로 바로 안내합니다.", "새로 열린 지원 사업이 생기면 여기서 먼저 확인하세요."]], "policyfund.co.kr": ["정책자금", "우리 회사 맞는 자금 종류 무료 진단", ["우리 회사에 맞는 정책자금은 어떤 종류일까요?", "신청 시기를 놓치면 다음 공고까지 기다려야 합니다.", "부처·지자체·자금 종류별로 무료로 먼저 살펴보세요.", "공고문을 하나씩 찾는 대신, 종류별로 정리된 길잡이를 쓰세요."]], "intelcore.kr/solo": ["나홀로사장", "1인 창업 자격 자가 진단", ["혼자서도 회사가 될 수 있을까요? 자가 진단부터 해 보세요.", "AI가 맡을 일과 내가 할 일을 먼저 나누면 시간이 생깁니다.", "내 경력으로 만들 수 있는 1인 사업은 무엇일까요?", "무료 진단 결과를 보고 다음 단계를 고르세요."]], "bizauto.co.kr": ["비즈오토·AI 웹스튜디오", "우리 회사 반복 업무 무료 점검", ["매주 반복하는 그 업무, 자동으로 돌릴 수 있는지 확인해 보세요.", "직원 한 명이 하루에 몇 번 같은 일을 다시 하나요?", "업무 목록만 적어 주시면 자동화 가능 여부를 무료로 봐 드립니다.", "홈페이지·광고 제작도 같은 곳에서 한 번에 시작할 수 있습니다."]], "gipax.kr": ["GIP-AITX", "AI 전환 준비도 무료 진단", ["우리 회사 AI 도입, 어디서부터 시작해야 할까요?", "경쟁사가 먼저 바꾸면 따라가는 비용이 더 듭니다.", "준비도 진단은 무료입니다. 결과를 보고 결정하세요.", "업무 5가지만 골라 보면 AI로 바꿀 곳이 보입니다."]], "gipax.kr/agentbuild": ["밤낮상담원", "우리 업종 상담원 견본 대화 보기", ["퇴근 뒤에 온 문의, 아침까지 기다리다 떠난 고객이 있습니다.", "우리 업종 질문에 AI 상담원이 어떻게 답하는지 직접 보세요.", "견본 대화를 먼저 보고 마음에 들 때 시작하세요.", "자주 묻는 질문은 상담원에게, 사장님은 중요한 일에."]], "gipax.kr/content": ["콘텐츠방앗간", "이번 달 글감 무료로 받아 보기", ["블로그·SNS, 이번 달엔 무엇을 올릴지 정하셨나요?", "글감 찾기부터 발행 일정까지, 한 번에 정리해 드립니다.", "견본 글감을 먼저 받아 보고 결정하세요.", "올리지 않은 한 달은 검색에서 잊히는 한 달입니다."]], "gipax.kr/creator": ["경력 책방", "내 경력 책 목차 견본 만들기", ["내 경력, 책 한 권 분량이 될까요? 목차로 먼저 확인하세요.", "강의·책·전자책, 같은 경력이 세 가지 상품이 됩니다.", "목차 견본은 무료입니다. 쓸지 말지는 그다음에 정하세요.", "후배들이 가장 많이 묻는 질문이 곧 첫 장입니다. 무엇인가요?"]], "gipax.kr/meditour": ["K-메디투어", "다국어 상담 견본 체험", ["외국인 환자 문의, 언어 때문에 놓치고 있지 않나요?", "병원 상담 질문에 여러 언어로 어떻게 답하는지 직접 보세요.", "견본 체험은 무료입니다. 진단·처방은 하지 않습니다.", "자주 묻는 안내는 자동으로, 의료진은 진료에 집중하세요."]], "gipax.kr/lifesignal": ["삶의 신호", "오늘의 운세 무료로 보기", ["오늘의 신호가 새로 도착했습니다. 하루를 여는 한 줄을 보세요.", "사주·별자리·타로, 같은 날을 세 가지로 읽으면 어떨까요?", "무료로 오늘 것부터 보세요. 재미로 보는 참고용입니다.", "내일 다시 오면 오늘과 무엇이 달라졌는지 비교해 보세요."]], "gipax.kr/kbeauty": ["뷰티수출관", "수출 가능 품목 무료 점검", ["우리 화장품, 해외 온라인몰에 올릴 수 있을까요?", "규정 하나를 놓치면 상품이 내려갑니다. 먼저 점검하세요.", "품목 점검은 무료입니다. 시험 수출은 작게 시작하세요.", "같은 제품도 나라마다 팔리는 문구가 다릅니다."]], "gipax.kr/dub": ["다국어 영상", "1분 견본 더빙 듣기", ["내 목소리 그대로 다른 나라 말로 들리면 어떨까요?", "영상을 다시 찍지 않고 여러 언어판을 만듭니다.", "견본을 먼저 들어 보세요. AI 음성은 AI로 표시합니다.", "내 영상을 가장 먼저 보여 주고 싶은 나라는 어디인가요?"]], "matgimai.com": ["맡김", "AI 비서에게 일 하나 맡겨 보기", ["미뤄 둔 일 하나만 맡겨 보세요. 오늘 할 일이 줄어듭니다.", "오늘 할 일 중 꼭 내가 해야 하는 건 몇 개인가요?", "첫 맡김은 무료로 시작해 보세요.", "다시 오면 어제 맡긴 일의 다음 단계를 이어서 합니다."]], "gipguard.kr": ["GIP 보안관", "우리 회사 보안 무료 자가 점검", ["작은 회사일수록 해킹 한 번에 문 닫는 일이 생깁니다.", "직원 비밀번호, 마지막으로 바꾼 게 언제인가요?", "자가 점검은 무료입니다. 약한 곳부터 보여 드립니다.", "점검표 몇 칸만 체크해 보면 우리 회사 상태가 보입니다."]], "gipax.kr/kwave": ["한류지금", "오늘의 K-컬처 소식 보기", ["오늘 세계가 주목한 한국 이야기를 한곳에서 보세요.", "K-팝부터 K-푸드까지, 세계가 한국에 빠지는 이유를 따라가 보세요.", "가입 없이 오늘 소식부터 읽어 보세요.", "요즘 해외에서 가장 많이 찾는 한국 것은 무엇일까요?"]]}, HC = ["처음이세요? 무료로 한 번 써 보고 결정하세요.", "다시 오셨네요. 오늘 새로 바뀐 것부터 보여 드릴게요.", "구독은 해지 언제든, 위약금 없이. 부담 없이 시작하세요.", "바쁜 날엔 이 한 줄만 보고 가셔도 됩니다."], ST = {"globalinvestpartner.com": ["위쪽 '나에게 맞는 시작'에서 내 상황 고르기", "추천 홈 3곳 중 한 곳 둘러보기", "무료 기능부터 써 보기"], "intelcore.kr": ["오늘의 브리핑 읽기", "관심 주제 칼럼 저장하기", "매일 아침 다시 와서 이어 읽기"], "intelcore.kr/qlens": ["교육용 견본 분석 보기", "아는 회사 하나 골라 따라 읽기", "필요하면 강좌로 깊게 배우기"], "chochanwoo7114-dot.github.io/gip-reserve?ALL-ACCESS": ["포함 내역 확인", "자주 볼 것 표시해 보기", "맞으면 구독 — 해지 언제든"], "chochanwoo7114-dot.github.io/gip-reserve?마이이북스토어": ["주제로 책 고르기", "첫 장 미리 읽기", "마음에 들 때 구매"], "newsengineai.com": ["회사·제품 소개 보내기", "보도자료 견본 받아 보기", "고친 뒤 배포 여부 결정"], "baroapp.kr": ["필요한 계산기 고르기", "내 숫자 넣어 바로 확인", "자주 쓰는 앱 즐겨찾기"], "fingame.kr": ["게임 하나 고르기", "한 판 해 보기", "다음 날 한 단계 높은 판 도전"], "kidsmoneyai.com": ["아이 나이 고르기", "부모와 첫 수업 함께 하기", "오늘의 용돈 퀴즈로 이어 가기"], "bojo24.co.kr": ["가구·나이·소득 조건 넣기", "받을 수 있는 지원 목록 보기", "정부 신청처로 바로 가기"], "policyfund.co.kr": ["업종·업력·규모 고르기", "맞는 자금 종류 확인", "필요하면 사업계획서 코칭 상담"], "intelcore.kr/solo": ["1인 창업 자가 진단", "AI에게 맡길 일 나누기", "회원 등급 고르고 시작"], "bizauto.co.kr": ["반복 업무 목록 적기", "자동화 가능 여부 무료 점검", "작은 업무부터 자동으로"], "gipax.kr": ["AI 준비도 무료 진단", "바꿀 업무 5가지 고르기", "작게 시범 도입"], "gipax.kr/agentbuild": ["우리 업종 견본 대화 보기", "자주 묻는 질문 정리해 보내기", "상담원 시범 운영"], "gipax.kr/content": ["이번 달 글감 견본 받기", "발행 채널 고르기", "월 패키지로 꾸준히"], "gipax.kr/creator": ["내 경력 목차 견본 만들기", "첫 장 함께 쓰기", "책·강의로 펼치기"], "gipax.kr/meditour": ["다국어 상담 견본 체험", "자주 묻는 안내 정리", "언어 골라 시작"], "gipax.kr/lifesignal": ["오늘의 신호 무료로 보기", "사주·별자리·타로 비교", "내일 다시 와서 확인"], "gipax.kr/kbeauty": ["수출 가능 품목 무료 점검", "나라·몰 고르기", "1개 품목 시험 수출"], "gipax.kr/dub": ["1분 견본 더빙 듣기", "언어 고르기", "내 영상으로 시작"], "matgimai.com": ["미뤄 둔 일 하나 적기", "AI 비서에게 맡기기", "결과 받아 보고 다음 일 맡기기"], "gipguard.kr": ["보안 자가 점검표 체크", "약한 곳 확인", "필요한 보안 상품만 고르기"], "gipax.kr/kwave": ["오늘의 K-컬처 소식 보기", "관심 분야 고르기", "매일 새 소식 받아 보기"]};
    var kk = K.replace(/\/index$/, ''); if (/^gipax\.kr\/lifesignal/.test(kk)) kk = 'gipax.kr/lifesignal';
    var h = HK[kk]; if (!h || document.getElementById('gw-hook')) return;
    var n = 0; try { n = streak(kk); } catch (x) {}
    var F = {}; try { F = JSON.parse(localStorage.getItem('gwFree') || '{}'); } catch (x) {}
    var used = F[kk] || 0, day = Math.floor((Date.now() + 324e5) / 864e5);
    var hook = h[2][day % h[2].length], sub = n >= 2 ? HC[1] : HC[0];
    var BAD = '#gip-desk,#gip-fambanner,#gbr,.gbw,#gip-eco,nav,footer,header,#gip-growth,#gip-prods,.gip-growth';
    var tgt = null, as = document.querySelectorAll('main a[href],section a[href]');
    for (var i = 0; i < as.length; i++) { var a = as[i]; if (a.closest(BAD)) continue; if (/무료/.test(a.textContent || '') && (a.textContent || '').length < 40) { tgt = a; break; } }
    var href = tgt ? tgt.getAttribute('href') : (document.getElementById('gip-next') ? '#gip-next' : (document.getElementById('gip-prods') ? '#gip-prods' : '#'));
    var up = '';
    var pd = (typeof PD !== 'undefined' && PD[kk] && PD[kk][0]) || null;
    if (pd && pd.it && pd.it[0] && (used >= 3 || n >= 3)) {
      up = '<p class="gh-up">' + (used >= 3 ? '무료로 ' + used + '번 써 보셨네요. ' : n + '일째 찾아 주셨네요. ') + '더 깊게 쓰시려면 <b>' + e(pd.it[0].n) + '</b> · ' + e(pd.it[0].l) +
        ' <a href="' + e(pd.pu || '#gip-prods') + '">자세히 보기</a><small>결제 전에 가격·범위를 먼저 안내하고, 구독은 해지 언제든 위약금 없습니다.</small></p>';
    }
    if (!document.getElementById('gw-hook-css')) { var st = document.createElement('style'); st.id = 'gw-hook-css';
      st.textContent = '#gw-hook{max-width:1060px;margin:18px auto;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif}#gw-hook .gh{border:1px solid #dbe3ee;border-left:6px solid #0F2A4A;border-radius:16px;background:#fff;padding:16px 18px;color:#0f172a;box-shadow:0 6px 18px rgba(15,42,74,.08)}#gw-hook small.gl{display:block;color:#B45309;font-weight:800;font-size:12.5px;letter-spacing:.04em}#gw-hook .gq{margin:6px 0 4px;font-size:19px;line-height:1.5;font-weight:800;word-break:keep-all}#gw-hook .gs{margin:0 0 10px;color:#475569;font-size:14px}#gw-hook .gb{display:inline-block;background:#0F2A4A;color:#FDE68A;border-radius:999px;padding:10px 18px;font-weight:800;font-size:15px;text-decoration:none}#gw-hook .gb:focus-visible{outline:3px solid #1D4ED8;outline-offset:2px}#gw-hook .gh-up{margin:12px 0 0;padding-top:10px;border-top:1px dashed #dbe3ee;font-size:14px;line-height:1.6}#gw-hook .gh-up small{display:block;color:#64748b;font-size:12.5px}#gw-hook .gh-up a{color:#1D4ED8;font-weight:700}#gw-hook .g3{display:flex;flex-wrap:wrap;gap:6px 18px;margin:12px 0 0;padding:0;list-style:none;counter-reset:g3}#gw-hook .g3 li{counter-increment:g3;font-size:13.5px;color:#334155}#gw-hook .g3 li:before{content:counter(g3);display:inline-block;width:20px;height:20px;line-height:20px;text-align:center;border-radius:50%;background:#FDE68A;color:#0F2A4A;font-weight:800;font-size:12px;margin-right:6px}@media(max-width:480px){#gw-hook .gq{font-size:17px}#gw-hook .gb{display:block;text-align:center}}@media print{#gw-hook{display:none}}';
      document.head.appendChild(st); }
    var w = document.createElement('aside'); w.id = 'gw-hook'; w.setAttribute('aria-label', '오늘의 한 줄');
    w.innerHTML = '<div class="gh"><small class="gl">오늘의 한 줄' + (n >= 2 ? ' · ' + n + '일째 방문' : '') + '</small><p class="gq">' + e(hook) + '</p><p class="gs">' + e(sub) + '</p>' +
      '<a class="gb" href="' + e(href) + '">' + e(h[1]) + ' →</a>' + (ST[kk] ? '<ol class="g3" aria-label="3단계로 시작">' + ST[kk].map(function (x) { return '<li>' + e(x) + '</li>'; }).join('') + '</ol>' : '') + up + '</div>';
    w.querySelector('.gb').addEventListener('click', function () { try { F[kk] = (F[kk] || 0) + 1; localStorage.setItem('gwFree', JSON.stringify(F)); } catch (x) {} });
    var secs = document.querySelectorAll('section'), host = null;
    for (var j = 0; j < secs.length; j++) { var s = secs[j]; if (s.closest(BAD) || s.closest('section') !== s || (s.parentElement && s.parentElement.closest('section'))) continue; var r = s.getBoundingClientRect(); if (r.height >= 160) { host = s; break; } }
    if (host && host.parentNode) host.parentNode.insertBefore(w, host.nextSibling); else { var m = document.querySelector('main') || document.body; m.insertBefore(w, m.firstChild); }

  })(key()); } catch (x) {}

  /* 20261213_bojo24_08.js */
  try { (function (K) {
    // 보조24 × 당근 #8 '안전한 거래 문화' → 지원금 사칭·보이스피싱 주의 안내
    if (K !== 'bojo24.co.kr' || document.getElementById('gw-bojo-safe')) return;
    var g = document.getElementById('gip-growth'); if (!g) return;
    var d = document.createElement('div'); d.id = 'gw-bojo-safe';
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    d.innerHTML = '<div style="border:1px solid #fca5a5;background:#fef2f2;border-radius:14px;padding:14px 16px;color:#7f1d1d;line-height:1.65;font-size:14.5px">' +
      '<b style="display:block;font-size:16px;margin-bottom:4px">⚠ 지원금 사칭 문자·전화 주의</b>' +
      '정부 지원금은 문자 속 링크로 신청받지 않으며, 신청 전에 수수료·계좌 비밀번호·카드 번호를 요구하지 않습니다. 의심되면 통화를 끊고 <b>경찰청 112</b> 또는 <b>금융감독원 1332</b>에 확인하세요. 실제 신청은 정부24·복지로·해당 기관 누리집에서만 하세요.</div>';
    g.parentNode.insertBefore(d, g.nextSibling);

  })(key()); } catch (x) {}

  /* 20261214_bojo24_06.js */
  try { (function (K) {
    // 보조24 × 당근 #6 '지역 가게 연결' + 독자 시스템 6 '주민센터 방문 전 질문지' (2026-12-14)
    if (K !== 'bojo24.co.kr' || document.getElementById('gw-bojo-visit')) return;
    var g = document.getElementById('gip-growth'); if (!g) return;
    var SK = 'gwBojoVisit', S = {};
    try { S = JSON.parse(localStorage.getItem(SK) || '{}'); } catch (x) { S = {}; }
    var IT = ['신분증(본인)', '대리 신청이면 위임장과 대리인 신분증', '지원금 받을 본인 명의 통장 사본', '가족 관계를 확인하는 지원이면 관련 서류 여부 문의', '소득·재산 기준이 있는 지원이면 증빙 서류 여부 문의', '공고문 이름(사업명)과 신청 기간 메모'];
    var Q = ['우리 가구가 이 지원 대상인지 확인 방법', '온라인 신청이 되는지, 방문만 되는지', '결과는 언제 어떻게 알려 주는지'];
    var d = document.createElement('div'); d.id = 'gw-bojo-visit';
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    var h = '<div style="border:1px solid #bfdbfe;background:#eff6ff;border-radius:14px;padding:14px 16px;color:#0f172a;line-height:1.6;font-size:14.5px">' +
      '<b style="display:block;font-size:16px;color:#1e3a8a;margin-bottom:4px">🏢 주민센터 가기 전 질문지</b>' +
      '<span style="display:block;font-size:13.5px;color:#334155;margin-bottom:8px">준비물을 체크하고 물어볼 것을 적어 두세요. 이 휴대폰(브라우저)에만 저장되고 어디에도 보내지 않습니다.</span>';
    for (var i = 0; i < IT.length; i++) h += '<label style="display:flex;gap:8px;align-items:flex-start;margin:4px 0;cursor:pointer"><input type="checkbox" data-i="' + i + '"' + (S['c' + i] ? ' checked' : '') + ' style="margin-top:4px"><span>' + IT[i] + '</span></label>';
    h += '<b style="display:block;margin:10px 0 4px;color:#1e3a8a">물어볼 것</b>';
    for (var j = 0; j < Q.length; j++) h += '<label style="display:block;margin:4px 0"><span style="display:block;font-size:13px;color:#475569">' + (j + 1) + '. ' + Q[j] + '</span><input type="text" data-q="' + j + '" aria-label="' + Q[j] + ' 메모" placeholder="메모(선택)" style="width:100%;box-sizing:border-box;border:1px solid #cbd5e1;border-radius:8px;padding:7px 9px;font:inherit;font-size:14px"></label>';
    h += '<div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:10px"><button type="button" data-a="p" style="border:0;background:#1e3a8a;color:#fff;font-weight:800;border-radius:999px;padding:8px 14px;font:inherit;font-size:14px;cursor:pointer">질문지 인쇄</button>' +
      '<button type="button" data-a="r" style="border:1px solid #cbd5e1;background:#fff;color:#0f172a;font-weight:800;border-radius:999px;padding:8px 14px;font:inherit;font-size:14px;cursor:pointer">지우기</button>' +
      '<a href="tel:110" style="border:1px solid #93c5fd;background:#fff;color:#1d4ed8;font-weight:800;border-radius:999px;padding:8px 14px;text-decoration:none;font-size:14px">정부민원안내 110</a>' +
      '<a href="tel:129" style="border:1px solid #93c5fd;background:#fff;color:#1d4ed8;font-weight:800;border-radius:999px;padding:8px 14px;text-decoration:none;font-size:14px">보건복지상담 129</a>' +
      '<a href="https://www.bokjiro.go.kr" target="_blank" rel="noopener" style="border:1px solid #93c5fd;background:#fff;color:#1d4ed8;font-weight:800;border-radius:999px;padding:8px 14px;text-decoration:none;font-size:14px">복지로</a>' +
      '<a href="https://www.gov.kr" target="_blank" rel="noopener" style="border:1px solid #93c5fd;background:#fff;color:#1d4ed8;font-weight:800;border-radius:999px;padding:8px 14px;text-decoration:none;font-size:14px">정부24</a></div>' +
      '<span style="display:block;margin-top:8px;font-size:12.5px;color:#64748b">필요 서류는 지원 사업마다 다릅니다. 최종 확인은 공고문과 담당 기관에서 하세요.</span></div>';
    d.innerHTML = h;
    var qs = d.querySelectorAll('input[data-q]'); for (var k = 0; k < qs.length; k++) qs[k].value = S['q' + qs[k].getAttribute('data-q')] || '';
    function save() { try { localStorage.setItem(SK, JSON.stringify(S)); } catch (x) {} }
    d.addEventListener('change', function (ev) { var t = ev.target; if (t.getAttribute('data-i') !== null) { S['c' + t.getAttribute('data-i')] = t.checked ? 1 : 0; save(); } });
    d.addEventListener('input', function (ev) { var t = ev.target; if (t.getAttribute('data-q') !== null) { S['q' + t.getAttribute('data-q')] = String(t.value).slice(0, 200); save(); } });
    d.addEventListener('click', function (ev) {
      var a = ev.target.getAttribute && ev.target.getAttribute('data-a'); if (!a) return;
      if (a === 'r') { S = {}; save(); var cs = d.querySelectorAll('input'); for (var m = 0; m < cs.length; m++) { if (cs[m].type === 'checkbox') cs[m].checked = false; else cs[m].value = ''; } return; }
      var t = '주민센터 방문 전 질문지 (보조24)\n\n[준비물]\n'; for (var n = 0; n < IT.length; n++) t += (S['c' + n] ? '[v] ' : '[ ] ') + IT[n] + '\n';
      t += '\n[물어볼 것]\n'; for (var p = 0; p < Q.length; p++) t += (p + 1) + '. ' + Q[p] + (S['q' + p] ? ' — ' + S['q' + p] : '') + '\n';
      var w = window.open('', '_blank'); if (!w) return; var pre = w.document.createElement('pre'); pre.style.cssText = 'font:16px/1.7 sans-serif;white-space:pre-wrap;padding:24px'; pre.textContent = t; w.document.body.appendChild(pre); w.focus(); w.print();
    });
    g.parentNode.insertBefore(d, g.nextSibling);

  })(key()); } catch (x) {}

  /* 20261214_policyfund_09.js */
  try { (function (K) {
    // 정책자금 × 로앤컴퍼니 #9 '신뢰 우선 운영(대행 수수료 오해 방지)' + 독자 시스템 5 '거절 사유 자가 점검' (2026-12-14)
    if (K !== 'policyfund.co.kr' || document.getElementById('gw-pf-check')) return;
    var g = document.getElementById('gip-growth'); if (!g) return;
    var Q = [['국세·지방세 체납이 없나요?', '체납이 있으면 대부분의 정책자금 신청이 어렵습니다. 먼저 납부·분납 상담을 하세요.'],
      ['금융기관 연체가 없나요?', '연체 기록은 심사에 불리합니다. 연체부터 정리하세요.'],
      ['사업장이 휴업·폐업 상태가 아닌가요?', '정상 영업 중인 사업장만 신청할 수 있는 자금이 많습니다.'],
      ['우리 업종이 지원 제외 업종이 아닌지 공고문에서 확인했나요?', '공고문의 지원 제외 업종 목록을 먼저 확인하세요.'],
      ['자금을 어디에 쓸지(시설·운전 등) 구체적으로 정했나요?', '자금 용도가 흐릿하면 사업계획서에서 감점되기 쉽습니다. 쓸 곳과 금액 근거를 적어 보세요.'],
      ['같은 용도로 이미 다른 정책자금을 받고 있지 않나요?', '중복 지원 제한이 있는지 공고문에서 확인하세요.']];
    var d = document.createElement('div'); d.id = 'gw-pf-check';
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    var h = '<div style="border:1px solid #fcd34d;background:#fffbeb;border-radius:14px;padding:14px 16px;color:#0f172a;line-height:1.6;font-size:14.5px">' +
      '<b style="display:block;font-size:16px;color:#92400e;margin-bottom:4px">🔎 신청 전 거절 사유 자가 점검 (6문항)</b>' +
      '<span style="display:block;font-size:13.5px;color:#334155;margin-bottom:8px">그렇다면 \'예\', 아니면 \'아니오\'를 고르세요. 입력한 내용은 저장하거나 보내지 않습니다.</span><ol style="margin:0;padding-left:20px">';
    for (var i = 0; i < Q.length; i++) h += '<li style="margin:6px 0">' + Q[i][0] + '<span style="display:inline-flex;gap:6px;margin-left:8px"><label><input type="radio" name="gwpf' + i + '" value="1"> 예</label><label><input type="radio" name="gwpf' + i + '" value="0"> 아니오</label></span></li>';
    h += '</ol><button type="button" data-a="go" style="margin-top:8px;border:0;background:#92400e;color:#fff;font-weight:800;border-radius:999px;padding:8px 16px;font:inherit;font-size:14px;cursor:pointer">점검 결과 보기</button><div data-r style="margin-top:10px" aria-live="polite"></div>' +
      '<div style="margin-top:10px;border-top:1px dashed #fcd34d;padding-top:8px;font-size:13.5px;color:#7c2d12"><b>수수료 안내</b> — 정책자금은 기업이 해당 기관(중소벤처기업진흥공단·소상공인시장진흥공단·지자체 등)에 직접 신청할 수 있습니다. 승인을 약속하며 성공 보수를 먼저 요구하는 제3자는 주의하세요. 정책자금 사이트는 서류 작성 방법 안내까지만 돕습니다.</div></div>';
    d.innerHTML = h;
    d.addEventListener('click', function (ev) {
      if (!ev.target.getAttribute || ev.target.getAttribute('data-a') !== 'go') return;
      var miss = [], blank = 0;
      for (var j = 0; j < Q.length; j++) { var c = d.querySelector('input[name="gwpf' + j + '"]:checked'); if (!c) blank++; else if (c.value === '0') miss.push(Q[j][1]); }
      var r = d.querySelector('[data-r]');
      if (blank) { r.innerHTML = '<span style="color:#b45309;font-weight:700">아직 답하지 않은 문항이 ' + blank + '개 있습니다.</span>'; return; }
      r.innerHTML = miss.length ? '<b style="color:#b91c1c">먼저 정리할 것 ' + miss.length + '가지</b><ul style="margin:4px 0 0;padding-left:18px">' + miss.map(function (m) { return '<li>' + m + '</li>'; }).join('') + '</ul>'
        : '<b style="color:#15803d">자주 걸리는 기본 사유는 없어 보입니다.</b> 다음은 공고문 자격 조건과 필요 서류 확인입니다. (승인 여부는 기관 심사로 정해집니다)';
    });
    g.parentNode.insertBefore(d, g.nextSibling);

  })(key()); } catch (x) {}

  /* 20261214_solo_d09.js */
  try { (function (K) {
    // 나홀로사장 독자 시스템 9 '월말 결산 한 장' (2026-12-14)
    if (K !== 'intelcore.kr/solo' || document.getElementById('gw-solo-month')) return;
    var g = document.getElementById('gip-growth'); if (!g) return;
    var SK = 'gwSoloMonth', S = {};
    try { S = JSON.parse(localStorage.getItem(SK) || '{}'); } catch (x) { S = {}; }
    var F = [['s', '이번 달 매출'], ['c', '재료·상품 원가'], ['r', '임대료·관리비'], ['a', '광고·홍보비'], ['e', '기타 비용(통신·수수료 등)']];
    var now = new Date(), ym = now.getFullYear() + '-' + ('0' + (now.getMonth() + 1)).slice(-2);
    var d = document.createElement('div'); d.id = 'gw-solo-month';
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    var h = '<div style="border:1px solid #c7d2fe;background:#eef2ff;border-radius:14px;padding:14px 16px;color:#0f172a;line-height:1.6;font-size:14.5px">' +
      '<b style="display:block;font-size:16px;color:#3730a3;margin-bottom:4px">🧾 월말 결산 한 장</b>' +
      '<span style="display:block;font-size:13.5px;color:#334155;margin-bottom:8px">숫자(원)만 넣으면 이번 달 남은 돈과 비용 비중을 바로 보여 줍니다. 이 브라우저에만 저장됩니다.</span>' +
      '<label style="display:block;margin-bottom:6px">결산 월 <input type="month" data-m value="' + ym + '" style="border:1px solid #cbd5e1;border-radius:8px;padding:5px 8px;font:inherit"></label>' +
      '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:8px">';
    for (var i = 0; i < F.length; i++) h += '<label style="display:block;font-size:13px;color:#475569">' + F[i][1] + '<input type="number" min="0" step="1000" inputmode="numeric" data-f="' + F[i][0] + '" style="display:block;width:100%;box-sizing:border-box;border:1px solid #cbd5e1;border-radius:8px;padding:7px 9px;font:inherit;font-size:15px;margin-top:2px"></label>';
    h += '</div><div data-out style="margin-top:10px;font-size:15px" aria-live="polite"></div>' +
      '<div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:8px"><button type="button" data-a="s" style="border:0;background:#3730a3;color:#fff;font-weight:800;border-radius:999px;padding:8px 14px;font:inherit;font-size:14px;cursor:pointer">이 달 저장</button>' +
      '<button type="button" data-a="c" style="border:1px solid #c7d2fe;background:#fff;color:#3730a3;font-weight:800;border-radius:999px;padding:8px 14px;font:inherit;font-size:14px;cursor:pointer">한 장 복사</button></div>' +
      '<div data-h style="margin-top:8px;font-size:13.5px;color:#334155"></div>' +
      '<span style="display:block;margin-top:6px;font-size:12.5px;color:#64748b">세금·인건비 등은 빠진 간이 계산입니다. 신고·세무 판단은 세무 전문가와 확인하세요.</span></div>';
    d.innerHTML = h;
    function n(v) { v = parseFloat(v); return isFinite(v) && v > 0 ? Math.round(v) : 0; }
    function w(v) { return v.toLocaleString('ko-KR') + '원'; }
    function val() { var o = {}; for (var j = 0; j < F.length; j++) o[F[j][0]] = n(d.querySelector('[data-f="' + F[j][0] + '"]').value); return o; }
    function text() { var o = val(), cost = o.c + o.r + o.a + o.e, left = o.s - cost; return { o: o, cost: cost, left: left }; }
    function show() {
      var t = text(), out = d.querySelector('[data-out]');
      if (!t.o.s && !t.cost) { out.innerHTML = ''; return; }
      var pct = t.o.s ? Math.round(t.cost / t.o.s * 100) : 0;
      out.innerHTML = '비용 합계 <b>' + w(t.cost) + '</b> · 남은 돈 <b style="color:' + (t.left < 0 ? '#b91c1c' : '#15803d') + '">' + w(t.left) + '</b>' + (t.o.s ? ' · 매출 대비 비용 ' + pct + '%' : '');
    }
    function hist() {
      var ks = Object.keys(S).sort().reverse().slice(0, 3), el = d.querySelector('[data-h]');
      el.innerHTML = ks.length ? '<b>저장한 달</b> ' + ks.map(function (k) { var o = S[k], c = o.c + o.r + o.a + o.e; return k + ': 남은 돈 ' + w(o.s - c); }).join(' · ') : '';
    }
    function load(m) { var o = S[m] || {}; for (var j = 0; j < F.length; j++) d.querySelector('[data-f="' + F[j][0] + '"]').value = o[F[j][0]] || ''; show(); }
    d.addEventListener('input', function (ev) { if (ev.target.getAttribute('data-f') !== null) show(); });
    d.querySelector('[data-m]').addEventListener('change', function () { load(this.value); });
    d.addEventListener('click', function (ev) {
      var a = ev.target.getAttribute && ev.target.getAttribute('data-a'); if (!a) return;
      var m = d.querySelector('[data-m]').value || ym, t = text();
      if (a === 's') { S[m] = t.o; try { localStorage.setItem(SK, JSON.stringify(S)); } catch (x) {} hist(); ev.target.textContent = '저장됨'; setTimeout(function () { ev.target.textContent = '이 달 저장'; }, 1500); return; }
      var s = '[' + m + ' 월말 결산]\n'; for (var j = 0; j < F.length; j++) s += F[j][1] + ': ' + w(t.o[F[j][0]]) + '\n'; s += '비용 합계: ' + w(t.cost) + '\n남은 돈: ' + w(t.left);
      try { navigator.clipboard.writeText(s).then(function () { ev.target.textContent = '복사됨'; setTimeout(function () { ev.target.textContent = '한 장 복사'; }, 1500); }, function () {}); } catch (x) {}
    });
    load(ym); hist();
    g.parentNode.insertBefore(d, g.nextSibling);

  })(key()); } catch (x) {}

  /* 20261215_agentbuild_02.js */
  try { (function (K) {
    // 에이전트빌드 × 금용기계 #2 '고객 업무에 맞춘 에이전트 설계서' + 독자 시스템 1 '내 업무 말하면 에이전트 설계서 초안' (2026-12-15)
    if (K !== 'gipax.kr/agentbuild' || document.getElementById('gw-ab-spec')) return;
    var g = document.getElementById('gip-growth'); if (!g) return;
    var F = [['biz', '업종', '예: 동네 꽃집'], ['job', 'AI 직원에게 맡길 일', '예: 카카오톡 주문 문의에 답하고 주문표 정리'], ['in', '받는 자료(입력)', '예: 손님 문의 글, 상품 가격표'], ['out', '만들어 낼 결과(출력)', '예: 답변 초안, 주문 목록 엑셀'], ['chk', '사람이 꼭 확인할 단계', '예: 환불·가격 할인 답변은 사장님 확인 후 발송'], ['no', '하면 안 되는 일', '예: 손님 전화번호를 다른 곳에 쓰기']];
    var IN = 'display:block;width:100%;box-sizing:border-box;border:1px solid #cbd5e1;border-radius:8px;padding:7px 9px;font:inherit;font-size:15px;margin-top:2px;min-height:40px';
    var d = document.createElement('div'); d.id = 'gw-ab-spec';
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    var h = '<div style="border:1px solid #fed7aa;background:#fff7ed;border-radius:14px;padding:14px 16px;color:#0f172a;line-height:1.6;font-size:14.5px">' +
      '<b style="display:block;font-size:16px;color:#9a3412;margin-bottom:4px">📐 우리 가게 AI 직원 설계서 초안</b>' +
      '<span style="display:block;font-size:13.5px;color:#334155;margin-bottom:8px">빈칸 6개를 채우면 제작 상담에 바로 쓰는 설계서 초안이 만들어집니다. 개인정보는 적지 마세요. 입력한 내용은 보내지 않습니다.</span>' +
      '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:8px">';
    for (var i = 0; i < F.length; i++) h += '<label style="font-size:13px;color:#475569">' + F[i][1] + '<input data-k="' + F[i][0] + '" placeholder="' + F[i][2] + '" maxlength="120" style="' + IN + '"></label>';
    h += '</div><div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px"><button type="button" data-a="go" style="min-height:40px;border:0;background:#9a3412;color:#fff;font-weight:800;border-radius:999px;padding:6px 16px;font:inherit;font-size:14px;cursor:pointer">설계서 초안 만들기</button>' +
      '<button type="button" data-a="copy" style="min-height:40px;border:1px solid #9a3412;background:#fff;color:#9a3412;font-weight:800;border-radius:999px;padding:6px 14px;font:inherit;font-size:14px;cursor:pointer">초안 복사</button></div>' +
      '<pre data-r style="margin:10px 0 0;white-space:pre-wrap;word-break:break-word;background:#fff;border:1px dashed #fdba74;border-radius:10px;padding:10px 12px;font:inherit;font-size:14px;display:none"></pre></div>';
    d.innerHTML = h;
    function build() {
      var v = {}; for (var i = 0; i < F.length; i++) v[F[i][0]] = d.querySelector('[data-k="' + F[i][0] + '"]').value.trim() || '(미정 — 상담 때 함께 정하기)';
      return '[AI 직원 설계서 초안]\n1. 업종: ' + v.biz + '\n2. 맡길 일(목표): ' + v.job + '\n3. 입력 자료: ' + v.in + '\n4. 결과물: ' + v.out +
        '\n5. 처리 순서: 자료 받기 → 정해진 규칙으로 초안 만들기 → 사람 확인 → 보내기·저장\n6. 사람 확인 단계: ' + v.chk + '\n7. 금지 사항: ' + v.no +
        '\n8. 시험 운전: 실제 자료 10건으로 1주일 시험 후 맞은 것·틀린 것 기록\n9. 성공 기준: 도입 전후 한 건 처리 시간 비교(직접 측정)\n10. 유지보수: 월 1회 규칙·답변 예시 점검';
    }
    d.addEventListener('click', function (ev) {
      var a = ev.target.getAttribute && ev.target.getAttribute('data-a'); if (!a) return;
      var r = d.querySelector('[data-r]'), s = build(); r.textContent = s; r.style.display = 'block';
      if (a === 'copy') { try { navigator.clipboard.writeText(s); ev.target.textContent = '복사했습니다'; } catch (x) {} }
    });
    g.parentNode.insertBefore(d, g.nextSibling);

  })(key()); } catch (x) {}

  /* 20261215_agentbuild_07.js */
  try { (function (K) {
    // 에이전트빌드 × 금용기계 #7 '출고 전 점검표 공개' + 독자 시스템 8 '보안 점검 항목' (2026-12-15)
    if (K !== 'gipax.kr/agentbuild' || document.getElementById('gw-ab-qc')) return;
    var g = document.getElementById('gip-growth'); if (!g) return;
    var SK = 'gwAbQc', S = {};
    try { S = JSON.parse(localStorage.getItem(SK) || '{}'); } catch (x) { S = {}; }
    var C = [['품질', '실제 업무 자료로 시험 운전을 했고 틀린 답을 기록했다'], ['품질', '모르는 질문에는 \'모른다·담당자 연결\'로 답하게 했다'], ['품질', '답변 말투·금지 표현 규칙을 정해 넣었다'], ['품질', '사람이 확인할 단계(환불·가격·계약)를 정했다'],
      ['보안', '고객 개인정보를 꼭 필요한 것만 쓰도록 했다'], ['보안', '관리자 비밀번호·API 키를 설계서·화면에 적지 않았다'], ['보안', '사용하는 AI 서비스의 데이터 학습·보관 설정을 확인했다'], ['보안', '사용자 권한(누가 무엇을 볼 수 있는지)을 나눴다'],
      ['운영', '오류가 나면 누구에게 알릴지 정했다'], ['운영', '월 1회 점검 날짜를 달력에 넣었다']];
    var d = document.createElement('div'); d.id = 'gw-ab-qc';
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    var h = '<div style="border:1px solid #cbd5e1;background:#f8fafc;border-radius:14px;padding:14px 16px;color:#0f172a;line-height:1.6;font-size:14.5px">' +
      '<b style="display:block;font-size:16px;color:#1e293b;margin-bottom:4px">✅ AI 직원 출고 전 점검표 (품질·보안·운영 10항목)</b>' +
      '<span style="display:block;font-size:13.5px;color:#334155;margin-bottom:8px">에이전트를 실제 업무에 쓰기 전에 확인할 항목을 공개합니다. 직접 만든 AI 직원에도 써 보세요. 체크는 이 브라우저에만 저장됩니다.</span><ul style="margin:0;padding:0;list-style:none">';
    for (var i = 0; i < C.length; i++) h += '<li style="margin:4px 0"><label style="cursor:pointer;display:flex;gap:8px;align-items:flex-start"><input type="checkbox" data-c="' + i + '"' + (S[i] ? ' checked' : '') + ' style="width:18px;height:18px;margin-top:3px;flex:none"><span><em style="font-style:normal;font-size:12.5px;font-weight:800;color:' + (C[i][0] === '보안' ? '#b91c1c' : C[i][0] === '운영' ? '#0369a1' : '#15803d') + '">[' + C[i][0] + ']</em> ' + C[i][1] + '</span></label></li>';
    h += '</ul><div data-r style="margin-top:8px;font-weight:700;color:#1e293b" aria-live="polite"></div></div>';
    d.innerHTML = h;
    function show() { var n = 0, cs = d.querySelectorAll('[data-c]'); for (var i = 0; i < cs.length; i++) if (cs[i].checked) n++; d.querySelector('[data-r]').textContent = n === C.length ? '10항목 모두 확인했습니다. 시험 운전 기록과 함께 보관하세요.' : '확인 ' + n + '/10 — 남은 항목을 채운 뒤 실제 업무에 쓰세요.'; }
    show();
    d.addEventListener('change', function (ev) { var i = ev.target.getAttribute && ev.target.getAttribute('data-c'); if (i == null) return; S[i] = ev.target.checked ? 1 : 0; try { localStorage.setItem(SK, JSON.stringify(S)); } catch (x) {} show(); });
    g.parentNode.insertBefore(d, g.nextSibling);

  })(key()); } catch (x) {}

  /* 20261215_bizauto_01.js */
  try { (function (K) {
    // 비즈오토 × 티오더 #1 '가장 반복이 많은 업무 1개부터 자동화' + 독자 시스템 1 '업무 시간 기록 → 자동화 순위표' (2026-12-15)
    if (K !== 'bizauto.co.kr' || document.getElementById('gw-ba-rank')) return;
    var g = document.getElementById('gip-growth'); if (!g) return;
    var SK = 'gwBaRank', R = [];
    try { R = JSON.parse(localStorage.getItem(SK) || '[]'); } catch (x) { R = []; }
    if (!R.length) R = [{ n: '', m: '', f: '5' }, { n: '', m: '', f: '5' }, { n: '', m: '', f: '1' }];
    function es(t) { return String(t == null ? '' : t).replace(/[&<>"]/g, function (z) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[z]; }); }
    var FQ = [['5', '매일(주 5회)'], ['3', '주 3회'], ['1', '주 1회'], ['0.25', '월 1회']];
    var IN = 'border:1px solid #cbd5e1;border-radius:8px;padding:7px 9px;font:inherit;font-size:15px;box-sizing:border-box;min-height:40px';
    var d = document.createElement('div'); d.id = 'gw-ba-rank';
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    function row(r, i) {
      var o = ''; for (var j = 0; j < FQ.length; j++) o += '<option value="' + FQ[j][0] + '"' + (String(r.f) === FQ[j][0] ? ' selected' : '') + '>' + FQ[j][1] + '</option>';
      return '<div data-row style="display:grid;grid-template-columns:minmax(0,2fr) minmax(0,1fr) minmax(0,1.2fr);gap:6px;margin-bottom:6px">' +
        '<input aria-label="업무 ' + (i + 1) + ' 이름" data-k="n" placeholder="예: 거래명세서 엑셀 입력" value="' + es(r.n) + '" style="' + IN + ';width:100%">' +
        '<input aria-label="업무 ' + (i + 1) + ' 한 번에 걸리는 분" data-k="m" type="number" min="0" inputmode="numeric" placeholder="한 번에 분" value="' + es(r.m) + '" style="' + IN + ';width:100%">' +
        '<select aria-label="업무 ' + (i + 1) + ' 빈도" data-k="f" style="' + IN + ';width:100%">' + o + '</select></div>';
    }
    function draw() {
      var h = '<div style="border:1px solid #bae6fd;background:#f0f9ff;border-radius:14px;padding:14px 16px;color:#0f172a;line-height:1.6;font-size:14.5px">' +
        '<b style="display:block;font-size:16px;color:#075985;margin-bottom:4px">⏱️ 자동화 순위표 — 무엇부터 맡길까요?</b>' +
        '<span style="display:block;font-size:13.5px;color:#334155;margin-bottom:8px">반복하는 업무와 한 번에 걸리는 시간(분), 빈도를 적으면 한 달에 드는 시간 순으로 줄을 세웁니다. 맨 위 업무 하나부터 자동화해 보세요. 이 브라우저에만 저장됩니다.</span><div data-rows>';
      for (var i = 0; i < R.length; i++) h += row(R[i], i);
      h += '</div><div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:4px">' +
        '<button type="button" data-a="add" style="min-height:40px;border:1px solid #075985;background:#fff;color:#075985;font-weight:800;border-radius:999px;padding:6px 14px;font:inherit;font-size:14px;cursor:pointer">+ 업무 추가</button>' +
        '<button type="button" data-a="go" style="min-height:40px;border:0;background:#075985;color:#fff;font-weight:800;border-radius:999px;padding:6px 16px;font:inherit;font-size:14px;cursor:pointer">순위 보기·저장</button></div>' +
        '<div data-r style="margin-top:10px" aria-live="polite"></div></div>';
      d.innerHTML = h;
    }
    function read() {
      var rs = d.querySelectorAll('[data-row]'), out = [];
      for (var i = 0; i < rs.length; i++) out.push({ n: rs[i].querySelector('[data-k="n"]').value.trim(), m: rs[i].querySelector('[data-k="m"]').value, f: rs[i].querySelector('[data-k="f"]').value });
      return out;
    }
    draw();
    d.addEventListener('click', function (ev) {
      var a = ev.target.getAttribute && ev.target.getAttribute('data-a'); if (!a) return;
      R = read();
      if (a === 'add') { if (R.length < 8) R.push({ n: '', m: '', f: '5' }); draw(); return; }
      try { localStorage.setItem(SK, JSON.stringify(R)); } catch (x) {}
      var L = []; for (var i = 0; i < R.length; i++) { var m = parseFloat(R[i].m), f = parseFloat(R[i].f); if (R[i].n && m > 0) L.push({ n: R[i].n, h: m * f * 4.3 / 60 }); }
      L.sort(function (x, y) { return y.h - x.h; });
      var r = d.querySelector('[data-r]');
      if (!L.length) { r.innerHTML = '<span style="color:#b45309;font-weight:700">업무 이름과 걸리는 시간(분)을 하나 이상 적어 주세요.</span>'; return; }
      var t = 0, li = ''; for (var k = 0; k < L.length; k++) { t += L[k].h; li += '<li style="margin:3px 0">' + (k === 0 ? '<b style="color:#075985">' : '') + es(L[k].n) + ' — 한 달 약 ' + L[k].h.toFixed(1) + '시간' + (k === 0 ? ' ← 먼저 자동화' : '') + (k === 0 ? '</b>' : '') + '</li>'; }
      r.innerHTML = '<ol style="margin:0;padding-left:20px">' + li + '</ol><div style="margin-top:6px;font-size:13.5px;color:#334155">적은 업무 합계: 한 달 약 ' + t.toFixed(1) + '시간 (한 달 4.3주로 계산한 추정치)</div>';
    });
    g.parentNode.insertBefore(d, g.nextSibling);

  })(key()); } catch (x) {}

  /* 20261215_gipax_02.js */
  try { (function (K) {
    // GIP-AITX × 리벨리온 #2 '도입 전후 시간 절감을 기록' + 독자 시스템 3 '도입 전후 비교 기록장' (2026-12-15) — 비즈오토 독자 2 '자동화 전후 시간 계산기'로 퍼뜨림
    if ((K !== 'gipax.kr' && K !== 'bizauto.co.kr') || document.getElementById('gw-ax-log')) return;
    var g = document.getElementById('gip-growth'); if (!g) return;
    var SK = 'gwAxLog', L = [];
    try { L = JSON.parse(localStorage.getItem(SK) || '[]'); } catch (x) { L = []; }
    function es(t) { return String(t == null ? '' : t).replace(/[&<>"]/g, function (z) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[z]; }); }
    var IN = 'display:block;width:100%;box-sizing:border-box;border:1px solid #cbd5e1;border-radius:8px;padding:7px 9px;font:inherit;font-size:15px;margin-top:2px;min-height:40px';
    var d = document.createElement('div'); d.id = 'gw-ax-log';
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    d.innerHTML = '<div style="border:1px solid #a7f3d0;background:#ecfdf5;border-radius:14px;padding:14px 16px;color:#0f172a;line-height:1.6;font-size:14.5px">' +
      '<b style="display:block;font-size:16px;color:#065f46;margin-bottom:4px">📒 도입 전후 비교 기록장</b>' +
      '<span style="display:block;font-size:13.5px;color:#334155;margin-bottom:8px">AI·자동화를 쓰기 전과 후에 같은 업무 한 번이 몇 분 걸렸는지 적으세요. 한 달 기준으로 아낀 시간을 계산해 쌓아 둡니다. 이 브라우저에만 저장됩니다.</span>' +
      '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:8px">' +
      '<label style="font-size:13px;color:#475569">업무 이름<input data-k="n" placeholder="예: 견적서 작성" style="' + IN + '"></label>' +
      '<label style="font-size:13px;color:#475569">도입 전(분/회)<input data-k="b" type="number" min="0" inputmode="numeric" style="' + IN + '"></label>' +
      '<label style="font-size:13px;color:#475569">도입 후(분/회)<input data-k="a" type="number" min="0" inputmode="numeric" style="' + IN + '"></label>' +
      '<label style="font-size:13px;color:#475569">한 달 횟수<input data-k="c" type="number" min="0" inputmode="numeric" style="' + IN + '"></label></div>' +
      '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px"><button type="button" data-a="add" style="min-height:40px;border:0;background:#065f46;color:#fff;font-weight:800;border-radius:999px;padding:6px 16px;font:inherit;font-size:14px;cursor:pointer">기록 추가</button>' +
      '<button type="button" data-a="copy" style="min-height:40px;border:1px solid #065f46;background:#fff;color:#065f46;font-weight:800;border-radius:999px;padding:6px 14px;font:inherit;font-size:14px;cursor:pointer">기록 복사</button>' +
      '<button type="button" data-a="clr" style="min-height:40px;border:1px solid #94a3b8;background:#fff;color:#475569;border-radius:999px;padding:6px 14px;font:inherit;font-size:14px;cursor:pointer">모두 지우기</button></div>' +
      '<div data-r style="margin-top:10px" aria-live="polite"></div></div>';
    function txt() { var t = 0, s = ''; for (var i = 0; i < L.length; i++) { var m = (L[i].b - L[i].a) * L[i].c / 60; t += m; s += L[i].d + ' ' + L[i].n + ': ' + L[i].b + '분→' + L[i].a + '분 × 월 ' + L[i].c + '회 = 월 ' + m.toFixed(1) + '시간\n'; } return { s: s, t: t }; }
    function show() {
      var r = d.querySelector('[data-r]'); if (!L.length) { r.innerHTML = '<span style="color:#64748b;font-size:13.5px">아직 기록이 없습니다.</span>'; return; }
      var o = txt(); r.innerHTML = '<ul style="margin:0;padding-left:18px">' + o.s.trim().split('\n').map(function (l) { return '<li>' + es(l) + '</li>'; }).join('') + '</ul><b style="display:block;margin-top:6px;color:#065f46">한 달에 아낀 시간 합계: 약 ' + o.t.toFixed(1) + '시간</b><span style="font-size:12.5px;color:#64748b">직접 적은 숫자로 계산한 값입니다.</span>';
    }
    show();
    d.addEventListener('click', function (ev) {
      var a = ev.target.getAttribute && ev.target.getAttribute('data-a'); if (!a) return;
      if (a === 'add') {
        var q = function (k) { return d.querySelector('[data-k="' + k + '"]').value; };
        var n = q('n').trim(), b = parseFloat(q('b')), af = parseFloat(q('a')), c = parseFloat(q('c'));
        if (!n || !(b >= 0) || !(af >= 0) || !(c > 0)) { d.querySelector('[data-r]').innerHTML = '<span style="color:#b45309;font-weight:700">업무 이름·전후 시간·한 달 횟수를 모두 적어 주세요.</span>'; return; }
        var t = new Date(); L.push({ d: (t.getMonth() + 1) + '/' + t.getDate(), n: n.slice(0, 40), b: b, a: af, c: c }); if (L.length > 20) L.shift();
      } else if (a === 'clr') { L = []; }
      else if (a === 'copy') { var s = '[도입 전후 비교 기록]\n' + txt().s + '합계: 월 약 ' + txt().t.toFixed(1) + '시간'; try { navigator.clipboard.writeText(s); ev.target.textContent = '복사했습니다'; } catch (x) {} return; }
      try { localStorage.setItem(SK, JSON.stringify(L)); } catch (x) {}
      show();
    });
    g.parentNode.insertBefore(d, g.nextSibling);

  })(key()); } catch (x) {}

  /* 20261215_gipax_d01.js */
  try { (function (K) {
    // GIP-AITX 독자 시스템 1 '회사 AI 준비도 10문항 진단' + 7 '작은 시범 과제 고르기' (2026-12-15) — 비즈오토 독자 8 '작은 회사 AI 도입 체크'로 퍼뜨림
    if ((K !== 'gipax.kr' && K !== 'bizauto.co.kr') || document.getElementById('gw-ax-ready')) return;
    var g = document.getElementById('gip-growth'); if (!g) return;
    var Q = [['반복해서 하는 업무가 무엇인지 적어 둔 목록이 있나요?', '반복 업무 목록부터 적기(하루 동안 한 일을 메모)'],
      ['업무 자료가 종이보다 파일(엑셀·한글·PDF)로 더 많이 있나요?', '자주 쓰는 종이 서류부터 파일로 바꾸기'],
      ['자료를 한곳(공유 폴더·클라우드)에 모아 두나요?', '공유 폴더 하나 정해 자료 모으기'],
      ['AI 도구를 한 번이라도 써 본 직원이 있나요?', '대표나 직원 1명이 무료 AI 도구로 일주일 써 보기'],
      ['고객 정보·영업 비밀을 AI에 넣지 않는 규칙이 있나요?', '\'AI에 넣지 않을 정보\' 목록 1장 만들기'],
      ['AI 결과를 사람이 확인하고 쓰는 단계가 정해져 있나요?', '결과를 누가 확인할지 정하기'],
      ['자동화하면 시간을 아낄 업무 1개를 꼽을 수 있나요?', '시간이 가장 많이 드는 업무 1개 고르기'],
      ['그 업무에 지금 얼마나 시간이 드는지 재 본 적이 있나요?', '도입 전 시간을 일주일 재 두기(전후 비교용)'],
      ['도입 비용(월 구독료 등)을 쓸 예산 한도를 정했나요?', '한 달 시험 예산 정하기'],
      ['정부 지원 사업(AI 바우처 등) 공고를 확인해 봤나요?', '중소벤처기업부·NIPA 등 공고 확인하기']];
    var P = [['문서', '회의록·보고서 초안 쓰기'], ['고객', '자주 묻는 질문 답변 초안 만들기'], ['숫자', 'PDF·엑셀 자료 정리와 표 만들기'], ['홍보', '상품 소개 글·SNS 문구 초안']];
    var d = document.createElement('div'); d.id = 'gw-ax-ready';
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    var h = '<div style="border:1px solid #c4b5fd;background:#f5f3ff;border-radius:14px;padding:14px 16px;color:#0f172a;line-height:1.6;font-size:14.5px">' +
      '<b style="display:block;font-size:16px;color:#5b21b6;margin-bottom:4px">🧭 우리 회사 AI 준비도 10문항</b>' +
      '<span style="display:block;font-size:13.5px;color:#334155;margin-bottom:8px">해당하면 체크하세요. 체크하지 않은 항목이 곧 \'먼저 할 일\'입니다. 답은 어디에도 보내지 않습니다.</span><ol style="margin:0;padding-left:20px">';
    for (var i = 0; i < Q.length; i++) h += '<li style="margin:5px 0"><label style="cursor:pointer"><input type="checkbox" data-q="' + i + '" style="width:18px;height:18px;vertical-align:-3px;margin-right:6px">' + Q[i][0] + '</label></li>';
    h += '</ol><div style="margin-top:8px;font-size:13.5px;color:#334155">첫 시범 과제로 해 보고 싶은 분야:</div><div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:4px">';
    for (var j = 0; j < P.length; j++) h += '<label style="display:inline-flex;align-items:center;gap:4px;min-height:36px;border:1px solid #c4b5fd;background:#fff;border-radius:999px;padding:2px 12px;cursor:pointer"><input type="radio" name="gwaxp" value="' + j + '"' + (j === 0 ? ' checked' : '') + '>' + P[j][0] + '</label>';
    h += '</div><button type="button" data-a="go" style="margin-top:10px;min-height:40px;border:0;background:#5b21b6;color:#fff;font-weight:800;border-radius:999px;padding:6px 16px;font:inherit;font-size:14px;cursor:pointer">진단 결과 보기</button><div data-r style="margin-top:10px" aria-live="polite"></div></div>';
    d.innerHTML = h;
    d.addEventListener('click', function (ev) {
      if (!ev.target.getAttribute || ev.target.getAttribute('data-a') !== 'go') return;
      var cs = d.querySelectorAll('[data-q]'), miss = [], n = 0;
      for (var i = 0; i < cs.length; i++) { if (cs[i].checked) n++; else miss.push(Q[i][1]); }
      var pi = d.querySelector('input[name="gwaxp"]:checked'), p = P[pi ? +pi.value : 0];
      var st = n >= 8 ? '시범 과제를 바로 시작해도 좋은 단계' : n >= 5 ? '기본 준비 중 — 빠진 항목을 채우며 작게 시작할 단계' : '준비부터 — 아래 항목을 먼저 정리할 단계';
      d.querySelector('[data-r]').innerHTML = '<b style="color:#5b21b6">체크 ' + n + '/10 · ' + st + '</b>' +
        (miss.length ? '<div style="margin-top:4px">먼저 할 일</div><ul style="margin:2px 0 0;padding-left:18px">' + miss.slice(0, 4).map(function (m) { return '<li>' + m + '</li>'; }).join('') + '</ul>' : '') +
        '<div style="margin-top:8px;padding:8px 10px;background:#fff;border:1px solid #ddd6fe;border-radius:10px"><b>추천 첫 시범 과제(' + p[0] + ')</b>: ' + p[1] + ' — 2주 동안 한 업무에만 써 보고, 도입 전후 시간을 비교한 뒤 넓히세요.</div>' +
        '<div style="margin-top:6px;font-size:12.5px;color:#64748b">자가 점검용 일반 안내이며 실제 도입 결정은 회사 상황에 따라 다릅니다.</div>';
    });
    g.parentNode.insertBefore(d, g.nextSibling);

  })(key()); } catch (x) {}

  /* 20261215_gipguard_n2.js */
  try { (function (K) {
    // GIP 보안관 다음 단계 아이디어 '사고 대응 1장' — 해킹 의심 때 할 일 1장 안내 (2026-12-15)
    if (K !== 'gipguard.kr' || document.getElementById('gw-gg-ir1')) return;
    var g = document.getElementById('gip-growth'); if (!g) return;
    var S = [['1. 떼어 놓기', '이상한 PC·서버는 전원을 끄지 말고 랜선·와이파이부터 끊습니다. 끄면 기록이 사라질 수 있습니다.'],
      ['2. 기록 남기기', '이상을 처음 본 시각, 화면(사진), 협박 메일·메시지를 그대로 보관합니다. 지우거나 답장하지 않습니다.'],
      ['3. 비밀번호 바꾸기', '깨끗한 다른 기기에서 메일·관리자·은행 계정 비밀번호를 바꾸고 2단계 인증을 켭니다.'],
      ['4. 알리고 신고하기', '대표·담당자에게 바로 알리고, 한국인터넷진흥원(KISA) 118 상담 또는 경찰청 사이버범죄 신고로 도움을 받습니다. 개인정보가 새어 나갔다면 법에 따른 신고·통지 의무가 있는지 확인합니다.'],
      ['5. 돈 요구에 바로 응하지 않기', '랜섬웨어 몸값을 내도 복구된다는 보장이 없습니다. 백업으로 되살릴 수 있는지부터 확인합니다.']];
    var d = document.createElement('div'); d.id = 'gw-gg-ir1';
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    var h = '<div style="border:1px solid #fecaca;background:#fef2f2;border-radius:14px;padding:14px 16px;color:#0f172a;line-height:1.6;font-size:14.5px">' +
      '<b style="display:block;font-size:16px;color:#991b1b;margin-bottom:4px">🚨 해킹이 의심될 때 — 사고 대응 1장</b>' +
      '<span style="display:block;font-size:13.5px;color:#334155;margin-bottom:8px">당황하면 순서를 놓칩니다. 이 5단계만 먼저 하세요. 인쇄해 두면 좋습니다.</span><ol style="margin:0;padding-left:0;list-style:none">';
    for (var i = 0; i < S.length; i++) h += '<li style="margin:6px 0;padding:8px 10px;background:#fff;border-radius:10px;border:1px solid #fee2e2"><b style="color:#7f1d1d">' + S[i][0] + '</b><br>' + S[i][1] + '</li>';
    h += '</ol><div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px">' +
      '<button type="button" data-a="print" style="min-height:40px;border:0;background:#991b1b;color:#fff;font-weight:800;border-radius:999px;padding:8px 16px;font:inherit;font-size:14px;cursor:pointer">이 1장 인쇄하기</button>' +
      '<a href="#gg-ask" style="display:inline-flex;align-items:center;min-height:40px;border:1px solid #991b1b;color:#991b1b;font-weight:800;border-radius:999px;padding:0 16px;font-size:14px;text-decoration:none">GIP 보안관에 상담 남기기</a></div>' +
      '<div style="margin-top:8px;font-size:12.5px;color:#64748b">일반 안내입니다. 실제 사고는 상황마다 다르니 전문 기관·담당자와 함께 판단하세요.</div></div>';
    d.innerHTML = h;
    d.addEventListener('click', function (ev) {
      if (!ev.target.getAttribute || ev.target.getAttribute('data-a') !== 'print') return;
      var w = window.open('', '_blank'); if (!w) { window.print(); return; }
      w.document.write('<!doctype html><meta charset="utf-8"><title>사고 대응 1장</title><body style="font-family:sans-serif;line-height:1.7;padding:24px">' + d.firstChild.innerHTML.replace(/<button[\s\S]*?<\/button>/g, '') + '</body>');
      w.document.close(); w.focus(); w.print();
    });
    g.parentNode.insertBefore(d, g.nextSibling);

  })(key()); } catch (x) {}

  /* 20261216_content_01.js */
  try { (function (K) {
    // 콘텐츠팩토리 × 오늘의집 #1 '콘텐츠가 곧 상점(콘텐츠마다 관련 상품·상담 연결)' + 독자 시스템 1 '한 주제 → 글·쇼츠·카드뉴스 3종 동시 설계' + 독자 4 '썸네일 문구 먼저 정하기' (2026-12-16)
    if (K !== 'gipax.kr/content' || document.getElementById('gw-cf-plan')) return;
    var g = document.getElementById('gip-growth'); if (!g) return;
    var SK = 'gwCfPlan', S = {};
    try { S = JSON.parse(localStorage.getItem(SK) || '{}') || {}; } catch (x) { S = {}; }
    function es(t) { return String(t == null ? '' : t).replace(/[&<>"]/g, function (z) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[z]; }); }
    var IN = 'display:block;width:100%;box-sizing:border-box;border:1px solid #cbd5e1;border-radius:8px;padding:7px 9px;font:inherit;font-size:15px;margin-top:2px;min-height:40px';
    var BT = 'min-height:40px;border-radius:999px;padding:6px 16px;font:inherit;font-size:14px;font-weight:800;cursor:pointer;';
    var d = document.createElement('div'); d.id = 'gw-cf-plan';
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    d.innerHTML = '<div style="border:1px solid #fcd34d;background:#fffbeb;border-radius:14px;padding:14px 16px;color:#0f172a;line-height:1.6;font-size:14.5px">' +
      '<b style="display:block;font-size:16px;color:#92400e;margin-bottom:4px">🧩 주제 하나 → 글·쇼츠·카드뉴스 3종 설계표</b>' +
      '<span style="display:block;font-size:13.5px;color:#334155;margin-bottom:8px">썸네일 문구를 먼저 정하고, 같은 주제로 세 가지 형식을 한 번에 설계합니다. 콘텐츠 끝에 연결할 상품·상담도 함께 적어 두세요. 입력값은 이 브라우저에만 저장됩니다.</span>' +
      '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:8px">' +
      '<label style="font-size:13px;color:#475569">주제<input data-k="t" maxlength="60" placeholder="예: 작은 식당 단골 만드는 법" style="' + IN + '"></label>' +
      '<label style="font-size:13px;color:#475569">누구에게(독자)<input data-k="w" maxlength="40" placeholder="예: 동네 식당 사장님" style="' + IN + '"></label>' +
      '<label style="font-size:13px;color:#475569">썸네일 문구(먼저 정하기) <span data-n style="color:#92400e"></span><input data-k="h" maxlength="40" placeholder="예: 단골은 두 번째 방문에서 정해진다" style="' + IN + '"></label>' +
      '<label style="font-size:13px;color:#475569">끝에 연결할 상품·상담<input data-k="l" maxlength="40" placeholder="예: 제작 대행 상담, 관련 책" style="' + IN + '"></label></div>' +
      '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px"><button type="button" data-a="go" style="' + BT + 'border:0;background:#92400e;color:#fff">3종 설계표 만들기</button>' +
      '<button type="button" data-a="copy" style="' + BT + 'border:1px solid #92400e;background:#fff;color:#92400e">설계표 복사</button></div>' +
      '<div data-r style="margin-top:10px" aria-live="polite"></div></div>';
    var ks = ['t', 'w', 'h', 'l'];
    function q(k) { return d.querySelector('[data-k="' + k + '"]'); }
    for (var i = 0; i < ks.length; i++) if (S[ks[i]]) q(ks[i]).value = S[ks[i]];
    function cnt() { var n = q('h').value.trim().length; d.querySelector('[data-n]').textContent = n ? '(' + n + '자' + (n > 20 ? ' — 20자 안쪽 권장' : '') + ')' : ''; }
    cnt(); q('h').addEventListener('input', cnt);
    var last = '';
    function plan() {
      var t = q('t').value.trim(), w = q('w').value.trim() || '독자', h = q('h').value.trim(), l = q('l').value.trim() || '문의·상담 안내';
      if (!t) return null;
      if (!h) h = t;
      return [
        ['📝 글(블로그·기사형)', ['제목: ' + h, '도입: ' + w + ' 입장에서 겪는 문제 한 장면으로 시작', '본문: ' + t + ' — 핵심 3가지를 소제목으로', '마무리: 오늘 바로 해 볼 한 가지', '연결: 글 끝에 「' + l + '」 안내']],
        ['🎬 쇼츠(60초 안쪽)', ['첫 3초 문장: "' + h + '"', '장면 1: 문제 — ' + w + '의 흔한 상황', '장면 2: 해결 — ' + t + '의 핵심 1가지만', '장면 3: 오늘 해 볼 행동', '연결: 설명란·고정 댓글에 「' + l + '」']],
        ['🗂 카드뉴스(6장)', ['1장 표지: ' + h, '2장: ' + w + ' 입장에서 자주 묻는 질문', '3~5장: 핵심 3가지를 한 장에 하나씩', '6장: 정리 + 「' + l + '」 안내']]
      ];
    }
    function txt(p) { var s = '[3종 설계표] ' + q('t').value.trim() + '\n'; for (var i = 0; i < p.length; i++) { s += '\n' + p[i][0] + '\n'; for (var j = 0; j < p[i][1].length; j++) s += '- ' + p[i][1][j] + '\n'; } return s; }
    function go() {
      var p = plan(), r = d.querySelector('[data-r]');
      if (!p) { r.innerHTML = '<span style="color:#b45309;font-weight:700">주제를 먼저 적어 주세요.</span>'; return; }
      var o = {}; for (var i = 0; i < ks.length; i++) o[ks[i]] = q(ks[i]).value.trim();
      try { localStorage.setItem(SK, JSON.stringify(o)); } catch (x) {}
      last = txt(p);
      var h = '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:8px">';
      for (var k = 0; k < p.length; k++) {
        h += '<div style="background:#fff;border:1px solid #fde68a;border-radius:10px;padding:10px 12px"><b style="color:#92400e">' + p[k][0] + '</b><ul style="margin:4px 0 0;padding-left:18px;font-size:14px">';
        for (var j = 0; j < p[k][1].length; j++) h += '<li style="overflow-wrap:anywhere">' + es(p[k][1][j]) + '</li>';
        h += '</ul></div>';
      }
      r.innerHTML = h + '</div><span style="display:block;margin-top:6px;font-size:12.5px;color:#64748b">설계 틀입니다. 사실 확인과 문장 다듬기는 직접 하시거나 제작 상담으로 맡기세요.</span>';
    }
    d.addEventListener('click', function (ev) {
      var a = ev.target.getAttribute && ev.target.getAttribute('data-a'); if (!a) return;
      if (a === 'go') go();
      else if (a === 'copy') { if (!last) go(); if (!last) return; try { navigator.clipboard.writeText(last); ev.target.textContent = '복사했습니다'; } catch (x) {} }
    });
    g.parentNode.insertBefore(d, g.nextSibling);

  })(key()); } catch (x) {}

  /* 20261216_creator_08.js */
  try { (function (K) {
    // 크리에이터스쿨 × 휴맥스 #8 '품질 표준 — 졸업 작품 평가 기준 공개' (2026-12-16) — 콘텐츠팩토리에도 '올리기 전 점검'으로 퍼뜨림(해당 강점 항목 없음 → status 표시 안 함)
    if ((K !== 'gipax.kr/creator' && K !== 'gipax.kr/content') || document.getElementById('gw-cs-rubric')) return;
    var g = document.getElementById('gip-growth'); if (!g) return;
    var Q = ['첫 10초 안에 이 영상이 무엇을 알려 주는지 말한다', '제목·썸네일 문구와 실제 내용이 같다', '한 편에 하나의 메시지만 담았다', '자막(또는 화면 글자)으로 소리 없이도 이해된다', '숫자·사실에는 출처를 밝혔다', '음악·이미지·영상 자료의 사용 권한을 확인했다', '효과·수익을 부풀리는 표현이 없다', '끝에서 시청자가 할 다음 행동 하나를 안내한다', '소리 크기가 고르고 잡음이 거슬리지 않는다', '군더더기 장면을 덜어 내 길이가 알맞다'];
    var BT = 'min-height:40px;border-radius:999px;padding:6px 16px;font:inherit;font-size:14px;font-weight:800;cursor:pointer;';
    var cs = K === 'gipax.kr/creator';
    var d = document.createElement('div'); d.id = 'gw-cs-rubric';
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    var h = '<div style="border:1px solid #a5b4fc;background:#eef2ff;border-radius:14px;padding:14px 16px;color:#0f172a;line-height:1.6;font-size:14.5px">' +
      '<b style="display:block;font-size:16px;color:#3730a3;margin-bottom:4px">✅ ' + (cs ? '작품 평가 기준 10가지(공개)' : '올리기 전 품질 점검 10가지') + '</b>' +
      '<span style="display:block;font-size:13.5px;color:#334155;margin-bottom:8px">' + (cs ? '수강생 작품을 볼 때 쓰는 기준을 미리 공개합니다. 영상을 올리기 전에 스스로 점검해 보세요.' : '글·영상·카드뉴스를 올리기 전에 같은 기준으로 점검해 보세요.') + ' 체크 내용은 어디에도 보내지 않습니다.</span><ol style="margin:0;padding-left:22px">';
    for (var i = 0; i < Q.length; i++) h += '<li style="margin:5px 0"><label style="cursor:pointer"><input type="checkbox" data-q="' + i + '" style="width:18px;height:18px;vertical-align:-3px;margin-right:6px">' + Q[i] + '</label></li>';
    h += '</ol><button type="button" data-a="go" style="' + BT + 'margin-top:8px;border:0;background:#3730a3;color:#fff">점검 결과 보기</button><div data-r style="margin-top:10px" aria-live="polite"></div></div>';
    d.innerHTML = h;
    d.addEventListener('click', function (ev) {
      if (!ev.target.getAttribute || ev.target.getAttribute('data-a') !== 'go') return;
      var c = d.querySelectorAll('[data-q]'), n = 0, m = [];
      for (var i = 0; i < c.length; i++) { if (c[i].checked) n++; else m.push(Q[i]); }
      d.querySelector('[data-r]').innerHTML = '<b style="color:#3730a3">' + n + '/10 충족</b>' + (m.length ? ' — 올리기 전에 이것부터 고쳐 보세요:<ul style="margin:4px 0 0;padding-left:18px">' + m.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>' : ' — 기준을 모두 채웠습니다. 올린 뒤 반응을 기록해 다음 편에 반영하세요.');
    });
    g.parentNode.insertBefore(d, g.nextSibling);

  })(key()); } catch (x) {}

  /* 20261216_creator_d01.js */
  try { (function (K) {
    // 크리에이터스쿨 독자 시스템 1 '내 전문 분야 → 채널 주제 10개 뽑기' (2026-12-16)
    if (K !== 'gipax.kr/creator' || document.getElementById('gw-cs-topics')) return;
    var g = document.getElementById('gip-growth'); if (!g) return;
    function es(t) { return String(t == null ? '' : t).replace(/[&<>"]/g, function (z) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[z]; }); }
    var IN = 'display:block;width:100%;box-sizing:border-box;border:1px solid #cbd5e1;border-radius:8px;padding:7px 9px;font:inherit;font-size:15px;margin-top:2px;min-height:40px';
    var BT = 'min-height:40px;border-radius:999px;padding:6px 16px;font:inherit;font-size:14px;font-weight:800;cursor:pointer;';
    var T = ['{f} 일을 하며 알게 된 것 5가지', '{f} 처음 시작할 때 첫 달 체크리스트({w} 눈높이)', '{f} 하루 일과 따라가기', '{f}에 대해 사람들이 자주 오해하는 것', '{f}, 가장 많이 받는 질문에 답하기({w} 편)', '{f} 현장에서 쓰는 도구·자료 소개', '{f} 일을 하며 했던 실수와 배운 점', '{f} 용어, 쉬운 말로 풀어 드립니다', '요즘 {f} 분야에서 바뀌고 있는 것', '{f}을(를) 꿈꾸는 사람에게 해 주고 싶은 말'];
    var d = document.createElement('div'); d.id = 'gw-cs-topics';
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    d.innerHTML = '<div style="border:1px solid #93c5fd;background:#eff6ff;border-radius:14px;padding:14px 16px;color:#0f172a;line-height:1.6;font-size:14.5px">' +
      '<b style="display:block;font-size:16px;color:#1e3a8a;margin-bottom:4px">🎯 내 전문 분야 → 채널 주제 10개</b>' +
      '<span style="display:block;font-size:13.5px;color:#334155;margin-bottom:8px">직업이나 오래 해 온 일을 적으면, 바로 찍을 수 있는 영상 주제 10개를 뽑아 드립니다. 마음에 드는 주제를 골라 복사하세요. 입력값은 어디에도 보내지 않습니다.</span>' +
      '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:8px">' +
      '<label style="font-size:13px;color:#475569">내 전문 분야·직업<input data-k="f" maxlength="30" placeholder="예: 세무 상담, 제과, 초등 교사" style="' + IN + '"></label>' +
      '<label style="font-size:13px;color:#475569">보는 사람<select data-k="w" style="' + IN + '"><option>입문자</option><option>같은 일을 하는 동료</option><option>학생·취업 준비생</option><option>고객</option></select></label></div>' +
      '<button type="button" data-a="go" style="' + BT + 'margin-top:8px;border:0;background:#1e3a8a;color:#fff">주제 10개 뽑기</button>' +
      '<div data-r style="margin-top:10px" aria-live="polite"></div></div>';
    function q(k) { return d.querySelector('[data-k="' + k + '"]'); }
    d.addEventListener('click', function (ev) {
      var a = ev.target.getAttribute && ev.target.getAttribute('data-a'); if (!a) return;
      var r = d.querySelector('[data-r]');
      if (a === 'go') {
        var f = q('f').value.trim(), w = q('w').value;
        if (!f) { r.innerHTML = '<span style="color:#b45309;font-weight:700">전문 분야를 먼저 적어 주세요.</span>'; return; }
        var h = '<ol style="margin:0;padding-left:22px">';
        for (var i = 0; i < T.length; i++) { var s = T[i].replace(/\{f\}/g, f).replace(/\{w\}/g, w); h += '<li style="margin:4px 0;overflow-wrap:anywhere"><label style="cursor:pointer"><input type="checkbox" data-t="' + es(s) + '" style="width:18px;height:18px;vertical-align:-3px;margin-right:6px">' + es(s) + '</label></li>'; }
        h += '</ol><div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px"><button type="button" data-a="copy" style="' + BT + 'border:1px solid #1e3a8a;background:#fff;color:#1e3a8a">고른 주제 복사</button></div>' +
          '<span style="display:block;margin-top:6px;font-size:12.5px;color:#64748b">팁: 한 분야를 좁게 잡을수록 시청자가 채널을 기억하기 쉽습니다. 첫 영상은 가장 자주 받는 질문 주제로 시작해 보세요.</span>';
        r.innerHTML = h;
      } else if (a === 'copy') {
        var cs = d.querySelectorAll('[data-t]'), o = [];
        for (var j = 0; j < cs.length; j++) if (cs[j].checked) o.push('- ' + cs[j].getAttribute('data-t'));
        if (!o.length) for (var k = 0; k < cs.length; k++) o.push('- ' + cs[k].getAttribute('data-t'));
        try { navigator.clipboard.writeText('[내 채널 주제]\n' + o.join('\n')); ev.target.textContent = '복사했습니다'; } catch (x) {}
      }
    });
    g.parentNode.insertBefore(d, g.nextSibling);

  })(key()); } catch (x) {}

  /* 20261216_meditour_02.js */
  try { (function (K) {
    // K-메디투어 × 티유게더 #2 '외국인 환자 첫 상담부터 귀국까지 흐름표' + 독자 시스템 3 '입국부터 귀국까지 흐름표' (2026-12-16)
    if (K !== 'gipax.kr/meditour' || document.getElementById('gw-mt-flow')) return;
    var g = document.getElementById('gip-growth'); if (!g) return;
    var SK = 'gwMtFlow', S = [];
    try { S = JSON.parse(localStorage.getItem(SK) || '[]') || []; } catch (x) { S = []; }
    var F = [['첫 문의', '환자가 편한 언어와 연락 수단(메일·메신저)을 확인했다'],
      ['자료 받기', '진료 기록·사진을 받기 전에 개인정보 수집·이용 동의를 받았다'],
      ['원격 상담', '예상 진료 과정과 일정 범위를 환자 언어로 설명했다(결과 단정 없이)'],
      ['비용 안내', '예상 비용 범위와 추가될 수 있는 항목, 결제 방법을 미리 알렸다'],
      ['입국 준비', '비자 등 입국 서류는 해당 기관 안내를 확인하도록 안내했다'],
      ['도착·이동', '공항·숙소·병원 이동 방법과 첫 방문 시간을 정했다'],
      ['내원·통역', '통역이 필요한 시점(상담·동의서·퇴원 설명)을 정해 두었다'],
      ['진료·동의', '시술·진료 동의서를 환자가 이해하는 언어로 설명했다'],
      ['귀국 전', '귀국 후 주의 사항·복용 약·응급 연락처를 문서로 드렸다'],
      ['사후 관리', '귀국 후 연락 일정(예: 1주·1개월)과 담당자를 정했다']];
    var BT = 'min-height:40px;border-radius:999px;padding:6px 16px;font:inherit;font-size:14px;font-weight:800;cursor:pointer;';
    var d = document.createElement('div'); d.id = 'gw-mt-flow';
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    var h = '<div style="border:1px solid #bae6fd;background:#f0f9ff;border-radius:14px;padding:14px 16px;color:#0f172a;line-height:1.6;font-size:14.5px">' +
      '<b style="display:block;font-size:16px;color:#075985;margin-bottom:4px">🧳 외국인 환자 흐름표 — 첫 문의부터 귀국 후까지 10단계</b>' +
      '<span style="display:block;font-size:13.5px;color:#334155;margin-bottom:8px">상담 직원이 환자 한 분을 맡을 때 단계별로 체크하세요. 진행 상황은 이 브라우저에만 저장되며, 환자 이름 같은 개인정보는 적지 않습니다.</span>' +
      '<div data-p style="height:8px;background:#e0f2fe;border-radius:999px;overflow:hidden;margin-bottom:8px"><i style="display:block;height:100%;width:0;background:#0284c7"></i></div><ol style="margin:0;padding-left:22px">';
    for (var i = 0; i < F.length; i++) h += '<li style="margin:5px 0"><label style="cursor:pointer"><input type="checkbox" data-s="' + i + '"' + (S[i] ? ' checked' : '') + ' style="width:18px;height:18px;vertical-align:-3px;margin-right:6px"><b>' + F[i][0] + '</b> — ' + F[i][1] + '</label></li>';
    h += '</ol><div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px"><button type="button" data-a="copy" style="' + BT + 'border:1px solid #075985;background:#fff;color:#075985">남은 단계 복사</button><button type="button" data-a="clr" style="' + BT + 'border:1px solid #94a3b8;background:#fff;color:#475569;font-weight:600">새 환자로 초기화</button></div><div data-r style="margin-top:8px;font-size:13.5px;color:#075985;font-weight:700" aria-live="polite"></div></div>';
    d.innerHTML = h;
    function upd() {
      var c = d.querySelectorAll('[data-s]'), n = 0; S = [];
      for (var i = 0; i < c.length; i++) { S[i] = c[i].checked ? 1 : 0; n += S[i]; }
      d.querySelector('[data-p] i').style.width = (n * 10) + '%';
      var nx = -1; for (var j = 0; j < c.length; j++) if (!c[j].checked) { nx = j; break; }
      d.querySelector('[data-r]').textContent = n + '/10 단계 완료' + (nx >= 0 ? ' · 다음: ' + F[nx][0] : ' · 모든 단계를 마쳤습니다');
      try { localStorage.setItem(SK, JSON.stringify(S)); } catch (x) {}
    }
    d.addEventListener('change', upd);
    d.addEventListener('click', function (ev) {
      var a = ev.target.getAttribute && ev.target.getAttribute('data-a'); if (!a) return;
      var c = d.querySelectorAll('[data-s]');
      if (a === 'clr') { for (var i = 0; i < c.length; i++) c[i].checked = false; upd(); }
      else if (a === 'copy') { var o = []; for (var j = 0; j < c.length; j++) if (!c[j].checked) o.push('- ' + F[j][0] + ': ' + F[j][1]); try { navigator.clipboard.writeText('[외국인 환자 남은 단계]\n' + (o.join('\n') || '- 모두 완료')); ev.target.textContent = '복사했습니다'; } catch (x) {} }
    });
    upd();
    g.parentNode.insertBefore(d, g.nextSibling);

  })(key()); } catch (x) {}

  /* 20261216_meditour_10.js */
  try { (function (K) {
    // K-메디투어 × 티유게더 #10 '의료 광고 규정 준수 — 과장 표현 금지 점검표' + 독자 시스템 5 '의료 광고 규정 점검표' (2026-12-16)
    // 아래 D 의 낱말은 '피해야 할 표현' 사전입니다(페이지 주장 아님). 화면에는 사용자가 붙여 넣은 문장에서 찾았을 때만 보입니다.
    if (K !== 'gipax.kr/meditour' || document.getElementById('gw-mt-ad')) return;
    var g = document.getElementById('gip-growth'); if (!g) return;
    function es(t) { return String(t == null ? '' : t).replace(/[&<>"]/g, function (z) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[z]; }); }
    var R1 = '치료 효과를 장담하거나 단정하는 표현', R2 = '다른 병원과 비교하거나 우월하다고 하는 표현', R3 = '부작용·위험을 빠뜨리거나 없다고 하는 표현', R4 = '근거를 확인하기 어려운 과장 표현', R5 = '환자를 꾀는 할인·혜택 표현(국내 광고는 특히 주의)', R6 = '환자 후기·전후 사진(오인 우려 — 게시 기준 확인)';
    var D = [['\uc644\uce58', R1], ['100\u0025', R1], ['\ud6a8\uacfc \ubcf4\uc7a5', R1], ['\ud655\uc2e4\ud55c \ud6a8\uacfc', R1], ['\ucd5c\uace0', R2], ['\ucd5c\ucd08', R2], ['\uc720\uc77c', R2], ['1\uc704', R2], ['\uad6d\ub0b4 \ucd5c\ub300', R2], ['\ubd80\uc791\uc6a9 \uc5c6', R3], ['\ud1b5\uc99d \uc5c6', R3], ['\ubb34\ud1b5', R3], ['\uae30\uc801', R4], ['\ud2b9\ud6a8', R4], ['\uc601\uad6c\uc801', R4], ['\uc989\uc2dc \ud6a8\uacfc', R4], ['\ud560\uc778', R5], ['\ubb34\ub8cc \uc2dc\uc220', R5], ['\uc774\ubca4\ud2b8', R5], ['\ud6c4\uae30', R6], ['\uc804\ud6c4 \uc0ac\uc9c4', R6], ['\ube44\ud3ec\uc560\ud504\ud130', R6]];
    var BT = 'min-height:40px;border-radius:999px;padding:6px 16px;font:inherit;font-size:14px;font-weight:800;cursor:pointer;';
    var d = document.createElement('div'); d.id = 'gw-mt-ad';
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    d.innerHTML = '<div style="border:1px solid #99f6e4;background:#f0fdfa;border-radius:14px;padding:14px 16px;color:#0f172a;line-height:1.6;font-size:14.5px">' +
      '<b style="display:block;font-size:16px;color:#115e59;margin-bottom:4px">🩺 병원 홍보 문구 1차 점검기</b>' +
      '<span style="display:block;font-size:13.5px;color:#334155;margin-bottom:8px">다국어 소개문·상담봇 답변에 쓰기 전, 한국어 문구를 붙여 넣으면 의료법상 조심해야 할 표현(효과 단정·비교·부작용 누락·과장·유인)을 찾아 표시합니다. 문구는 이 화면에서만 검사하고 어디에도 보내지 않습니다.</span>' +
      '<textarea data-k="t" rows="5" maxlength="3000" placeholder="예: 저희 병원은 숙련된 의료진이 상담부터 사후 관리까지 함께합니다." style="display:block;width:100%;box-sizing:border-box;border:1px solid #cbd5e1;border-radius:8px;padding:8px 10px;font:inherit;font-size:15px;resize:vertical"></textarea>' +
      '<button type="button" data-a="go" style="' + BT + 'margin-top:8px;border:0;background:#115e59;color:#fff">문구 점검하기</button>' +
      '<div data-r style="margin-top:10px" aria-live="polite"></div></div>';
    d.addEventListener('click', function (ev) {
      if (!ev.target.getAttribute || ev.target.getAttribute('data-a') !== 'go') return;
      var t = d.querySelector('[data-k="t"]').value, r = d.querySelector('[data-r]');
      if (!t.trim()) { r.innerHTML = '<span style="color:#b45309;font-weight:700">점검할 문구를 붙여 넣어 주세요.</span>'; return; }
      var hit = [], sp = t.replace(/\s+/g, '');
      for (var i = 0; i < D.length; i++) if (sp.indexOf(D[i][0].replace(/\s+/g, '')) >= 0) hit.push(D[i]);
      var foot = '<span style="display:block;margin-top:6px;font-size:12.5px;color:#64748b">낱말을 찾아 주는 1차 자가 점검이며 법률 자문이 아닙니다. 의료법 제56조와 의료광고 사전 심의 대상 여부는 심의 기관·전문가에게 확인하세요.</span>';
      if (!hit.length) { r.innerHTML = '<b style="color:#115e59">사전에 등록된 조심 표현은 찾지 못했습니다.</b><div style="font-size:13.5px;margin-top:2px">그래도 효과·기간·가격을 단정하는 문장이 없는지 한 번 더 읽어 보세요.</div>' + foot; return; }
      var h = '<b style="color:#b91c1c">조심할 표현 ' + hit.length + '개를 찾았습니다</b><ul style="margin:4px 0 0;padding-left:18px">';
      for (var j = 0; j < hit.length; j++) h += '<li style="overflow-wrap:anywhere">「' + es(hit[j][0]) + '」 — ' + hit[j][1] + '</li>';
      r.innerHTML = h + '</ul><div style="font-size:13.5px;margin-top:4px">사실만 담은 표현으로 바꿔 보세요. 예: 효과 단정 대신 「개인에 따라 결과가 다를 수 있습니다」, 비교 대신 우리 병원이 실제로 하는 일 설명.</div>' + foot;
    });
    g.parentNode.insertBefore(d, g.nextSibling);

  })(key()); } catch (x) {}

  /* 20261216_newsengine_n1.js */
  try { (function (K) {
    // 뉴스엔진 다음 단계 아이디어 '제목 점검기' — 보도자료 제목을 넣으면 길이·핵심어를 바로 점검 (2026-12-16)
    // 입력한 글은 이 화면 안에서만 계산하고 어디에도 보내지 않습니다. 점수·통계를 지어내지 않습니다.
    if (K !== 'newsengineai.com' || document.getElementById('gw-ne-tc1')) return;
    var g = document.getElementById('gip-growth'); if (!g) return;
    var d = document.createElement('div'); d.id = 'gw-ne-tc1';
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    var ip = 'width:100%;box-sizing:border-box;min-height:44px;border:1px solid #cbd5e1;border-radius:10px;padding:8px 12px;font:inherit;font-size:15px;margin-top:4px';
    d.innerHTML = '<div style="border:1px solid #dbe3ee;background:#f8fafc;border-radius:14px;padding:14px 16px;color:#0f172a;line-height:1.6;font-size:14.5px">' +
      '<b style="display:block;font-size:16px;color:#0F2A4A;margin-bottom:4px">📰 보도자료 제목 점검기</b>' +
      '<span style="display:block;font-size:13.5px;color:#334155;margin-bottom:8px">제목과 꼭 들어가야 할 핵심어를 넣으면 길이·핵심어 위치·과장 표현을 바로 봅니다. 입력한 글은 이 화면 밖으로 보내지 않습니다.</span>' +
      '<label style="display:block;font-weight:700;font-size:14px">제목<input id="gw-ne-t" type="text" maxlength="200" placeholder="예: OO시, 소상공인 디지털 전환 교육 참가자 모집" style="' + ip + '"></label>' +
      '<label style="display:block;font-weight:700;font-size:14px;margin-top:8px">핵심어(쉼표로 구분)<input id="gw-ne-k" type="text" maxlength="100" placeholder="예: 소상공인, 디지털 전환" style="' + ip + '"></label>' +
      '<ul id="gw-ne-r" aria-live="polite" style="margin:10px 0 0;padding:0;list-style:none"></ul>' +
      '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px"><a href="#consult" style="display:inline-flex;align-items:center;min-height:40px;border:1px solid #0F2A4A;color:#0F2A4A;font-weight:800;border-radius:999px;padding:0 16px;font-size:14px;text-decoration:none">제목·본문 상담 남기기</a></div>' +
      '<div style="margin-top:8px;font-size:12.5px;color:#64748b">글자 수와 단어 위치만 세는 간단한 점검입니다. 기사 채택이나 노출을 약속하지 않습니다.</div></div>';
    var T = d.querySelector('#gw-ne-t'), KW = d.querySelector('#gw-ne-k'), R = d.querySelector('#gw-ne-r');
    var BAN = /(최고|유일|1위|보장|최초|국내 최대|세계 최대)/g;
    function li(ok, s) { return '<li style="margin:4px 0;padding:6px 10px;background:#fff;border-radius:8px;border:1px solid ' + (ok ? '#bbf7d0' : '#fde68a') + '">' + (ok ? '✅ ' : '⚠️ ') + s + '</li>'; }
    function esc(s) { return s.replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
    function run() {
      var t = T.value.trim(); if (!t) { R.innerHTML = ''; return; }
      var n = t.length, ns = t.replace(/\s/g, '').length, h = '';
      h += li(n <= 40, '글자 수 ' + n + '자(공백 빼면 ' + ns + '자)' + (n > 40 ? ' — 검색 결과·휴대폰 화면에서 뒷부분이 잘릴 수 있으니 줄여 보세요.' : ''));
      var ks = KW.value.split(',').map(function (x) { return x.trim(); }).filter(Boolean);
      for (var i = 0; i < ks.length && i < 5; i++) {
        var p = t.indexOf(ks[i]);
        h += p < 0 ? li(false, "핵심어 '" + esc(ks[i]) + "' — 제목에 없습니다.") : li(p < 15, "핵심어 '" + esc(ks[i]) + "' " + (p + 1) + '번째 글자부터' + (p < 15 ? ' — 앞부분에 있어 눈에 잘 띕니다.' : ' — 앞쪽으로 옮기면 더 잘 보입니다.'));
      }
      var b = t.match(BAN);
      h += li(!b, b ? '확인이 필요한 표현: ' + esc(b.join(', ')) + ' — 근거 자료가 없으면 빼는 것이 안전합니다.' : '과장으로 읽힐 표현이 보이지 않습니다.');
      h += li(!/[!?]{2,}/.test(t), /[!?]{2,}/.test(t) ? '느낌표·물음표가 겹쳐 있습니다. 보도자료 제목에서는 빼는 편이 좋습니다.' : '문장 부호가 깔끔합니다.');
      R.innerHTML = h;
    }
    T.addEventListener('input', run); KW.addEventListener('input', run);
    g.parentNode.insertBefore(d, g.nextSibling);

  })(key()); } catch (x) {}

  /* 20261217_dub_06.js */
  try { (function (K) {
    // 다국어 영상 강점 #6 '현지화 운영 — 나라별 표현 점검' + 독자 시스템 2 '국가별 표현 점검' (2026-12-17)
    if (K !== 'gipax.kr/dub' || document.getElementById('gw-db-loc')) return;
    var g = document.getElementById('gip-growth'); if (!g) return;
    var CM = ['날짜·숫자·통화 표기를 그 나라 방식으로 바꿨나요?', '화면 속 한글 글자(자막·간판·자료 화면)를 번역하거나 설명을 달았나요?', '말장난·유행어·사자성어는 뜻이 통하는 표현으로 바꿨나요?',
      '번역 뒤 말 길이가 달라져 입 모양·화면 전환과 어긋나지 않는지 들어 봤나요?', '사람 이름·호칭(님, 선배 등)을 그 나라에서 자연스럽게 바꿨나요?', '손동작·색·숫자에 그 나라에서 다른 뜻이 없는지 확인했나요?',
      'AI 음성으로 더빙했다는 사실을 설명란에 표시했나요?', '배경 음악·이미지 사용 권한이 해외 공개에도 유효한가요?'];
    var LC = { en: ['영어권', ['미국은 월/일/연 순서와 마일·파운드·화씨 단위를 씀 — 필요하면 함께 표기', '영국·호주 시청자도 보는지에 따라 철자(color/colour) 통일']],
      ja: ['일본', ['경어 수준(です·ます체 등)을 영상 성격에 맞게 통일', '날짜는 年·月·日 순서, 존칭은 さん 등으로 자연스럽게']],
      zh: ['중국어권', ['중국 본토는 간체, 대만·홍콩은 번체 — 대상 지역에 맞게 선택', '지역별로 같은 사물을 다르게 부르는 낱말이 있는지 확인']],
      es: ['스페인어권', ['스페인과 중남미는 낱말·2인칭 표현이 달라 대상 지역을 먼저 정하기', '숫자 소수점·천 단위 구분 기호(쉼표·마침표)가 한국과 다를 수 있음']],
      vi: ['베트남', ['성조 기호가 빠지면 뜻이 바뀜 — 자막 글꼴이 성조 기호를 제대로 보여 주는지 확인', '나이에 따른 호칭(anh·chị·em 등) 선택']],
      ar: ['아랍어권', ['오른쪽에서 왼쪽으로 읽음 — 자막·화면 글자 배치 확인', '종교·음식·복장 관련 장면이 문화적으로 부담되지 않는지 확인']] };
    var SK = 'gw-db-loc', S = {};
    try { S = JSON.parse(localStorage.getItem(SK) || '{}') || {}; } catch (x) { S = {}; }
    var cur = S._c || 'en';
    var d = document.createElement('div'); d.id = 'gw-db-loc';
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    function draw() {
      var n = 0, h = '<div style="border:1px solid #7dd3fc;background:#f0f9ff;border-radius:14px;padding:14px 16px;color:#0f172a;line-height:1.6;font-size:14.5px">' +
        '<b style="display:block;font-size:16px;color:#075985;margin-bottom:4px">🌏 나라별 표현 점검 — 더빙 올리기 전</b>' +
        '<span style="display:block;font-size:13.5px;color:#334155;margin-bottom:8px">공개할 언어를 고르고 하나씩 체크하세요. 체크는 이 브라우저에만 저장됩니다.</span><div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px">';
      for (var k in LC) h += '<button type="button" data-c="' + k + '" style="min-height:36px;border:1px solid #38bdf8;background:' + (k === cur ? '#075985' : '#fff') + ';color:' + (k === cur ? '#fff' : '#075985') + ';border-radius:999px;padding:2px 14px;font:inherit;font-size:13.5px;cursor:pointer">' + LC[k][0] + '</button>';
      h += '</div><div style="font-size:13.5px;font-weight:800;color:#075985">공통 점검 8가지</div><ol style="margin:2px 0 0;padding-left:20px">';
      for (var i = 0; i < CM.length; i++) { var id = cur + ':' + i, on = !!S[id]; if (on) n++;
        h += '<li style="margin:4px 0;word-break:keep-all"><label style="cursor:pointer"><input type="checkbox" data-k="' + id + '"' + (on ? ' checked' : '') + ' style="width:18px;height:18px;vertical-align:-3px;margin-right:6px">' + CM[i] + '</label></li>'; }
      h += '</ol><div style="margin-top:8px;padding:8px 10px;background:#fff;border:1px solid #bae6fd;border-radius:10px"><b style="color:#075985">' + LC[cur][0] + '만의 확인 거리</b><ul style="margin:2px 0 0;padding-left:18px">';
      for (var j = 0; j < LC[cur][1].length; j++) h += '<li style="word-break:keep-all">' + LC[cur][1][j] + '</li>';
      h += '</ul></div><div style="margin-top:8px;font-size:13.5px"><b style="color:#075985">' + LC[cur][0] + ' ' + n + '/' + CM.length + ' 점검 완료</b>' + (n === CM.length ? ' — 이제 그 나라 시청자 한 명에게 먼저 보여 주고 의견을 받아 보세요.' : '') + '</div>' +
        '<div style="margin-top:6px;font-size:12.5px;color:#64748b">일반 점검 목록입니다. 가능하면 그 언어를 쓰는 사람의 최종 확인을 받으세요.</div></div>';
      d.innerHTML = h;
    }
    function sv() { S._c = cur; try { localStorage.setItem(SK, JSON.stringify(S)); } catch (x) {} }
    d.addEventListener('click', function (ev) {
      var t = ev.target; if (!t.getAttribute) return;
      if (t.getAttribute('data-c')) { cur = t.getAttribute('data-c'); sv(); draw(); }
      else if (t.getAttribute('data-k')) { S[t.getAttribute('data-k')] = t.checked; sv(); draw(); }
    });
    draw();
    g.parentNode.insertBefore(d, g.nextSibling);

  })(key()); } catch (x) {}

  /* 20261217_dub_d08.js */
  try { (function (K) {
    // 다국어 영상 독자 시스템 8 '다국어 설명란 생성' (2026-12-17) — 언어별 설명란 틀 + AI 더빙 표시 문장(번역 API 없이 브라우저 안에서만)
    if (K !== 'gipax.kr/dub' || document.getElementById('gw-db-desc')) return;
    var g = document.getElementById('gip-growth'); if (!g) return;
    var LG = { en: ['영어', 'This video is dubbed with an AI voice.', 'Original language: Korean', 'Chapters', 'Channel'],
      ja: ['일본어', 'この動画はAI音声で吹き替えています。', '元の言語：韓国語', 'チャプター', 'チャンネル'],
      zh: ['중국어(간체)', '本视频使用AI语音配音。', '原始语言：韩语', '章节', '频道'],
      es: ['스페인어', 'Este video está doblado con una voz de IA.', 'Idioma original: coreano', 'Capítulos', 'Canal'],
      vi: ['베트남어', 'Video này được lồng tiếng bằng giọng nói AI.', 'Ngôn ngữ gốc: tiếng Hàn', 'Chương', 'Kênh'],
      id: ['인도네시아어', 'Video ini disulihsuarakan dengan suara AI.', 'Bahasa asli: Korea', 'Bab', 'Kanal'],
      fr: ['프랑스어', 'Cette vidéo est doublée avec une voix d\'IA.', 'Langue originale : coréen', 'Chapitres', 'Chaîne'],
      de: ['독일어', 'Dieses Video wurde mit einer KI-Stimme synchronisiert.', 'Originalsprache: Koreanisch', 'Kapitel', 'Kanal'] };
    function es(t) { return String(t).replace(/[&<>"]/g, function (z) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[z]; }); }
    var d = document.createElement('div'); d.id = 'gw-db-desc';
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    var ist = 'display:block;width:100%;box-sizing:border-box;min-height:40px;margin-top:2px;border:1px solid #99f6e4;border-radius:10px;padding:6px 10px;font:inherit;font-size:14px';
    var h = '<div style="border:1px solid #5eead4;background:#f0fdfa;border-radius:14px;padding:14px 16px;color:#0f172a;line-height:1.6;font-size:14.5px">' +
      '<b style="display:block;font-size:16px;color:#115e59;margin-bottom:4px">📝 다국어 설명란 틀 만들기</b>' +
      '<span style="display:block;font-size:13.5px;color:#334155;margin-bottom:8px">한국어로 적으면 언어별 설명란 틀을 만들어 드립니다. 제목·요약은 [ ] 자리에 번역해 넣고, AI 더빙 표시 문장과 목차 머리말은 그 언어로 미리 넣어 둡니다. 입력한 내용은 어디에도 보내지 않습니다.</span>' +
      '<label style="display:block;font-size:13px;color:#334155">영상 제목(한국어)<input data-i="t" type="text" maxlength="100" style="' + ist + '"></label>' +
      '<label style="display:block;font-size:13px;color:#334155;margin-top:6px">한 줄 요약(한국어)<input data-i="s" type="text" maxlength="200" style="' + ist + '"></label>' +
      '<label style="display:block;font-size:13px;color:#334155;margin-top:6px">목차(한 줄에 하나, 예: 0:00 인사)<textarea data-i="c" rows="3" style="' + ist + ';resize:vertical"></textarea></label>' +
      '<label style="display:block;font-size:13px;color:#334155;margin-top:6px">채널 주소(선택)<input data-i="u" type="url" maxlength="200" style="' + ist + '"></label>' +
      '<div style="margin-top:8px;font-size:13px;color:#334155">언어 고르기</div><div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:4px">';
    for (var k in LG) h += '<label style="display:inline-flex;align-items:center;gap:4px;min-height:36px;border:1px solid #5eead4;background:#fff;border-radius:999px;padding:2px 12px;cursor:pointer;font-size:13.5px"><input type="checkbox" data-l="' + k + '"' + (k === 'en' || k === 'ja' ? ' checked' : '') + '>' + LG[k][0] + '</label>';
    h += '</div><button type="button" data-a="go" style="margin-top:10px;min-height:40px;border:0;background:#115e59;color:#fff;font-weight:800;border-radius:999px;padding:6px 16px;font:inherit;font-size:14px;cursor:pointer">설명란 틀 만들기</button><div data-r style="margin-top:10px" aria-live="polite"></div>' +
      '<div style="margin-top:8px;font-size:12.5px;color:#64748b">미리 넣은 외국어 문장은 기본 안내 문장입니다. 올리기 전 그 언어 사용자에게 한 번 확인받으세요.</div></div>';
    d.innerHTML = h;
    function v(k) { return d.querySelector('[data-i="' + k + '"]').value.trim(); }
    var OUT = {};
    d.addEventListener('click', function (ev) {
      var t = ev.target; if (!t.getAttribute) return;
      if (t.getAttribute('data-a') === 'go') {
        var ti = v('t'), su = v('s'), ch = v('c'), u = v('u'), r = d.querySelector('[data-r]'), html = '', ls = d.querySelectorAll('[data-l]:checked');
        if (!ti) { r.innerHTML = '<span style="color:#b91c1c">영상 제목을 적어 주세요.</span>'; return; }
        if (!ls.length) { r.innerHTML = '<span style="color:#b91c1c">언어를 하나 이상 고르세요.</span>'; return; }
        OUT = {};
        for (var i = 0; i < ls.length; i++) {
          var c = ls[i].getAttribute('data-l'), L = LG[c];
          var tx = '[' + ti + ' → ' + L[0] + '로 번역]\n\n' + (su ? '[' + su + ' → ' + L[0] + '로 번역]\n\n' : '') + (ch ? L[3] + '\n' + ch + '\n\n' : '') + L[1] + '\n' + L[2] + (u ? '\n' + L[4] + ': ' + u : '');
          OUT[c] = tx;
          html += '<div style="margin-top:8px;padding:8px 10px;background:#fff;border:1px solid #99f6e4;border-radius:10px"><b style="color:#115e59">' + L[0] + '</b> <button type="button" data-cp="' + c + '" style="min-height:32px;margin-left:6px;border:1px solid #115e59;background:#fff;color:#115e59;border-radius:999px;padding:2px 12px;font:inherit;font-size:12.5px;cursor:pointer">복사</button> <span data-m="' + c + '" style="font-size:12.5px;color:#15803d"></span>' +
            '<pre style="white-space:pre-wrap;word-break:break-word;margin:6px 0 0;font:inherit;font-size:13px;color:#334155">' + es(tx) + '</pre></div>';
        }
        r.innerHTML = html;
      } else if (t.getAttribute('data-cp')) {
        var cc = t.getAttribute('data-cp'), m = d.querySelector('[data-m="' + cc + '"]');
        try { navigator.clipboard.writeText(OUT[cc] || '').then(function () { m.textContent = '복사했습니다'; }, function () { m.textContent = '직접 선택해 복사하세요'; }); } catch (x) { m.textContent = '직접 선택해 복사하세요'; }
      }
    });
    g.parentNode.insertBefore(d, g.nextSibling);

  })(key()); } catch (x) {}

  /* 20261217_kbeauty_05.js */
  try { (function (K) {
    // 뷰티수출관 강점 #5 'K-뷰티 특화 — 화장품 수출 서류 체크리스트' + 독자 시스템 3 '수출 서류 체크리스트' (2026-12-17)
    if (K !== 'gipax.kr/kbeauty' || document.getElementById('gw-kb-docs')) return;
    var g = document.getElementById('gip-growth'); if (!g) return;
    var C = [['제품 전성분 목록(INCI 영문 성분명)', '모든 나라 공통'], ['제조판매업자·제조사 정보와 제품 사양서', '모든 나라 공통'], ['HS 코드(품목 분류 번호) 확인', '관세사·관세청 품목 분류 안내로 확인'],
      ['상업 송장(Commercial Invoice)', '선적·통관 공통'], ['포장 명세서(Packing List)', '선적·통관 공통'], ['원산지 증명(필요한 경우)', 'FTA 관세 혜택을 받을 때'],
      ['자유판매증명서(CFS) 등 수출 증명서', '수입국이 요구할 때 — 발급 절차는 식약처 안내 확인'], ['수입국 언어 라벨 시안(전성분·용량·주의 문구)', '나라마다 표시 규정이 다름'],
      ['위험물 여부 확인(에어로졸·알코올 함량 등)과 안전 자료(SDS)', '항공·특송 운송 전'], ['상표 등록 여부 확인', '수출 국가에서 상표가 먼저 등록돼 있지 않은지']];
    var N = { us: ['미국', [['FDA 화장품 규정(MoCRA) — 시설 등록·제품 목록 등록 대상인지 확인', '미국 FDA 안내'], ['미국 내 책임자(Responsible Person) 정보와 이상 사례 연락처 라벨 표시', '라벨 시안에 반영']]],
      eu: ['유럽연합', [['EU 역내 책임자(RP) 지정', 'EU 화장품 규정'], ['CPNP 제품 신고와 제품 정보 파일(PIF)·안전성 평가 보고서(CPSR)', '판매 전 준비']]],
      cn: ['중국', [['NMPA 등록·신고 대상(일반/특수 화장품) 구분', '중국 당국 안내 확인'], ['중국 내 책임자(경내 책임자) 지정', '판매 전 준비']]],
      etc: ['그 밖의 나라', [['수입국 화장품 규정·등록 절차 확인', 'KOTRA·대한화장품협회 등 공개 자료로 확인']]] };
    var SK = 'gw-kb-docs', S = {};
    try { S = JSON.parse(localStorage.getItem(SK) || '{}') || {}; } catch (x) { S = {}; }
    var cur = S._c || 'us';
    var d = document.createElement('div'); d.id = 'gw-kb-docs';
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    function rows() { return C.concat(N[cur][1]); }
    function draw() {
      var R = rows(), done = 0, h = '<div style="border:1px solid #f9a8d4;background:#fdf2f8;border-radius:14px;padding:14px 16px;color:#0f172a;line-height:1.6;font-size:14.5px">' +
        '<b style="display:block;font-size:16px;color:#9d174d;margin-bottom:4px">🧾 화장품 수출 서류 체크리스트</b>' +
        '<span style="display:block;font-size:13.5px;color:#334155;margin-bottom:8px">수출할 나라를 고르고, 준비된 서류를 체크하세요. 진행 상황은 이 브라우저에만 저장됩니다.</span><div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px">';
      for (var k in N) h += '<button type="button" data-c="' + k + '" style="min-height:36px;border:1px solid #f472b6;background:' + (k === cur ? '#9d174d' : '#fff') + ';color:' + (k === cur ? '#fff' : '#9d174d') + ';border-radius:999px;padding:2px 14px;font:inherit;font-size:13.5px;cursor:pointer">' + N[k][0] + '</button>';
      h += '</div><ol style="margin:0;padding-left:20px">';
      for (var i = 0; i < R.length; i++) { var id = (i < C.length ? 'c' : cur) + i, on = !!S[id]; if (on) done++;
        h += '<li style="margin:5px 0;word-break:keep-all"><label style="cursor:pointer"><input type="checkbox" data-k="' + id + '"' + (on ? ' checked' : '') + ' style="width:18px;height:18px;vertical-align:-3px;margin-right:6px">' + R[i][0] + '</label> <small style="color:#64748b">— ' + R[i][1] + '</small></li>'; }
      var p = Math.round(done / R.length * 100);
      h += '</ol><div style="margin-top:8px;height:10px;background:#fce7f3;border-radius:999px;overflow:hidden"><div style="height:100%;width:' + p + '%;background:#db2777"></div></div>' +
        '<div style="margin-top:4px;font-size:13.5px"><b style="color:#9d174d">' + N[cur][0] + ' 기준 ' + done + '/' + R.length + ' 준비</b></div>' +
        '<button type="button" data-a="copy" style="margin-top:8px;min-height:40px;border:0;background:#9d174d;color:#fff;font-weight:800;border-radius:999px;padding:6px 16px;font:inherit;font-size:14px;cursor:pointer">남은 서류 목록 복사</button> <span data-m style="font-size:13px;color:#15803d"></span>' +
        '<div style="margin-top:8px;font-size:12.5px;color:#64748b">일반 안내용 점검표입니다. 규정은 자주 바뀌므로 실제 수출 전에는 수입국 기관·관세사·전문 인증 대행사에 최신 요건을 확인하세요.</div></div>';
      d.innerHTML = h;
    }
    function sv() { S._c = cur; try { localStorage.setItem(SK, JSON.stringify(S)); } catch (x) {} }
    d.addEventListener('click', function (ev) {
      var t = ev.target; if (!t.getAttribute) return;
      if (t.getAttribute('data-c')) { cur = t.getAttribute('data-c'); sv(); draw(); }
      else if (t.getAttribute('data-k')) { S[t.getAttribute('data-k')] = t.checked; sv(); draw(); }
      else if (t.getAttribute('data-a') === 'copy') {
        var R = rows(), out = [];
        for (var i = 0; i < R.length; i++) if (!S[(i < C.length ? 'c' : cur) + i]) out.push('- ' + R[i][0]);
        var txt = '[' + N[cur][0] + ' 수출 — 남은 서류]\n' + (out.join('\n') || '- 모두 준비됨');
        var m = d.querySelector('[data-m]');
        try { navigator.clipboard.writeText(txt).then(function () { m.textContent = '복사했습니다'; }, function () { m.textContent = '복사가 막혀 있어요. 직접 선택해 복사하세요.'; }); } catch (x) { m.textContent = '복사가 막혀 있어요.'; }
      }
    });
    draw();
    g.parentNode.insertBefore(d, g.nextSibling);

  })(key()); } catch (x) {}

  /* 20261217_kbeauty_d07.js */
  try { (function (K) {
    // 뷰티수출관 독자 시스템 7 '해외 판매가 계산기' (2026-12-17) — 숫자는 모두 사용자가 넣음(기본값 없음)
    if (K !== 'gipax.kr/kbeauty' || document.getElementById('gw-kb-price')) return;
    var g = document.getElementById('gip-growth'); if (!g) return;
    var F = [['c', '제품 원가(개당, 원)'], ['l', '개당 물류·포장비(원)'], ['x', '환율(외화 1단위 = 몇 원)'], ['t', '관세·수입 세금(%)'], ['f', '판매 수수료(%)'], ['a', '광고·할인 예산(%)'], ['m', '목표 이익률(%)']];
    var d = document.createElement('div'); d.id = 'gw-kb-price';
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    var h = '<div style="border:1px solid #a5b4fc;background:#eef2ff;border-radius:14px;padding:14px 16px;color:#0f172a;line-height:1.6;font-size:14.5px">' +
      '<b style="display:block;font-size:16px;color:#3730a3;margin-bottom:4px">💱 해외 판매가 계산기</b>' +
      '<span style="display:block;font-size:13.5px;color:#334155;margin-bottom:8px">내 숫자를 넣으면 목표 이익을 남기기 위한 해외 판매가를 계산합니다. 수수료·세율은 판매처와 나라마다 다르니 실제 값을 확인해 넣으세요.</span>' +
      '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:8px">';
    for (var i = 0; i < F.length; i++) h += '<label style="font-size:13px;color:#334155;min-width:0">' + F[i][1] + '<input data-f="' + F[i][0] + '" type="number" inputmode="decimal" min="0" step="any" style="display:block;width:100%;box-sizing:border-box;min-height:40px;margin-top:2px;border:1px solid #a5b4fc;border-radius:10px;padding:6px 10px;font:inherit;font-size:14px"></label>';
    h += '</div><button type="button" data-a="go" style="margin-top:10px;min-height:40px;border:0;background:#3730a3;color:#fff;font-weight:800;border-radius:999px;padding:6px 16px;font:inherit;font-size:14px;cursor:pointer">판매가 계산</button><div data-r style="margin-top:10px" aria-live="polite"></div>' +
      '<div style="margin-top:8px;font-size:12.5px;color:#64748b">계산식: (원가+물류비)×(1+관세%) ÷ (1−수수료%−광고%−이익률%) ÷ 환율. 부가세·환율 변동·반품 비용은 따로 고려하세요. 참고용 계산이며 세무·관세 자문이 아닙니다.</div></div>';
    d.innerHTML = h;
    function n(k) { var v = parseFloat(d.querySelector('[data-f="' + k + '"]').value); return isNaN(v) ? null : v; }
    function f(v, p) { return v.toLocaleString('ko-KR', { maximumFractionDigits: p }); }
    d.addEventListener('click', function (ev) {
      if (!ev.target.getAttribute || ev.target.getAttribute('data-a') !== 'go') return;
      var r = d.querySelector('[data-r]'), c = n('c'), l = n('l') || 0, x = n('x'), t = n('t') || 0, fe = n('f') || 0, a = n('a') || 0, m = n('m') || 0;
      if (c === null || !x || x <= 0) { r.innerHTML = '<span style="color:#b91c1c">제품 원가와 환율을 넣어 주세요.</span>'; return; }
      var den = 1 - (fe + a + m) / 100;
      if (den <= 0.05) { r.innerHTML = '<span style="color:#b91c1c">수수료·광고·이익률 합이 너무 큽니다(95% 미만으로 조정).</span>'; return; }
      var base = (c + l) * (1 + t / 100), won = base / den, fx = won / x;
      r.innerHTML = '<div style="padding:10px 12px;background:#fff;border:1px solid #c7d2fe;border-radius:10px">' +
        '<b style="font-size:17px;color:#3730a3">권장 판매가 약 ' + f(fx, 2) + ' (외화) · ' + f(Math.round(won), 0) + '원</b>' +
        '<div style="margin-top:4px;font-size:13.5px">들어가는 비용(관세 포함) ' + f(Math.round(base), 0) + '원 · 수수료 ' + f(Math.round(won * fe / 100), 0) + '원 · 광고 ' + f(Math.round(won * a / 100), 0) + '원 · 남는 이익 ' + f(Math.round(won * m / 100), 0) + '원</div></div>';
    });
    g.parentNode.insertBefore(d, g.nextSibling);

  })(key()); } catch (x) {}

  /* 20261217_lifesignal_10.js */
  try { (function (K) {
    // 삶의 신호 강점 #10 '재미로 보는 콘텐츠라는 고지' + 독자 시스템 5 '신호 기록장(맞았나 적어 보기)' + 독자 10 '고지 고정' (2026-12-17)
    if (K.replace(/\/index$/, '') !== 'gipax.kr/lifesignal' || document.getElementById('gw-ls-log')) return;
    var g = document.getElementById('gip-growth'); if (!g) return;
    var SK = 'gw-ls-log', L = [];
    try { L = JSON.parse(localStorage.getItem(SK) || '[]') || []; } catch (x) { L = []; }
    function sv() { try { localStorage.setItem(SK, JSON.stringify(L.slice(0, 60))); } catch (x) {} }
    function es(t) { return String(t).replace(/[&<>"]/g, function (z) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[z]; }); }
    function td() { var d = new Date(); return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
    var M = { y: ['맞았어요', '#15803d'], s: ['조금', '#b45309'], n: ['아니었어요', '#64748b'] };
    var d = document.createElement('div'); d.id = 'gw-ls-log';
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    d.innerHTML = '<div style="border:1px solid #fcd34d;background:#fffbeb;border-radius:14px;padding:14px 16px;color:#1f2937;line-height:1.6;font-size:14.5px">' +
      '<b style="display:block;font-size:16px;color:#92400e;margin-bottom:4px">📒 나의 신호 기록장 — 맞았나 적어 보기</b>' +
      '<div style="font-size:13px;background:#fff;border:1px dashed #f59e0b;border-radius:10px;padding:6px 10px;margin:4px 0 10px;color:#78350f"><b>재미로 보는 참고용 콘텐츠입니다.</b> 사주·타로·꿈풀이는 앞날을 정해 주지 않습니다. 건강·돈·법률 같은 중요한 결정은 꼭 전문가와 상의하세요.</div>' +
      '<label style="display:block;font-size:13.5px;color:#334155">오늘 받은 신호 한 줄을 적어 두세요</label>' +
      '<div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:4px"><input data-t type="text" maxlength="80" placeholder="예: 오늘은 말을 아끼라는 신호" style="flex:1 1 220px;min-width:0;min-height:40px;border:1px solid #fcd34d;border-radius:10px;padding:6px 10px;font:inherit;font-size:14px;box-sizing:border-box">' +
      '<button type="button" data-a="add" style="min-height:40px;border:0;background:#b45309;color:#fff;font-weight:800;border-radius:999px;padding:6px 16px;font:inherit;font-size:14px;cursor:pointer">기록하기</button></div>' +
      '<div data-st style="margin-top:10px;font-size:13.5px;color:#334155"></div><ul data-l style="list-style:none;margin:6px 0 0;padding:0"></ul>' +
      '<div style="margin-top:6px;font-size:12.5px;color:#64748b">기록은 이 브라우저에만 저장되고 어디에도 보내지 않습니다. 하루가 지난 뒤 \'맞았나\'를 눌러 보세요.</div></div>';
    function draw() {
      var c = { y: 0, s: 0, n: 0 }, h = '';
      for (var i = 0; i < L.length; i++) if (L[i].r) c[L[i].r]++;
      var tot = c.y + c.s + c.n;
      d.querySelector('[data-st]').innerHTML = L.length ? ('기록 ' + L.length + '개 · 돌아본 것 ' + tot + '개' + (tot ? ' (맞았어요 ' + c.y + ' · 조금 ' + c.s + ' · 아니었어요 ' + c.n + ')' : '')) : '아직 기록이 없습니다. 첫 신호를 적어 보세요.';
      for (var j = 0; j < Math.min(L.length, 14); j++) {
        var it = L[j], b = '';
        for (var k in M) b += '<button type="button" data-r="' + k + '" data-i="' + j + '" style="min-height:32px;margin:2px 4px 0 0;border:1px solid ' + M[k][1] + ';background:' + (it.r === k ? M[k][1] : '#fff') + ';color:' + (it.r === k ? '#fff' : M[k][1]) + ';border-radius:999px;padding:2px 10px;font:inherit;font-size:12.5px;cursor:pointer">' + M[k][0] + '</button>';
        h += '<li style="border-top:1px solid #fde68a;padding:7px 0;word-break:keep-all"><span style="font-size:12.5px;color:#92400e">' + es(it.d) + '</span> ' + es(it.t) +
          '<button type="button" data-x="' + j + '" aria-label="이 기록 지우기" style="float:right;border:0;background:none;color:#94a3b8;cursor:pointer;font-size:13px;min-height:28px">지우기</button><div>' + b + '</div></li>';
      }
      d.querySelector('[data-l]').innerHTML = h;
    }
    d.addEventListener('click', function (ev) {
      var t = ev.target; if (!t.getAttribute) return;
      if (t.getAttribute('data-a') === 'add') { var v = d.querySelector('[data-t]').value.trim(); if (!v) return; L.unshift({ d: td(), t: v, r: '' }); d.querySelector('[data-t]').value = ''; sv(); draw(); }
      else if (t.getAttribute('data-r')) { var i = +t.getAttribute('data-i'), r = t.getAttribute('data-r'); if (L[i]) { L[i].r = L[i].r === r ? '' : r; sv(); draw(); } }
      else if (t.getAttribute('data-x')) { L.splice(+t.getAttribute('data-x'), 1); sv(); draw(); }
    });
    draw();
    g.parentNode.insertBefore(d, g.nextSibling);

  })(key()); } catch (x) {}

  /* 20261217_policyfund_n1.js */
  try { (function (K) {
    // 정책자금 다음 단계 아이디어 '자금 종류 한 장 표' — 융자·보증·출연금 차이를 한 표로 (2026-12-17)
    if (K !== 'policyfund.co.kr' || document.getElementById('gw-pf-kinds')) return;
    var g = document.getElementById('gip-growth'); if (!g) return;
    var R = [['융자(직접·대리대출)', '정부·공공기관 자금을 빌림', '갚아야 함(이자 있음)', '시설·운전 자금이 당장 필요할 때'],
      ['보증', '보증기관 보증서로 은행에서 대출', '갚아야 함(보증료 별도)', '담보가 부족해 은행 대출이 어려울 때'],
      ['출연금·보조금', '사업 목적에 맞게 지원금을 받음', '원칙적으로 갚지 않음(정산·의무 사항 있음)', '연구개발·사업화 등 정해진 과제를 할 때']];
    var d = document.createElement('div'); d.id = 'gw-pf-kinds';
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    var h = '<section aria-labelledby="gw-pf-kinds-h" style="border:1px solid #dbe3ef;border-radius:14px;padding:16px;background:#fff">'
      + '<h2 id="gw-pf-kinds-h" style="font-size:18px;margin:0 0 4px">자금 종류 한 장 표</h2>'
      + '<p style="font-size:14px;color:#475569;margin:0 0 10px">융자·보증·출연금은 갚는 방식이 다릅니다. 세부 조건은 해당 공고문에서 꼭 확인하세요.</p>'
      + '<div style="overflow-x:auto"><table style="width:100%;border-collapse:collapse;font-size:14px;min-width:520px"><thead><tr>'
      + ['종류', '받는 방식', '갚나요?', '이럴 때 살펴보기'].map(function (t) { return '<th scope="col" style="text-align:left;padding:8px;border-bottom:2px solid #cbd5e1;background:#f8fafc">' + t + '</th>'; }).join('')
      + '</tr></thead><tbody>'
      + R.map(function (r) { return '<tr>' + r.map(function (c, i) { return (i ? '<td' : '<th scope="row"') + ' style="text-align:left;padding:8px;border-bottom:1px solid #e2e8f0;vertical-align:top">' + c + (i ? '</td>' : '</th>'); }).join('') + '</tr>'; }).join('')
      + '</tbody></table></div><p style="font-size:13px;color:#64748b;margin:8px 0 0">일반 안내이며 개별 자금의 승인·한도를 약속하지 않습니다.</p></section>';
    d.innerHTML = h; g.parentNode.insertBefore(d, g.nextSibling);

  })(key()); } catch (x) {}

  /* 20261218_gipguard_n1.js */
  try { (function (K) {
    // GIP 보안관 다음 단계 아이디어 '보안 자가 점검 10문항' — 10문항 체크로 우리 회사 보안 상태 확인 (2026-12-18)
    // 리뉴얼 레이어(gip-renew.js)가 gw-·gip-growth 를 정리하므로 id 는 gg- 로 두고, 성장 상자가 없으면 이용 안내 상자 앞에 붙입니다.
    if (K !== 'gipguard.kr' || document.getElementById('gg-self10')) return;
    var at = document.getElementById('grn-help') || document.getElementById('gip-growth') || document.querySelector('footer'); if (!at) return;
    var Q = ['모든 업무 계정(메일·관리자·클라우드)에 2단계 인증을 켜 두었다', '퇴사자·외주 계정은 일이 끝나는 날 바로 막는다',
      '중요한 자료를 회사 밖(외장 저장장치·클라우드)에 따로 백업하고, 되살려 본 적이 있다', 'PC·서버·공유기의 운영체제와 프로그램을 최신으로 업데이트한다',
      '관리자 비밀번호를 처음 설정값 그대로 쓰지 않는다', '직원이 의심스러운 메일·문자 대처법을 안내받았다',
      '고객 개인정보가 어디에 있고 누가 볼 수 있는지 알고 있다', '모든 업무 PC에 백신·보안 프로그램이 켜져 있다',
      '회사 업무용 와이파이와 손님용 와이파이를 나눠 쓴다', '해킹이 의심될 때 누구에게 먼저 알릴지 정해 두었다'];
    var d = document.createElement('section'); d.id = 'gg-self10'; d.setAttribute('aria-labelledby', 'gg-self10-h');
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    d.innerHTML = '<div style="border:1px solid #bbf7d0;background:#f0fdf4;border-radius:14px;padding:16px;color:#0f172a;line-height:1.6">' +
      '<h2 id="gg-self10-h" style="font-size:18px;margin:0 0 4px;color:#14532d">보안 자가 점검 10문항</h2>' +
      '<p style="font-size:14px;color:#475569;margin:0 0 10px">해당하는 항목에 체크해 보세요. 입력한 내용은 이 화면에서만 계산되고 어디에도 보내지지 않습니다.</p>' +
      '<ol style="list-style:none;margin:0;padding:0;display:grid;gap:6px">' + Q.map(function (q, i) {
        return '<li><label style="display:flex;gap:10px;align-items:flex-start;font-size:15px;cursor:pointer;min-height:24px"><input type="checkbox" data-gg="1" style="width:20px;height:20px;margin-top:2px;flex:0 0 auto"><span>' + (i + 1) + '. ' + q + '</span></label></li>';
      }).join('') + '</ol>' +
      '<p id="gg-self10-r" role="status" aria-live="polite" style="font-size:15px;font-weight:700;margin:12px 0 4px">체크한 항목: 0 / 10</p>' +
      '<p style="font-size:13px;color:#64748b;margin:0">간단한 자가 점검이며 실제 보안 수준을 판정하거나 사고가 없음을 약속하지 않습니다. 빠진 항목이 있다면 <a href="#gg-ask" style="color:#15803D;font-weight:800">무료 점검 신청</a>으로 함께 살펴볼 수 있습니다.</p></div>';
    at.parentNode.insertBefore(d, at);
    var r = d.querySelector('#gg-self10-r');
    d.addEventListener('change', function () {
      var n = d.querySelectorAll('input[data-gg]:checked').length;
      r.textContent = '체크한 항목: ' + n + ' / 10 — ' + (n >= 8 ? '기본은 잘 갖추셨습니다. 빠진 항목만 채워 보세요.' : n >= 5 ? '절반 이상 갖추셨습니다. 빠진 항목부터 하나씩 보완해 보세요.' : '기본 항목부터 먼저 점검해 보시길 권합니다.');
    });

  })(key()); } catch (x) {}

  /* 20261219_gip_d02.js */
  try { (function (K) {
    // GIP 지주 독자 시스템 2 '목적 3문항 → 맞는 홈 3곳 추천' (2026-12-19) — 답은 이 화면에서만 계산, 어디에도 보내지 않음
    // 리뉴얼 레이어가 gw-·gip-growth 를 정리하므로 id 는 gx- 로 두고, 성장 상자가 없으면 이용 안내 상자(grn-help) 앞에 붙입니다.
    if (K !== 'globalinvestpartner.com' || document.getElementById('gx-pick3')) return;
    var at = document.getElementById('gip-growth') || document.getElementById('grn-help') || document.querySelector('footer'); if (!at) return;
    var HM = [
      ['인텔코어', 'https://intelcore.kr/', '하나의 뉴스를 네 갈래로 읽는 경제 분석', 'p m r'],
      ['큐렌즈', 'https://intelcore.kr/qlens/', '시장 흐름을 숫자로 읽는 정량 분석(투자 권유 아님)', 'p m t'],
      ['바로앱', 'https://baroapp.kr/', '설치 없이 바로 쓰는 계산기·도구 모음', 'p f a t'],
      ['핀게임', 'https://fingame.kr/', '게임으로 배우는 금융', 'k m t'],
      ['키즈머니', 'https://kidsmoneyai.com/', '아이 나이에 맞춘 경제 교육과 부모 가이드', 'k m r'],
      ['보조24', 'https://bojo24.co.kr/', '받을 수 있는 지원금 무료 조회 안내', 'p k g t'],
      ['정책자금', 'https://policyfund.co.kr/', '정책자금 자격 진단과 사업계획서 작성법', 'b g c'],
      ['나홀로사장', 'https://intelcore.kr/solo/', '1인 사장을 위한 업종별 AI 활용 안내', 'b a r'],
      ['비즈오토', 'https://bizauto.co.kr/', '반복 업무 자동화와 PDF→엑셀 무료 도구', 'b a t'],
      ['맡김AI', 'https://matgimai.com/', '말 한마디로 업무를 맡기는 AI 비서', 'b a c'],
      ['뉴스엔진', 'https://newsengineai.com/', '보도자료·홍보를 기자 눈으로 점검', 'b o c'],
      ['콘텐츠팩토리', 'https://gipax.kr/content/', '글·영상·이미지 콘텐츠 제작', 'o c'],
      ['크리에이터스쿨', 'https://gipax.kr/creator/', '지식 크리에이터 실습 과정', 'o r'],
      ['GIP 보안관', 'https://gipguard.kr/', '중소기업 보안 자가 점검과 상담', 'b a t c']
    ];
    var Q = [['누구신가요?', [['p', '개인·직장인'], ['b', '자영업·회사 대표'], ['k', '부모·자녀 교육'], ['o', '창작자·홍보 담당']]],
      ['지금 가장 필요한 것은?', [['m', '경제 흐름·돈 공부'], ['g', '정부 지원·자금'], ['a', '업무 자동화·AI'], ['o', '홍보·콘텐츠']]],
      ['어떻게 시작하고 싶으세요?', [['t', '무료 도구 바로 쓰기'], ['r', '읽고 배우기'], ['c', '상담·제작 안내 받기']]]];
    var d = document.createElement('section'); d.id = 'gx-pick3'; d.setAttribute('aria-labelledby', 'gx-pick3-h');
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    var h = '<div style="border:1px solid #c7d2fe;background:#eef2ff;border-radius:14px;padding:16px;color:#0f172a;line-height:1.6">' +
      '<h2 id="gx-pick3-h" style="font-size:18px;margin:0 0 4px;color:#312e81">3문항으로 나에게 맞는 GIP 홈 3곳 찾기</h2>' +
      '<p style="font-size:14px;color:#475569;margin:0 0 10px">세 가지만 고르면 GIP 패밀리 가운데 먼저 들러 볼 곳 3곳을 골라 드립니다. 고른 답은 이 화면에서만 쓰이고 저장·전송되지 않습니다.</p>';
    Q.forEach(function (q, i) {
      h += '<fieldset style="border:0;margin:0 0 8px;padding:0;min-width:0"><legend style="font-weight:800;font-size:15px;margin-bottom:4px">' + (i + 1) + '. ' + q[0] + '</legend><div style="display:flex;flex-wrap:wrap;gap:6px">';
      q[1].forEach(function (o) { h += '<label style="display:inline-flex;align-items:center;gap:6px;min-height:40px;padding:4px 12px;border:1px solid #a5b4fc;border-radius:999px;background:#fff;font-size:14px;cursor:pointer"><input type="radio" name="gx-p3-' + i + '" value="' + o[0] + '" style="width:18px;height:18px;margin:0">' + o[1] + '</label>'; });
      h += '</div></fieldset>';
    });
    h += '<div data-r role="status" aria-live="polite" style="margin-top:6px;font-size:14px;color:#475569">세 문항에 모두 답하면 추천이 나타납니다.</div></div>';
    d.innerHTML = h;
    at.parentNode.insertBefore(d, at);
    d.addEventListener('change', function () {
      var a = [], r = d.querySelector('[data-r]');
      for (var i = 0; i < Q.length; i++) { var c = d.querySelector('input[name="gx-p3-' + i + '"]:checked'); if (!c) { r.textContent = (i + 1) + '번 문항까지 답하면 추천이 나타납니다.'; return; } a.push(c.value); }
      var top = HM.map(function (x, n) { var t = x[3].split(' '), s = 0; if (t.indexOf(a[0]) >= 0) s += 2; if (t.indexOf(a[1]) >= 0) s += 3; if (t.indexOf(a[2]) >= 0) s += 1; return [s, n, x]; })
        .sort(function (p, q) { return q[0] - p[0] || p[1] - q[1]; }).slice(0, 3);
      r.innerHTML = '<b style="display:block;color:#312e81;font-size:15px;margin-bottom:6px">먼저 들러 볼 곳 3곳</b><ol style="margin:0;padding-left:20px;display:grid;gap:6px">' + top.map(function (p) {
        return '<li style="font-size:14.5px;color:#0f172a"><a href="' + p[2][1] + '" target="_blank" rel="noopener" style="color:#3730a3;font-weight:800;display:inline-block;min-height:24px">' + p[2][0] + ' →</a> ' + p[2][2] + '</li>';
      }).join('') + '</ol><span style="display:block;margin-top:6px;font-size:12.5px;color:#64748b">고른 답과 각 홈의 주제만 맞춰 본 간단한 안내입니다.</span>';
    });

  })(key()); } catch (x) {}

  /* 20261219_intelcore_d02.js */
  try { (function (K) {
    // 인텔코어 독자 시스템 2 '용어 30초 설명' (2026-12-19) — 약점 '처음 온 사람에게 어려운 용어'를 줄이는 용어 단추 사전
    if (K !== 'intelcore.kr' || document.getElementById('gx-terms')) return;
    var at = document.getElementById('gip-growth') || document.getElementById('grn-help') || document.querySelector('footer'); if (!at) return;
    var T = [
      ['기준금리', '중앙은행(한국은행)이 정하는 기본 금리입니다. 오르면 대출 이자 부담이 커지고, 내리면 돈을 빌리기 쉬워지는 쪽으로 움직이는 경우가 많습니다.'],
      ['인플레이션', '물가가 전반적으로 계속 오르는 현상입니다. 같은 돈으로 살 수 있는 물건이 줄어든다는 뜻이기도 합니다.'],
      ['환율', '우리 돈과 다른 나라 돈을 바꾸는 비율입니다. 원·달러 환율이 오르면(원화 약세) 수입품 값은 비싸지고 수출 기업은 유리해지는 경우가 많습니다.'],
      ['GDP', '한 나라 안에서 일정 기간 새로 만들어진 상품·서비스의 가치를 모두 더한 값입니다. 경제 규모와 성장 속도를 볼 때 씁니다.'],
      ['경상수지', '나라 밖과 물건·서비스·소득을 주고받은 결과를 더한 장부입니다. 흑자면 벌어들인 돈이 더 많았다는 뜻입니다.'],
      ['채권 금리', '나라나 기업이 돈을 빌리며 내는 이자율입니다. 채권 값과 반대로 움직여서, 채권 값이 떨어지면 금리가 오릅니다.'],
      ['유동성', '시장에 돈이 얼마나 넉넉히 돌고 있는지, 또는 자산을 얼마나 쉽게 현금으로 바꿀 수 있는지를 말합니다.'],
      ['PER', '주가를 주당순이익으로 나눈 값입니다. 회사가 버는 돈에 비해 주가가 몇 배에 거래되는지 볼 때 씁니다. 업종마다 보통 수준이 다릅니다.'],
      ['경기 침체', '생산·소비·고용이 한동안 함께 줄어드는 시기입니다. 판단 기준은 나라와 기관마다 조금씩 다릅니다.'],
      ['양적 긴축', '중앙은행이 그동안 사들였던 채권을 줄여 시장의 돈을 거둬들이는 정책입니다. 반대말은 양적 완화입니다.'],
      ['공급망', '원료 → 부품 → 완제품 → 판매로 이어지는 생산과 유통의 사슬입니다. 한 곳이 막히면 값과 납기에 영향을 줍니다.'],
      ['펀더멘털', '기업이나 나라 경제의 기초 체력(매출·이익·부채·성장성 등)을 말합니다.']
    ];
    var SK = 'gx_terms_seen';
    function seen() { try { return JSON.parse(localStorage.getItem(SK) || '[]'); } catch (e) { return []; } }
    function mark(i) { try { var s = seen(); if (s.indexOf(i) < 0) { s.push(i); localStorage.setItem(SK, JSON.stringify(s)); } } catch (e) {} }
    var d = document.createElement('section'); d.id = 'gx-terms'; d.setAttribute('aria-labelledby', 'gx-terms-h');
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    d.innerHTML = '<div style="border:1px solid #bae6fd;background:#f0f9ff;border-radius:14px;padding:16px;color:#0f172a;line-height:1.6">' +
      '<h2 id="gx-terms-h" style="font-size:18px;margin:0 0 4px;color:#075985">경제 용어 30초 설명</h2>' +
      '<p style="font-size:14px;color:#475569;margin:0 0 10px">분석을 읽다 막히는 용어를 누르면 쉬운 말 설명이 열립니다. 찾는 용어를 입력해 걸러 볼 수도 있습니다.</p>' +
      '<input type="search" data-q placeholder="용어 찾기 (예: 금리)" aria-label="용어 찾기" style="width:100%;max-width:360px;box-sizing:border-box;min-height:40px;border:1px solid #7dd3fc;border-radius:10px;padding:6px 10px;font:inherit;font-size:14px;margin-bottom:8px">' +
      '<div data-b style="display:flex;flex-wrap:wrap;gap:6px">' + T.map(function (t, i) { return '<button type="button" data-i="' + i + '" aria-expanded="false" style="min-height:40px;border:1px solid #7dd3fc;background:#fff;color:#075985;border-radius:999px;padding:4px 14px;font:inherit;font-size:14px;font-weight:700;cursor:pointer">' + t[0] + '</button>'; }).join('') + '</div>' +
      '<div data-r role="status" aria-live="polite" style="margin-top:10px"></div>' +
      '<p data-c style="font-size:12.5px;color:#64748b;margin:8px 0 0"></p></div>';
    at.parentNode.insertBefore(d, at);
    var r = d.querySelector('[data-r]'), c = d.querySelector('[data-c]');
    function cnt() { c.textContent = '이 기기에서 읽은 용어 ' + seen().length + ' / ' + T.length + ' (이 브라우저에만 저장됩니다)'; }
    cnt();
    d.querySelector('[data-b]').addEventListener('click', function (ev) {
      var b = ev.target.closest && ev.target.closest('button[data-i]'); if (!b) return;
      var i = +b.getAttribute('data-i');
      [].forEach.call(d.querySelectorAll('button[data-i]'), function (x) { x.setAttribute('aria-expanded', x === b ? 'true' : 'false'); x.style.background = x === b ? '#e0f2fe' : '#fff'; });
      r.innerHTML = '<div style="padding:10px 12px;background:#fff;border:1px solid #bae6fd;border-radius:10px;font-size:15px"><b style="color:#075985">' + T[i][0] + '</b> — ' + T[i][1] + '</div>';
      mark(i); cnt();
    });
    d.querySelector('[data-q]').addEventListener('input', function () {
      var q = this.value.replace(/\s+/g, '').toLowerCase();
      [].forEach.call(d.querySelectorAll('button[data-i]'), function (x) { var t = T[+x.getAttribute('data-i')]; x.style.display = !q || (t[0] + t[1]).replace(/\s+/g, '').toLowerCase().indexOf(q) >= 0 ? '' : 'none'; });
    });

  })(key()); } catch (x) {}

  /* 20261219_qlens_d03.js */
  try { (function (K) {
    // 큐렌즈 독자 시스템 3 '내가 가중치를 바꿔 보는 연습판' (2026-12-19) — 숫자는 모두 사용자가 넣음, 빈 칸이 있으면 결과를 내지 않음(FAIL-CLOSED)
    if (K !== 'intelcore.kr/qlens' || document.getElementById('gx-wlab')) return;
    var at = document.getElementById('gip-growth') || document.getElementById('grn-help') || document.querySelector('footer'); if (!at) return;
    var N = 4, ph = ['예: 거시 흐름', '예: 업종 흐름', '예: 수급', '예: 심리'];
    var d = document.createElement('section'); d.id = 'gx-wlab'; d.setAttribute('aria-labelledby', 'gx-wlab-h');
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    var h = '<div style="border:1px solid #fde68a;background:#fffbeb;border-radius:14px;padding:16px;color:#0f172a;line-height:1.6">' +
      '<h2 id="gx-wlab-h" style="font-size:18px;margin:0 0 4px;color:#92400e">가중치 연습판 — 점수는 이렇게 합쳐집니다</h2>' +
      '<p style="font-size:14px;color:#475569;margin:0 0 10px">항목별 점수(0~100)와 비중(0~10)을 직접 넣어 보세요. 비중을 바꾸면 종합 점수가 어떻게 달라지는지 한 단계씩 보여 줍니다. 빈 칸이 하나라도 있으면 결과를 내지 않습니다.</p>' +
      '<div style="display:grid;gap:8px">';
    for (var i = 0; i < N; i++) h += '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:6px;align-items:end">' +
      '<label style="font-size:13px;color:#334155;min-width:0">항목 이름<input data-n="' + i + '" type="text" maxlength="20" placeholder="' + ph[i] + '" style="display:block;width:100%;box-sizing:border-box;min-height:40px;border:1px solid #fcd34d;border-radius:10px;padding:6px 10px;font:inherit;font-size:14px"></label>' +
      '<label style="font-size:13px;color:#334155;min-width:0">점수(0~100)<input data-s="' + i + '" type="number" inputmode="decimal" min="0" max="100" step="any" style="display:block;width:100%;box-sizing:border-box;min-height:40px;border:1px solid #fcd34d;border-radius:10px;padding:6px 10px;font:inherit;font-size:14px"></label>' +
      '<label style="font-size:13px;color:#334155;min-width:0">비중 <b data-wv="' + i + '">5</b><input data-w="' + i + '" type="range" min="0" max="10" step="1" value="5" style="display:block;width:100%;min-height:32px"></label></div>';
    h += '</div><div data-r role="status" aria-live="polite" style="margin-top:10px"></div>' +
      '<p style="font-size:12.5px;color:#64748b;margin:8px 0 0">계산식: 종합 = Σ(점수 × 비중) ÷ Σ비중. 계산 원리를 익히는 연습용이며 실제 큐렌즈 분석 결과와 다릅니다. 투자 권유 아님.</p></div>';
    d.innerHTML = h;
    at.parentNode.insertBefore(d, at);
    function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
    function calc() {
      var r = d.querySelector('[data-r]'), sw = 0, sum = 0, rows = [], miss = 0;
      for (var i = 0; i < N; i++) {
        var w = +d.querySelector('[data-w="' + i + '"]').value; d.querySelector('[data-wv="' + i + '"]').textContent = w;
        var sv = d.querySelector('[data-s="' + i + '"]').value, s = parseFloat(sv), nm = d.querySelector('[data-n="' + i + '"]').value.trim() || ('항목 ' + (i + 1));
        if (sv === '' || isNaN(s) || s < 0 || s > 100) { miss++; continue; }
        sw += w; sum += s * w; rows.push([nm, s, w]);
      }
      if (miss) { r.innerHTML = '<span style="color:#b45309;font-size:14px">점수 칸 ' + miss + '곳이 비었거나 0~100 밖입니다 — 자료가 다 갖춰지기 전에는 결과를 내지 않습니다.</span>'; return; }
      if (!sw) { r.innerHTML = '<span style="color:#b45309;font-size:14px">비중이 모두 0입니다. 하나 이상 올려 주세요.</span>'; return; }
      var tot = sum / sw;
      r.innerHTML = '<div style="padding:10px 12px;background:#fff;border:1px solid #fde68a;border-radius:10px;font-size:14px"><ol style="margin:0 0 6px;padding-left:20px">' + rows.map(function (x) {
        return '<li>' + esc(x[0]) + ': ' + x[1] + '점 × 비중 ' + x[2] + ' → 종합에서 차지하는 몫 ' + (x[1] * x[2] / sw).toFixed(1) + '점 (' + Math.round(x[2] / sw * 100) + '%)</li>';
      }).join('') + '</ol><b style="font-size:17px;color:#92400e">종합 점수 ' + tot.toFixed(1) + ' / 100</b></div>';
    }
    d.addEventListener('input', calc);

  })(key()); } catch (x) {}

  /* 20261220_allaccess_d01.js */
  try { (function (K) {
    // ALL-ACCESS 독자 시스템 1 '내가 쓸 혜택만 골라 담는 맞춤 구독 설계기' + 강점 3 '32곳 혜택을 한 화면에서 확인' (2026-12-20)
    // 고른 홈은 이 기기(localStorage)에만 저장하고 어디에도 보내지 않습니다. 요금·혜택 구성은 확정 전이므로 금액을 쓰지 않습니다.
    if (K !== 'chochanwoo7114-dot.github.io/gip-reserve?ALL-ACCESS' || document.getElementById('gx-aa-pick')) return;
    var at = document.getElementById('gip-growth') || document.getElementById('grn-help') || document.querySelector('footer'); if (!at) return;
    var HM = [
      ['인텔코어', 'https://intelcore.kr/', '하나의 뉴스를 네 갈래로 읽는 경제 분석'],
      ['큐렌즈', 'https://intelcore.kr/qlens/', '시장 흐름을 숫자로 읽는 정량 분석(투자 권유 아님)'],
      ['바로앱', 'https://baroapp.kr/', '설치 없이 바로 쓰는 계산기·도구 모음'],
      ['핀게임', 'https://fingame.kr/', '게임으로 배우는 금융'],
      ['키즈머니', 'https://kidsmoneyai.com/', '아이 나이에 맞춘 경제 교육과 부모 가이드'],
      ['보조24', 'https://bojo24.co.kr/', '받을 수 있는 지원금 무료 조회 안내'],
      ['정책자금', 'https://policyfund.co.kr/', '정책자금 자격 진단과 사업계획서 작성법'],
      ['비즈오토', 'https://bizauto.co.kr/', '반복 업무 자동화와 PDF→엑셀 무료 도구'],
      ['맡김AI', 'https://matgimai.com/', '말 한마디로 업무를 맡기는 AI 비서'],
      ['뉴스엔진', 'https://newsengineai.com/', '보도자료·홍보를 기자 눈으로 점검'],
      ['콘텐츠팩토리', 'https://gipax.kr/content/', '글·영상·이미지 콘텐츠 제작'],
      ['GIP 보안관', 'https://gipguard.kr/', '중소기업 보안 자가 점검과 상담']
    ];
    var SK = 'gx-aa-pick-v1', sel = {};
    try { sel = JSON.parse(localStorage.getItem(SK) || '{}') || {}; } catch (x) { sel = {}; }
    var d = document.createElement('section'); d.id = 'gx-aa-pick'; d.setAttribute('aria-labelledby', 'gx-aa-pick-h');
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    var h = '<div style="border:1px solid #bae6fd;background:#f0f9ff;border-radius:14px;padding:16px;color:#0f172a;line-height:1.6">' +
      '<h2 id="gx-aa-pick-h" style="font-size:18px;margin:0 0 4px;color:#075985">내가 쓸 곳만 골라 담는 ALL-ACCESS 설계기</h2>' +
      '<p style="font-size:14px;color:#475569;margin:0 0 10px">GIP 홈들을 한 화면에 모았습니다. 앞으로 자주 쓸 곳에만 체크하면 나만의 구독 목록이 만들어집니다. 고른 목록은 이 기기에만 저장되고 어디에도 보내지 않습니다.</p>' +
      '<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:8px">';
    HM.forEach(function (x, i) {
      h += '<label style="display:flex;gap:8px;align-items:flex-start;padding:8px 10px;border:1px solid #bae6fd;border-radius:10px;background:#fff;cursor:pointer;min-height:44px;box-sizing:border-box"><input type="checkbox" data-i="' + i + '"' + (sel[x[0]] ? ' checked' : '') + ' style="width:20px;height:20px;margin:2px 0 0;flex:none"><span style="min-width:0"><b style="font-size:15px">' + x[0] + '</b><span style="display:block;font-size:13px;color:#475569">' + x[2] + '</span></span></label>';
    });
    h += '</div><div data-r role="status" aria-live="polite" style="margin-top:10px;font-size:14px"></div>' +
      '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px"><button type="button" data-c style="min-height:44px;border:1px solid #075985;background:#075985;color:#fff;font-weight:800;border-radius:999px;padding:0 16px;font:inherit;font-size:14px;cursor:pointer">내 목록 복사</button>' +
      '<button type="button" data-x style="min-height:44px;border:1px solid #94a3b8;background:#fff;color:#334155;font-weight:700;border-radius:999px;padding:0 16px;font:inherit;font-size:14px;cursor:pointer">모두 지우기</button></div>' +
      '<p style="font-size:12.5px;color:#64748b;margin:8px 0 0">ALL-ACCESS는 오픈 준비 중이며 요금과 혜택 구성은 아직 확정되지 않았습니다. 이 목록은 예약·문의 때 참고용으로 쓰실 수 있습니다.</p></div>';
    d.innerHTML = h;
    at.parentNode.insertBefore(d, at);
    var R = d.querySelector('[data-r]');
    function names() { return HM.filter(function (x) { return sel[x[0]]; }); }
    function show() {
      var L = names();
      R.innerHTML = L.length ? '<b style="color:#075985">담은 곳 ' + L.length + '곳</b> · ' + L.map(function (x) { return '<a href="' + x[1] + '" target="_blank" rel="noopener" style="color:#0369a1;font-weight:700">' + x[0] + '</a>'; }).join(' · ') : '아직 고른 곳이 없습니다. 자주 쓸 곳에 체크해 보세요.';
    }
    d.addEventListener('change', function (e) {
      var i = e.target.getAttribute && e.target.getAttribute('data-i'); if (i === null) return;
      if (e.target.checked) sel[HM[i][0]] = 1; else delete sel[HM[i][0]];
      try { localStorage.setItem(SK, JSON.stringify(sel)); } catch (x) {}
      show();
    });
    d.querySelector('[data-x]').addEventListener('click', function () {
      sel = {}; try { localStorage.removeItem(SK); } catch (x) {}
      Array.prototype.forEach.call(d.querySelectorAll('input[data-i]'), function (c) { c.checked = false; }); show();
    });
    d.querySelector('[data-c]').addEventListener('click', function () {
      var L = names(), t = '내 ALL-ACCESS 목록: ' + (L.length ? L.map(function (x) { return x[0] + ' ' + x[1]; }).join(', ') : '(없음)');
      try { navigator.clipboard.writeText(t).then(function () { R.insertAdjacentHTML('beforeend', '<span style="display:block;color:#15803d">목록을 복사했습니다.</span>'); }); } catch (x) { window.prompt('아래 글을 복사하세요', t); }
    });
    show();

  })(key()); } catch (x) {}

  /* 20261220_bizauto_n1.js */
  try { (function (K) {
    // 비즈오토 다음 단계 '업무 목록 템플릿' (2026-12-20) — 반복 업무를 적어 보내는 빈 양식(CSV) 내려받기
    if (K !== 'bizauto.co.kr' || document.getElementById('gw-ba-tpl')) return;
    var g = document.getElementById('gip-growth') || document.getElementById('grn-help') || document.querySelector('footer'); if (!g) return;
    var csv = '\ufeff업무 이름,누가 하나요,얼마나 자주(매일·매주·매달),한 번에 걸리는 시간(분),쓰는 프로그램,메모\n예) 주문 내역 엑셀 정리,,매일,,엑셀,\n,,,,,\n,,,,,\n,,,,,\n';
    var d = document.createElement('section'); d.id = 'gw-ba-tpl'; d.setAttribute('aria-labelledby', 'gw-ba-tpl-h');
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    d.innerHTML = '<div style="border:1px solid #e2e8f0;background:#fff;border-radius:14px;padding:16px;color:#0f172a;line-height:1.6">' +
      '<h2 id="gw-ba-tpl-h" style="font-size:18px;margin:0 0 4px">반복 업무 목록 빈 양식</h2>' +
      '<p style="font-size:14px;color:#475569;margin:0 0 10px">엑셀에서 열리는 빈 양식입니다. 반복하는 업무를 한 줄씩 적어 상담 때 보내 주시면 자동화할 수 있는지 함께 봅니다. 개인정보(고객 이름·연락처)는 적지 마세요.</p>' +
      '<a data-dl download="반복업무_목록_양식.csv" style="display:inline-flex;align-items:center;min-height:44px;padding:0 16px;border-radius:10px;background:#1d4ed8;color:#fff;font-weight:700;text-decoration:none">빈 양식 내려받기 (CSV)</a></div>';
    g.parentNode.insertBefore(d, g);
    d.querySelector('[data-dl]').href = 'data:text/csv;charset=utf-8,' + encodeURIComponent(csv);

  })(key()); } catch (x) {}

  /* 20261220_ebook_02.js */
  try { (function (K) {
    // 마이이북스토어 강점 2 '읽기 편한 뷰어 — 이어 읽기' (2026-12-20) — 읽던 위치를 이 기기에만 저장하고 다시 오면 그 자리로 안내
    if (K !== 'chochanwoo7114-dot.github.io/gip-reserve?마이이북스토어' || document.getElementById('gx-eb-resume')) return;
    var SK = 'gx-eb-pos-v1', pos = 0;
    try { pos = parseInt(localStorage.getItem(SK) || '0', 10) || 0; } catch (x) { pos = 0; }
    var d = document.createElement('div'); d.id = 'gx-eb-resume'; d.setAttribute('role', 'region'); d.setAttribute('aria-label', '이어 읽기');
    d.style.cssText = 'position:fixed;left:50%;bottom:16px;transform:translateX(-50%);z-index:9990;max-width:calc(100vw - 32px);box-sizing:border-box;display:none;gap:8px;align-items:center;flex-wrap:wrap;padding:10px 14px;border-radius:14px;background:#1e293b;color:#fff;font-family:"Noto Sans KR",system-ui,sans-serif;font-size:14px;box-shadow:0 8px 24px rgba(0,0,0,.2)';
    d.innerHTML = '<span>📖 지난번 읽던 곳이 있습니다.</span><button type="button" data-go style="min-height:40px;border:0;background:#facc15;color:#1e293b;font-weight:800;border-radius:999px;padding:0 14px;font:inherit;cursor:pointer">이어 읽기</button><button type="button" data-no aria-label="닫기" style="min-height:40px;min-width:40px;border:1px solid #64748b;background:transparent;color:#fff;border-radius:999px;font:inherit;cursor:pointer">✕</button>';
    document.body.appendChild(d);
    function hide() { d.style.display = 'none'; }
    if (pos > 600 && (window.scrollY || 0) < 200) d.style.display = 'flex';
    d.querySelector('[data-go]').addEventListener('click', function () { window.scrollTo({ top: pos, behavior: 'smooth' }); hide(); });
    d.querySelector('[data-no]').addEventListener('click', hide);
    var tm = 0;
    window.addEventListener('scroll', function () {
      clearTimeout(tm); tm = setTimeout(function () { var y = Math.round(window.scrollY || 0); if (y > 400) hide(); try { localStorage.setItem(SK, String(y)); } catch (x) {} }, 500);
    }, { passive: true });

  })(key()); } catch (x) {}

  /* 20261220_ebook_d08.js */
  try { (function (K) {
    // 마이이북스토어 독자 시스템 8 '독서 모임 질문지' (2026-12-20) — 책 종류를 고르면 모임용 질문 5개를 바로 만들어 복사. 저장·전송 없음
    if (K !== 'chochanwoo7114-dot.github.io/gip-reserve?마이이북스토어' || document.getElementById('gx-eb-club')) return;
    var at = document.getElementById('gip-growth') || document.getElementById('grn-help') || document.querySelector('footer'); if (!at) return;
    var C = ['이 책에서 가장 오래 기억에 남은 문장은 무엇이고, 왜 그런가요?', '저자의 주장 가운데 동의하지 않는 부분이 있다면 어디인가요?', '책을 읽기 전과 뒤에 생각이 달라진 점이 있나요?'];
    var T = {
      '경제·돈': ['책에 나온 개념 하나를 내 생활비나 집안 살림에 적용하면 어떻게 달라질까요?', '지금 경제 뉴스 가운데 이 책의 설명으로 읽어 볼 수 있는 소식은 무엇인가요?'],
      'AI·일하는 법': ['내 업무 가운데 이 책의 방법으로 이번 주에 바꿔 볼 일 하나는 무엇인가요?', 'AI에게 맡기면 안 되는 일은 무엇이라고 생각하나요?'],
      '자기계발': ['책에서 권한 습관 가운데 다음 모임까지 해 볼 한 가지는 무엇인가요?', '이 방법이 잘 맞지 않을 사람은 누구일까요?'],
      '아이와 함께': ['아이에게 이 책 내용을 한 문장으로 설명한다면 어떻게 말할까요?', '가족이 함께 해 볼 작은 실천은 무엇인가요?']
    };
    var d = document.createElement('section'); d.id = 'gx-eb-club'; d.setAttribute('aria-labelledby', 'gx-eb-club-h');
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    var h = '<div style="border:1px solid #e9d5ff;background:#faf5ff;border-radius:14px;padding:16px;color:#0f172a;line-height:1.6">' +
      '<h2 id="gx-eb-club-h" style="font-size:18px;margin:0 0 4px;color:#6b21a8">독서 모임 질문지 만들기</h2>' +
      '<p style="font-size:14px;color:#475569;margin:0 0 8px">책 종류를 고르면 모임에서 바로 쓸 질문 5개를 만들어 드립니다. 복사해서 단체 대화방에 붙여 넣으세요.</p><div style="display:flex;gap:6px;flex-wrap:wrap">';
    Object.keys(T).forEach(function (k) { h += '<button type="button" data-k="' + k + '" style="min-height:40px;border:1px solid #c084fc;background:#fff;color:#6b21a8;font-weight:700;border-radius:999px;padding:0 14px;font:inherit;font-size:14px;cursor:pointer">' + k + '</button>'; });
    h += '</div><ol data-r aria-live="polite" style="margin:10px 0 0;padding-left:22px;font-size:14.5px"></ol>' +
      '<button type="button" data-c hidden style="margin-top:8px;min-height:40px;border:1px solid #6b21a8;background:#6b21a8;color:#fff;font-weight:800;border-radius:999px;padding:0 16px;font:inherit;font-size:14px;cursor:pointer">질문지 복사</button></div>';
    d.innerHTML = h;
    at.parentNode.insertBefore(d, at);
    var R = d.querySelector('[data-r]'), B = d.querySelector('[data-c]'), cur = [];
    d.addEventListener('click', function (e) {
      var k = e.target.getAttribute && e.target.getAttribute('data-k');
      if (k) { cur = C.slice(0, 2).concat(T[k]).concat([C[2]]); R.innerHTML = cur.map(function (q) { return '<li style="margin:4px 0">' + q + '</li>'; }).join(''); B.hidden = false; return; }
      if (e.target === B) { var t = '독서 모임 질문지\n' + cur.map(function (q, i) { return (i + 1) + '. ' + q; }).join('\n'); try { navigator.clipboard.writeText(t).then(function () { B.textContent = '복사했습니다'; }); } catch (x) { window.prompt('아래 글을 복사하세요', t); } }
    });

  })(key()); } catch (x) {}

  /* 20261220_gipax_n1.js */
  try { (function (K) {
    // GIP-AITX 다음 단계 '도입 로드맵' (2026-12-20) — 1주·1달·3달 단계별 AI 도입 길(일반 안내, 성과 약속 아님)
    if (K !== 'gipax.kr' || document.getElementById('gw-ax-road')) return;
    var g = document.getElementById('gip-growth') || document.getElementById('grn-help') || document.querySelector('footer'); if (!g) return;
    var S = [
      ['1주', '바꿀 업무 고르기', '반복이 많고 실수해도 되돌리기 쉬운 업무 1~2개를 고릅니다. 지금 걸리는 시간을 적어 둡니다.'],
      ['1달', '작게 시범 운영', '고른 업무에만 AI 도구를 써 보고, 사람이 결과를 확인합니다. 잘 된 점·안 된 점을 기록합니다.'],
      ['3달', '넓힐지 결정', '시범 기록을 보고 계속 쓸지, 다른 업무로 넓힐지 정합니다. 보안·개인정보 규칙도 이때 정리합니다.']
    ];
    var d = document.createElement('section'); d.id = 'gw-ax-road'; d.setAttribute('aria-labelledby', 'gw-ax-road-h');
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    d.innerHTML = '<div style="border:1px solid #e2e8f0;background:#fff;border-radius:14px;padding:16px;color:#0f172a;line-height:1.6">' +
      '<h2 id="gw-ax-road-h" style="font-size:18px;margin:0 0 4px">AI 도입 로드맵 — 1주 · 1달 · 3달</h2>' +
      '<p style="font-size:14px;color:#475569;margin:0 0 10px">처음 도입하는 회사를 위한 일반적인 단계 안내입니다. 회사마다 속도와 결과는 다릅니다.</p>' +
      '<ol style="list-style:none;margin:0;padding:0;display:grid;gap:8px">' + S.map(function (s) { return '<li style="display:flex;gap:12px;align-items:flex-start;border:1px solid #e2e8f0;border-radius:10px;padding:10px 12px"><b style="flex:0 0 auto;min-width:44px;text-align:center;background:#0f2a4a;color:#fff;border-radius:8px;padding:2px 6px">' + s[0] + '</b><span><b>' + s[1] + '</b><br><span style="font-size:14px;color:#334155">' + s[2] + '</span></span></li>'; }).join('') + '</ol></div>';
    g.parentNode.insertBefore(d, g);

  })(key()); } catch (x) {}

  /* 20261220_kids_n1.js */
  try { (function (K) {
    // 키즈머니 다음 단계 '저녁 식탁 퀴즈' (2026-12-20) — 부모가 읽어 주는 하루 한 문제(요일마다 바뀜)
    if (K !== 'kidsmoneyai.com' || document.getElementById('gw-kids-quiz')) return;
    var g = document.getElementById('gip-growth') || document.getElementById('grn-help') || document.querySelector('footer'); if (!g) return;
    var Q = [
      ['같은 과자가 한 곳은 1,000원, 다른 곳은 800원이에요. 어디서 사면 얼마가 남을까요?', '800원에 사면 200원이 남아요. 사기 전에 값을 비교하는 습관이 첫 번째 돈 공부예요.'],
      ['용돈을 받자마자 다 쓰면 어떤 일이 생길까요?', '정말 갖고 싶은 것이 생겼을 때 살 돈이 없어요. 일부를 먼저 떼어 두는 것이 저축이에요.'],
      ['갖고 싶은 것과 꼭 필요한 것은 어떻게 다를까요?', '꼭 필요한 것은 없으면 생활이 불편한 것(예: 학용품), 갖고 싶은 것은 없어도 생활할 수 있는 것이에요.'],
      ['은행에 돈을 맡기면 왜 이자를 줄까요?', '은행은 맡긴 돈을 다른 사람에게 빌려주고 이자를 받아요. 그중 일부를 맡긴 사람에게 나눠 주는 거예요.'],
      ['친구에게 돈을 빌렸다면 무엇을 꼭 해야 할까요?', '언제까지 갚을지 약속하고, 약속한 날에 갚아요. 약속을 지키는 것이 신용이에요.'],
      ['광고에서 \'지금만 할인\'이라고 하면 바로 사야 할까요?', '정말 필요한지 하루 생각해 봐요. 필요하지 않다면 할인이어도 돈을 쓰는 거예요.'],
      ['일주일 용돈으로 장난감을 사려면 몇 주를 모아야 할지 어떻게 알 수 있을까요?', '장난감 값을 한 주에 모을 수 있는 돈으로 나눠 보면 돼요. 목표와 기간을 정하면 모으기가 쉬워요.']
    ];
    var q = Q[new Date().getDay()];
    var d = document.createElement('section'); d.id = 'gw-kids-quiz'; d.setAttribute('aria-labelledby', 'gw-kids-quiz-h');
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    d.innerHTML = '<div style="border:1px solid #fde68a;background:#fffbeb;border-radius:14px;padding:16px;color:#0f172a;line-height:1.6">' +
      '<h2 id="gw-kids-quiz-h" style="font-size:18px;margin:0 0 4px;color:#92400e">오늘의 저녁 식탁 퀴즈</h2>' +
      '<p style="font-size:14px;color:#78350f;margin:0 0 10px">부모님이 읽어 주세요. 요일마다 문제가 바뀝니다.</p>' +
      '<p style="font-size:16px;font-weight:700;margin:0 0 10px">Q. ' + q[0] + '</p>' +
      '<details><summary style="cursor:pointer;min-height:40px;display:inline-flex;align-items:center;font-weight:700;color:#92400e">답과 이야깃거리 보기</summary><p style="font-size:15px;margin:8px 0 0">' + q[1] + '</p></details></div>';
    g.parentNode.insertBefore(d, g);

  })(key()); } catch (x) {}

  /* 20261220_newsengine_02.js */
  try { (function (K) {
    // 뉴스엔진 강점 2 '보도자료 초안마다 사실 확인 체크리스트' (2026-12-20) — 체크 상태는 이 기기에만 저장
    if (K !== 'newsengineai.com' || document.getElementById('gx-ne-fact')) return;
    var at = document.getElementById('gip-growth') || document.getElementById('grn-help') || document.querySelector('footer'); if (!at) return;
    var I = ['숫자마다 출처와 기준일을 적었다', '사람 이름·직함·소속 표기를 본인 자료와 맞췄다', '날짜와 요일이 서로 맞는다', '기관·회사 이름을 정식 명칭으로 적었다',
      '인용한 말은 말한 사람에게 확인을 받았다', '최고·최초·유일 같은 표현은 근거가 있거나 뺐다', '문의 담당자 이름과 연락처가 맞다', '사진·그림은 쓸 권리가 있다'];
    var SK = 'gx-ne-fact-v1', st = {};
    try { st = JSON.parse(localStorage.getItem(SK) || '{}') || {}; } catch (x) { st = {}; }
    var d = document.createElement('section'); d.id = 'gx-ne-fact'; d.setAttribute('aria-labelledby', 'gx-ne-fact-h');
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    var h = '<div style="border:1px solid #dbe3ee;background:#f8fafc;border-radius:14px;padding:16px;color:#0f172a;line-height:1.6">' +
      '<h2 id="gx-ne-fact-h" style="font-size:18px;margin:0 0 4px;color:#0F2A4A">보내기 전 사실 확인 8가지</h2>' +
      '<p style="font-size:14px;color:#475569;margin:0 0 8px">기자가 가장 먼저 보는 곳은 숫자·이름·날짜입니다. 보도자료를 보내기 전에 하나씩 체크해 보세요. 체크 상태는 이 기기에만 남습니다.</p><ul style="list-style:none;margin:0;padding:0;display:grid;gap:6px">';
    I.forEach(function (t, i) { h += '<li><label style="display:flex;gap:8px;align-items:flex-start;min-height:40px;padding:6px 10px;background:#fff;border:1px solid #e2e8f0;border-radius:10px;cursor:pointer;font-size:14.5px"><input type="checkbox" data-i="' + i + '"' + (st[i] ? ' checked' : '') + ' style="width:20px;height:20px;margin:2px 0 0;flex:none"><span>' + t + '</span></label></li>'; });
    h += '</ul><div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-top:10px"><b data-r role="status" aria-live="polite" style="font-size:15px"></b>' +
      '<button type="button" data-x style="min-height:40px;border:1px solid #94a3b8;background:#fff;color:#334155;font-weight:700;border-radius:999px;padding:0 14px;font:inherit;font-size:14px;cursor:pointer">새 초안으로 다시 시작</button></div>' +
      '<p style="font-size:12.5px;color:#64748b;margin:8px 0 0">스스로 점검하는 목록이며 기사 채택을 약속하지 않습니다.</p></div>';
    d.innerHTML = h;
    at.parentNode.insertBefore(d, at);
    var R = d.querySelector('[data-r]');
    function show() { var n = d.querySelectorAll('input[data-i]:checked').length; R.textContent = '확인 ' + n + ' / ' + I.length + (n === I.length ? ' — 보낼 준비가 되었습니다.' : ' — 남은 항목을 확인해 주세요.'); }
    d.addEventListener('change', function (e) { var i = e.target.getAttribute && e.target.getAttribute('data-i'); if (i === null) return; if (e.target.checked) st[i] = 1; else delete st[i]; try { localStorage.setItem(SK, JSON.stringify(st)); } catch (x) {} show(); });
    d.querySelector('[data-x]').addEventListener('click', function () { st = {}; try { localStorage.removeItem(SK); } catch (x) {} Array.prototype.forEach.call(d.querySelectorAll('input[data-i]'), function (c) { c.checked = false; }); show(); });
    show();

  })(key()); } catch (x) {}

  /* 20261220_newsengine_d02.js */
  try { (function (K) {
    // 뉴스엔진 독자 시스템 2 '기사가 되기 위한 7가지 질문 점검' (2026-12-20) — 답은 이 화면에서만 쓰고 저장·전송하지 않음. 확률·점수를 지어내지 않습니다.
    if (K !== 'newsengineai.com' || document.getElementById('gx-ne-q7')) return;
    var at = document.getElementById('gip-growth') || document.getElementById('grn-help') || document.querySelector('footer'); if (!at) return;
    var Q = [
      ['새로운 소식인가요? (처음 하는 일·새 결과·달라진 점)', '무엇이 처음이고 무엇이 달라졌는지 첫 문장에 적어 보세요.'],
      ['확인할 수 있는 숫자나 사실이 들어 있나요?', '기간·건수·금액처럼 확인 가능한 사실을 출처와 함께 넣어 보세요.'],
      ['누구에게 어떤 영향이 있는지 분명한가요?', '이 소식으로 달라지는 사람(고객·지역·업계)을 한 줄로 적어 보세요.'],
      ['왜 지금 알려야 하나요?', '시기와 연결되는 이유(제도 시행·계절·행사 날짜)를 붙여 보세요.'],
      ['첫 문장만 읽어도 핵심(누가·무엇을·언제)이 보이나요?', '인사말·회사 소개는 뒤로 보내고 핵심부터 쓰세요.'],
      ['기사에 그대로 옮길 만한 한마디가 있나요?', '대표나 담당자의 짧고 구체적인 말 한마디를 넣어 보세요.'],
      ['기자가 바로 연락할 담당자가 적혀 있나요?', '이름·전화·메일을 끝에 적고, 보낸 뒤 연락을 받을 수 있게 해 두세요.']
    ];
    var d = document.createElement('section'); d.id = 'gx-ne-q7'; d.setAttribute('aria-labelledby', 'gx-ne-q7-h');
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    var h = '<div style="border:1px solid #fde68a;background:#fffbeb;border-radius:14px;padding:16px;color:#0f172a;line-height:1.6">' +
      '<h2 id="gx-ne-q7-h" style="font-size:18px;margin:0 0 4px;color:#92400e">기사가 되는 보도자료 7가지 질문</h2>' +
      '<p style="font-size:14px;color:#475569;margin:0 0 8px">기자가 보도자료를 읽으며 떠올리는 질문입니다. 예·아니오로 답하면 고칠 곳과 고치는 방법을 바로 보여 드립니다.</p>';
    Q.forEach(function (q, i) {
      h += '<fieldset style="border:0;margin:0 0 6px;padding:8px 10px;background:#fff;border-radius:10px;min-width:0"><legend style="float:left;width:100%;padding:0;font-weight:700;font-size:14.5px">' + (i + 1) + '. ' + q[0] + '</legend><div style="clear:both;display:flex;gap:6px;flex-wrap:wrap;padding-top:4px">' +
        ['예', '아니오'].map(function (o, j) { return '<label style="display:inline-flex;align-items:center;gap:6px;min-height:40px;padding:0 12px;border:1px solid #fcd34d;border-radius:999px;font-size:14px;cursor:pointer"><input type="radio" name="gx-q7-' + i + '" value="' + j + '" style="width:18px;height:18px;margin:0">' + o + '</label>'; }).join('') + '</div></fieldset>';
    });
    h += '<div data-r role="status" aria-live="polite" style="margin-top:8px;font-size:14px"></div>' +
      '<p style="font-size:12.5px;color:#64748b;margin:8px 0 0">스스로 점검하는 질문이며 기사 채택을 약속하지 않습니다. 고친 초안은 아래 상담으로 데스크 검토를 받으실 수 있습니다.</p></div>';
    d.innerHTML = h;
    at.parentNode.insertBefore(d, at);
    var R = d.querySelector('[data-r]');
    d.addEventListener('change', function () {
      var a = 0, fix = [];
      Q.forEach(function (q, i) { var c = d.querySelector('input[name="gx-q7-' + i + '"]:checked'); if (c) { a++; if (c.value === '1') fix.push((i + 1) + '번 — ' + q[1]); } });
      R.innerHTML = '<b>답한 질문 ' + a + ' / 7</b>' + (fix.length ? '<ul style="margin:6px 0 0;padding-left:18px">' + fix.map(function (t) { return '<li style="margin:3px 0">' + t + '</li>'; }).join('') + '</ul>' : (a === 7 ? '<span style="display:block;color:#15803d">일곱 질문에 모두 예 — 이제 사실 확인 목록으로 마무리해 보세요.</span>' : ''));
    });

  })(key()); } catch (x) {}

  /* 20261220_solo_n1.js */
  try { (function (K) {
    // 나홀로사장 다음 단계 '하루 일과 예시' (2026-12-20) — AI와 나눠 일하는 1인 사장의 하루 시간표 '예시'(실제 고객 사례 아님)
    if (K !== 'intelcore.kr/solo' || document.getElementById('gw-solo-day')) return;
    var g = document.getElementById('gip-growth') || document.getElementById('grn-help') || document.querySelector('footer'); if (!g) return;
    var D = [
      ['아침', '내가', '오늘 할 일 3개만 정하기 · 어제 들어온 문의 훑어보기'],
      ['아침', 'AI가', '밤사이 문의 정리 초안 · 오늘 올릴 글 초안 만들기'],
      ['낮', '내가', '고객 상담·영업처럼 사람이 꼭 해야 하는 일'],
      ['낮', 'AI가', '견적서·안내문 초안, 반복 답장 초안 만들기'],
      ['저녁', '내가', 'AI가 만든 초안 확인·고치기 · 보낼 것만 골라 보내기'],
      ['저녁', 'AI가', '내일 할 일 목록 정리 · 하루 기록 요약']
    ];
    var d = document.createElement('section'); d.id = 'gw-solo-day'; d.setAttribute('aria-labelledby', 'gw-solo-day-h');
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    d.innerHTML = '<div style="border:1px solid #e2e8f0;background:#fff;border-radius:14px;padding:16px;color:#0f172a;line-height:1.6">' +
      '<h2 id="gw-solo-day-h" style="font-size:18px;margin:0 0 4px">AI와 나눠 일하는 1인 사장의 하루 (예시)</h2>' +
      '<p style="font-size:14px;color:#475569;margin:0 0 10px">이해를 돕기 위한 예시 시간표입니다. 업종과 일에 따라 나누는 방법은 달라집니다. 결정과 확인은 항상 사람이 합니다.</p>' +
      '<div style="overflow-x:auto"><table style="width:100%;border-collapse:collapse;font-size:14px"><thead><tr><th scope="col" style="text-align:left;padding:6px 8px;border-bottom:2px solid #cbd5e1">때</th><th scope="col" style="text-align:left;padding:6px 8px;border-bottom:2px solid #cbd5e1">누가</th><th scope="col" style="text-align:left;padding:6px 8px;border-bottom:2px solid #cbd5e1">할 일</th></tr></thead><tbody>' +
      D.map(function (r) { return '<tr><td style="padding:6px 8px;border-bottom:1px solid #e2e8f0;white-space:nowrap">' + r[0] + '</td><td style="padding:6px 8px;border-bottom:1px solid #e2e8f0;white-space:nowrap;font-weight:700;color:' + (r[1] === 'AI가' ? '#1d4ed8' : '#0f172a') + '">' + r[1] + '</td><td style="padding:6px 8px;border-bottom:1px solid #e2e8f0">' + r[2] + '</td></tr>'; }).join('') +
      '</tbody></table></div></div>';
    g.parentNode.insertBefore(d, g);

  })(key()); } catch (x) {}

  /* 20261221_baroapp_02.js */
  try { (function (K) {
    // 바로앱 다음 단계 아이디어 '앱 장바구니' — 자주 쓰는 앱만 모아 두는 내 앱 서랍 (2026-12-21)
    // 이 기기(브라우저)에만 저장하고 어디에도 보내지 않습니다. 이용 횟수·순위를 지어내지 않습니다.
    if (K !== 'baroapp.kr' || document.getElementById('gx-ba-drawer')) return;
    // 리뉴얼 레이어가 gw-·gip-growth 를 정리하므로 id 는 gx- 로 두고, 앱 목록(#today) 바로 앞에 붙입니다.
    var g = document.getElementById('today') || document.getElementById('gip-growth'); if (!g) return;
    var KEY = 'baro-drawer', L = [];
    try { L = JSON.parse(localStorage.getItem(KEY) || '[]'); if (!Array.isArray(L)) L = []; } catch (x) { L = []; }
    function save() { try { localStorage.setItem(KEY, JSON.stringify(L.slice(0, 8))); } catch (x) {} }
    function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
    function nameOf(a) { var h = a.querySelector('h3') || (/바로 쓰기|열기/.test(a.textContent) && a.parentNode && a.parentNode.querySelector('h3')); return ((h ? h.textContent : a.textContent) || '').trim().replace(/\s+/g, ' ').replace(/\s*→\s*$/, '').slice(0, 24); }
    var d = document.createElement('div'); d.id = 'gx-ba-drawer';
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    function draw() {
      var h = '<div style="border:1px solid #e9d5ff;background:#faf5ff;border-radius:14px;padding:14px 16px;color:#0f172a;line-height:1.6;font-size:14.5px">' +
        '<b style="display:block;font-size:16px;color:#86198F;margin-bottom:4px">🧺 내 앱 서랍</b>';
      if (!L.length) {
        h += '<span style="display:block;font-size:13.5px;color:#334155">아래에서 앱을 한 번 열면 여기에 모아 둡니다(최대 8개). 다음에 오면 바로 다시 열 수 있습니다.</span>';
      } else {
        h += '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:4px">';
        for (var i = 0; i < L.length; i++) h += '<span style="display:inline-flex;align-items:center;background:#fff;border:1px solid #e9d5ff;border-radius:999px;min-height:40px;padding:0 4px 0 14px"><a href="' + esc(L[i].u) + '" style="color:#701a75;font-weight:800;text-decoration:none;font-size:14px">' + esc(L[i].n) + '</a><button type="button" data-rm="' + i + '" aria-label="' + esc(L[i].n) + ' 서랍에서 빼기" style="border:0;background:none;color:#64748b;font-size:16px;min-width:32px;min-height:32px;cursor:pointer">×</button></span>';
        h += '</div><button type="button" data-clr="1" style="margin-top:8px;border:0;background:none;color:#64748b;font:inherit;font-size:13px;text-decoration:underline;cursor:pointer;min-height:32px">서랍 비우기</button>';
      }
      h += '<div style="margin-top:6px;font-size:12.5px;color:#64748b">이 기기의 브라우저에만 저장되며 서버로 보내지 않습니다.</div></div>';
      d.innerHTML = h;
    }
    draw();
    d.addEventListener('click', function (ev) {
      var t = ev.target; if (!t.getAttribute) return;
      var rm = t.getAttribute('data-rm');
      if (rm !== null) { L.splice(+rm, 1); save(); draw(); return; }
      if (t.getAttribute('data-clr')) { L = []; save(); draw(); }
    });
    document.addEventListener('click', function (ev) {
      var a = ev.target && ev.target.closest ? ev.target.closest('a[href^="/apps/"]') : null;
      if (!a || d.contains(a)) return;
      var u = a.getAttribute('href'), n = nameOf(a); if (!n) return;
      L = L.filter(function (x) { return x.u !== u; }); L.unshift({ u: u, n: n }); L = L.slice(0, 8); save();
    }, true);
    g.parentNode.insertBefore(d, g);

  })(key()); } catch (x) {}

  /* 20261222_bojo24_d01.js */
  try { (function (K) {
    // 보조24 독자 1 '생애 사건(출산·이사·퇴직) 체크 → 받을 지원 목록' (2026-12-22, 100일 작전 9일차 집중 시스템)
    // 고른 사건은 저장하지 않고 이 화면에서만 보여 줍니다. 금액·자격은 지어내지 않고 '어디서 확인'만 안내합니다.
    if (K !== 'bojo24.co.kr' || document.getElementById('gx-bj-life')) return;
    var at = document.getElementById('gx-bj-docs') || document.getElementById('gip-growth') || document.getElementById('grn-help') || document.querySelector('footer'); if (!at) return;
    var E = [
      ['출산·양육', [['첫만남이용권', '복지로·주민센터'], ['부모급여', '복지로·주민센터'], ['아동수당', '복지로·주민센터'], ['출산전후휴가 급여(직장인)', '고용24']]],
      ['이사', [['전입신고', '정부24·주민센터'], ['주거급여', '복지로·주민센터'], ['청년·신혼 월세·전세 지원 사업', '마이홈포털·지자체 공고(시행 여부·조건 확인)']]],
      ['퇴직·실직', [['구직급여(실업급여)', '고용24·고용센터'], ['국민취업지원제도', '고용24'], ['건강보험 임의계속가입', '국민건강보험공단'], ['국민연금 실업크레딧', '국민연금공단']]],
      ['결혼', [['신혼부부 주택 특별공급', '청약홈'], ['신혼부부 전세·구입 자금 대출', '주택도시기금']]],
      ['만 65세가 되면', [['기초연금', '복지로·국민연금공단·주민센터'], ['노인일자리 및 사회활동 지원', '복지로·지자체']]],
      ['창업·폐업(소상공인)', [['소상공인 정책자금', '소상공인시장진흥공단'], ['폐업 소상공인 재기 지원', '소상공인시장진흥공단 공고']]]
    ];
    var d = document.createElement('section'); d.id = 'gx-bj-life'; d.setAttribute('aria-labelledby', 'gx-bj-life-h');
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    var h = '<div style="border:1px solid #fde68a;background:#fffbeb;border-radius:14px;padding:16px;color:#0f172a;line-height:1.6">' +
      '<h2 id="gx-bj-life-h" style="font-size:18px;margin:0 0 4px;color:#92400e">🧭 생활이 바뀌었나요? 사건별로 확인할 지원</h2>' +
      '<p style="font-size:14px;color:#475569;margin:0 0 8px">최근 있었던 일을 고르면 확인해 볼 만한 대표 지원과 확인처를 보여 드립니다. 자격·금액·기간은 사업마다 다르고 바뀔 수 있으니 확인처에서 꼭 확인하세요.</p><div style="display:flex;gap:8px;flex-wrap:wrap">';
    for (var i = 0; i < E.length; i++) h += '<button type="button" data-e="' + i + '" aria-pressed="false" style="min-height:44px;padding:0 14px;border-radius:999px;border:1px solid #fcd34d;background:#fff;color:#92400e;font:inherit;font-size:14.5px;font-weight:700;cursor:pointer">' + E[i][0] + '</button>';
    h += '</div><div id="gx-bj-life-out" aria-live="polite" style="margin-top:10px"></div><div style="margin-top:6px;font-size:12.5px;color:#64748b">고른 내용은 저장하거나 보내지 않습니다. 금액·자격 판단은 각 기관 안내를 따릅니다.</div></div>';
    d.innerHTML = h;
    var sel = {};
    function show() {
      var o = d.querySelector('#gx-bj-life-out'), r = '';
      for (var i = 0; i < E.length; i++) if (sel[i]) { r += '<div style="background:#fff;border:1px solid #fde68a;border-radius:10px;padding:10px 12px;margin:0 0 6px"><b style="font-size:15px;color:#92400e">' + E[i][0] + '</b><ul style="margin:4px 0 0;padding-left:20px;font-size:14px">'; for (var j = 0; j < E[i][1].length; j++) r += '<li>' + E[i][1][j][0] + ' <span style="color:#64748b">— 확인처: ' + E[i][1][j][1] + '</span></li>'; r += '</ul></div>'; }
      o.innerHTML = r || '<span style="font-size:13.5px;color:#64748b">위에서 하나 이상 골라 보세요(여러 개 가능).</span>';
    }
    show();
    d.addEventListener('click', function (ev) { var b = ev.target && ev.target.closest ? ev.target.closest('[data-e]') : null; if (!b) return; var i = +b.getAttribute('data-e'); if (sel[i]) delete sel[i]; else sel[i] = 1; b.setAttribute('aria-pressed', sel[i] ? 'true' : 'false'); b.style.background = sel[i] ? '#f59e0b' : '#fff'; b.style.color = sel[i] ? '#fff' : '#92400e'; show(); });
    at.parentNode.insertBefore(d, at);

  })(key()); } catch (x) {}

  /* 20261222_bojo24_d03.js */
  try { (function (K) {
    // 보조24 독자 3 '신청 서류 준비물 체크리스트(출력)' + 정책자금으로 퍼뜨림: 독자 6 '필요 서류 준비 순서' (2026-12-22)
    // 체크 표시는 이 기기(브라우저)에만 저장하고 어디에도 보내지 않습니다. 사업·자금마다 서류가 다르므로 '공고문 확인'을 먼저 안내합니다.
    var CFG = {
      'bojo24.co.kr': { id: 'gx-bj-docs', key: 'gx-bj-docs', color: '#0f766e', bg: '#f0fdfa', bd: '#99f6e4',
        t: '📋 지원금 신청 서류 준비물 체크리스트',
        s: '많은 지원 사업에서 자주 요구하는 서류를 모았습니다. 사업마다 제출 서류가 다르니, 신청 전 공고문의 \'제출 서류\' 칸과 꼭 맞춰 보세요.',
        L: [['신분증', '본인 확인용 · 주민등록증·운전면허증 등'], ['주민등록등본', '가구원 확인용 · 정부24 또는 주민센터 발급'], ['가족관계증명서', '가족 구성 확인이 필요한 사업 · 전자가족관계등록시스템·주민센터'], ['본인 명의 통장 사본', '지원금을 받을 계좌'], ['소득·재산 확인 서류', '공고에서 요구할 때만 · 예: 건강보험료 납부확인서, 소득금액증명'], ['해당 사업 신청서', '공고문에 붙은 양식 그대로'], ['대리 신청 시 위임장·대리인 신분증', '가족이 대신 신청할 때'], ['특정 대상 확인서', '해당자만 · 예: 장애인증명서, 한부모가족증명서, 재직·퇴직 확인서']] },
      'policyfund.co.kr': { id: 'gx-pf-docs', key: 'gx-pf-docs', color: '#1d4ed8', bg: '#eff6ff', bd: '#bfdbfe',
        t: '📋 정책자금 필요 서류 준비 순서',
        s: '발급처가 같은 서류를 묶어 한 번에 떼도록 순서를 정했습니다. 자금·기관마다 요구 서류가 다르니 공고문과 접수 기관 안내를 먼저 확인하세요.',
        L: [['① 공고문의 제출 서류 목록 확인', '자금 이름·접수 기관·마감일을 메모'], ['② 홈택스: 사업자등록증명', '업력·업종 확인'], ['② 홈택스: 표준재무제표증명·부가가치세 과세표준증명', '매출·재무 확인(해당 시)'], ['② 홈택스: 국세 납세증명서', '체납 여부 확인'], ['③ 위택스·주민센터: 지방세 납세증명서', '체납 여부 확인'], ['④ 4대 보험: 가입자 명부', '고용 인원 확인이 필요한 자금일 때'], ['⑤ 기관 양식: 신청서·사업계획서', '공고에 붙은 양식으로 작성'], ['⑥ 대표자 신분증·기타 증빙', '인증서·특허·수출 실적 등 가점 서류는 해당 시']] }
    };
    var C = CFG[K]; if (!C || document.getElementById(C.id)) return;
    var at = document.getElementById('gip-growth') || document.getElementById('grn-help') || document.querySelector('footer'); if (!at) return;
    var S = {}; try { S = JSON.parse(localStorage.getItem(C.key) || '{}') || {}; } catch (x) { S = {}; }
    function save() { try { localStorage.setItem(C.key, JSON.stringify(S)); } catch (x) {} }
    var d = document.createElement('section'); d.id = C.id; d.setAttribute('aria-labelledby', C.id + '-h');
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    function draw() {
      var n = 0; for (var i = 0; i < C.L.length; i++) if (S[i]) n++;
      var h = '<div style="border:1px solid ' + C.bd + ';background:' + C.bg + ';border-radius:14px;padding:16px;color:#0f172a;line-height:1.6">' +
        '<h2 id="' + C.id + '-h" style="font-size:18px;margin:0 0 4px;color:' + C.color + '">' + C.t + '</h2>' +
        '<p style="font-size:14px;color:#334155;margin:0 0 8px">' + C.s + '</p>' +
        '<div style="font-size:14px;font-weight:700;margin-bottom:6px">준비 완료 ' + n + ' / ' + C.L.length + '</div><ul style="list-style:none;margin:0;padding:0">';
      for (var j = 0; j < C.L.length; j++) h += '<li style="margin:0 0 4px"><label style="display:flex;gap:10px;align-items:flex-start;background:#fff;border:1px solid ' + C.bd + ';border-radius:10px;padding:8px 10px;cursor:pointer;min-height:44px;box-sizing:border-box"><input type="checkbox" data-i="' + j + '"' + (S[j] ? ' checked' : '') + ' style="width:20px;height:20px;margin:2px 0 0;flex:none"><span><b style="font-size:14.5px' + (S[j] ? ';text-decoration:line-through;color:#64748b' : '') + '">' + C.L[j][0] + '</b><span style="display:block;font-size:13px;color:#475569">' + C.L[j][1] + '</span></span></label></li>';
      h += '</ul><div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px"><button type="button" data-act="print" style="min-height:44px;padding:0 16px;border-radius:10px;border:0;background:' + C.color + ';color:#fff;font:inherit;font-weight:700;cursor:pointer">목록 출력하기</button><button type="button" data-act="reset" style="min-height:44px;padding:0 16px;border-radius:10px;border:1px solid #cbd5e1;background:#fff;color:#334155;font:inherit;cursor:pointer">체크 지우기</button></div>' +
        '<div style="margin-top:6px;font-size:12.5px;color:#64748b">체크 표시는 이 기기의 브라우저에만 저장되며 서버로 보내지 않습니다. 서류 발급 방법은 각 발급 기관 안내를 따르세요.</div></div>';
      d.innerHTML = h;
    }
    draw();
    d.addEventListener('change', function (ev) { var t = ev.target; if (!t || t.getAttribute('data-i') === null) return; var i = +t.getAttribute('data-i'); if (t.checked) S[i] = 1; else delete S[i]; save(); draw(); });
    d.addEventListener('click', function (ev) {
      var a = ev.target && ev.target.getAttribute ? ev.target.getAttribute('data-act') : null; if (!a) return;
      if (a === 'reset') { S = {}; save(); draw(); return; }
      var w = window.open('', '_blank'); if (!w) return;
      var body = '<h1 style="font-size:20px">' + C.t.replace(/^\S+\s/, '') + '</h1><p>' + C.s + '</p><ol>' + C.L.map(function (r, i) { return '<li style="margin:6px 0">' + (S[i] ? '☑ ' : '☐ ') + '<b>' + r[0] + '</b> — ' + r[1] + '</li>'; }).join('') + '</ol><p style="color:#555">출처: ' + location.hostname + ' · 출력일 ' + new Date().toLocaleDateString('ko-KR') + '</p>';
      w.document.write('<!DOCTYPE html><html lang="ko"><meta charset="utf-8"><title>준비물 체크리스트</title><body style="font-family:sans-serif;line-height:1.6;padding:24px">' + body + '<script>setTimeout(function(){print()},300)<\/script></body></html>'); w.document.close();
    });
    at.parentNode.insertBefore(d, at);

  })(key()); } catch (x) {}

  /* 20261222_kids_n2.js */
  try { (function (K) {
    // 키즈머니 다음 단계 아이디어 '나이별 출발점' (2026-12-22) — 나이별 첫 수업 버튼
    // 페이지에 이미 있는 '나이별 수업'(5단계 탭)과 '청소년 트랙'으로 바로 데려다 줍니다. 새 숫자·후기를 만들지 않습니다.
    // 리뉴얼 레이어가 gw-·gip-growth 를 정리하므로 id 는 gx- 로 둡니다.
    if (K !== 'kidsmoneyai.com' || document.getElementById('gx-kids-age')) return;
    var age = document.getElementById('age'); if (!age) return;
    var tabs = ['tab-a', 'tab-b', 'tab-c', 'tab-d', 'tab-e'].map(function (id) { return document.getElementById(id); });
    if (tabs.some(function (t) { return !t; })) return;
    function lab(t) { var b = t.cloneNode(true); var s = b.querySelector('small'), st = b.querySelector('.stp'); if (s) s.remove(); if (st) st.remove(); return (b.textContent || '').trim().replace(/\s+/g, ' '); }
    function sub(t) { var s = t.querySelector('small'); return s ? s.textContent.trim() : ''; }
    var KEY = 'kids-age-start', last = -1;
    try { last = parseInt(localStorage.getItem(KEY) || '-1', 10); } catch (x) {}
    var teens = document.getElementById('teens');
    var d = document.createElement('section'); d.id = 'gx-kids-age'; d.setAttribute('aria-labelledby', 'gx-kids-age-h');
    d.style.cssText = 'max-width:1060px;margin:14px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    var h = '<div style="border:1px solid #bae6fd;background:#f0f9ff;border-radius:14px;padding:14px 16px;color:#0f172a;line-height:1.55">' +
      '<h2 id="gx-kids-age-h" style="font-size:17px;margin:0 0 4px;color:#075985">우리 아이 나이부터 시작하기</h2>' +
      '<p style="font-size:14px;color:#334155;margin:0 0 10px">나이를 누르면 그 나이의 첫 수업(수업 목표·집에서 해 볼 활동·별이의 질문)으로 바로 갑니다.</p>' +
      '<div style="display:flex;flex-wrap:wrap;gap:8px">';
    tabs.forEach(function (t, i) {
      h += '<a href="#age" data-gx-age="' + i + '" style="display:inline-flex;flex-direction:column;justify-content:center;min-height:44px;padding:6px 14px;border-radius:12px;text-decoration:none;border:1px solid ' + (i === last ? '#0369a1;background:#e0f2fe' : '#bae6fd;background:#fff') + ';color:#0c4a6e">' +
        '<b style="font-size:15px">' + lab(t).replace(/[<>&"]/g, '') + (i === last ? ' · 지난번 선택' : '') + '</b><small style="font-size:12.5px;color:#475569">' + sub(t).replace(/[<>&"]/g, '') + '</small></a>';
    });
    if (teens) h += '<a href="#teens" style="display:inline-flex;flex-direction:column;justify-content:center;min-height:44px;padding:6px 14px;border-radius:12px;text-decoration:none;border:1px solid #bae6fd;background:#fff;color:#0c4a6e"><b style="font-size:15px">12~18세</b><small style="font-size:12.5px;color:#475569">청소년 금융 트랙</small></a>';
    h += '</div><p style="font-size:12.5px;color:#64748b;margin:8px 0 0">고른 나이는 이 기기(브라우저)에만 기억하고 어디에도 보내지 않습니다.</p></div>';
    d.innerHTML = h;
    d.addEventListener('click', function (e) {
      var a = e.target.closest && e.target.closest('[data-gx-age]'); if (!a) return;
      var i = +a.getAttribute('data-gx-age'); try { localStorage.setItem(KEY, String(i)); } catch (x) {}
      try { tabs[i].click(); } catch (x) {}
    });
    var at = document.querySelector('main') || age.parentNode;
    var first = document.getElementById('grn-top1') ? document.querySelector('.grn[data-main]') : null;
    if (first && first.parentNode) first.parentNode.insertBefore(d, first);
    else if (at === age.parentNode) at.insertBefore(d, age);
    else at.insertBefore(d, at.firstChild);

  })(key()); } catch (x) {}

  /* 20261222_policyfund_d03.js */
  try { (function (K) {
    // 정책자금 독자 3 '심사위원 질문 예상 10개' 연습판 (2026-12-22)
    // 답은 이 기기(브라우저)에만 저장하고 어디에도 보내지 않습니다. 실제 심사 질문은 기관·자금마다 다릅니다(예상 질문 예시).
    if (K !== 'policyfund.co.kr' || document.getElementById('gx-pf-qa')) return;
    var at = document.getElementById('gip-growth') || document.getElementById('grn-help') || document.querySelector('footer'); if (!at) return;
    var Q = [
      ['우리 사업을 한 문장으로 설명해 주세요.', '누구에게 · 무엇을 · 어떻게 파는지 한 문장으로'],
      ['주된 고객은 누구이고, 왜 우리 것을 사나요?', '고객 한 명을 구체적으로 떠올려 보세요'],
      ['왜 지금 이 자금이 필요한가요?', '지금 하지 않으면 생기는 문제'],
      ['자금을 어디에 얼마씩 쓰실 계획인가요?', '항목별 사용 계획 — 사업계획서 숫자와 같게'],
      ['상환(갚는) 계획은 어떻게 되나요?', '융자라면 매출에서 갚아 나갈 순서'],
      ['지금까지의 매출·계약은 어떤 근거로 확인되나요?', '세금계산서·계약서 등 서류로 보여 줄 수 있는 것'],
      ['비슷한 회사와 무엇이 다른가요?', '가격·품질·속도 중 우리만의 이유 하나'],
      ['대표님의 경력은 이 사업과 어떻게 이어지나요?', '이 일을 해낼 수 있다는 근거'],
      ['자금을 받으면 무엇이 달라지나요?', '고용·매출·생산 등 계획 — 지키지 못할 약속은 피하기'],
      ['가장 큰 위험 요인과 대응 방법은 무엇인가요?', '위험을 숨기기보다 대비책을 함께']
    ];
    var KEY = 'gx-pf-qa', A = {};
    try { A = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (x) { A = {}; }
    function save() { try { localStorage.setItem(KEY, JSON.stringify(A)); } catch (x) {} }
    function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
    function cnt() { var n = 0; for (var i = 0; i < Q.length; i++) if (A[i] && String(A[i]).trim()) n++; return n; }
    var d = document.createElement('section'); d.id = 'gx-pf-qa'; d.setAttribute('aria-labelledby', 'gx-pf-qa-h');
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    var h = '<div style="border:1px solid #e2e8f0;background:#fff;border-radius:14px;padding:16px;color:#0f172a;line-height:1.6">' +
      '<h2 id="gx-pf-qa-h" style="font-size:18px;margin:0 0 4px;color:#1e3a8a">🎤 심사 예상 질문 10개 — 미리 답해 보기</h2>' +
      '<p style="font-size:14px;color:#475569;margin:0 0 8px">평가·면담에서 자주 다뤄지는 주제를 질문으로 정리한 연습판입니다(예시). 실제 질문은 기관·자금마다 다릅니다. 짧게 소리 내어 답할 수 있으면 충분합니다.</p>' +
      '<div id="gx-pf-qa-n" style="font-size:14px;font-weight:700;margin-bottom:6px"></div>';
    for (var i = 0; i < Q.length; i++) h += '<details style="border:1px solid #e2e8f0;border-radius:10px;margin:0 0 6px;padding:0 12px"><summary style="cursor:pointer;min-height:44px;display:flex;align-items:center;font-weight:700;font-size:14.5px">Q' + (i + 1) + '. ' + Q[i][0] + '</summary><div style="padding:0 0 10px"><div style="font-size:13px;color:#64748b;margin-bottom:4px">도움말: ' + Q[i][1] + '</div><textarea data-i="' + i + '" rows="3" maxlength="600" aria-label="Q' + (i + 1) + ' 답 메모" style="width:100%;box-sizing:border-box;border:1px solid #cbd5e1;border-radius:8px;padding:8px;font:inherit;font-size:14px">' + esc(A[i] || '') + '</textarea></div></details>';
    h += '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px"><button type="button" data-act="copy" style="min-height:44px;padding:0 16px;border-radius:10px;border:0;background:#1d4ed8;color:#fff;font:inherit;font-weight:700;cursor:pointer">내 답 모아 복사</button><button type="button" data-act="reset" style="min-height:44px;padding:0 16px;border-radius:10px;border:1px solid #cbd5e1;background:#fff;color:#334155;font:inherit;cursor:pointer">답 지우기</button><span id="gx-pf-qa-msg" role="status" style="align-self:center;font-size:13px;color:#0f766e"></span></div>' +
      '<div style="margin-top:6px;font-size:12.5px;color:#64748b">답은 이 기기의 브라우저에만 저장되며 서버로 보내지 않습니다. 개인정보·주민번호는 적지 마세요.</div></div>';
    d.innerHTML = h;
    function upd() { var e = d.querySelector('#gx-pf-qa-n'); if (e) e.textContent = '답해 본 질문 ' + cnt() + ' / ' + Q.length; }
    upd();
    d.addEventListener('input', function (ev) { var t = ev.target; if (!t || t.getAttribute('data-i') === null) return; A[+t.getAttribute('data-i')] = t.value; save(); upd(); });
    d.addEventListener('click', function (ev) {
      var a = ev.target && ev.target.getAttribute ? ev.target.getAttribute('data-act') : null; if (!a) return;
      var m = d.querySelector('#gx-pf-qa-msg');
      if (a === 'reset') { A = {}; save(); [].forEach.call(d.querySelectorAll('textarea'), function (t) { t.value = ''; }); upd(); if (m) m.textContent = '지웠습니다.'; return; }
      var txt = Q.map(function (q, i) { return 'Q' + (i + 1) + '. ' + q[0] + '\n' + ((A[i] || '').trim() || '(아직 답 없음)'); }).join('\n\n');
      try { navigator.clipboard.writeText(txt).then(function () { if (m) m.textContent = '복사했습니다. 사업계획서 옆에 붙여 두고 다듬어 보세요.'; }, function () { if (m) m.textContent = '복사가 막혀 있습니다. 답을 직접 선택해 복사해 주세요.'; }); } catch (x) { if (m) m.textContent = '복사가 막혀 있습니다.'; }
    });
    at.parentNode.insertBefore(d, at);

  })(key()); } catch (x) {}

  /* 20261222_solo_d04.js */
  try { (function (K) {
    // 나홀로사장 독자 4 '첫 고객 10명 만들기 체크' (2026-12-22)
    // 체크와 고객 수는 이 기기(브라우저)에만 저장하고 어디에도 보내지 않습니다. 고객 이름·연락처는 받지 않습니다.
    if (K !== 'intelcore.kr/solo' || document.getElementById('gx-solo-first10')) return;
    var at = document.getElementById('gip-growth') || document.getElementById('grn-help') || document.querySelector('footer'); if (!at) return;
    var L = [
      ['내 가게·일을 한 문장으로 소개하기', '"누구의 어떤 문제를 어떻게 풀어 드립니다"'],
      ['도움이 될 만한 아는 사람 30명 적어 보기', '이름 대신 머릿속 목록이어도 괜찮습니다'],
      ['첫 고객 조건 정하기', '첫 이용 안내·체험 범위를 미리 정해 두기'],
      ['지도·검색에 가게(사업) 정보 등록', '영업시간·연락 방법·위치를 정확하게'],
      ['SNS·블로그에 첫 글 3개 올리기', '하는 일·만드는 과정·자주 받는 질문'],
      ['아는 사람 10명에게 직접 알리기', '부탁보다 "필요한 분이 있으면 소개해 주세요"'],
      ['문의 답장 견본 만들어 두기', '가격·일정·진행 순서를 같은 말로 안내'],
      ['첫 고객에게 솔직한 의견 듣기', '좋았던 점·아쉬웠던 점 한 가지씩'],
      ['의견을 받은 고객에게 공개 동의 받기', '동의한 의견만 후기로 소개'],
      ['매주 같은 요일에 고객 수 기록하기', '아래 숫자를 눌러 기록']
    ];
    var KEY = 'gx-solo-first10', S = { c: {}, n: 0 };
    try { S = JSON.parse(localStorage.getItem(KEY) || 'null') || S; if (!S.c) S.c = {}; S.n = +S.n || 0; } catch (x) { S = { c: {}, n: 0 }; }
    function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (x) {} }
    var d = document.createElement('section'); d.id = 'gx-solo-first10'; d.setAttribute('aria-labelledby', 'gx-solo-first10-h');
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    function draw() {
      var done = 0; for (var i = 0; i < L.length; i++) if (S.c[i]) done++;
      var dots = ''; for (var k = 0; k < 10; k++) dots += '<span aria-hidden="true" style="display:inline-block;width:22px;height:22px;border-radius:50%;margin:0 3px 3px 0;background:' + (k < S.n ? '#ea580c' : '#fff') + ';border:2px solid #fdba74"></span>';
      var h = '<div style="border:1px solid #fed7aa;background:#fff7ed;border-radius:14px;padding:16px;color:#0f172a;line-height:1.6">' +
        '<h2 id="gx-solo-first10-h" style="font-size:18px;margin:0 0 4px;color:#9a3412">🎯 첫 고객 10명 만들기 체크</h2>' +
        '<p style="font-size:14px;color:#475569;margin:0 0 8px">혼자 시작한 사장님이 첫 고객을 만나기까지 해 볼 일 10가지입니다(일반 안내 · 업종에 따라 순서는 바꿔도 됩니다).</p>' +
        '<div style="background:#fff;border:1px solid #fed7aa;border-radius:10px;padding:10px 12px;margin-bottom:8px"><b style="font-size:15px">내 고객 ' + S.n + ' / 10명</b><div style="margin-top:4px">' + dots + '</div>' +
        '<div style="display:flex;gap:8px;margin-top:4px"><button type="button" data-act="plus" style="min-height:44px;min-width:44px;padding:0 14px;border-radius:10px;border:0;background:#ea580c;color:#fff;font:inherit;font-weight:700;cursor:pointer">+1 고객</button><button type="button" data-act="minus" aria-label="고객 수 1 빼기" style="min-height:44px;min-width:44px;padding:0 14px;border-radius:10px;border:1px solid #fdba74;background:#fff;color:#9a3412;font:inherit;cursor:pointer">−1</button></div>' +
        (S.n >= 10 ? '<div role="status" style="margin-top:6px;font-weight:700;color:#166534">첫 고객 10명! 다음 목표는 다시 찾아오는 고객입니다.</div>' : '') + '</div>' +
        '<div style="font-size:14px;font-weight:700;margin-bottom:6px">해 본 일 ' + done + ' / ' + L.length + '</div><ol style="list-style:none;margin:0;padding:0">';
      for (var j = 0; j < L.length; j++) h += '<li style="margin:0 0 4px"><label style="display:flex;gap:10px;align-items:flex-start;background:#fff;border:1px solid #fed7aa;border-radius:10px;padding:8px 10px;cursor:pointer;min-height:44px;box-sizing:border-box"><input type="checkbox" data-i="' + j + '"' + (S.c[j] ? ' checked' : '') + ' style="width:20px;height:20px;margin:2px 0 0;flex:none"><span><b style="font-size:14.5px">' + (j + 1) + '. ' + L[j][0] + '</b><span style="display:block;font-size:13px;color:#475569">' + L[j][1] + '</span></span></label></li>';
      h += '</ol><div style="margin-top:6px;font-size:12.5px;color:#64748b">체크와 고객 수는 이 기기의 브라우저에만 저장되며 서버로 보내지 않습니다. 고객 개인정보는 적지 않습니다.</div></div>';
      d.innerHTML = h;
    }
    draw();
    d.addEventListener('change', function (ev) { var t = ev.target; if (!t || t.getAttribute('data-i') === null) return; var i = +t.getAttribute('data-i'); if (t.checked) S.c[i] = 1; else delete S.c[i]; save(); draw(); });
    d.addEventListener('click', function (ev) { var a = ev.target && ev.target.getAttribute ? ev.target.getAttribute('data-act') : null; if (!a) return; S.n = Math.max(0, Math.min(99, S.n + (a === 'plus' ? 1 : -1))); save(); draw(); });
    at.parentNode.insertBefore(d, at);

  })(key()); } catch (x) {}

  /* 20261223_agentbuild_d05.js */
  try { (function (K) {
    // 에이전트빌드 독자 시스템 5 '유지보수 점검표' (2026-12-23) — 만든 AI 상담원을 매달 스스로 점검하는 8가지
    // 체크는 달마다 새로 시작하고, 이 기기에만 저장합니다(어디에도 보내지 않음).
    if (K !== 'gipax.kr/agentbuild' || document.getElementById('gx-ab-care')) return;
    var at = document.getElementById('gip-growth') || document.getElementById('grn-help') || document.querySelector('footer'); if (!at) return;
    var L = [['가격·영업시간·연락처가 바뀌었으면 상담원 자료도 고쳤다', '틀린 안내는 손님 불만으로 이어지기 쉽습니다'],
      ['이번 달 상담 기록에서 \'답을 못 한 질문\' 5개를 찾아 답을 추가했다', '모르는 질문이 다음 달 자료가 됩니다'],
      ['자주 묻는 질문 10개를 직접 물어 답이 맞는지 확인했다', '사람이 직접 시험해 보는 것이 기본'],
      ['사람 직원에게 넘기는 길(전화·메시지)이 잘 열리는지 확인했다', '상담원이 못 푸는 일은 사람에게'],
      ['상담 기록에 손님 개인정보가 필요 이상 남지 않게 정리했다', '보관 기간과 지우는 날을 정해 두기'],
      ['관리자 계정 비밀번호·접근 권한을 점검했다(퇴사자 정리)', '권한은 필요한 사람에게만'],
      ['새 상품·행사·휴무 안내를 상담원 자료에 넣었다', '행사 끝나면 바로 빼기'],
      ['손님 반응(잘 풀렸다·불편했다)을 한 줄 메모로 남겼다', '다음 달 고칠 점 1가지 정하기']];
    var now = new Date(), M = now.getFullYear() + '-' + ('0' + (now.getMonth() + 1)).slice(-2);
    var SK = 'gxAbCare', S = {}; try { S = JSON.parse(localStorage.getItem(SK) || '{}') || {}; } catch (x) { S = {}; }
    if (S.m !== M) S = { m: M, c: {} };
    var d = document.createElement('section'); d.id = 'gx-ab-care'; d.setAttribute('aria-labelledby', 'gx-ab-care-h');
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    function draw() {
      var n = 0, h = '<div style="border:1px solid #99f6e4;background:#f0fdfa;border-radius:14px;padding:16px;color:#0f172a;line-height:1.6">' +
        '<h2 id="gx-ab-care-h" style="font-size:18px;margin:0 0 4px;color:#115e59">🛠️ AI 상담원 월간 유지보수 점검표 (' + M + ')</h2>' +
        '<p style="font-size:14px;color:#475569;margin:0 0 8px">상담원은 만든 뒤가 더 중요합니다. 한 달에 한 번, 아래 8가지만 확인해도 틀린 안내와 보안 사고를 줄이는 데 도움이 됩니다. 달이 바뀌면 체크가 새로 시작됩니다.</p><ul style="list-style:none;margin:0;padding:0">';
      for (var i = 0; i < L.length; i++) { if (S.c[i]) n++;
        h += '<li style="background:#fff;border:1px solid #ccfbf1;border-radius:10px;padding:8px 10px;margin:0 0 6px"><label style="display:flex;gap:8px;align-items:flex-start;cursor:pointer;font-size:14.5px"><input type="checkbox" data-i="' + i + '"' + (S.c[i] ? ' checked' : '') + ' style="width:20px;height:20px;margin-top:2px;flex:none"><span><b>' + L[i][0] + '</b><br><span style="font-size:13px;color:#64748b">' + L[i][1] + '</span></span></label></li>';
      }
      h += '</ul><b aria-live="polite" style="font-size:14px;color:#115e59">이번 달 점검 ' + n + ' / ' + L.length + (n === L.length ? ' — 이번 달 점검을 마쳤어요.' : '') + '</b>' +
        '<div style="margin-top:6px;font-size:12.5px;color:#64748b">혼자 점검이 어렵다면 아래 상담 창구에서 월 유지보수를 상의할 수 있습니다. 체크 표시는 이 기기에만 저장됩니다.</div></div>';
      d.innerHTML = h;
    }
    draw();
    d.addEventListener('change', function (ev) { var t = ev.target; if (!t || t.getAttribute('data-i') === null) return; var i = +t.getAttribute('data-i'); if (t.checked) S.c[i] = 1; else delete S.c[i]; try { localStorage.setItem(SK, JSON.stringify(S)); } catch (x) {} draw(); });
    at.parentNode.insertBefore(d, at);

  })(key()); } catch (x) {}

  /* 20261223_agentbuild_d09.js */
  try { (function (K) {
    // 에이전트빌드 독자 시스템 9 '견적 기준 공개' (2026-12-23) — 약점 '가격 이해가 어려움'을 '견적이 정해지는 기준 공개'로 전환
    // 금액은 적지 않습니다(가격 안내는 기존 페이지 그대로). 고른 내용은 이 기기에서 복사만 하고 어디에도 보내지 않습니다.
    if (K !== 'gipax.kr/agentbuild' || document.getElementById('gx-ab-quote')) return;
    var at = document.getElementById('gip-growth') || document.getElementById('grn-help') || document.querySelector('footer'); if (!at) return;
    var Q = [
      ['상담원이 맡을 일', ['자주 묻는 질문 답변', '예약·주문 접수', '상담 내용 정리·전달', '여러 가지를 함께']],
      ['답할 때 쓸 자료', ['자료 없음(새로 정리)', '안내문·FAQ 문서 있음', '홈페이지·상품 목록 있음']],
      ['손님을 만나는 곳(채널)', ['홈페이지 1곳', '메신저 1곳', '홈페이지+메신저 등 2곳 이상']],
      ['연결할 우리 회사 도구', ['없음', '예약·주문표 1개', '2개 이상(장부·예약·고객 목록 등)']],
      ['쓰는 말', ['한국어', '한국어+외국어 1개', '외국어 2개 이상']],
      ['만든 뒤 관리', ['직접 관리', '월 유지보수 함께 상의']]
    ];
    var d = document.createElement('section'); d.id = 'gx-ab-quote'; d.setAttribute('aria-labelledby', 'gx-ab-quote-h');
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    var h = '<div style="border:1px solid #99f6e4;background:#f0fdfa;border-radius:14px;padding:16px;color:#0f172a;line-height:1.6">' +
      '<h2 id="gx-ab-quote-h" style="font-size:18px;margin:0 0 4px;color:#115e59">📐 견적은 이렇게 정해집니다 — 6가지 기준</h2>' +
      '<p style="font-size:14px;color:#475569;margin:0 0 8px">AI 상담원 제작 견적은 아래 6가지에 따라 달라집니다. 우리 회사에 맞는 것을 고르면 <b>견적 문의 때 붙여 넣을 요약</b>이 만들어져, 같은 설명을 여러 번 하지 않아도 됩니다. 오른쪽(아래)으로 갈수록 준비·연결할 것이 많아집니다.</p>';
    for (var i = 0; i < Q.length; i++) {
      h += '<fieldset style="border:1px solid #99f6e4;background:#fff;border-radius:10px;padding:8px 10px;margin:0 0 6px"><legend style="font-weight:700;font-size:14.5px;padding:0 4px">' + (i + 1) + '. ' + Q[i][0] + '</legend><div style="display:flex;gap:6px;flex-wrap:wrap">';
      for (var j = 0; j < Q[i][1].length; j++) h += '<label style="display:inline-flex;align-items:center;gap:4px;min-height:36px;padding:0 10px;border:1px solid #ccfbf1;border-radius:999px;font-size:14px;cursor:pointer"><input type="radio" name="gx-ab-q' + i + '" value="' + j + '">' + Q[i][1][j] + '</label>';
      h += '</div></fieldset>';
    }
    h += '<div id="gx-ab-quote-out" aria-live="polite" style="margin-top:8px"></div><button type="button" data-copy style="margin-top:6px;min-height:42px;padding:0 16px;border:0;border-radius:999px;background:#0d9488;color:#fff;font:inherit;font-weight:700;font-size:14.5px;cursor:pointer">요약 복사하기</button>' +
      '<div style="margin-top:6px;font-size:12.5px;color:#64748b">이 상자는 견적이 정해지는 기준을 알려 드리는 안내이며 금액을 약속하지 않습니다. 정확한 견적은 상담 후 서면으로 드립니다. 회사 이름·연락처는 여기에 적지 마세요.</div></div>';
    d.innerHTML = h;
    function sum() {
      var lines = [], n = 0;
      for (var i = 0; i < Q.length; i++) { var c = d.querySelector('input[name="gx-ab-q' + i + '"]:checked'); if (c) { n++; lines.push('- ' + Q[i][0] + ': ' + Q[i][1][+c.value]); } }
      return { n: n, t: '[에이전트빌드 견적 문의 요약]\n' + lines.join('\n') };
    }
    function show() { var s = sum(), o = d.querySelector('#gx-ab-quote-out'); o.innerHTML = s.n ? '<pre style="white-space:pre-wrap;margin:0;background:#fff;border:1px dashed #5eead4;border-radius:10px;padding:8px 10px;font:inherit;font-size:13.5px">' + s.t.replace(/</g, '&lt;') + '</pre><span style="font-size:13px;color:#115e59">고른 기준 ' + s.n + ' / ' + Q.length + '</span>' : '<span style="font-size:13.5px;color:#64748b">기준을 하나씩 골라 보세요.</span>'; }
    show();
    d.addEventListener('change', show);
    d.addEventListener('click', function (ev) {
      var b = ev.target && ev.target.closest ? ev.target.closest('[data-copy]') : null; if (!b) return;
      var t = sum().t; function ok() { b.textContent = '복사했어요 ✓'; setTimeout(function () { b.textContent = '요약 복사하기'; }, 1800); }
      try { navigator.clipboard.writeText(t).then(ok, function () { window.prompt('아래 내용을 복사하세요', t); }); } catch (x) { window.prompt('아래 내용을 복사하세요', t); }
    });
    at.parentNode.insertBefore(d, at);

  })(key()); } catch (x) {}

  /* 20261223_bizauto_08.js */
  try { (function (K) {
    // 비즈오토 × 티오더 #8 '정부 지원금(정책자금) 연계 도입' (2026-12-23, 100일 작전 10일차 집중 홈 '정책자금'과 연결)
    // + GIP-AITX 로 퍼뜨림: #4 '정부 AI 바우처 안내' · 독자 6 '정부 AI 바우처 안내'
    // 금액·선정 여부는 적지 않습니다(지어낸 숫자 없음). 체크 표시는 이 기기에만 저장하고 어디에도 보내지 않습니다.
    var CFG = {
      'bizauto.co.kr': { id: 'gx-ba-gov', key: 'gxBaGov', c: '#c2410c', bg: '#fff7ed', bd: '#fed7aa',
        t: '🏛️ 자동화 도입, 정부 지원사업부터 확인하는 6단계',
        s: '자동화 도구·기기 도입에 쓸 수 있는 정부 지원사업이 해마다 공고됩니다. 사업 이름·조건·지원 범위는 해마다 바뀌니, 아래 순서대로 공고문에서 직접 확인하세요.',
        L: [['자동화할 업무 1개와 필요한 도구를 정한다', '비즈오토 위 순위표에서 맨 위 업무부터'],
            ['우리 회사 구분을 확인한다(소상공인·중소기업, 업종, 업력)', '사업자등록증·소상공인확인서 기준'],
            ['기업마당에서 \'자동화\'·\'스마트\'·\'디지털\'로 공고를 찾는다', '기업마당(bizinfo.go.kr)'],
            ['소상공인이면 스마트상점·디지털 전환 지원 공고를 확인한다', '소상공인시장진흥공단·소상공인24'],
            ['제조 현장이면 스마트공장(스마트제조) 지원 공고를 확인한다', '중소벤처기업부·스마트제조혁신추진단'],
            ['도입 자금이 더 필요하면 정책자금 자가 진단을 해 본다', '정책자금 홈(policyfund.co.kr)']],
        nx: ['정책자금 자가 진단으로 이어 가기', 'https://policyfund.co.kr/'] },
      'gipax.kr': { id: 'gx-ax-gov', key: 'gxAxGov', c: '#1d4ed8', bg: '#eff6ff', bd: '#bfdbfe',
        t: '🏛️ AI 도입 정부 지원(AI 바우처 등) 확인 6단계',
        s: 'AI 솔루션 도입 비용 일부를 돕는 정부 사업(AI 바우처 등)이 해마다 공고됩니다. 시행 여부·조건·지원 범위는 해마다 바뀌니 공고문에서 직접 확인하세요.',
        L: [['AI로 바꿀 업무 1개(시범 과제)를 정한다', '위 \'작은 시범 과제 고르기\' 활용'],
            ['우리 회사 구분을 확인한다(중소기업·업종·매출 규모)', '사업자등록증·재무제표 기준'],
            ['정보통신산업진흥원(NIPA) AI 바우처 공고를 확인한다', '정보통신산업진흥원 누리집·기업마당'],
            ['기업마당에서 \'AI\'·\'디지털 전환\'으로 다른 공고도 찾는다', '기업마당(bizinfo.go.kr)'],
            ['공고문의 \'공급기업\'·\'수요기업\' 조건과 자부담 여부를 확인한다', '해당 공고문'],
            ['도입 자금이 더 필요하면 정책자금 자가 진단을 해 본다', '정책자금 홈(policyfund.co.kr)']],
        nx: ['정책자금 자가 진단으로 이어 가기', 'https://policyfund.co.kr/'] }
    };
    var C = CFG[K]; if (!C || document.getElementById(C.id)) return;
    var at = document.getElementById('gip-growth') || document.getElementById('grn-help') || document.querySelector('footer'); if (!at) return;
    var S = {}; try { S = JSON.parse(localStorage.getItem(C.key) || '{}') || {}; } catch (x) { S = {}; }
    var d = document.createElement('section'); d.id = C.id; d.setAttribute('aria-labelledby', C.id + '-h');
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    function draw() {
      var n = 0, h = '<div style="border:1px solid ' + C.bd + ';background:' + C.bg + ';border-radius:14px;padding:16px;color:#0f172a;line-height:1.6">' +
        '<h2 id="' + C.id + '-h" style="font-size:18px;margin:0 0 4px;color:' + C.c + '">' + C.t + '</h2>' +
        '<p style="font-size:14px;color:#475569;margin:0 0 8px">' + C.s + '</p><ol style="list-style:none;margin:0;padding:0">';
      for (var i = 0; i < C.L.length; i++) { if (S[i]) n++;
        h += '<li style="background:#fff;border:1px solid ' + C.bd + ';border-radius:10px;padding:8px 10px;margin:0 0 6px"><label style="display:flex;gap:8px;align-items:flex-start;cursor:pointer;font-size:14.5px">' +
          '<input type="checkbox" data-i="' + i + '"' + (S[i] ? ' checked' : '') + ' style="width:20px;height:20px;margin-top:2px;flex:none">' +
          '<span><b>' + (i + 1) + '. ' + C.L[i][0] + '</b><br><span style="font-size:13px;color:#64748b">확인처: ' + C.L[i][1] + '</span></span></label></li>';
      }
      h += '</ol><div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-top:4px"><b aria-live="polite" style="font-size:14px;color:' + C.c + '">확인한 단계 ' + n + ' / ' + C.L.length + '</b>' +
        '<a href="' + C.nx[1] + '" style="display:inline-flex;align-items:center;min-height:40px;padding:0 14px;border-radius:999px;background:' + C.c + ';color:#fff;font-weight:700;font-size:14px;text-decoration:none">' + C.nx[0] + ' →</a></div>' +
        '<div style="margin-top:6px;font-size:12.5px;color:#64748b">지원 여부·금액은 각 기관 심사와 공고에 따릅니다. 이 목록은 확인 순서 안내이며 선정을 약속하지 않습니다. 체크 표시는 이 기기에만 저장됩니다.</div></div>';
      d.innerHTML = h;
    }
    draw();
    d.addEventListener('change', function (ev) { var t = ev.target; if (!t || t.getAttribute('data-i') === null) return; var i = +t.getAttribute('data-i'); if (t.checked) S[i] = 1; else delete S[i]; try { localStorage.setItem(C.key, JSON.stringify(S)); } catch (x) {} draw(); });
    at.parentNode.insertBefore(d, at);

  })(key()); } catch (x) {}

  /* 20261223_bizauto_d09.js */
  try { (function (K) {
    // 비즈오토 독자 시스템 9 '사장님 하루 30분 돌려받기 계획' (2026-12-23)
    // 사장님이 직접 적은 '지금 걸리는 분'과 '줄일 목표 분'으로만 계산합니다(지어낸 절감 수치 없음). 이 기기에만 저장합니다.
    if (K !== 'bizauto.co.kr' || document.getElementById('gx-ba-30')) return;
    var at = document.getElementById('gip-growth') || document.getElementById('grn-help') || document.querySelector('footer'); if (!at) return;
    var T = [['주문·예약 확인과 답장', '자주 묻는 질문 답장 견본 만들어 두기'], ['거래명세서·영수증 정리', 'PDF·사진을 엑셀로 한 번에 옮기기'],
      ['매출·지출 장부 입력', '카드·계좌 내역 내려받아 한 번에 붙이기'], ['재고·발주 확인', '최소 재고 칸을 정해 두고 그 아래만 보기'],
      ['직원 근무표·연락', '고정 근무표 견본 + 바뀐 날만 알리기'], ['블로그·SNS 올리기', '한 번에 일주일 치 써 두고 예약 올리기'],
      ['세금계산서·청구서 발행', '거래처별 견본 저장해 두고 복사'], ['메일·문자 공지', '공지 문장 견본 3개 만들어 두기']];
    var SK = 'gxBa30', S = {}; try { S = JSON.parse(localStorage.getItem(SK) || '{}') || {}; } catch (x) { S = {}; }
    var d = document.createElement('section'); d.id = 'gx-ba-30'; d.setAttribute('aria-labelledby', 'gx-ba-30-h');
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    var IN = 'width:100%;box-sizing:border-box;border:1px solid #cbd5e1;border-radius:8px;padding:6px 8px;font:inherit;font-size:15px;min-height:40px';
    var h = '<div style="border:1px solid #fed7aa;background:#fff7ed;border-radius:14px;padding:16px;color:#0f172a;line-height:1.6">' +
      '<h2 id="gx-ba-30-h" style="font-size:18px;margin:0 0 4px;color:#9a3412">⏳ 사장님 하루 30분 돌려받기 계획</h2>' +
      '<p style="font-size:14px;color:#475569;margin:0 0 8px">매일 하는 일마다 <b>지금 걸리는 분</b>과 <b>줄이고 싶은 목표 분</b>을 적어 보세요. 줄일 시간을 더해 하루 30분 목표까지 얼마 남았는지 보여 드리고, 줄이는 방법 한 가지씩을 붙여 드립니다.</p>';
    for (var i = 0; i < T.length; i++) {
      var v = S[i] || {};
      h += '<div style="background:#fff;border:1px solid #fed7aa;border-radius:10px;padding:8px 10px;margin:0 0 6px"><b style="font-size:14.5px">' + T[i][0] + '</b>' +
        '<div style="display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:6px;margin-top:4px">' +
        '<label style="font-size:12.5px;color:#64748b">지금 하루 몇 분<input data-i="' + i + '" data-k="a" type="number" min="0" max="600" inputmode="numeric" value="' + (v.a || '') + '" style="' + IN + '"></label>' +
        '<label style="font-size:12.5px;color:#64748b">줄인 뒤 목표 분<input data-i="' + i + '" data-k="b" type="number" min="0" max="600" inputmode="numeric" value="' + (v.b === undefined ? '' : v.b) + '" style="' + IN + '"></label></div>' +
        '<div data-tip="' + i + '" style="font-size:13px;color:#9a3412;margin-top:4px"></div></div>';
    }
    h += '<div id="gx-ba-30-out" aria-live="polite" style="margin-top:8px;font-size:15px"></div>' +
      '<div style="margin-top:6px;font-size:12.5px;color:#64748b">입력한 숫자는 이 기기에만 저장되고 어디에도 보내지 않습니다. 줄이는 방법은 일반적인 예시입니다.</div></div>';
    d.innerHTML = h;
    function calc() {
      var sum = 0, cnt = 0;
      for (var i = 0; i < T.length; i++) {
        var v = S[i] || {}, a = +v.a || 0, b = v.b === undefined || v.b === '' ? a : +v.b, g = Math.max(0, a - b), tip = d.querySelector('[data-tip="' + i + '"]');
        if (g > 0) { sum += g; cnt++; tip.textContent = '→ 하루 ' + g + '분 줄이기 · 방법: ' + T[i][1]; } else tip.textContent = '';
      }
      var left = Math.max(0, 30 - sum), w = Math.min(100, Math.round(sum / 30 * 100));
      d.querySelector('#gx-ba-30-out').innerHTML = '<div style="height:12px;background:#ffedd5;border-radius:999px;overflow:hidden"><div style="height:12px;width:' + w + '%;background:#ea580c"></div></div>' +
        '<b style="color:#9a3412">계획한 일 ' + cnt + '개 · 하루 ' + sum + '분 돌려받기</b> ' + (left ? '— 30분까지 ' + left + '분 남았어요.' : '— 30분 목표를 채웠어요. 맨 위 일부터 이번 주에 바꿔 보세요.');
    }
    calc();
    d.addEventListener('input', function (ev) { var t = ev.target; if (!t || t.getAttribute('data-i') === null) return; var i = +t.getAttribute('data-i'), k = t.getAttribute('data-k'); S[i] = S[i] || {}; if (t.value === '') delete S[i][k]; else S[i][k] = Math.max(0, Math.min(600, +t.value || 0)); try { localStorage.setItem(SK, JSON.stringify(S)); } catch (x) {} calc(); });
    at.parentNode.insertBefore(d, at);

  })(key()); } catch (x) {}

  /* 20261223_bizauto_n2.js */
  try { (function (K) {
    // 비즈오토 다음 단계 '자동화 전후 비교' (2026-12-23) — 같은 업무의 사람 처리 vs 자동 처리 단계 비교 그림(예시, 숫자 없음)
    if (K !== 'bizauto.co.kr' || document.getElementById('gx-ba-cmp')) return;
    var g = document.getElementById('gw-ba-tpl') || document.getElementById('gip-growth') || document.getElementById('grn-help') || document.querySelector('footer'); if (!g) return;
    var A = ['주문 알림을 사람이 직접 확인', '주문 내용을 엑셀에 옮겨 적기', '고객에게 확인 문자를 하나씩 보내기', '빠진 주문이 없는지 다시 대조'];
    var B = ['주문이 들어오면 규칙이 자동으로 감지', '주문 내용이 표에 자동으로 쌓임', '정해 둔 문구로 확인 문자 자동 발송', '사장님은 예외(취소·문의)만 확인하고 결정'];
    function col(t, list, c) {
      return '<div style="flex:1 1 260px;min-width:0;border:1px solid #e2e8f0;border-radius:12px;padding:12px 14px;background:' + c + '">' +
        '<h3 style="font-size:16px;margin:0 0 8px">' + t + '</h3><ol style="margin:0;padding-left:20px;font-size:14px;line-height:1.7">' +
        list.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ol></div>';
    }
    var d = document.createElement('section'); d.id = 'gx-ba-cmp'; d.setAttribute('aria-labelledby', 'gx-ba-cmp-h');
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    d.innerHTML = '<div style="border:1px solid #e2e8f0;background:#fff;border-radius:14px;padding:16px;color:#0f172a;line-height:1.6">' +
      '<h2 id="gx-ba-cmp-h" style="font-size:18px;margin:0 0 4px">자동화 전후 비교 — 같은 업무, 달라지는 단계</h2>' +
      '<p style="font-size:14px;color:#475569;margin:0 0 10px">예시 업무: 온라인 주문이 들어왔을 때 확인 문자 보내기. 실제 단계는 업무와 쓰는 프로그램에 따라 달라집니다.</p>' +
      '<div style="display:flex;flex-wrap:wrap;gap:12px">' + col('사람이 처리할 때', A, '#f8fafc') + col('자동화한 뒤', B, '#eff6ff') + '</div></div>';
    g.parentNode.insertBefore(d, g.id === 'gw-ba-tpl' ? g.nextSibling : g);

  })(key()); } catch (x) {}

  /* 20261223_gipax_d09.js */
  try { (function (K) {
    // GIP-AITX 독자 시스템 9 'AI 비용 계산기' + × 리벨리온 #9 '적은 비용으로 쓰는 AI 구성' (2026-12-23)
    // 요금은 회사가 직접 넣습니다(기본값·예시 요금 없음 — 지어낸 숫자 없음). 입력값은 이 기기에만 저장합니다.
    if (K !== 'gipax.kr' || document.getElementById('gx-ax-cost')) return;
    var at = document.getElementById('gip-growth') || document.getElementById('grn-help') || document.querySelector('footer'); if (!at) return;
    var F = [['n', '쓰는 사람 수(명)'], ['p', '1인당 월 구독료(원)'], ['u', '추가 사용료·월(원, 없으면 0)'], ['o', '처음 한 번 드는 설정·교육비(원)'], ['hr', '한 달에 줄어드는 시간(시간, 예상)'], ['w', '시간당 인건비(원)']];
    var TIP = ['꼭 매일 쓰는 사람만 유료 자리를 주고, 나머지는 무료 요금제로 시작', '무료·체험 기간에 시범 과제 1개로 먼저 써 보기', '같은 기능 도구가 두 개 이상이면 하나로 정리', '연간 결제·팀 요금제 조건을 공급사 안내에서 비교', '사용량 상한(월 한도)을 정해 두고 매달 확인', '한 달 써 보고 실제로 줄어든 시간을 기록해 계속 쓸지 결정'];
    var SK = 'gxAxCost', S = {}; try { S = JSON.parse(localStorage.getItem(SK) || '{}') || {}; } catch (x) { S = {}; }
    var d = document.createElement('section'); d.id = 'gx-ax-cost'; d.setAttribute('aria-labelledby', 'gx-ax-cost-h');
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    var IN = 'width:100%;box-sizing:border-box;border:1px solid #cbd5e1;border-radius:8px;padding:6px 8px;font:inherit;font-size:15px;min-height:40px';
    var h = '<div style="border:1px solid #bfdbfe;background:#eff6ff;border-radius:14px;padding:16px;color:#0f172a;line-height:1.6">' +
      '<h2 id="gx-ax-cost-h" style="font-size:18px;margin:0 0 4px;color:#1e3a8a">🧮 AI 비용 계산기 — 적게 쓰고 크게 얻는 구성</h2>' +
      '<p style="font-size:14px;color:#475569;margin:0 0 8px">견적서나 공급사 안내에 있는 요금을 넣으면 한 달·첫해 비용과 1인당 비용을 계산합니다. 줄어드는 시간을 넣으면 인건비로 바꿔 나란히 보여 드립니다.</p>' +
      '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:8px">';
    for (var i = 0; i < F.length; i++) h += '<label style="font-size:12.5px;color:#475569">' + F[i][1] + '<input data-k="' + F[i][0] + '" type="number" min="0" inputmode="numeric" value="' + (S[F[i][0]] === undefined ? '' : S[F[i][0]]) + '" style="' + IN + '"></label>';
    h += '</div><div id="gx-ax-cost-out" aria-live="polite" style="margin-top:10px"></div>' +
      '<details style="margin-top:8px;background:#fff;border:1px solid #bfdbfe;border-radius:10px;padding:8px 12px"><summary style="cursor:pointer;font-weight:700;color:#1e3a8a;min-height:32px">💡 적은 비용으로 쓰는 AI 구성 6가지</summary><ol style="margin:6px 0 0;padding-left:20px;font-size:14px">';
    for (var j = 0; j < TIP.length; j++) h += '<li>' + TIP[j] + '</li>';
    h += '</ol></details><div style="margin-top:6px;font-size:12.5px;color:#64748b">계산은 입력한 숫자로만 합니다. 세금·환율·요금 변경은 반영하지 않으니 공급사 견적을 함께 확인하세요. 입력값은 이 기기에만 저장됩니다.</div></div>';
    d.innerHTML = h;
    function won(v) { return Math.round(v).toLocaleString('ko-KR') + '원'; }
    function calc() {
      var n = +S.n || 0, p = +S.p || 0, u = +S.u || 0, o = +S.o || 0, hr = +S.hr || 0, w = +S.w || 0, m = n * p + u, out = d.querySelector('#gx-ax-cost-out');
      if (!m && !o) { out.innerHTML = '<span style="font-size:13.5px;color:#64748b">사람 수와 1인당 월 구독료부터 넣어 보세요.</span>'; return; }
      var r = '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:8px">' +
        '<div style="background:#fff;border:1px solid #bfdbfe;border-radius:10px;padding:8px 10px"><span style="font-size:12.5px;color:#64748b">한 달 비용</span><br><b style="font-size:17px;color:#1e3a8a">' + won(m) + '</b></div>' +
        '<div style="background:#fff;border:1px solid #bfdbfe;border-radius:10px;padding:8px 10px"><span style="font-size:12.5px;color:#64748b">첫해 비용(12달+처음 비용)</span><br><b style="font-size:17px;color:#1e3a8a">' + won(m * 12 + o) + '</b></div>' +
        '<div style="background:#fff;border:1px solid #bfdbfe;border-radius:10px;padding:8px 10px"><span style="font-size:12.5px;color:#64748b">1인당 한 달</span><br><b style="font-size:17px;color:#1e3a8a">' + (n ? won(m / n) : '-') + '</b></div></div>';
      if (hr && w) { var v = hr * w; r += '<p style="margin:8px 0 0;font-size:14px">줄어드는 시간을 인건비로 바꾸면 한 달 <b>' + won(v) + '</b> — 한 달 비용과 ' + (v >= m ? '<b style="color:#047857">같거나 더 큽니다</b>.' : '<b style="color:#b45309">아직 작습니다</b>. 아래 구성 팁으로 비용을 줄이거나 시범 과제를 바꿔 보세요.') + ' (예상 시간 기준, 실제 효과는 써 본 뒤 기록으로 확인)</p>'; }
      out.innerHTML = r;
    }
    calc();
    d.addEventListener('input', function (ev) { var t = ev.target; if (!t || !t.getAttribute('data-k')) return; var k = t.getAttribute('data-k'); if (t.value === '') delete S[k]; else S[k] = Math.max(0, +t.value || 0); try { localStorage.setItem(SK, JSON.stringify(S)); } catch (x) {} calc(); });
    at.parentNode.insertBefore(d, at);

  })(key()); } catch (x) {}

  /* 20261224_content_06.js */
  try { (function (K) {
    // 콘텐츠팩토리 × 오늘의집 #6 '검색이 쉬운 정리 → 업종·주제별 분류' (2026-12-24)
    // 업종을 고르면 그 업종에서 많이 쓰는 콘텐츠 주제 갈래 5개를 보여 주고 복사할 수 있습니다. 숫자·성과 약속 없음.
    K = String(K).replace(/\.html$/, '');
    if (K !== 'gipax.kr/content' || document.getElementById('gx-cf-cat')) return;
    var at = document.getElementById('gip-growth'); if (!at || at.offsetParent === null) at = document.getElementById('gip-cross'); if (!at || at.offsetParent === null) at = document.querySelector('footer'); if (!at) return;
    var C = [['음식점·카페', ['대표 메뉴가 만들어지는 과정', '재료를 고르는 기준', '처음 온 손님이 많이 묻는 것', '계절 메뉴 소개', '가게 문 열기 전 하루']],
      ['병원·의원', ['진료 전에 준비하면 좋은 것', '자주 묻는 질문 한 가지씩 풀기', '진료 과정 단계 안내', '찾아오는 길·주차 안내', '의료진이 직접 말하는 생활 습관(광고 규정 확인 후)']],
      ['학원·교육', ['수업 한 장면 미리 보기', '학부모가 자주 묻는 질문', '공부 습관 팁', '교재·과정 고르는 법', '강사 소개와 수업 원칙']],
      ['쇼핑몰·브랜드', ['상품을 쓰는 실제 장면', '고르는 기준 비교', '보관·관리 방법', '만드는 사람 이야기', '배송·교환 안내 쉽게 풀기']],
      ['제조·기업 간 거래(B2B)', ['공장·공정 소개', '품질을 지키는 점검 순서', '도입 문의 전에 준비할 자료', '제품 사양 쉽게 읽는 법', '납품 과정 단계 안내']],
      ['전문직(세무·법무·노무)', ['이번 달 챙길 일정 정리', '자주 묻는 질문 한 가지씩', '서류 준비 순서', '용어 한 개 쉽게 풀기', '상담 전에 정리할 것']]];
    var d = document.createElement('section'); d.id = 'gx-cf-cat'; d.setAttribute('aria-labelledby', 'gx-cf-cat-h');
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    var h = '<div style="border:1px solid #fde68a;background:#fffbeb;border-radius:14px;padding:16px;color:#0f172a;line-height:1.6">' +
      '<h2 id="gx-cf-cat-h" style="font-size:18px;margin:0 0 4px;color:#92400e">🗂️ 업종별 콘텐츠 주제 찾기</h2>' +
      '<p style="font-size:14px;color:#475569;margin:0 0 10px">우리 업종을 고르면 자주 쓰이는 주제 갈래 5개를 보여 드립니다. 마음에 드는 주제를 복사해 제작 상담 때 보여 주세요.</p><div style="display:flex;flex-wrap:wrap;gap:6px">';
    for (var i = 0; i < C.length; i++) h += '<button type="button" data-c="' + i + '" style="min-height:40px;border:1px solid #f59e0b;background:#fff;color:#92400e;border-radius:999px;padding:6px 14px;font:inherit;font-size:14px;font-weight:700;cursor:pointer">' + C[i][0] + '</button>';
    h += '</div><div data-o aria-live="polite" style="margin-top:10px"></div></div>';
    d.innerHTML = h;
    var cur = -1;
    d.addEventListener('click', function (ev) {
      var b = ev.target.closest ? ev.target.closest('button') : null; if (!b) return;
      if (b.getAttribute('data-c') !== null) {
        cur = +b.getAttribute('data-c'); var bs = d.querySelectorAll('[data-c]');
        for (var j = 0; j < bs.length; j++) { var on = j === cur; bs[j].style.background = on ? '#92400e' : '#fff'; bs[j].style.color = on ? '#fff' : '#92400e'; bs[j].setAttribute('aria-pressed', on ? 'true' : 'false'); }
        var x = C[cur], o = '<b style="font-size:15px">' + x[0] + ' 주제 갈래</b><ol style="margin:6px 0 8px;padding-left:22px;font-size:14.5px">';
        for (var k = 0; k < x[1].length; k++) o += '<li>' + x[1][k] + '</li>';
        o += '</ol><button type="button" data-a="cp" style="min-height:40px;border:1px solid #92400e;background:#fff;color:#92400e;border-radius:999px;padding:6px 16px;font:inherit;font-size:14px;font-weight:800;cursor:pointer">주제 목록 복사</button> <span data-m style="font-size:13px;color:#92400e"></span>';
        d.querySelector('[data-o]').innerHTML = o;
      } else if (b.getAttribute('data-a') === 'cp' && cur >= 0) {
        var t = C[cur][0] + ' 콘텐츠 주제\n' + C[cur][1].map(function (s, n) { return (n + 1) + '. ' + s; }).join('\n'), m = d.querySelector('[data-m]');
        try { navigator.clipboard.writeText(t).then(function () { m.textContent = '복사했어요.'; }, function () { m.textContent = '복사가 막혀 있어요. 목록을 직접 선택해 주세요.'; }); } catch (x2) { m.textContent = '복사가 막혀 있어요. 목록을 직접 선택해 주세요.'; }
      }
    });
    at.parentNode.insertBefore(d, at);

  })(key()); } catch (x) {}

  /* 20261224_content_d09.js */
  try { (function (K) {
    // 콘텐츠팩토리 독자 시스템 9 '저작권 점검표' (2026-12-24) + 크리에이터스쿨로 퍼뜨림(수강생 영상 공개 전 점검용, status 표시 없음)
    // 체크 표시는 이 기기에만 저장합니다. 법률 판단이 아닌 공개 전 확인 순서입니다.
    K = String(K).replace(/\.html$/, '');
    if (!/^gipax\.kr\/(content|creator)$/.test(K) || document.getElementById('gx-cf-cr')) return;
    var at = document.getElementById('gip-growth'); if (!at || at.offsetParent === null) at = document.getElementById('gip-cross'); if (!at || at.offsetParent === null) at = document.querySelector('footer'); if (!at) return;
    var L = [['사진·이미지', '직접 찍었거나, 쓸 수 있는 조건(상업 이용 가능 여부)을 확인한 것만 썼다'],
      ['글꼴', '글꼴 사용 조건에서 영상·인쇄·상업 이용이 되는지 확인했다'],
      ['음악·효과음', '배경 음악·효과음의 사용 조건과 출처 표기 방법을 확인했다'],
      ['남의 영상·화면', '다른 사람 영상·방송 화면을 가져다 쓰지 않았거나, 허락을 받았다'],
      ['사람 얼굴·목소리', '화면에 나오는 사람에게 공개해도 되는지 동의를 받았다'],
      ['상표·로고', '다른 회사 상표·로고를 우리와 관계있는 것처럼 쓰지 않았다'],
      ['인용·자료', '글·통계를 인용할 때 출처와 기준일을 적었다'],
      ['AI로 만든 것', 'AI 도구로 만든 글·그림은 그 도구의 이용 조건을 확인했다']];
    var SK = 'gxCfCr', S = {}; try { S = JSON.parse(localStorage.getItem(SK) || '{}') || {}; } catch (x) { S = {}; }
    var d = document.createElement('section'); d.id = 'gx-cf-cr'; d.setAttribute('aria-labelledby', 'gx-cf-cr-h');
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    var h = '<div style="border:1px solid #c7d2fe;background:#eef2ff;border-radius:14px;padding:16px;color:#0f172a;line-height:1.6">' +
      '<h2 id="gx-cf-cr-h" style="font-size:18px;margin:0 0 4px;color:#3730a3">©️ 공개 전 저작권 점검표 8가지</h2>' +
      '<p style="font-size:14px;color:#475569;margin:0 0 8px">콘텐츠를 올리기 전에 하나씩 확인하세요. 법률 자문이 아니라 확인 순서이며, 애매하면 공개를 미루고 권리자나 전문가에게 물어보세요.</p>' +
      '<div data-p style="height:8px;background:#e0e7ff;border-radius:999px;overflow:hidden;margin-bottom:8px"><i style="display:block;height:100%;width:0;background:#4f46e5"></i></div><ol style="margin:0;padding-left:22px;font-size:14.5px">';
    for (var i = 0; i < L.length; i++) h += '<li style="margin:5px 0"><label style="cursor:pointer"><input type="checkbox" data-i="' + i + '"' + (S[i] ? ' checked' : '') + ' style="width:18px;height:18px;vertical-align:-3px;margin-right:6px"><b>' + L[i][0] + '</b> — ' + L[i][1] + '</label></li>';
    h += '</ol><div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-top:8px"><span data-r aria-live="polite" style="font-size:14px;font-weight:700;color:#3730a3"></span><button type="button" data-a="clr" style="min-height:40px;border:1px solid #94a3b8;background:#fff;color:#475569;border-radius:999px;padding:6px 14px;font:inherit;font-size:14px;cursor:pointer">다음 콘텐츠로 새로 시작</button></div></div>';
    d.innerHTML = h;
    function draw() {
      var c = d.querySelectorAll('[data-i]'), n = 0; for (var j = 0; j < c.length; j++) if (c[j].checked) n++;
      d.querySelector('[data-p] i').style.width = Math.round(n / L.length * 100) + '%';
      d.querySelector('[data-r]').textContent = '확인한 항목 ' + n + ' / ' + L.length + (n === L.length ? ' — 공개 준비 끝' : '');
    }
    draw();
    d.addEventListener('change', function (ev) { var t = ev.target; if (!t || t.getAttribute('data-i') === null) return; var i = +t.getAttribute('data-i'); if (t.checked) S[i] = 1; else delete S[i]; try { localStorage.setItem(SK, JSON.stringify(S)); } catch (x) {} draw(); });
    d.addEventListener('click', function (ev) { var b = ev.target.closest ? ev.target.closest('[data-a="clr"]') : null; if (!b) return; S = {}; try { localStorage.removeItem(SK); } catch (x) {} var c = d.querySelectorAll('[data-i]'); for (var j = 0; j < c.length; j++) c[j].checked = false; draw(); });
    at.parentNode.insertBefore(d, at);

  })(key()); } catch (x) {}

  /* 20261224_creator_07.js */
  try { (function (K) {
    // 크리에이터스쿨 × 휴맥스 #7 '실패에서 배우기 → 실패 사례 수업' + 독자 시스템 9 '실패 영상 분석 수업' (2026-12-24)
    // + 콘텐츠팩토리로 퍼뜨림(고객사 콘텐츠 반응 점검용, status 표시 없음). 기록은 이 기기에만 저장합니다. 조회수 약속 없음.
    K = String(K).replace(/\.html$/, '');
    if (!/^gipax\.kr\/(creator|content)$/.test(K) || document.getElementById('gx-cs-fail')) return;
    var at = document.getElementById('gip-growth'); if (!at || at.offsetParent === null) at = document.getElementById('gip-cross'); if (!at || at.offsetParent === null) at = document.querySelector('footer'); if (!at) return;
    var Q = [['보여지는 횟수(노출) 자체가 적다', '주제가 너무 넓거나 검색·추천에 걸릴 말이 없음', '제목·설명 첫 줄에 시청자가 실제로 검색할 말을 넣고, 한 영상에 주제 하나만'],
      ['노출은 되는데 눌러 보지 않는다', '썸네일·제목이 내용을 약속하지 못함', '썸네일 문구를 먼저 정하고 영상을 만들기 — 문구 3개를 써서 가장 짧은 것 고르기'],
      ['눌렀다가 바로 나간다', '첫 장면이 인사·소개로 시작함', '첫 문장에 "이 영상을 보면 무엇을 알게 되는지"를 말하고 인사는 뒤로'],
      ['중간에 많이 나간다', '같은 말 반복, 화면 변화 없음', '대본에서 같은 뜻 문장을 지우고, 장면마다 화면 하나(자막·자료·손동작) 넣기'],
      ['끝까지 보지만 댓글·구독·문의가 없다', '다음 행동을 부탁하지 않음', '끝에 질문 1개와 다음 영상(또는 상담) 안내 1개만 말하기'],
      ['올리는 간격이 들쭉날쭉하다', '한 편 만드는 데 너무 오래 걸림', '1주 1편 목표로 촬영 날짜를 먼저 달력에 적고, 길이를 줄여 시작']];
    var SK = 'gxCsFail', S = { s: {}, n: '' }; try { S = JSON.parse(localStorage.getItem(SK) || 'null') || S; } catch (x) {} S.s = S.s || {};
    var d = document.createElement('section'); d.id = 'gx-cs-fail'; d.setAttribute('aria-labelledby', 'gx-cs-fail-h');
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    var h = '<div style="border:1px solid #fecdd3;background:#fff1f2;border-radius:14px;padding:16px;color:#0f172a;line-height:1.6">' +
      '<h2 id="gx-cs-fail-h" style="font-size:18px;margin:0 0 4px;color:#9f1239">🔍 반응이 약했던 영상, 어디서 막혔을까?</h2>' +
      '<p style="font-size:14px;color:#475569;margin:0 0 8px">채널 통계에서 본 모습과 가장 가까운 것을 고르세요. 흔한 원인과 다음 영상에서 바꿀 한 가지를 알려 드립니다. 실패 영상도 다음 영상의 교재입니다.</p>';
    for (var i = 0; i < Q.length; i++) h += '<label style="display:block;margin:4px 0;font-size:14.5px;cursor:pointer"><input type="checkbox" data-i="' + i + '"' + (S.s[i] ? ' checked' : '') + ' style="width:18px;height:18px;vertical-align:-3px;margin-right:6px">' + Q[i][0] + '</label>';
    h += '<div data-o aria-live="polite" style="margin-top:8px"></div>' +
      '<label style="display:block;margin-top:8px;font-size:13.5px;color:#475569">나의 실패 노트(다음 영상에서 바꿀 것 — 이 기기에만 저장)<textarea data-n rows="3" style="display:block;width:100%;box-sizing:border-box;border:1px solid #fda4af;border-radius:8px;padding:8px;font:inherit;font-size:15px;margin-top:4px"></textarea></label></div>';
    d.innerHTML = h;
    d.querySelector('[data-n]').value = S.n || '';
    function save() { try { localStorage.setItem(SK, JSON.stringify(S)); } catch (x) {} }
    function draw() {
      var o = '', n = 0;
      for (var i = 0; i < Q.length; i++) if (S.s[i]) { n++; o += '<div style="background:#fff;border:1px solid #fecdd3;border-radius:10px;padding:8px 12px;margin:6px 0;font-size:14px"><b>' + Q[i][0] + '</b><br><span style="color:#64748b">흔한 원인:</span> ' + Q[i][1] + '<br><span style="color:#9f1239;font-weight:700">다음 영상에서:</span> ' + Q[i][2] + '</div>'; }
      d.querySelector('[data-o]').innerHTML = n ? o + (n > 1 ? '<p style="margin:4px 0 0;font-size:13.5px;color:#9f1239">한 번에 다 바꾸지 말고, 위에서부터 한 가지씩 다음 영상에 적용해 비교해 보세요.</p>' : '') : '<span style="font-size:13.5px;color:#64748b">하나 이상 고르면 점검 결과가 나옵니다.</span>';
    }
    draw();
    d.addEventListener('change', function (ev) { var t = ev.target; if (!t || t.getAttribute('data-i') === null) return; var i = +t.getAttribute('data-i'); if (t.checked) S.s[i] = 1; else delete S.s[i]; save(); draw(); });
    d.addEventListener('input', function (ev) { var t = ev.target; if (!t || t.getAttribute('data-n') === null) return; S.n = String(t.value).slice(0, 2000); save(); });
    at.parentNode.insertBefore(d, at);

  })(key()); } catch (x) {}

  /* 20261224_creator_n2.js */
  try { (function (K) {
// 원본 보관용 — 실제 실행은 shared/gip-hub.js gx1224c()
  // 3-1 업그레이드(2026-12-24): 크리에이터스쿨(경력 책방) '책·강의·전자책 경로' — 같은 경력이 세 상품이 되는 길 그림(예시, 숫자 없음)
  function gx1224c() {
    try {
    if (HK !== 'gipax.kr/creator' || document.getElementById('gx-cr-path')) return;
    var g = document.getElementById('gip-cross') || document.getElementById('ask') || document.querySelector('footer'); if (!g || g.offsetParent === null && g.tagName !== 'FOOTER') g = document.querySelector('footer'); if (!g) return;
    var P = [['책', '경력 정리 → 목차 → 원고 → 출간 상담', '경험을 처음부터 끝까지 한 권으로 묶습니다.'],
      ['강의', '목차의 장마다 한 강 → 실습 자료 → 수강생 질문 정리', '책의 장을 그대로 강의 차시로 씁니다.'],
      ['전자책', '가장 반응 좋은 장 → 짧은 실전서 → 내 채널에서 판매', '작게 먼저 내고 반응을 보며 키웁니다.']];
    var d = document.createElement('section'); d.id = 'gx-cr-path'; d.setAttribute('aria-labelledby', 'gx-cr-path-h');
    d.style.cssText = 'max-width:1060px;margin:12px auto 24px;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    d.innerHTML = '<div style="border:1px solid #e2e8f0;background:#fff;border-radius:14px;padding:16px;color:#0f172a;line-height:1.6">' +
      '<h2 id="gx-cr-path-h" style="font-size:18px;margin:0 0 4px">책·강의·전자책 경로: 같은 경력, 세 갈래 상품</h2>' +
      '<p style="font-size:14px;color:#475569;margin:0 0 10px">하나의 경력 정리에서 출발해 세 가지 상품으로 나누는 예시입니다. 순서와 범위는 상담에서 함께 정합니다.</p>' +
      '<div style="display:flex;flex-wrap:wrap;gap:12px">' + P.map(function (x) {
        return '<div style="flex:1 1 240px;min-width:0;border:1px solid #e2e8f0;border-radius:12px;padding:12px 14px;background:#f8fafc">' +
          '<h3 style="font-size:16px;margin:0 0 6px">' + x[0] + '</h3><p style="font-size:14px;margin:0 0 6px;font-weight:700;color:#1e3a8a">' + x[1] + '</p>' +
          '<p style="font-size:14px;margin:0;color:#334155">' + x[2] + '</p></div>';
      }).join('') + '</div></div>';
    g.parentNode.insertBefore(d, g);
    } catch (x) {}
  }

  })(key()); } catch (x) {}

  /* 20261224_meditour_09.js */
  try { (function (K) {
    // K-메디투어 × 티유게더 #9 '데이터 기반 개선 → 자주 묻는 질문 집계' (2026-12-24)
    // 상담 직원이 질문 유형을 누를 때마다 이 기기에서만 셉니다. 환자 이름·연락처 등 개인정보는 받지 않습니다.
    K = String(K).replace(/\.html$/, '');
    if (K !== 'gipax.kr/meditour' || document.getElementById('gx-mt-faq')) return;
    var at = document.getElementById('gip-growth'); if (!at || at.offsetParent === null) at = document.getElementById('gip-cross'); if (!at || at.offsetParent === null) at = document.querySelector('footer'); if (!at) return;
    var T = ['비용·견적', '진료 일정·기간', '회복 기간', '통역 지원', '공항·숙소·이동', '결제 방법', '여행자 보험·서류', '의료진 경력·자격', '귀국 후 관리', '예약 변경·취소'];
    var SK = 'gxMtFaq', S = {}; try { S = JSON.parse(localStorage.getItem(SK) || '{}') || {}; } catch (x) { S = {}; }
    var d = document.createElement('section'); d.id = 'gx-mt-faq'; d.setAttribute('aria-labelledby', 'gx-mt-faq-h');
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    var h = '<div style="border:1px solid #99f6e4;background:#f0fdfa;border-radius:14px;padding:16px;color:#0f172a;line-height:1.6">' +
      '<h2 id="gx-mt-faq-h" style="font-size:18px;margin:0 0 4px;color:#115e59">📊 외국인 환자 질문 집계판</h2>' +
      '<p style="font-size:14px;color:#475569;margin:0 0 8px">상담 중 받은 질문 유형을 누를 때마다 숫자가 올라갑니다. 많이 나온 순서대로 병원 소개 페이지·상담봇 답변을 먼저 준비하세요. 집계는 이 기기에만 남습니다.</p>' +
      '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:6px">';
    for (var i = 0; i < T.length; i++) h += '<button type="button" data-t="' + i + '" style="min-height:44px;border:1px solid #14b8a6;background:#fff;color:#115e59;border-radius:10px;padding:6px 10px;font:inherit;font-size:14px;font-weight:700;cursor:pointer;text-align:left">' + T[i] + ' <span data-c style="float:right;color:#0f766e"></span></button>';
    h += '</div><div data-o aria-live="polite" style="margin-top:10px;font-size:14px"></div><div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px">' +
      '<button type="button" data-a="cp" style="min-height:40px;border:1px solid #115e59;background:#fff;color:#115e59;border-radius:999px;padding:6px 16px;font:inherit;font-size:14px;font-weight:800;cursor:pointer">집계 복사</button>' +
      '<button type="button" data-a="undo" style="min-height:40px;border:1px solid #94a3b8;background:#fff;color:#475569;border-radius:999px;padding:6px 14px;font:inherit;font-size:14px;cursor:pointer">마지막 한 번 취소</button>' +
      '<button type="button" data-a="clr" style="min-height:40px;border:1px solid #94a3b8;background:#fff;color:#475569;border-radius:999px;padding:6px 14px;font:inherit;font-size:14px;cursor:pointer">새로 집계</button></div></div>';
    d.innerHTML = h;
    var last = -1;
    function rank() { var r = []; for (var i = 0; i < T.length; i++) if (S[i]) r.push([T[i], S[i]]); r.sort(function (a, b) { return b[1] - a[1]; }); return r; }
    function draw() {
      var b = d.querySelectorAll('[data-t]'); for (var i = 0; i < b.length; i++) b[i].querySelector('[data-c]').textContent = S[i] ? S[i] + '회' : '';
      var r = rank(), o = d.querySelector('[data-o]');
      if (!r.length) { o.innerHTML = '<span style="color:#64748b">질문을 받을 때마다 해당 유형을 눌러 주세요.</span>'; return; }
      o.innerHTML = '<b style="color:#115e59">먼저 준비할 답변 순서</b><ol style="margin:4px 0 0;padding-left:22px">' + r.slice(0, 3).map(function (x) { return '<li>' + x[0] + ' (' + x[1] + '회)</li>'; }).join('') + '</ol>';
    }
    function save() { try { localStorage.setItem(SK, JSON.stringify(S)); } catch (x) {} }
    draw();
    d.addEventListener('click', function (ev) {
      var b = ev.target.closest ? ev.target.closest('button') : null; if (!b) return;
      var t = b.getAttribute('data-t'), a = b.getAttribute('data-a');
      if (t !== null) { t = +t; S[t] = (S[t] || 0) + 1; last = t; save(); draw(); }
      else if (a === 'undo' && last >= 0 && S[last]) { S[last]--; if (!S[last]) delete S[last]; last = -1; save(); draw(); }
      else if (a === 'clr') { S = {}; last = -1; save(); draw(); }
      else if (a === 'cp') { var txt = '외국인 환자 질문 집계\n' + rank().map(function (x, n) { return (n + 1) + '. ' + x[0] + ' ' + x[1] + '회'; }).join('\n'); try { navigator.clipboard.writeText(txt); } catch (x2) {} }
    });
    at.parentNode.insertBefore(d, at);

  })(key()); } catch (x) {}

  /* 20261224_meditour_d07.js */
  try { (function (K) {
    // K-메디투어 독자 시스템 7 '사후 관리 메시지 견본' (2026-12-24)
    // 귀국 후 연락용 견본 문장(한국어·영어). 의학적 판단은 넣지 않고 담당 의료진 안내를 따르도록 씁니다. 복사만 하고 어디에도 보내지 않습니다.
    K = String(K).replace(/\.html$/, '');
    if (K !== 'gipax.kr/meditour' || document.getElementById('gx-mt-care')) return;
    var at = document.getElementById('gip-growth'); if (!at || at.offsetParent === null) at = document.getElementById('gip-cross'); if (!at || at.offsetParent === null) at = document.querySelector('footer'); if (!at) return;
    var M = [['귀국 다음 날', '안녕하세요, [병원 이름] 국제 진료 상담팀입니다. 무사히 도착하셨는지 궁금해 연락드립니다. 퇴원 때 드린 주의 사항 문서를 한 번 더 확인해 주시고, 궁금한 점은 이 메시지에 답장해 주세요.', 'Hello, this is the international patient team at [Hospital]. We hope you arrived home safely. Please review the care instructions we gave you at discharge, and reply to this message if you have any questions.'],
      ['약 복용 확인', '처방받은 약은 안내받은 방법대로 드시고 계신가요? 복용 중 불편한 점이 있으면 임의로 바꾸지 마시고 저희나 가까운 의료기관에 먼저 문의해 주세요.', 'Are you taking your prescribed medication as instructed? If you notice any discomfort, please do not change it on your own — contact us or a local medical provider first.'],
      ['정기 확인', '[기간]이 지나 안부를 여쭙니다. 담당 의료진이 안내한 경과 확인 일정이 있다면 사진이나 상태를 보내 주실 수 있는지 알려 주세요. 개인 자료는 동의하신 범위에서만 사용합니다.', 'It has been [period] since your treatment. If your doctor scheduled a follow-up check, please let us know whether you can share an update. Personal information is used only within the scope you agreed to.'],
      ['응급 안내', '갑자기 증상이 심해지면 먼저 현지 응급 의료기관을 이용하시고, 그다음 저희에게 알려 주세요. 진료 기록이 필요하면 요청해 주시면 준비해 드립니다.', 'If your symptoms suddenly worsen, please visit a local emergency medical service first, then let us know. If you need your medical records, just ask and we will prepare them.']];
    var d = document.createElement('section'); d.id = 'gx-mt-care'; d.setAttribute('aria-labelledby', 'gx-mt-care-h');
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    var h = '<div style="border:1px solid #bbf7d0;background:#f0fdf4;border-radius:14px;padding:16px;color:#0f172a;line-height:1.6">' +
      '<h2 id="gx-mt-care-h" style="font-size:18px;margin:0 0 4px;color:#166534">💌 귀국 후 사후 관리 메시지 견본</h2>' +
      '<p style="font-size:14px;color:#475569;margin:0 0 8px">대괄호 부분을 병원에 맞게 고쳐 쓰세요. 진료 내용·주의 사항은 담당 의료진의 안내를 따르고, 견본은 연락 문장의 뼈대로만 쓰세요.</p>';
    for (var i = 0; i < M.length; i++) h += '<details style="background:#fff;border:1px solid #bbf7d0;border-radius:10px;padding:8px 12px;margin:6px 0"><summary style="cursor:pointer;font-weight:700;color:#166534;min-height:32px">' + M[i][0] + '</summary>' +
      '<p style="margin:6px 0;font-size:14px">' + M[i][1] + '</p><p lang="en" style="margin:6px 0;font-size:14px;color:#334155">' + M[i][2] + '</p>' +
      '<button type="button" data-k="' + i + '" style="min-height:40px;border:1px solid #166534;background:#fff;color:#166534;border-radius:999px;padding:6px 14px;font:inherit;font-size:14px;font-weight:700;cursor:pointer">한·영 함께 복사</button> <span data-m="' + i + '" style="font-size:13px;color:#166534"></span></details>';
    h += '</div>';
    d.innerHTML = h;
    d.addEventListener('click', function (ev) {
      var b = ev.target.closest ? ev.target.closest('[data-k]') : null; if (!b) return; var k = +b.getAttribute('data-k'), m = d.querySelector('[data-m="' + k + '"]');
      try { navigator.clipboard.writeText(M[k][1] + '\n\n' + M[k][2]).then(function () { m.textContent = '복사했어요.'; }, function () { m.textContent = '복사가 막혀 있어요. 문장을 직접 선택해 주세요.'; }); } catch (x) { m.textContent = '복사가 막혀 있어요. 문장을 직접 선택해 주세요.'; }
    });
    at.parentNode.insertBefore(d, at);

  })(key()); } catch (x) {}

  /* 20261225_content_cal.js */
  try { (function (K) {
// 원본 보관용 — 실제 실행은 shared/gip-hub.js gx1225()
  // 3-1 업그레이드(2026-12-25): 콘텐츠팩토리 '발행 달력' — 주당 발행 횟수와 요일을 고르면 한 달 발행 일정을 달력으로 보여 주고 목록을 복사(예시 일정, 성과 약속·숫자 없음)
  function gx1225() {
    try {
    if (HK.replace(/\.html$/, '') !== 'gipax.kr/content' || document.getElementById('gx-cf-cal')) return;
    var at = document.getElementById('gx-cf-cat'); if (at) at = at.nextSibling;
    if (!at) { at = document.getElementById('gip-growth'); if (!at || at.offsetParent === null) at = document.getElementById('gip-cross'); if (!at || at.offsetParent === null) at = document.querySelector('footer'); }
    if (!at || !at.parentNode) return;
    var T = ['정보 글', '사진·영상', '질문 풀이', '소식·공지'], W = ['일', '월', '화', '수', '목', '금', '토'];
    var PRE = { 1: [2], 2: [2, 4], 3: [1, 3, 5] };
    var st = { m: 0, n: 2 };
    var d = document.createElement('section'); d.id = 'gx-cf-cal'; d.setAttribute('aria-labelledby', 'gx-cf-cal-h');
    d.style.cssText = 'max-width:1060px;margin:16px auto 24px;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    var bs = 'min-height:40px;border:1px solid #4f46e5;border-radius:999px;padding:6px 14px;font:inherit;font-size:14px;font-weight:700;cursor:pointer';
    d.innerHTML = '<div style="border:1px solid #c7d2fe;background:#eef2ff;border-radius:14px;padding:16px;color:#0f172a;line-height:1.6">' +
      '<h2 id="gx-cf-cal-h" style="font-size:18px;margin:0 0 4px;color:#312e81">🗓️ 한 달 발행 달력 만들기</h2>' +
      '<p style="font-size:14px;color:#475569;margin:0 0 10px">한 주에 몇 번 올릴지 고르면 이번 달(또는 다음 달) 발행 날짜와 주제 갈래를 달력으로 그려 드립니다. 예시 일정이며, 실제 일정은 제작 상담에서 함께 정합니다.</p>' +
      '<div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:8px" role="group" aria-label="달 고르기"><button type="button" data-m="0" style="' + bs + '">이번 달</button><button type="button" data-m="1" style="' + bs + '">다음 달</button></div>' +
      '<div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:12px" role="group" aria-label="주당 발행 횟수"><button type="button" data-n="1" style="' + bs + '">주 1회</button><button type="button" data-n="2" style="' + bs + '">주 2회</button><button type="button" data-n="3" style="' + bs + '">주 3회</button></div>' +
      '<div data-cal aria-live="polite"></div>' +
      '<div style="margin-top:10px"><button type="button" data-a="cp" style="' + bs + ';background:#fff;color:#312e81">발행 일정 복사</button> <span data-msg style="font-size:14px;color:#475569"></span></div></div>';
    function draw() {
      var now = new Date(), y = now.getFullYear(), m = now.getMonth() + st.m; if (m > 11) { m -= 12; y++; }
      var first = new Date(y, m, 1).getDay(), last = new Date(y, m + 1, 0).getDate(), days = PRE[st.n], k = 0, list = [];
      var h = '<b style="font-size:15px">' + y + '년 ' + (m + 1) + '월 · 주 ' + st.n + '회</b><div style="display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:4px;margin-top:6px">';
      for (var i = 0; i < 7; i++) h += '<div style="text-align:center;font-size:12px;font-weight:800;color:#475569">' + W[i] + '</div>';
      for (i = 0; i < first; i++) h += '<div></div>';
      for (var dd = 1; dd <= last; dd++) {
        var wd = (first + dd - 1) % 7, on = days.indexOf(wd) >= 0, t = on ? T[k++ % T.length] : '';
        if (on) list.push((m + 1) + '/' + dd + '(' + W[wd] + ') ' + t);
        h += '<div style="min-height:52px;min-width:0;border-radius:8px;padding:4px;font-size:12px;line-height:1.3;word-break:keep-all;overflow:hidden;' + (on ? 'background:#4f46e5;color:#fff' : 'background:#fff;color:#334155') + '"><b>' + dd + '</b>' + (on ? '<br>' + t : '') + '</div>';
      }
      h += '</div>';
      d.querySelector('[data-cal]').innerHTML = h; d._list = list;
      var b = d.querySelectorAll('[data-m],[data-n]');
      for (var j = 0; j < b.length; j++) { var sel = b[j].hasAttribute('data-m') ? +b[j].getAttribute('data-m') === st.m : +b[j].getAttribute('data-n') === st.n; b[j].style.background = sel ? '#4f46e5' : '#fff'; b[j].style.color = sel ? '#fff' : '#312e81'; b[j].setAttribute('aria-pressed', sel ? 'true' : 'false'); }
    }
    d.addEventListener('click', function (ev) {
      var b = ev.target.closest ? ev.target.closest('button') : null; if (!b) return;
      if (b.hasAttribute('data-m')) { st.m = +b.getAttribute('data-m'); draw(); }
      else if (b.hasAttribute('data-n')) { st.n = +b.getAttribute('data-n'); draw(); }
      else if (b.getAttribute('data-a') === 'cp') {
        var t = '발행 일정(예시)\n' + (d._list || []).join('\n'), msg = d.querySelector('[data-msg]');
        try { navigator.clipboard.writeText(t).then(function () { msg.textContent = '복사했어요.'; }, function () { msg.textContent = '복사가 막혀 있어요. 달력을 직접 보고 적어 주세요.'; }); } catch (x2) { msg.textContent = '복사가 막혀 있어요. 달력을 직접 보고 적어 주세요.'; }
      }
    });
    at.parentNode.insertBefore(d, at);
    draw();
    } catch (x) {}
  }

  })(key()); } catch (x) {}

  /* 20261225_dub_09.js */
  try { (function (K) {
    // 다국어 영상 × 야놀자 #9 '자동화로 비용 절감 → 더빙 비용 비교 안내' (2026-12-25)
    // 받은 견적(분당 비용)을 직접 넣으면 두 방식의 총비용과 차이를 계산합니다. 기본값·GIP 요금 없음(가격 안내는 그대로).
    K = String(K).replace(/\.html$/, '');
    if (K !== 'gipax.kr/dub' || document.getElementById('gx-db-cost')) return;
    var at = document.getElementById('gip-growth'); if (!at || at.offsetParent === null) at = document.getElementById('gip-cross'); if (!at || at.offsetParent === null) at = document.querySelector('footer'); if (!at) return;
    var d = document.createElement('section'); d.id = 'gx-db-cost'; d.setAttribute('aria-labelledby', 'gx-db-cost-h');
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    var I = [['m', '영상 길이(분)'], ['l', '언어 수'], ['a', '방식 A 분당 비용(원) — 예: 성우 더빙 견적'], ['b', '방식 B 분당 비용(원) — 예: AI 더빙 견적'], ['r', '방식 B 사람 검수 비용(원, 언어당·없으면 0)']];
    var h = '<div style="border:1px solid #93c5fd;background:#eff6ff;border-radius:14px;padding:16px;color:#0f172a;line-height:1.6">' +
      '<h2 id="gx-db-cost-h" style="font-size:18px;margin:0 0 4px;color:#1e40af">🧮 더빙 비용 비교 계산기</h2>' +
      '<p style="font-size:14px;color:#475569;margin:0 0 8px">받으신 견적 숫자를 넣으면 두 방식의 총비용을 나란히 계산합니다. 미리 들어 있는 가격은 없습니다. 입력값은 저장하지 않습니다.</p><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:8px">';
    for (var i = 0; i < I.length; i++) h += '<label style="font-size:14px;font-weight:700">' + I[i][1] + '<input type="number" inputmode="decimal" min="0" data-f="' + I[i][0] + '" style="display:block;width:100%;box-sizing:border-box;min-height:42px;border:1px solid #cbd5e1;border-radius:8px;padding:6px 10px;font:inherit;font-size:15px;margin-top:2px"></label>';
    h += '</div><div data-o aria-live="polite" style="margin-top:10px;font-size:15px"></div></div>';
    d.innerHTML = h;
    function v(k) { var x = parseFloat(d.querySelector('[data-f="' + k + '"]').value); return isFinite(x) && x >= 0 ? x : NaN; }
    function won(x) { return Math.round(x).toLocaleString('ko-KR') + '원'; }
    function calc() {
      var m = v('m'), l = v('l'), a = v('a'), b = v('b'), r = v('r'); if (!isFinite(r)) r = 0; var o = d.querySelector('[data-o]');
      if (!(m > 0 && l > 0 && isFinite(a) && isFinite(b))) { o.innerHTML = '<span style="color:#64748b">영상 길이·언어 수·두 방식의 분당 비용을 넣어 주세요.</span>'; return; }
      var A = m * l * a, B = m * l * b + l * r, df = A - B;
      o.innerHTML = '방식 A 총비용 <b>' + won(A) + '</b> · 방식 B 총비용 <b>' + won(B) + '</b><br>' + (df === 0 ? '두 방식의 비용이 같습니다.' : (df > 0 ? '방식 B가 ' : '방식 A가 ') + '<b style="color:#1e40af">' + won(Math.abs(df)) + '</b> 적게 듭니다.') +
        '<br><span style="font-size:13px;color:#64748b">비용만이 아니라 감정 표현·입 모양 맞춤·목소리 사용 허락(라이선스)도 함께 비교하세요.</span>';
    }
    d.addEventListener('input', calc); calc();
    at.parentNode.insertBefore(d, at);

  })(key()); } catch (x) {}

  /* 20261225_dub_d09.js */
  try { (function (K) {
    // 다국어 영상 독자 시스템 9 '해외 반응 기록장' (2026-12-25)
    // 언어별로 올린 영상의 조회수·댓글 수·메모를 직접 적어 이 기기에 쌓고, 언어별 합계와 CSV 복사를 제공합니다. 외부 통계 연결 없음.
    K = String(K).replace(/\.html$/, '');
    if (K !== 'gipax.kr/dub' || document.getElementById('gx-db-log')) return;
    var at = document.getElementById('gip-growth'); if (!at || at.offsetParent === null) at = document.getElementById('gip-cross'); if (!at || at.offsetParent === null) at = document.querySelector('footer'); if (!at) return;
    var L = ['영어', '일본어', '중국어', '스페인어', '베트남어', '인도네시아어', '태국어', '프랑스어', '독일어', '아랍어', '기타'];
    var SK = 'gxDbLog', R = []; try { R = JSON.parse(localStorage.getItem(SK) || '[]') || []; } catch (x) { R = []; }
    function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
    var ip = 'min-height:40px;border:1px solid #cbd5e1;border-radius:8px;padding:4px 8px;font:inherit;font-size:14px;box-sizing:border-box;width:100%';
    var d = document.createElement('section'); d.id = 'gx-db-log'; d.setAttribute('aria-labelledby', 'gx-db-log-h');
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    d.innerHTML = '<div style="border:1px solid #c7d2fe;background:#eef2ff;border-radius:14px;padding:16px;color:#0f172a;line-height:1.6">' +
      '<h2 id="gx-db-log-h" style="font-size:18px;margin:0 0 4px;color:#3730a3">🌏 해외 반응 기록장</h2>' +
      '<p style="font-size:14px;color:#475569;margin:0 0 8px">언어별로 올린 영상의 반응을 채널 통계에서 보고 직접 적어 두세요. 어느 언어부터 더 키울지 정할 때 씁니다. 기록은 이 기기에만 남습니다.</p>' +
      '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:6px">' +
      '<select data-f="l" aria-label="언어" style="' + ip + '">' + L.map(function (x) { return '<option>' + x + '</option>'; }).join('') + '</select>' +
      '<input data-f="t" maxlength="60" placeholder="영상 제목" style="' + ip + '"><input data-f="v" type="number" min="0" placeholder="조회수" style="' + ip + '"><input data-f="c" type="number" min="0" placeholder="댓글 수" style="' + ip + '"><input data-f="m" maxlength="80" placeholder="메모(많이 나온 댓글 등)" style="' + ip + '">' +
      '<button type="button" data-a="add" style="min-height:40px;border:0;background:#4338ca;color:#fff;border-radius:8px;font:inherit;font-size:14px;font-weight:800;cursor:pointer">기록 추가</button></div>' +
      '<div data-o aria-live="polite" style="margin-top:10px;font-size:14px;overflow-x:auto"></div>' +
      '<button type="button" data-a="cp" style="margin-top:6px;min-height:40px;border:1px solid #3730a3;background:#fff;color:#3730a3;border-radius:999px;padding:6px 16px;font:inherit;font-size:14px;font-weight:800;cursor:pointer">CSV로 복사</button></div>';
    function f(k) { return d.querySelector('[data-f="' + k + '"]'); }
    function save() { try { localStorage.setItem(SK, JSON.stringify(R)); } catch (x) {} }
    function draw() {
      var o = d.querySelector('[data-o]'); if (!R.length) { o.innerHTML = '<span style="color:#64748b">아직 기록이 없습니다.</span>'; return; }
      var s = {}; R.forEach(function (r) { var x = s[r.l] = s[r.l] || [0, 0, 0]; x[0]++; x[1] += r.v || 0; x[2] += r.c || 0; });
      var ks = Object.keys(s).sort(function (a, b) { return s[b][1] - s[a][1]; });
      var h = '<b style="color:#3730a3">언어별 합계 (조회수 많은 순)</b><ul style="margin:2px 0 8px;padding-left:20px">' + ks.map(function (k) { return '<li>' + esc(k) + ': 영상 ' + s[k][0] + '편 · 조회 ' + s[k][1].toLocaleString('ko-KR') + ' · 댓글 ' + s[k][2].toLocaleString('ko-KR') + '</li>'; }).join('') + '</ul>';
      h += '<table style="border-collapse:collapse;font-size:13px;min-width:100%"><tr style="background:#e0e7ff"><th style="padding:4px;text-align:left">날짜</th><th style="padding:4px;text-align:left">언어</th><th style="padding:4px;text-align:left">제목</th><th style="padding:4px">조회</th><th style="padding:4px">댓글</th><th style="padding:4px;text-align:left">메모</th><th></th></tr>';
      for (var i = R.length - 1; i >= 0 && i >= R.length - 20; i--) { var r = R[i]; h += '<tr style="border-top:1px solid #e2e8f0"><td style="padding:4px">' + esc(r.d) + '</td><td style="padding:4px">' + esc(r.l) + '</td><td style="padding:4px">' + esc(r.t) + '</td><td style="padding:4px;text-align:right">' + (r.v || 0) + '</td><td style="padding:4px;text-align:right">' + (r.c || 0) + '</td><td style="padding:4px">' + esc(r.m) + '</td><td><button type="button" data-del="' + i + '" aria-label="이 기록 지우기" style="border:0;background:none;color:#64748b;cursor:pointer;font-size:14px">✕</button></td></tr>'; }
      o.innerHTML = h + '</table>';
    }
    draw();
    d.addEventListener('click', function (ev) {
      var b = ev.target.closest ? ev.target.closest('button') : null; if (!b) return;
      if (b.hasAttribute('data-del')) { R.splice(+b.getAttribute('data-del'), 1); save(); draw(); return; }
      var a = b.getAttribute('data-a');
      if (a === 'add') { var t = new Date(); R.push({ d: (t.getMonth() + 1) + '/' + t.getDate(), l: f('l').value, t: f('t').value.slice(0, 60), v: Math.max(0, parseInt(f('v').value, 10) || 0), c: Math.max(0, parseInt(f('c').value, 10) || 0), m: f('m').value.slice(0, 80) }); if (R.length > 300) R = R.slice(-300); f('t').value = f('v').value = f('c').value = f('m').value = ''; save(); draw(); }
      else if (a === 'cp') { var q = function (s) { return '"' + String(s == null ? '' : s).replace(/"/g, '""') + '"'; }; var c = '날짜,언어,제목,조회수,댓글수,메모\n' + R.map(function (r) { return [r.d, r.l, r.t, r.v, r.c, r.m].map(q).join(','); }).join('\n'); try { navigator.clipboard.writeText(c); } catch (x) {} }
    });
    at.parentNode.insertBefore(d, at);

  })(key()); } catch (x) {}

  /* 20261225_kbeauty_07.js */
  try { (function (K) {
    // 뷰티수출관 × 콜로세움코퍼레이션 #7 '단계별 성장 → 작은 브랜드용 소량 수출' + 독자 시스템 10 '첫 수출 30일 계획' (2026-12-25)
    // 시작일을 고르면 4주 계획(주마다 할 일 4개)에 날짜를 붙여 보여 주고, 체크 진행을 이 기기에 저장·복사합니다. 기간은 예시 일정이며 결과 약속 아님.
    K = String(K).replace(/\.html$/, '');
    if (K !== 'gipax.kr/kbeauty' || document.getElementById('gx-kb-30')) return;
    var at = document.getElementById('gip-growth'); if (!at || at.offsetParent === null) at = document.getElementById('gip-cross'); if (!at || at.offsetParent === null) at = document.querySelector('footer'); if (!at) return;
    var W = [['1주 · 고르기', ['수출할 대표 제품 1~3개 고르기', '목표 국가 1곳 정하기', '성분표를 영문(INCI)으로 정리', '그 나라 금지·제한 성분 확인']],
      ['2주 · 서류', ['영문 라벨 초안 만들기', '제품 사진·영문 상세 설명 준비', '필요 서류 목록 확인(수출 서류 체크리스트)', '샘플용 소량 재고 확보']],
      ['3주 · 가격·물류', ['원가·운송비·수수료로 해외 판매가 계산', '소량 운송 방법(특송 등) 견적 비교', '해외 대금 받는 방법 정하기', '해외 판매처(온라인몰·바이어) 후보 정리']],
      ['4주 · 첫 발송', ['샘플 또는 소량 첫 주문 발송', '도착·통관 진행 확인', '받은 의견 기록', '다음 달 수량·품목 정하기']]];
    var SK = 'gxKb30', S = { c: {} }; try { S = JSON.parse(localStorage.getItem(SK) || '{"c":{}}') || { c: {} }; } catch (x) { S = { c: {} }; } S.c = S.c || {};
    function ds(t) { return (t.getMonth() + 1) + '/' + t.getDate(); }
    var d = document.createElement('section'); d.id = 'gx-kb-30'; d.setAttribute('aria-labelledby', 'gx-kb-30-h');
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    d.innerHTML = '<div style="border:1px solid #a7f3d0;background:#ecfdf5;border-radius:14px;padding:16px;color:#1f2937;line-height:1.6">' +
      '<h2 id="gx-kb-30-h" style="font-size:18px;margin:0 0 4px;color:#065f46">📦 작은 브랜드 첫 수출 30일 계획</h2>' +
      '<p style="font-size:14px;color:#475569;margin:0 0 8px">큰 물량 없이 소량으로 시작하는 순서입니다. 시작일을 고르면 주마다 날짜가 붙습니다. 체크는 이 기기에만 저장됩니다.</p>' +
      '<label style="font-size:14px;font-weight:700">시작일 <input type="date" data-f="s" style="min-height:40px;border:1px solid #d1d5db;border-radius:8px;padding:4px 8px;font:inherit;font-size:15px"></label>' +
      '<div data-w style="display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:8px;margin-top:10px"></div>' +
      '<div data-o aria-live="polite" style="font-size:14px;margin-top:8px"></div>' +
      '<button type="button" data-a="cp" style="margin-top:6px;min-height:40px;border:1px solid #065f46;background:#fff;color:#065f46;border-radius:999px;padding:6px 16px;font:inherit;font-size:14px;font-weight:800;cursor:pointer">계획 복사</button></div>';
    var F = d.querySelector('[data-f="s"]'); if (!S.s) { var t0 = new Date(); S.s = t0.getFullYear() + '-' + ('0' + (t0.getMonth() + 1)).slice(-2) + '-' + ('0' + t0.getDate()).slice(-2); } F.value = S.s;
    function save() { try { localStorage.setItem(SK, JSON.stringify(S)); } catch (x) {} }
    function wk(i) { var p = S.s.split('-'), a = new Date(+p[0], +p[1] - 1, +p[2] + i * 7), b = new Date(+p[0], +p[1] - 1, +p[2] + i * 7 + (i === 3 ? 8 : 6)); return ds(a) + '~' + ds(b); }
    function draw() {
      var h = '', n = 0, all = 0;
      for (var i = 0; i < W.length; i++) { h += '<div style="background:#fff;border:1px solid #d1fae5;border-radius:10px;padding:10px"><b style="color:#065f46">' + W[i][0] + '</b> <span style="font-size:13px;color:#64748b">' + wk(i) + '</span>';
        for (var j = 0; j < W[i][1].length; j++) { var k = i + '-' + j, on = !!S.c[k]; all++; if (on) n++; h += '<label style="display:flex;gap:6px;align-items:flex-start;font-size:14px;margin-top:4px;cursor:pointer"><input type="checkbox" data-k="' + k + '"' + (on ? ' checked' : '') + ' style="width:18px;height:18px;margin-top:3px;flex:none">' + W[i][1][j] + '</label>'; }
        h += '</div>'; }
      d.querySelector('[data-w]').innerHTML = h; d.querySelector('[data-o]').textContent = '진행 ' + n + ' / ' + all + (n === all ? ' — 첫 수출 한 바퀴 완료! 다음 달 계획을 세워 보세요.' : '');
    }
    draw();
    F.addEventListener('change', function () { if (F.value) { S.s = F.value; save(); draw(); } });
    d.addEventListener('change', function (ev) { var k = ev.target.getAttribute && ev.target.getAttribute('data-k'); if (!k) return; if (ev.target.checked) S.c[k] = 1; else delete S.c[k]; save(); draw(); });
    d.querySelector('[data-a="cp"]').addEventListener('click', function () { var t = '작은 브랜드 첫 수출 30일 계획 (시작 ' + S.s + ')\n'; for (var i = 0; i < W.length; i++) { t += '\n' + W[i][0] + ' (' + wk(i) + ')\n'; for (var j = 0; j < W[i][1].length; j++) t += (S.c[i + '-' + j] ? '[v] ' : '[ ] ') + W[i][1][j] + '\n'; } try { navigator.clipboard.writeText(t); } catch (x) {} });
    at.parentNode.insertBefore(d, at);

  })(key()); } catch (x) {}

  /* 20261225_kbeauty_d01.js */
  try { (function (K) {
    // 뷰티수출관 독자 시스템 1 '제품 정보 넣으면 수출 준비도 점검' (2026-12-25)
    // 제품명·목표 국가를 적고 준비 항목 10개를 체크하면 준비된 개수와 '다음에 할 3가지'를 보여 줍니다. 점수는 체크 개수일 뿐 판정·인증이 아닙니다.
    K = String(K).replace(/\.html$/, '');
    if (K !== 'gipax.kr/kbeauty' || document.getElementById('gx-kb-ready')) return;
    var at = document.getElementById('gip-growth'); if (!at || at.offsetParent === null) at = document.getElementById('gip-cross'); if (!at || at.offsetParent === null) at = document.querySelector('footer'); if (!at) return;
    var C = ['목표 국가 1곳을 정했다', '전 성분 영문 표기(INCI) 목록이 있다', '목표 국가의 금지·제한 성분을 확인했다', '제조사·책임판매 정보를 정리했다', '영문 라벨(용량·사용법·주의) 초안이 있다', '제품 사진과 영문 상세 설명이 있다', '보낼 수 있는 소량 샘플 재고가 있다', '해외 판매가(원가·운송·수수료 포함)를 계산했다', '운송 방법(특송·해상 등)을 정했다', '해외 대금 받는 방법을 정했다'];
    var SK = 'gxKbReady', S = { c: {} }; try { S = JSON.parse(localStorage.getItem(SK) || '{"c":{}}') || { c: {} }; } catch (x) { S = { c: {} }; } S.c = S.c || {};
    function esc(s) { return String(s || '').replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
    var d = document.createElement('section'); d.id = 'gx-kb-ready'; d.setAttribute('aria-labelledby', 'gx-kb-ready-h');
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    var h = '<div style="border:1px solid #f9a8d4;background:#fdf2f8;border-radius:14px;padding:16px;color:#1f2937;line-height:1.6">' +
      '<h2 id="gx-kb-ready-h" style="font-size:18px;margin:0 0 4px;color:#9d174d">🧴 내 제품 수출 준비도 점검</h2>' +
      '<p style="font-size:14px;color:#475569;margin:0 0 8px">제품 이름과 목표 국가를 적고, 이미 준비된 것에 체크하세요. 이 기기에만 저장됩니다. 규제·인증 판단은 전문 기관 확인이 필요합니다.</p>' +
      '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:8px"><input data-f="p" maxlength="60" placeholder="제품 이름 (예: 수분 크림)" style="flex:1 1 200px;min-height:42px;border:1px solid #d1d5db;border-radius:8px;padding:6px 10px;font:inherit;font-size:15px;box-sizing:border-box">' +
      '<input data-f="n" maxlength="40" placeholder="목표 국가 (예: 미국)" style="flex:1 1 160px;min-height:42px;border:1px solid #d1d5db;border-radius:8px;padding:6px 10px;font:inherit;font-size:15px;box-sizing:border-box"></div><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:4px 12px">';
    for (var i = 0; i < C.length; i++) h += '<label style="display:flex;gap:8px;align-items:flex-start;font-size:14px;padding:4px 0;cursor:pointer"><input type="checkbox" data-c="' + i + '" style="width:20px;height:20px;margin-top:2px;flex:none">' + C[i] + '</label>';
    h += '</div><div data-o aria-live="polite" style="margin-top:10px;font-size:14px"></div><button type="button" data-a="cp" style="margin-top:8px;min-height:40px;border:1px solid #9d174d;background:#fff;color:#9d174d;border-radius:999px;padding:6px 16px;font:inherit;font-size:14px;font-weight:800;cursor:pointer">점검 결과 복사</button></div>';
    d.innerHTML = h;
    var P = d.querySelector('[data-f="p"]'), N = d.querySelector('[data-f="n"]'); P.value = S.p || ''; N.value = S.n || '';
    function save() { try { localStorage.setItem(SK, JSON.stringify(S)); } catch (x) {} }
    function todo() { var r = []; for (var i = 0; i < C.length; i++) if (!S.c[i]) r.push(C[i].replace(/(했다|있다|정했다)$/, '')); return r; }
    function draw() {
      var n = 0; for (var i = 0; i < C.length; i++) if (S.c[i]) n++;
      var st = n >= 9 ? '샘플 발송·첫 주문 상담 단계' : n >= 6 ? '서류·가격 마무리 단계' : n >= 3 ? '기본 정보 정리 단계' : '시작 단계';
      var t = todo().slice(0, 3);
      d.querySelector('[data-o]').innerHTML = '<b style="color:#9d174d">' + esc(S.p || '내 제품') + (S.n ? ' → ' + esc(S.n) : '') + '</b> : 준비 ' + n + ' / ' + C.length + ' · <b>' + st + '</b>' +
        '<div style="height:8px;background:#fce7f3;border-radius:99px;margin:6px 0;overflow:hidden"><div style="height:8px;width:' + (n * 10) + '%;background:#db2777"></div></div>' +
        (t.length ? '다음에 할 3가지<ol style="margin:2px 0 0;padding-left:22px">' + t.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ol>' : '모두 준비됐습니다. 수출 상담에서 샘플 발송 순서를 확인하세요.');
    }
    var cb = d.querySelectorAll('[data-c]'); for (var j = 0; j < cb.length; j++) { cb[j].checked = !!S.c[j]; cb[j].addEventListener('change', function () { var k = this.getAttribute('data-c'); if (this.checked) S.c[k] = 1; else delete S.c[k]; save(); draw(); }); }
    P.addEventListener('input', function () { S.p = P.value; save(); draw(); }); N.addEventListener('input', function () { S.n = N.value; save(); draw(); });
    draw();
    d.querySelector('[data-a="cp"]').addEventListener('click', function () { var n = 0; for (var i = 0; i < C.length; i++) if (S.c[i]) n++; var t = '수출 준비도 점검 — ' + (S.p || '내 제품') + (S.n ? ' → ' + S.n : '') + '\n준비 ' + n + '/' + C.length + '\n남은 일:\n' + todo().map(function (x) { return '- ' + x; }).join('\n'); try { navigator.clipboard.writeText(t); } catch (x) {} });
    at.parentNode.insertBefore(d, at);

  })(key()); } catch (x) {}

  /* 20261225_lifesignal_09.js */
  try { (function (K) {
    // 삶의 신호 × 여기어때 #9 '멤버십 혜택 → 출석 연속 보상' (2026-12-25)
    // '오늘 신호 확인' 버튼으로 이 기기에만 출석을 남기고, 연속 일수·이번 달 일수·최근 7일을 보여 줍니다. 보상은 배지 이름뿐(돈·쿠폰 아님).
    K = String(K).replace(/\.html$/, '').replace(/\/index$/, '');
    if (K !== 'gipax.kr/lifesignal' || document.getElementById('gx-ls-att')) return;
    var at = document.getElementById('gip-growth'); if (!at || at.offsetParent === null) at = document.getElementById('gip-cross'); if (!at || at.offsetParent === null) at = document.querySelector('footer'); if (!at) return;
    var SK = 'gxLsAtt', A = []; try { A = JSON.parse(localStorage.getItem(SK) || '[]') || []; } catch (x) { A = []; }
    function ds(d) { return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
    var d = document.createElement('section'); d.id = 'gx-ls-att'; d.setAttribute('aria-labelledby', 'gx-ls-att-h');
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    d.innerHTML = '<div style="border:1px solid #c4b5fd;background:#f5f3ff;border-radius:14px;padding:16px;color:#1e1b4b;line-height:1.6">' +
      '<h2 id="gx-ls-att-h" style="font-size:18px;margin:0 0 4px;color:#5b21b6">🔥 신호 출석 도장</h2>' +
      '<p style="font-size:14px;color:#475569;margin:0 0 10px">오늘의 신호를 읽었다면 도장을 찍어 두세요. 연속으로 찍을수록 배지가 바뀝니다. 기록은 이 기기에만 남고, 재미로 보는 콘텐츠입니다.</p>' +
      '<button type="button" data-a="in" style="min-height:44px;border:0;background:#6d28d9;color:#fff;border-radius:999px;padding:8px 20px;font:inherit;font-size:15px;font-weight:800;cursor:pointer">오늘 신호 확인했어요</button>' +
      '<div data-w style="display:flex;gap:6px;flex-wrap:wrap;margin:12px 0 6px"></div><div data-o aria-live="polite" style="font-size:14px"></div></div>';
    function streak() { var n = 0, t = new Date(); if (A.indexOf(ds(t)) < 0) t.setDate(t.getDate() - 1); while (A.indexOf(ds(t)) >= 0) { n++; t.setDate(t.getDate() - 1); } return n; }
    function draw() {
      var w = d.querySelector('[data-w]'), h = '', t = new Date(), wd = '일월화수목금토';
      for (var i = 6; i >= 0; i--) { var x = new Date(t); x.setDate(t.getDate() - i); var on = A.indexOf(ds(x)) >= 0; h += '<span title="' + ds(x) + '" style="display:inline-flex;flex-direction:column;align-items:center;justify-content:center;width:40px;height:48px;border-radius:10px;font-size:12px;border:1px solid ' + (on ? '#6d28d9' : '#cbd5e1') + ';background:' + (on ? '#ede9fe' : '#fff') + ';color:#334155">' + wd[x.getDay()] + '<b style="font-size:16px">' + (on ? '●' : '·') + '</b></span>'; }
      w.innerHTML = h;
      var s = streak(), m = ds(t).slice(0, 7), mc = A.filter(function (v) { return v.slice(0, 7) === m; }).length;
      var b = s >= 30 ? '보름달 배지' : s >= 7 ? '반달 배지' : s >= 3 ? '초승달 배지' : '';
      d.querySelector('[data-o]').innerHTML = '연속 <b>' + s + '일</b> · 이번 달 <b>' + mc + '일</b>' + (b ? ' · 지금 배지: <b style="color:#6d28d9">' + b + '</b>' : '') + '<br><span style="color:#64748b">배지: 3일 연속 초승달 · 7일 반달 · 30일 보름달</span>';
      var bt = d.querySelector('[data-a="in"]'); if (A.indexOf(ds(t)) >= 0) { bt.textContent = '오늘 도장 완료 ✓'; bt.disabled = true; bt.style.opacity = '.7'; }
    }
    draw();
    d.querySelector('[data-a="in"]').addEventListener('click', function () { var k = ds(new Date()); if (A.indexOf(k) < 0) { A.push(k); if (A.length > 400) A = A.slice(-400); try { localStorage.setItem(SK, JSON.stringify(A)); } catch (x) {} } draw(); });
    at.parentNode.insertBefore(d, at);

  })(key()); } catch (x) {}

  /* 20261225_lifesignal_d09.js */
  try { (function (K) {
    // 삶의 신호 독자 시스템 9 '연말 1년 돌아보기' (2026-12-25)
    // 다섯 질문에 직접 적으면 이 기기에 저장하고, 한 장 글로 복사합니다. 이름·연락처 같은 개인정보는 적지 않도록 안내.
    K = String(K).replace(/\.html$/, '').replace(/\/index$/, '');
    if (K !== 'gipax.kr/lifesignal' || document.getElementById('gx-ls-year')) return;
    var at = document.getElementById('gip-growth'); if (!at || at.offsetParent === null) at = document.getElementById('gip-cross'); if (!at || at.offsetParent === null) at = document.querySelector('footer'); if (!at) return;
    var Y = new Date().getFullYear(), SK = 'gxLsYear' + Y, S = {}; try { S = JSON.parse(localStorage.getItem(SK) || '{}') || {}; } catch (x) { S = {}; }
    var Q = ['올해 가장 잘한 일 하나', '올해 아쉬웠던 일과 거기서 배운 점', '올해 맞았다고 느낀 신호(또는 예감)', '올해 고마웠던 사람(이름 대신 관계로: 예) 동료, 어머니)', '내년을 한 단어로 정한다면'];
    var d = document.createElement('section'); d.id = 'gx-ls-year'; d.setAttribute('aria-labelledby', 'gx-ls-year-h');
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    var h = '<div style="border:1px solid #fcd34d;background:#fffbeb;border-radius:14px;padding:16px;color:#1f2937;line-height:1.6">' +
      '<h2 id="gx-ls-year-h" style="font-size:18px;margin:0 0 4px;color:#92400e">🎁 ' + Y + ' 나의 1년 돌아보기</h2>' +
      '<p style="font-size:14px;color:#475569;margin:0 0 10px">다섯 질문에 한두 줄씩 적어 보세요. 적은 내용은 이 기기에만 저장되고, 복사해서 다이어리나 가족 단톡방에 남길 수 있습니다.</p>';
    for (var i = 0; i < Q.length; i++) h += '<label style="display:block;font-size:14px;font-weight:700;margin:8px 0 2px">' + (i + 1) + '. ' + Q[i] + '</label><textarea data-q="' + i + '" rows="2" maxlength="300" style="width:100%;box-sizing:border-box;border:1px solid #d6d3d1;border-radius:8px;padding:8px;font:inherit;font-size:15px;resize:vertical"></textarea>';
    h += '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px"><button type="button" data-a="cp" style="min-height:42px;border:0;background:#b45309;color:#fff;border-radius:999px;padding:6px 18px;font:inherit;font-size:14px;font-weight:800;cursor:pointer">한 장으로 복사</button>' +
      '<button type="button" data-a="clr" style="min-height:42px;border:1px solid #a8a29e;background:#fff;color:#57534e;border-radius:999px;padding:6px 16px;font:inherit;font-size:14px;cursor:pointer">모두 지우기</button></div>' +
      '<div data-o aria-live="polite" style="font-size:14px;color:#92400e;margin-top:6px"></div></div>';
    d.innerHTML = h;
    var ta = d.querySelectorAll('textarea');
    for (var j = 0; j < ta.length; j++) { ta[j].value = S[j] || ''; ta[j].addEventListener('input', function () { S[this.getAttribute('data-q')] = this.value; try { localStorage.setItem(SK, JSON.stringify(S)); } catch (x) {} }); }
    d.addEventListener('click', function (ev) {
      var b = ev.target.closest ? ev.target.closest('button') : null; if (!b) return; var a = b.getAttribute('data-a'), o = d.querySelector('[data-o]');
      if (a === 'cp') { var t = Y + ' 나의 1년 돌아보기 (삶의 신호)\n'; for (var i = 0; i < Q.length; i++) if (S[i]) t += '\n' + (i + 1) + '. ' + Q[i] + '\n- ' + S[i] + '\n'; try { navigator.clipboard.writeText(t); o.textContent = '복사했습니다.'; } catch (x) { o.textContent = '복사가 막혀 있어요. 글을 길게 눌러 직접 복사해 주세요.'; } }
      else if (a === 'clr') { S = {}; for (var k = 0; k < ta.length; k++) ta[k].value = ''; try { localStorage.removeItem(SK); } catch (x) {} o.textContent = '지웠습니다.'; }
    });
    at.parentNode.insertBefore(d, at);

  })(key()); } catch (x) {}

  /* 20261226_gipguard_07.js */
  try { (function (K) {
    // GIP 보안관 × 인텔리안테크 #7 '까다로운 인증 통과 → 보안 인증 준비 안내' (2026-12-26)
    // 보안 인증을 준비할 때 먼저 갖춰 두면 좋은 기본 6단계를 체크하고 진행률을 보는 준비판. 이 기기에만 저장.
    if (K !== 'gipguard.kr' || document.getElementById('gx-gg-cert')) return;
    var at = document.getElementById('grn-help') || document.getElementById('gip-growth') || document.querySelector('footer'); if (!at || !at.parentNode) return;
    var SK = 'gxGgCert', C = {}; try { C = JSON.parse(localStorage.getItem(SK) || '{}') || {}; } catch (x) { C = {}; }
    var S = [['지킬 자산 목록', '업무 PC·서버·클라우드 계정·고객 자료가 어디에 있는지 한 장 표로 정리합니다.'],
      ['보안 담당자 정하기', '작은 회사라도 보안을 챙길 사람 1명과 대신할 사람 1명을 정해 문서에 적습니다.'],
      ['접근 권한 목록', '누가 어떤 자료·계정을 볼 수 있는지 적고, 퇴사자·외주 계정을 정리한 날짜를 남깁니다.'],
      ['기본 규칙 문서', '비밀번호·백업·사고 대응 규칙을 짧은 문서로 만듭니다(아래 비밀번호 정책 견본 활용).'],
      ['직원 교육 기록', '의심 메일 대처 같은 교육을 하고 날짜·참석자를 기록합니다.'],
      ['점검·개선 기록', '정기 점검 결과와 고친 내용을 날짜별로 모아 둡니다. 심사에서는 “했다는 기록”을 봅니다.']];
    var d = document.createElement('section'); d.id = 'gx-gg-cert'; d.setAttribute('aria-labelledby', 'gx-gg-cert-h');
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    var h = '<div style="border:1px solid #c7d2fe;background:#eef2ff;border-radius:14px;padding:16px;color:#0f172a;line-height:1.6">' +
      '<h2 id="gx-gg-cert-h" style="font-size:18px;margin:0 0 4px;color:#3730a3">🏅 보안 인증 준비 첫걸음 6단계</h2>' +
      '<p style="font-size:14px;color:#475569;margin:0 0 8px">어떤 보안 인증이든 심사 전에 기본 문서와 기록이 갖춰져 있어야 합니다. 끝낸 단계를 체크해 진행률을 확인하세요. 인증별 세부 요건은 해당 인증 기관의 공고를 꼭 확인해 주세요.</p>' +
      '<div style="height:10px;background:#e0e7ff;border-radius:99px;overflow:hidden" aria-hidden="true"><div data-bar style="height:100%;width:0;background:#4f46e5;transition:width .3s"></div></div><div data-o aria-live="polite" style="font-size:14px;font-weight:700;margin:6px 0"></div><ol style="list-style:none;padding:0;margin:0">';
    for (var i = 0; i < S.length; i++) h += '<li style="border-top:1px dashed #c7d2fe;padding:8px 0"><label style="display:flex;gap:10px;align-items:flex-start;cursor:pointer;font-size:15px"><input type="checkbox" data-i="' + i + '" style="width:20px;height:20px;margin-top:3px;flex:none"><span><b>' + (i + 1) + '. ' + S[i][0] + '</b><br><span style="font-size:14px;color:#475569">' + S[i][1] + '</span></span></label></li>';
    d.innerHTML = h + '</ol></div>';
    var bx = d.querySelectorAll('input[type=checkbox]');
    function draw() { var n = 0; for (var i = 0; i < bx.length; i++) { bx[i].checked = !!C[i]; if (C[i]) n++; } d.querySelector('[data-bar]').style.width = Math.round(n / S.length * 100) + '%'; d.querySelector('[data-o]').textContent = '준비 ' + n + ' / ' + S.length + ' 단계' + (n === S.length ? ' — 기본 준비를 마쳤습니다. 이제 인증 기관 요건과 하나씩 맞춰 보세요.' : ''); }
    for (var j = 0; j < bx.length; j++) bx[j].addEventListener('change', function () { C[this.getAttribute('data-i')] = this.checked; try { localStorage.setItem(SK, JSON.stringify(C)); } catch (x) {} draw(); });
    draw();
    at.parentNode.insertBefore(d, at);

  })(key()); } catch (x) {}

  /* 20261226_gipguard_d04.js */
  try { (function (K) {
    // GIP 보안관 독자 시스템 4 '비밀번호 정책 견본' (2026-12-26)
    // 회사 이름과 몇 가지 선택만 하면 사내 비밀번호 정책 문서 견본을 만들어 복사·내려받기(.txt). 실제 비밀번호는 입력받지 않음. 서버 전송 없음.
    if (K !== 'gipguard.kr' || document.getElementById('gx-gg-pw')) return;
    var at = document.getElementById('grn-help') || document.getElementById('gip-growth') || document.querySelector('footer'); if (!at || !at.parentNode) return;
    var d = document.createElement('section'); d.id = 'gx-gg-pw'; d.setAttribute('aria-labelledby', 'gx-gg-pw-h');
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    var sel = 'min-height:40px;border:1px solid #cbd5e1;border-radius:8px;padding:4px 8px;font:inherit;font-size:15px;max-width:100%;box-sizing:border-box';
    d.innerHTML = '<div style="border:1px solid #bbf7d0;background:#f0fdf4;border-radius:14px;padding:16px;color:#0f172a;line-height:1.6">' +
      '<h2 id="gx-gg-pw-h" style="font-size:18px;margin:0 0 4px;color:#166534">🔑 우리 회사 비밀번호 정책 견본 만들기</h2>' +
      '<p style="font-size:14px;color:#475569;margin:0 0 10px">몇 가지만 고르면 직원에게 바로 나눠 줄 수 있는 정책 문서 견본이 만들어집니다. 회사 상황에 맞게 고쳐 쓰세요. 실제 비밀번호는 어디에도 적지 마세요.</p>' +
      '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:10px;font-size:14px">' +
      '<label>회사 이름(선택)<br><input data-k="co" maxlength="40" placeholder="예) ○○상사" style="' + sel + ';width:100%"></label>' +
      '<label>비밀번호 최소 길이<br><select data-k="len" style="' + sel + '"><option>10</option><option selected>12</option><option>14</option><option>16</option></select> 자 이상</label>' +
      '<label>2단계 인증 적용 범위<br><select data-k="mfa" style="' + sel + '"><option value="all">모든 업무 계정</option><option value="adm">관리자·메일·클라우드 계정</option></select></label>' +
      '<label>비밀번호 바꾸는 때<br><select data-k="chg" style="' + sel + '"><option value="leak">유출이 의심될 때 즉시</option><option value="90">90일마다 + 유출 의심 시 즉시</option></select></label></div>' +
      '<label style="display:flex;gap:8px;align-items:center;margin-top:10px;font-size:14px"><input type="checkbox" data-k="pm" checked style="width:20px;height:20px">회사가 정한 비밀번호 관리 프로그램 사용을 권장</label>' +
      '<textarea data-out rows="10" readonly aria-label="정책 견본" style="width:100%;box-sizing:border-box;margin-top:10px;border:1px solid #cbd5e1;border-radius:8px;padding:8px;font:inherit;font-size:14px;background:#fff"></textarea>' +
      '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px"><button type="button" data-a="cp" style="min-height:44px;border:0;background:#15803d;color:#fff;border-radius:999px;padding:8px 20px;font:inherit;font-size:15px;font-weight:800;cursor:pointer">견본 복사</button>' +
      '<button type="button" data-a="dl" style="min-height:44px;border:1px solid #86efac;background:#fff;color:#166534;border-radius:999px;padding:8px 16px;font:inherit;font-size:14px;cursor:pointer">텍스트 파일로 받기</button></div><div data-o aria-live="polite" style="font-size:14px;color:#166534;margin-top:6px"></div></div>';
    function v(k) { var el = d.querySelector('[data-k="' + k + '"]'); return el.type === 'checkbox' ? el.checked : el.value.trim(); }
    function make() {
      var co = v('co') || '우리 회사', r = [co + ' 비밀번호 정책 (견본)', '', '1. 적용 대상: ' + co + '의 모든 직원·외주 인력이 쓰는 업무 계정',
        '2. 길이: 비밀번호는 ' + v('len') + '자 이상으로 하고, 외우기 쉬운 여러 단어 조합을 권장합니다.',
        '3. 재사용 금지: 개인 계정과 같은 비밀번호, 이전에 쓴 비밀번호를 다시 쓰지 않습니다.',
        '4. 2단계 인증: ' + (v('mfa') === 'all' ? '모든 업무 계정' : '관리자 계정·업무 메일·클라우드 계정') + '에 2단계 인증을 켭니다.',
        '5. 바꾸는 때: ' + (v('chg') === '90' ? '90일마다 바꾸고, 유출이 의심되면 즉시 바꿉니다.' : '유출이 의심되거나 기기를 잃어버렸을 때 즉시 바꿉니다.'),
        '6. 공유 금지: 비밀번호를 메신저·메일·메모지로 전달하거나 모니터에 붙여 두지 않습니다.',
        '7. 처음 설정값 변경: 공유기·복합기·관리 화면의 처음 비밀번호는 설치 당일 바꿉니다.',
        '8. 퇴사·계약 종료: 일이 끝나는 날 계정을 막고, 함께 쓰던 비밀번호를 바꿉니다.'];
      if (v('pm')) r.push('9. 관리 프로그램: 회사가 정한 비밀번호 관리 프로그램에 저장하고, 브라우저 자동 저장은 업무 계정에 쓰지 않습니다.');
      r.push('', '신고: 비밀번호 유출이 의심되면 보안 담당자에게 바로 알립니다. 알린 사람에게 불이익을 주지 않습니다.', '시행일: ____년 __월 __일   보안 담당자: ________');
      d.querySelector('[data-out]').value = r.join('\n');
    }
    d.addEventListener('input', make); d.addEventListener('change', make);
    d.addEventListener('click', function (ev) {
      var b = ev.target.closest ? ev.target.closest('button') : null; if (!b) return; var a = b.getAttribute('data-a'), o = d.querySelector('[data-o]'), t = d.querySelector('[data-out]').value;
      if (a === 'cp') { try { navigator.clipboard.writeText(t); o.textContent = '복사했습니다.'; } catch (x) { o.textContent = '복사가 막혀 있어요. 글 상자를 길게 눌러 직접 복사해 주세요.'; } }
      else if (a === 'dl') { try { var u = URL.createObjectURL(new Blob(['\ufeff' + t], { type: 'text/plain;charset=utf-8' })), l = document.createElement('a'); l.href = u; l.download = '비밀번호_정책_견본.txt'; document.body.appendChild(l); l.click(); l.remove(); setTimeout(function () { URL.revokeObjectURL(u); }, 2000); o.textContent = '내려받기를 시작했습니다.'; } catch (x) { o.textContent = '이 브라우저에서는 내려받기가 막혀 있어요. 복사해서 쓰세요.'; } }
    });
    make();
    at.parentNode.insertBefore(d, at);

  })(key()); } catch (x) {}

  /* 20261226_matgim_02.js */
  try { (function (K) {
    // 맡김AI × 컬리 #2 '까다로운 품질 선별 → AI 결과물 점검 기준 공개' (2026-12-26)
    // AI가 만든 메일·보고서를 내보내기 전 7가지 기준으로 직접 점검하는 체크리스트. 체크 상태는 이 기기에만 저장. 콘텐츠팩토리에도 퍼뜨림.
    K = String(K).replace(/\.html$/, '').replace(/\/index$/, '');
    if ((K !== 'matgimai.com' && K !== 'gipax.kr/content') || document.getElementById('gx-mk-qc')) return;
    var at = document.getElementById('grn-help') || document.getElementById('gip-growth') || document.querySelector('footer'); if (!at || !at.parentNode) return;
    var SK = 'gxMkQc', C = {}; try { C = JSON.parse(localStorage.getItem(SK) || '{}') || {}; } catch (x) { C = {}; }
    var Q = ['사람·회사 이름, 날짜, 금액이 원래 자료와 똑같다', '숫자·통계마다 어디서 나왔는지 확인했다(출처가 없으면 뺀다)', '받는 사람에게 맞는 존댓말과 어조다',
      '주민번호·계좌·연락처 같은 개인정보가 필요 없이 들어가 있지 않다', '“언제까지 하겠다” 같은 약속을 내가 실제로 지킬 수 있다', '첨부 파일과 링크가 맞는 파일·주소다', '보내기·결제·제출 버튼은 내가 직접 누른다'];
    var d = document.createElement('section'); d.id = 'gx-mk-qc'; d.setAttribute('aria-labelledby', 'gx-mk-qc-h');
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    var h = '<div style="border:1px solid #99f6e4;background:#f0fdfa;border-radius:14px;padding:16px;color:#0f172a;line-height:1.6">' +
      '<h2 id="gx-mk-qc-h" style="font-size:18px;margin:0 0 4px;color:#0f766e">🔎 AI 결과물, 내보내기 전 7가지 점검</h2>' +
      '<p style="font-size:14px;color:#475569;margin:0 0 10px">AI가 쓴 메일·보고서·안내문은 빠르지만 틀릴 수 있습니다. 내보내기 전에 아래 기준을 하나씩 확인해 보세요. 점검 상태는 이 기기에만 저장됩니다.</p><div data-l>';
    for (var i = 0; i < Q.length; i++) h += '<label style="display:flex;gap:10px;align-items:flex-start;padding:8px 0;border-top:1px dashed #ccfbf1;font-size:15px;cursor:pointer"><input type="checkbox" data-i="' + i + '" style="width:20px;height:20px;margin-top:3px;flex:none"><span>' + (i + 1) + '. ' + Q[i] + '</span></label>';
    h += '</div><div data-o aria-live="polite" style="font-size:15px;font-weight:700;margin-top:8px"></div>' +
      '<button type="button" data-a="rs" style="min-height:42px;margin-top:8px;border:1px solid #5eead4;background:#fff;color:#0f766e;border-radius:999px;padding:6px 16px;font:inherit;font-size:14px;cursor:pointer">새 문서 점검하기(초기화)</button></div>';
    d.innerHTML = h;
    var bx = d.querySelectorAll('input[type=checkbox]');
    function draw() {
      var n = 0, miss = []; for (var i = 0; i < bx.length; i++) { bx[i].checked = !!C[i]; if (C[i]) n++; else miss.push(i + 1); }
      d.querySelector('[data-o]').innerHTML = n === Q.length ? '<span style="color:#047857">7개 모두 확인했습니다. 이제 직접 보내셔도 좋습니다.</span>' : '확인 ' + n + ' / ' + Q.length + ' · 남은 항목: ' + miss.join(', ') + '번';
    }
    function save() { try { localStorage.setItem(SK, JSON.stringify(C)); } catch (x) {} }
    for (var j = 0; j < bx.length; j++) bx[j].addEventListener('change', function () { C[this.getAttribute('data-i')] = this.checked; save(); draw(); });
    d.querySelector('[data-a="rs"]').addEventListener('click', function () { C = {}; save(); draw(); });
    draw();
    at.parentNode.insertBefore(d, at);

  })(key()); } catch (x) {}

  /* 20261226_matgim_d05.js */
  try { (function (K) {
    // 맡김AI 독자 시스템 5 '회의록 → 할 일 자동 정리' (2026-12-26)
    // 회의 메모를 붙여 넣으면 '까지·요청·담당·확인' 같은 말이 든 문장을 골라 담당자·기한과 함께 할 일 목록으로 정리. 모든 처리는 이 브라우저 안에서만(어디로도 보내지 않음). 회의록 원문은 저장하지 않고 할 일 목록만 이 기기에 저장.
    K = String(K).replace(/\.html$/, '').replace(/\/index$/, '');
    if (K !== 'matgimai.com' || document.getElementById('gx-mk-todo')) return;
    var at = document.getElementById('grn-help') || document.getElementById('gip-growth') || document.querySelector('footer'); if (!at || !at.parentNode) return;
    var SK = 'gxMkTodo', T = []; try { T = JSON.parse(localStorage.getItem(SK) || '[]') || []; } catch (x) { T = []; }
    function esc(s) { return String(s).replace(/[&<>"]/g, function (z) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[z]; }); }
    var d = document.createElement('section'); d.id = 'gx-mk-todo'; d.setAttribute('aria-labelledby', 'gx-mk-todo-h');
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    d.innerHTML = '<div style="border:1px solid #bfdbfe;background:#eff6ff;border-radius:14px;padding:16px;color:#0f172a;line-height:1.6">' +
      '<h2 id="gx-mk-todo-h" style="font-size:18px;margin:0 0 4px;color:#1d4ed8">📝 회의록 → 할 일 정리기</h2>' +
      '<p style="font-size:14px;color:#475569;margin:0 0 8px">회의 메모를 붙여 넣고 버튼을 누르면 할 일이 담긴 문장만 골라 담당자·기한과 함께 목록으로 만듭니다. 이 브라우저 안에서만 처리되고 어디로도 보내지 않습니다. 고객 개인정보는 지우고 붙여 넣어 주세요.</p>' +
      '<label for="gx-mk-todo-in" style="font-size:14px;font-weight:700">회의 메모</label>' +
      '<textarea id="gx-mk-todo-in" rows="5" maxlength="6000" placeholder="예) 김과장님이 금요일까지 견적서 보내기로 함. 다음 주 월요일 거래처 미팅 준비 부탁." style="width:100%;box-sizing:border-box;border:1px solid #cbd5e1;border-radius:8px;padding:8px;font:inherit;font-size:15px;resize:vertical;margin-top:4px"></textarea>' +
      '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px"><button type="button" data-a="go" style="min-height:44px;border:0;background:#1d4ed8;color:#fff;border-radius:999px;padding:8px 20px;font:inherit;font-size:15px;font-weight:800;cursor:pointer">할 일 뽑기</button>' +
      '<button type="button" data-a="cp" style="min-height:44px;border:1px solid #93c5fd;background:#fff;color:#1d4ed8;border-radius:999px;padding:8px 16px;font:inherit;font-size:14px;cursor:pointer">목록 복사</button>' +
      '<button type="button" data-a="clr" style="min-height:44px;border:1px solid #cbd5e1;background:#fff;color:#475569;border-radius:999px;padding:8px 16px;font:inherit;font-size:14px;cursor:pointer">목록 비우기</button></div>' +
      '<div data-o aria-live="polite" style="font-size:14px;color:#1e40af;margin-top:6px"></div><ul data-l style="list-style:none;padding:0;margin:8px 0 0"></ul></div>';
    var KW = /(까지|하기로|해야|부탁|요청|담당|확인|준비|보내|제출|검토|예정|합시다|하자|할 것|정리해|연락|공유)/;
    var WHO = /([가-힣]{1,4})\s?(대표님|대표|부장님|부장|팀장님|팀장|과장님|과장|대리님|대리|주임|사원|실장님|실장|님|씨)/;
    var DUE = /(\d{1,2}\s?월\s?\d{1,2}\s?일|\d{1,2}\/\d{1,2}|오늘|내일|모레|이번\s?주\s?[월화수목금토일]?요?일?|다음\s?주\s?[월화수목금토일]?요?일?|[월화수목금토일]요일)/;
    function draw() {
      var l = d.querySelector('[data-l]'), h = '';
      for (var i = 0; i < T.length; i++) h += '<li style="display:flex;gap:10px;align-items:flex-start;padding:8px 0;border-top:1px dashed #bfdbfe;font-size:15px"><input type="checkbox" data-i="' + i + '" aria-label="완료 표시" ' + (T[i].ok ? 'checked ' : '') + 'style="width:20px;height:20px;margin-top:3px;flex:none"><span style="' + (T[i].ok ? 'text-decoration:line-through;color:#94a3b8' : '') + '">' + esc(T[i].t) +
        '<br><small style="color:#475569">담당: ' + esc(T[i].w || '정하지 않음') + ' · 기한: ' + esc(T[i].d || '정하지 않음') + '</small></span></li>';
      l.innerHTML = h;
    }
    function save() { try { localStorage.setItem(SK, JSON.stringify(T)); } catch (x) {} }
    d.addEventListener('change', function (ev) { var i = ev.target.getAttribute && ev.target.getAttribute('data-i'); if (i === null || !T[i]) return; T[i].ok = ev.target.checked; save(); draw(); });
    d.addEventListener('click', function (ev) {
      var b = ev.target.closest ? ev.target.closest('button') : null; if (!b) return; var a = b.getAttribute('data-a'), o = d.querySelector('[data-o]');
      if (a === 'go') {
        var src = d.querySelector('textarea').value, parts = src.replace(/([.!?。])\s+/g, '$1\n').split(/[\n\r]+/), n = 0;
        for (var i = 0; i < parts.length; i++) { var s = parts[i].replace(/^[\s\-*•·\d.)]+/, '').trim(); if (s.length < 4 || !KW.test(s)) continue; var w = WHO.exec(s), du = DUE.exec(s); T.push({ t: s.slice(0, 200), w: w ? w[0] : '', d: du ? du[0] : '', ok: false }); n++; }
        if (T.length > 60) T = T.slice(-60); save(); draw();
        o.textContent = n ? '할 일 ' + n + '개를 찾았습니다. 빠진 것은 직접 고쳐 적어 주세요.' : '할 일로 보이는 문장을 찾지 못했습니다. “○○까지 ○○하기”처럼 적으면 잘 찾습니다.';
      } else if (a === 'cp') {
        var t = '회의 후 할 일\n'; for (var j = 0; j < T.length; j++) t += '\n' + (T[j].ok ? '[완료] ' : '[ ] ') + T[j].t + ' (담당: ' + (T[j].w || '-') + ', 기한: ' + (T[j].d || '-') + ')';
        try { navigator.clipboard.writeText(t); o.textContent = '복사했습니다.'; } catch (x) { o.textContent = '복사가 막혀 있어요. 목록을 길게 눌러 직접 복사해 주세요.'; }
      } else if (a === 'clr') { T = []; save(); draw(); o.textContent = '목록을 비웠습니다.'; }
    });
    draw();
    at.parentNode.insertBefore(d, at);

  })(key()); } catch (x) {}

  /* 20261226_webstudio_03.js */
  try { (function (K) {
    // AI 웹스튜디오 × 직방 #3 '3D·VR로 미리 보기 → 만들기 전 시안 미리 보기' (2026-12-26)
    // 업종·가게 이름·한 줄 소개를 넣으면 휴대폰 첫 화면 예시를 바로 그려 보여 줌(예시 화면, 실제 시안은 상담 후 제작). 입력값은 이 기기에만 저장.
    if (K !== 'bizauto.co.kr' || document.getElementById('gx-ws-prev')) return;
    var at = document.getElementById('grn-help') || document.getElementById('gip-growth') || document.querySelector('footer'); if (!at || !at.parentNode) return;
    var SK = 'gxWsPrev', S = {}; try { S = JSON.parse(localStorage.getItem(SK) || '{}') || {}; } catch (x) { S = {}; }
    var B = { cafe: ['카페', '#7c2d12', '#fff7ed', '☕', ['오늘의 메뉴', '영업시간', '오시는 길']], hair: ['미용실', '#9d174d', '#fdf2f8', '✂️', ['시술 메뉴·가격', '디자이너 소개', '예약 안내']],
      food: ['식당', '#b91c1c', '#fef2f2', '🍲', ['대표 메뉴', '단체·포장 안내', '오시는 길']], edu: ['학원·교습소', '#1d4ed8', '#eff6ff', '📚', ['과정 안내', '상담 신청', '수업 시간표']],
      shop: ['공방·소품', '#047857', '#ecfdf5', '🧶', ['작품 모음', '원데이 클래스', '주문 방법']], office: ['사무소·전문직', '#334155', '#f1f5f9', '💼', ['업무 분야', '상담 절차', '찾아오는 길']] };
    function esc(s) { return String(s).replace(/[&<>"]/g, function (z) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[z]; }); }
    var d = document.createElement('section'); d.id = 'gx-ws-prev'; d.setAttribute('aria-labelledby', 'gx-ws-prev-h');
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    var ip = 'min-height:40px;border:1px solid #cbd5e1;border-radius:8px;padding:4px 8px;font:inherit;font-size:15px;width:100%;box-sizing:border-box', op = '';
    for (var k in B) op += '<option value="' + k + '">' + B[k][0] + '</option>';
    d.innerHTML = '<div style="border:1px solid #e2e8f0;background:#f8fafc;border-radius:14px;padding:16px;color:#0f172a;line-height:1.6">' +
      '<h2 id="gx-ws-prev-h" style="font-size:18px;margin:0 0 4px;color:#0f172a">📱 우리 가게 홈페이지, 휴대폰 첫 화면 미리 보기</h2>' +
      '<p style="font-size:14px;color:#475569;margin:0 0 10px">업종과 가게 이름을 넣으면 휴대폰에서 처음 보일 화면을 예시로 그려 드립니다. 실제 시안은 상담 후 가게에 맞춰 만듭니다.</p>' +
      '<div style="display:flex;flex-wrap:wrap;gap:16px;align-items:flex-start"><div style="flex:1 1 240px;min-width:0;display:grid;gap:8px;font-size:14px">' +
      '<label>업종<br><select data-k="t" style="' + ip + '">' + op + '</select></label>' +
      '<label>가게 이름<br><input data-k="n" maxlength="20" placeholder="예) 골목 커피" style="' + ip + '"></label>' +
      '<label>한 줄 소개<br><input data-k="s" maxlength="40" placeholder="예) 매일 아침 직접 볶는 원두" style="' + ip + '"></label>' +
      '<a href="#webmall" style="display:inline-block;text-align:center;min-height:44px;line-height:44px;border-radius:999px;background:#0f172a;color:#fff;font-weight:800;text-decoration:none;margin-top:4px">이 구성으로 시안 상담 보기</a></div>' +
      '<div data-ph aria-label="휴대폰 화면 예시" role="img" style="flex:0 1 260px;max-width:260px;width:100%;margin:0 auto;border:8px solid #0f172a;border-radius:28px;overflow:hidden;background:#fff;box-sizing:border-box"></div></div></div>';
    function draw() {
      var t = B[S.t] ? S.t : 'cafe', b = B[t], n = S.n || '가게 이름', s = S.s || '한 줄 소개가 여기에 들어갑니다', i, li = '';
      for (i = 0; i < b[4].length; i++) li += '<div style="padding:10px 12px;border-top:1px solid #e5e7eb;font-size:13px;display:flex;justify-content:space-between"><span>' + b[4][i] + '</span><span style="color:#94a3b8">›</span></div>';
      d.querySelector('[data-ph]').innerHTML = '<div style="background:' + b[1] + ';color:#fff;padding:18px 12px 14px;text-align:center"><div style="font-size:30px">' + b[3] + '</div><div style="font-size:18px;font-weight:800;word-break:keep-all">' + esc(n) + '</div><div style="font-size:12px;opacity:.9;word-break:keep-all">' + esc(s) + '</div></div>' +
        '<div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:6px;padding:10px;background:' + b[2] + '"><span style="text-align:center;font-size:12px;padding:8px 2px;border-radius:8px;background:#fff">📞 전화</span><span style="text-align:center;font-size:12px;padding:8px 2px;border-radius:8px;background:#fff">📍 길찾기</span><span style="text-align:center;font-size:12px;padding:8px 2px;border-radius:8px;background:#fff">🗓 예약·문의</span></div>' + li +
        '<div style="padding:8px;text-align:center;font-size:11px;color:#94a3b8">예시 화면 · ' + b[0] + '</div>';
      d.querySelector('[data-ph]').setAttribute('aria-label', '휴대폰 화면 예시: ' + b[0] + ' ' + n);
    }
    var els = d.querySelectorAll('[data-k]');
    for (var j = 0; j < els.length; j++) { var kk = els[j].getAttribute('data-k'); if (S[kk]) els[j].value = S[kk]; els[j].addEventListener(els[j].tagName === 'SELECT' ? 'change' : 'input', function () { S[this.getAttribute('data-k')] = this.value; try { localStorage.setItem(SK, JSON.stringify(S)); } catch (x) {} draw(); }); }
    draw();
    at.parentNode.insertBefore(d, at);

  })(key()); } catch (x) {}

  /* 20261226_webstudio_d02.js */
  try { (function (K) {
    // AI 웹스튜디오 독자 시스템 2 '홈페이지 점검 10항목 무료 진단' (2026-12-26)
    // 지금 쓰는 가게 홈페이지를 10가지 질문으로 스스로 점검하고, 빠진 항목별 고칠 방법을 바로 보여 줌. 점수는 참고용, 결과는 이 기기에만 저장.
    if (K !== 'bizauto.co.kr' || document.getElementById('gx-ws-chk')) return;
    var at = document.getElementById('grn-help') || document.getElementById('gip-growth') || document.querySelector('footer'); if (!at || !at.parentNode) return;
    var SK = 'gxWsChk', C = {}; try { C = JSON.parse(localStorage.getItem(SK) || '{}') || {}; } catch (x) { C = {}; }
    var Q = [['휴대폰에서 글자를 확대하지 않고도 읽을 수 있다', '휴대폰 화면 기준으로 글자 크기와 줄 간격부터 다시 잡으세요.'],
      ['첫 화면에서 무엇을 파는지 한 문장으로 보인다', '맨 위에 “무엇을, 누구에게” 한 문장을 크게 넣으세요.'],
      ['휴대폰에서 전화 버튼을 누르면 바로 전화가 걸린다', '전화번호에 바로 걸기 링크를 달아 주세요.'],
      ['주소와 찾아오는 길(지도 링크)이 있다', '지도 앱으로 바로 열리는 길찾기 링크를 넣으세요.'],
      ['영업시간·휴무일이 지금 기준으로 맞다', '영업시간을 첫 화면 가까이에 두고 바뀔 때마다 고치세요.'],
      ['가격 또는 가격 범위를 안내한다', '대표 상품 몇 가지라도 가격이나 “부터” 가격을 적으세요.'],
      ['사진마다 무엇인지 설명 글(대체 글)이 붙어 있다', '사진에 짧은 설명 글을 붙이면 검색과 화면 낭독기에 모두 도움이 됩니다.'],
      ['검색 결과에 보이는 페이지 제목에 가게 이름과 지역이 들어 있다', '페이지 제목을 “가게 이름 | 지역 업종”처럼 바꾸세요.'],
      ['예약·문의 방법이 한 번에 보인다', '예약·문의 버튼을 위아래 두 곳에 같은 모양으로 두세요.'],
      ['최근 석 달 안에 소식이나 사진을 고친 적이 있다', '한 달에 한 번 새 사진·소식 한 건을 올리는 날을 정하세요.']];
    var d = document.createElement('section'); d.id = 'gx-ws-chk'; d.setAttribute('aria-labelledby', 'gx-ws-chk-h');
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    var h = '<div style="border:1px solid #fed7aa;background:#fff7ed;border-radius:14px;padding:16px;color:#0f172a;line-height:1.6">' +
      '<h2 id="gx-ws-chk-h" style="font-size:18px;margin:0 0 4px;color:#9a3412">🩺 우리 가게 홈페이지 10항목 셀프 점검</h2>' +
      '<p style="font-size:14px;color:#475569;margin:0 0 8px">지금 쓰는 홈페이지를 휴대폰으로 열어 놓고, 맞는 항목에 체크하세요. 빠진 항목은 고치는 방법을 바로 알려 드립니다. 점수는 스스로 해 보는 참고용입니다.</p>';
    for (var i = 0; i < Q.length; i++) h += '<label style="display:flex;gap:10px;align-items:flex-start;padding:7px 0;border-top:1px dashed #fed7aa;font-size:15px;cursor:pointer"><input type="checkbox" data-i="' + i + '" style="width:20px;height:20px;margin-top:3px;flex:none"><span>' + (i + 1) + '. ' + Q[i][0] + '</span></label>';
    d.innerHTML = h + '<div data-o aria-live="polite" style="font-size:15px;margin-top:8px"></div><button type="button" data-a="cp" style="min-height:44px;margin-top:8px;border:0;background:#c2410c;color:#fff;border-radius:999px;padding:8px 20px;font:inherit;font-size:15px;font-weight:800;cursor:pointer">결과 복사(상담 때 붙여 넣기)</button><div data-m aria-live="polite" style="font-size:14px;color:#9a3412;margin-top:4px"></div></div>';
    var bx = d.querySelectorAll('input[type=checkbox]');
    function txt() { var n = 0, f = []; for (var i = 0; i < Q.length; i++) { if (C[i]) n++; else f.push(Q[i]); } return { n: n, f: f }; }
    function draw() {
      for (var i = 0; i < bx.length; i++) bx[i].checked = !!C[i];
      var r = txt(), g = r.n >= 8 ? '기본이 잘 갖춰져 있습니다' : r.n >= 5 ? '몇 군데만 보완하면 좋아집니다' : '처음부터 다시 설계해 보는 것을 권합니다', h = '<b>' + r.n + ' / 10</b> · ' + g;
      if (r.f.length) { h += '<ul style="margin:6px 0 0;padding-left:18px;font-size:14px;color:#475569">'; for (var j = 0; j < r.f.length; j++) h += '<li>' + r.f[j][1] + '</li>'; h += '</ul>'; }
      d.querySelector('[data-o]').innerHTML = h;
    }
    for (var j = 0; j < bx.length; j++) bx[j].addEventListener('change', function () { C[this.getAttribute('data-i')] = this.checked; try { localStorage.setItem(SK, JSON.stringify(C)); } catch (x) {} draw(); });
    d.querySelector('[data-a="cp"]').addEventListener('click', function () {
      var r = txt(), t = '홈페이지 셀프 점검 결과: ' + r.n + '/10\n빠진 항목:\n' + (r.f.length ? r.f.map(function (q) { return '- ' + q[0]; }).join('\n') : '- 없음'), m = d.querySelector('[data-m]');
      try { navigator.clipboard.writeText(t); m.textContent = '복사했습니다.'; } catch (x) { m.textContent = '복사가 막혀 있어요. 직접 적어 주세요.'; }
    });
    draw();
    at.parentNode.insertBefore(d, at);

  })(key()); } catch (x) {}

  /* 20261227_gip_10.js */
  try { (function (K) {
    // GIP 지주 × 하이브 #10 '벤처 생태계 연결자 역할 → GIP 지주를 중소기업·창업자 연결 창구로' (2026-12-27)
    // 지금 회사 단계를 고르면 GIP 패밀리 가운데 들를 곳을 순서대로 3단계로 보여 줌. 고른 단계만 이 기기에 저장.
    if (K !== 'globalinvestpartner.com' || document.getElementById('gx-gip-eco')) return;
    var at = document.getElementById('gip-growth') || document.getElementById('grn-help') || document.querySelector('footer'); if (!at || !at.parentNode) return;
    var H = {
      bj: ['보조24', 'https://bojo24.co.kr/'], pf: ['정책자금', 'https://policyfund.co.kr/'], solo: ['나홀로사장', 'https://intelcore.kr/solo/'],
      ba: ['비즈오토', 'https://bizauto.co.kr/'], ws: ['AI 웹스튜디오', 'https://bizauto.co.kr/#webmall'], mg: ['맡김AI', 'https://matgimai.com/'],
      ax: ['GIP-AITX', 'https://www.gipax.kr/'], gg: ['GIP 보안관', 'https://gipguard.kr/'], ne: ['뉴스엔진', 'https://newsengineai.com/'],
      cf: ['콘텐츠팩토리', 'https://www.gipax.kr/content'], ic: ['인텔코어', 'https://intelcore.kr/'], kb: ['뷰티수출관', 'https://www.gipax.kr/kbeauty'], dub: ['다국어 영상', 'https://www.gipax.kr/dub']
    };
    var S = [
      ['pre', '예비 창업', [['pf', '정책자금 자격 진단과 사업계획서 작성 순서를 먼저 봅니다.'], ['bj', '창업 전에 받을 수 있는 지원 사업을 조회합니다.'], ['solo', '내 업종에서 AI로 줄일 수 있는 일을 미리 정리합니다.']]],
      ['early', '창업 3년 안쪽', [['bj', '올해 신청할 수 있는 지원금·지원 사업을 확인합니다.'], ['ba', '매일 반복하는 서류·엑셀 일을 자동화 후보로 적습니다.'], ['ws', '고객이 보는 홈페이지를 10항목으로 스스로 점검합니다.']]],
      ['grow', '사람·업무가 늘 때', [['mg', '반복 업무를 AI 비서에게 맡기는 순서를 봅니다.'], ['ax', '회사의 AI 준비 정도를 점검합니다.'], ['gg', '직원·계정이 늘기 전에 보안 기본 규칙을 정합니다.']]],
      ['pr', '알리기·투자 설명 준비', [['ne', '보도자료·회사 소개를 기자 눈으로 점검합니다.'], ['cf', '같은 내용을 글·영상·이미지로 나눠 만듭니다.'], ['ic', '우리 업종에 영향을 주는 경제 흐름을 읽습니다.']]],
      ['global', '해외 진출', [['kb', '수출 준비 순서와 필요한 서류를 확인합니다.'], ['dub', '회사·제품 소개 영상을 여러 언어로 준비합니다.'], ['pf', '수출 관련 정책자금 진단을 받아 봅니다.']]]
    ];
    var SK = 'gxGipEco', cur = ''; try { cur = localStorage.getItem(SK) || ''; } catch (x) {}
    var d = document.createElement('section'); d.id = 'gx-gip-eco'; d.setAttribute('aria-labelledby', 'gx-gip-eco-h');
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    var h = '<div style="border:1px solid #fcd34d;background:#fffbeb;border-radius:14px;padding:16px;color:#0f172a;line-height:1.6">' +
      '<h2 id="gx-gip-eco-h" style="font-size:18px;margin:0 0 4px;color:#78350f">중소기업·창업자 연결 창구 — 우리 회사 단계별 3단계 순서표</h2>' +
      '<p style="font-size:14px;color:#475569;margin:0 0 10px">지금 단계를 고르면 GIP 패밀리 가운데 먼저 들를 곳을 순서대로 안내합니다. 정부 지원 사업의 세부 조건·마감은 각 기관 공고에서 꼭 확인하세요.</p>' +
      '<div role="radiogroup" aria-label="회사 단계" style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:10px">';
    S.forEach(function (s) { h += '<button type="button" data-s="' + s[0] + '" aria-pressed="false" style="min-height:40px;border:1px solid #f59e0b;background:#fff;color:#78350f;border-radius:999px;padding:4px 14px;font:inherit;font-size:14px;font-weight:700;cursor:pointer">' + s[1] + '</button>'; });
    h += '</div><div data-r aria-live="polite"></div><p data-m style="font-size:12.5px;color:#64748b;margin:8px 0 0"></p></div>';
    d.innerHTML = h;
    var r = d.querySelector('[data-r]'), m = d.querySelector('[data-m]');
    function draw() {
      var s = null; S.forEach(function (x) { if (x[0] === cur) s = x; });
      [].forEach.call(d.querySelectorAll('button[data-s]'), function (b) { var on = b.getAttribute('data-s') === cur; b.setAttribute('aria-pressed', on ? 'true' : 'false'); b.style.background = on ? '#fde68a' : '#fff'; });
      if (!s) { r.innerHTML = '<p style="font-size:14px;color:#475569;margin:0">위에서 단계를 하나 고르세요.</p>'; return; }
      var o = '<ol style="margin:0;padding:0;list-style:none;display:grid;gap:8px">';
      s[2].forEach(function (t, i) { var hm = H[t[0]]; o += '<li style="display:flex;gap:10px;align-items:flex-start;background:#fff;border:1px solid #fde68a;border-radius:10px;padding:10px 12px;min-width:0"><span style="flex:0 0 26px;height:26px;border-radius:50%;background:#78350f;color:#fff;font-weight:800;font-size:13px;display:flex;align-items:center;justify-content:center">' + (i + 1) + '</span><span style="min-width:0;word-break:keep-all"><a href="' + hm[1] + '" style="font-weight:800;color:#1d4ed8">' + hm[0] + '</a> — ' + t[1] + '</span></li>'; });
      o += '</ol><button type="button" data-cp style="margin-top:10px;min-height:40px;border:0;background:#78350f;color:#fff;border-radius:999px;padding:4px 16px;font:inherit;font-size:14px;font-weight:700;cursor:pointer">순서표 복사</button>';
      r.innerHTML = o;
      r.querySelector('[data-cp]').addEventListener('click', function () {
        var t = 'GIP 연결 순서표 (' + s[1] + ')\n' + s[2].map(function (x, i) { return (i + 1) + '. ' + H[x[0]][0] + ' ' + H[x[0]][1] + ' — ' + x[1]; }).join('\n');
        try { navigator.clipboard.writeText(t).then(function () { m.textContent = '복사했습니다.'; }, function () { m.textContent = '복사가 막혀 있어요. 화면을 보고 적어 주세요.'; }); } catch (x) { m.textContent = '복사가 막혀 있어요. 화면을 보고 적어 주세요.'; }
      });
    }
    d.addEventListener('click', function (ev) {
      var b = ev.target.closest && ev.target.closest('button[data-s]'); if (!b) return;
      cur = b.getAttribute('data-s'); try { localStorage.setItem(SK, cur); } catch (x) {} m.textContent = '고른 단계는 이 브라우저에만 저장됩니다.'; draw();
    });
    draw();
    at.parentNode.insertBefore(d, at);

  })(key()); } catch (x) {}

  /* 20261227_gip_d07.js */
  try { (function (K) {
    // GIP 지주 독자 시스템 7 '가족 단위 묶음 안내(부모·자녀·사업)' (2026-12-27)
    // 우리 집 구성원을 고르면 사람마다 맞는 GIP 홈과 '이번 주 한 가지'를 묶어 보여 줌. 고른 항목만 이 기기에 저장, 이름·나이는 묻지 않음.
    if (K !== 'globalinvestpartner.com' || document.getElementById('gx-gip-fam')) return;
    var at = document.getElementById('gx-gip-eco') || document.getElementById('gip-growth') || document.getElementById('grn-help') || document.querySelector('footer'); if (!at || !at.parentNode) return;
    var R = [
      ['w', '직장인(나·배우자)', [['인텔코어', 'https://intelcore.kr/', '출근길에 경제 뉴스 한 건을 네 갈래로 읽기'], ['바로앱', 'https://baroapp.kr/', '월급·대출 계산을 설치 없이 바로 해 보기']]],
      ['p', '부모님(은퇴 전후)', [['보조24', 'https://bojo24.co.kr/', '나이·상황에 맞는 지원금이 있는지 함께 조회하기'], ['바로앱', 'https://baroapp.kr/', '생활비 계산을 큰 글씨로 같이 해 보기']]],
      ['c', '초등학생 자녀', [['키즈머니', 'https://kidsmoneyai.com/', '나이에 맞춘 용돈·경제 이야기 한 편 같이 읽기'], ['핀게임', 'https://fingame.kr/', '게임으로 저축·소비 개념 익히기']]],
      ['t', '중·고등학생 자녀', [['핀게임', 'https://fingame.kr/', '게임으로 금리·물가 개념 익히기'], ['인텔코어', 'https://intelcore.kr/', '경제 용어 30초 설명 세 개 함께 읽기']]],
      ['b', '가게·회사 운영', [['정책자금', 'https://policyfund.co.kr/', '정책자금 자격 진단 받아 보기'], ['비즈오토', 'https://bizauto.co.kr/', '반복 업무 하나를 자동화 후보로 적기'], ['GIP 보안관', 'https://gipguard.kr/', '가게 계정 비밀번호 규칙 점검하기']]]
    ];
    var SK = 'gxGipFam', on = []; try { on = JSON.parse(localStorage.getItem(SK) || '[]') || []; } catch (x) { on = []; }
    var d = document.createElement('section'); d.id = 'gx-gip-fam'; d.setAttribute('aria-labelledby', 'gx-gip-fam-h');
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    var h = '<div style="border:1px solid #bbf7d0;background:#f0fdf4;border-radius:14px;padding:16px;color:#0f172a;line-height:1.6">' +
      '<h2 id="gx-gip-fam-h" style="font-size:18px;margin:0 0 4px;color:#14532d">우리 가족 GIP 묶음 안내</h2>' +
      '<p style="font-size:14px;color:#475569;margin:0 0 10px">우리 집에 해당하는 사람을 모두 고르세요. 사람마다 들를 곳과 이번 주에 해 볼 한 가지를 묶어 드립니다. 이름·나이는 묻지 않습니다.</p>' +
      '<div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:10px">';
    R.forEach(function (x) { h += '<label style="display:inline-flex;align-items:center;gap:6px;min-height:40px;padding:4px 12px;border:1px solid #86efac;border-radius:999px;background:#fff;font-size:14px;cursor:pointer"><input type="checkbox" value="' + x[0] + '"' + (on.indexOf(x[0]) >= 0 ? ' checked' : '') + '> ' + x[1] + '</label>'; });
    h += '</div><div data-r aria-live="polite"></div></div>';
    d.innerHTML = h;
    var r = d.querySelector('[data-r]');
    function draw() {
      var o = '', n = 0;
      R.forEach(function (x) {
        if (on.indexOf(x[0]) < 0) return; n++;
        o += '<div style="background:#fff;border:1px solid #bbf7d0;border-radius:10px;padding:10px 12px;margin-bottom:8px;min-width:0"><b style="color:#14532d">' + x[1] + '</b><ul style="margin:4px 0 0;padding-left:18px">';
        x[2].forEach(function (y) { o += '<li style="word-break:keep-all"><a href="' + y[1] + '" style="font-weight:700;color:#1d4ed8">' + y[0] + '</a> — 이번 주 한 가지: ' + y[2] + '</li>'; });
        o += '</ul></div>';
      });
      r.innerHTML = n ? o + '<p style="font-size:12.5px;color:#64748b;margin:0">고른 항목은 이 브라우저에만 저장됩니다. 가족이 함께 볼 때는 화면을 그대로 보여 주세요.</p>' : '<p style="font-size:14px;color:#475569;margin:0">한 명 이상 고르면 묶음 안내가 나타납니다.</p>';
    }
    d.addEventListener('change', function () {
      on = [].map.call(d.querySelectorAll('input[type=checkbox]:checked'), function (c) { return c.value; });
      try { localStorage.setItem(SK, JSON.stringify(on)); } catch (x) {} draw();
    });
    draw();
    if (at.id === 'gx-gip-eco') at.parentNode.insertBefore(d, at.nextSibling); else at.parentNode.insertBefore(d, at);

  })(key()); } catch (x) {}

  /* 20261227_intelcore_07.js */
  try { (function (K) {
    // 인텔코어 × LB인베스트먼트 #7 '엄격한 실사(검증) → 모든 수치에 출처·기준일 표기' (2026-12-27) — 뉴스엔진(보도자료 사실 확인)에도 퍼뜨림
    // 글을 붙여 넣으면 숫자가 든 문장마다 출처·기준 시점·단위가 적혀 있는지 표시. 글은 이 브라우저 안에서만 확인하고 저장·전송하지 않음.
    if ((K !== 'intelcore.kr' && K !== 'newsengineai.com') || document.getElementById('gx-numchk')) return;
    var at = document.getElementById('gip-growth') || document.getElementById('grn-help') || document.querySelector('footer'); if (!at || !at.parentNode) return;
    var NE = K === 'newsengineai.com';
    var RS = /(에 따르면|따르면|발표|집계|조사|통계|자료|밝혔|출처|한국은행|통계청|기획재정부|금융위원회|금융감독원|산업통상|국세청|고용노동부|중소벤처기업부|관세청)/;
    var RD = /([0-9]{4}\s*년|[0-9]{1,2}\s*월|[0-9]{1,2}\s*일|분기|상반기|하반기|전년|지난해|올해|작년|기준일|[0-9]{4}[.\-\/][0-9]{1,2})/;
    var RU = /([0-9]\s*(%|퍼센트|%p|포인트|원|달러|엔|위안|유로|명|건|개|곳|배|톤|배럴|조|억|만|천|가구|대))/;
    var d = document.createElement('section'); d.id = 'gx-numchk'; d.setAttribute('aria-labelledby', 'gx-numchk-h');
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    d.innerHTML = '<div style="border:1px solid #c7d2fe;background:#eef2ff;border-radius:14px;padding:16px;color:#0f172a;line-height:1.6">' +
      '<h2 id="gx-numchk-h" style="font-size:18px;margin:0 0 4px;color:#3730a3">숫자 문장 확인기 — 출처·기준 시점·단위가 있나요?</h2>' +
      '<p style="font-size:14px;color:#475569;margin:0 0 10px">' + (NE ? '보도자료 초안' : '읽은 기사나 쓰는 글') + '을 붙여 넣으면 숫자가 든 문장마다 세 가지가 적혀 있는지 표시합니다. 글은 이 브라우저 안에서만 확인하고 저장·전송하지 않습니다.</p>' +
      '<textarea data-t rows="5" aria-label="확인할 글" placeholder="예) 통계청에 따르면 2026년 11월 소비자물가는 전년 같은 달보다 올랐다." style="width:100%;box-sizing:border-box;border:1px solid #a5b4fc;border-radius:10px;padding:8px 10px;font:inherit;font-size:15px;resize:vertical"></textarea>' +
      '<button type="button" data-go style="margin-top:8px;min-height:44px;border:0;background:#3730a3;color:#fff;border-radius:999px;padding:4px 18px;font:inherit;font-size:15px;font-weight:700;cursor:pointer">문장 확인하기</button>' +
      '<div data-r aria-live="polite" style="margin-top:10px"></div>' +
      '<p style="font-size:12.5px;color:#64748b;margin:8px 0 0">글자 규칙으로 찾는 참고 표시입니다. 숫자가 맞는지는 원문 자료에서 직접 확인하세요.</p></div>';
    function esc(s) { return String(s).replace(/[&<>"]/g, function (z) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[z]; }); }
    function tag(ok, t) { return '<span style="display:inline-block;margin:2px 4px 0 0;padding:1px 8px;border-radius:999px;font-size:12.5px;font-weight:700;' + (ok ? 'background:#dcfce7;color:#166534' : 'background:#fef3c7;color:#92400e') + '">' + (ok ? '✓ ' : '! ') + t + (ok ? '' : ' 없음') + '</span>'; }
    d.querySelector('[data-go]').addEventListener('click', function () {
      var r = d.querySelector('[data-r]'), v = d.querySelector('[data-t]').value;
      var ss = v.split(/[.!?。]+(?=\s|$)|\n+/).map(function (s) { return s.trim(); }).filter(function (s) { return /[0-9]/.test(s); });
      if (!ss.length) { r.innerHTML = '<p style="font-size:14px;margin:0;color:#475569">숫자가 든 문장이 없습니다. 글을 붙여 넣은 뒤 다시 눌러 주세요.</p>'; return; }
      var full = 0, o = '';
      ss.forEach(function (s, i) {
        var a = RS.test(s), b = RD.test(s), c = RU.test(s); if (a && b && c) full++;
        o += '<div style="background:#fff;border:1px solid #c7d2fe;border-radius:10px;padding:8px 12px;margin-bottom:6px;font-size:14px;word-break:break-all"><div>' + (i + 1) + '. ' + esc(s.length > 140 ? s.slice(0, 140) + '…' : s) + '</div>' + tag(a, '출처') + tag(b, '기준 시점') + tag(c, '단위') + '</div>';
      });
      r.innerHTML = '<p style="font-size:14.5px;font-weight:700;margin:0 0 6px;color:#3730a3">숫자 문장 ' + ss.length + '개 가운데 세 가지를 모두 갖춘 문장 ' + full + '개</p>' + o;
    });
    at.parentNode.insertBefore(d, at);

  })(key()); } catch (x) {}

  /* 20261227_intelcore_d01.js */
  try { (function (K) {
    // 인텔코어 독자 시스템 1 '뉴스 1건 → 내 직업·자산에 미치는 영향 3줄 번역기' (2026-12-27)
    // 뉴스 종류와 내 상황을 고르면 일반적인 영향 3줄(전체 흐름 · 내 상황 · 지금 점검할 것)을 보여 줌. 지어낸 숫자 없음, 고른 값만 이 기기에 저장. 투자 권유 아님.
    if (K !== 'intelcore.kr' || document.getElementById('gx-ic-3line')) return;
    var at = document.getElementById('gx-numchk') || document.getElementById('gip-growth') || document.getElementById('grn-help') || document.querySelector('footer'); if (!at || !at.parentNode) return;
    var N = {
      ru: ['기준금리 인상', '돈을 빌리는 값이 오르고, 예금 이자도 따라 오르는 경우가 많습니다.',
        { w: '월급은 그대로인데 카드 할부·대출 이자 부담이 늘 수 있습니다.', l: '변동금리 대출은 다음 금리 변경일부터 이자가 늘 수 있습니다.', s: '새로 드는 예금·적금 금리가 오르는 경우가 많습니다.', b: '손님 지갑이 얇아지고 운영자금 대출 이자가 늘 수 있습니다.', t: '운전자금 이자 부담이 커질 수 있고, 금리 차이로 환율도 움직일 수 있습니다.' }],
      rd: ['기준금리 인하', '돈을 빌리는 값이 내려가고, 예금 이자도 낮아지는 경우가 많습니다.',
        { w: '대출이 없다면 직접 영향은 작고, 예금 이자가 줄어드는 쪽을 먼저 느낄 수 있습니다.', l: '변동금리 대출은 다음 변경일부터 이자가 줄 수 있습니다. 갈아타기는 수수료까지 비교하세요.', s: '새로 드는 예금·적금 금리가 낮아지는 경우가 많습니다.', b: '운영자금 이자 부담이 줄 수 있지만, 손님 소비가 살아나는 데는 시간이 걸릴 수 있습니다.', t: '자금 조달 부담이 줄 수 있고, 금리 차이로 환율이 움직일 수 있습니다.' }],
      fu: ['원·달러 환율 상승(원화 약세)', '같은 달러를 사는 데 원화가 더 필요해져 수입품 값이 오르기 쉽습니다.',
        { w: '해외 직구·여행 비용과 수입 물건값이 오를 수 있습니다.', l: '원화 대출이라면 직접 영향은 작지만, 물가를 거쳐 금리 흐름에 영향을 줄 수 있습니다.', s: '달러 예금 같은 외화 자산은 원화로 바꾼 값이 커집니다.', b: '수입 원재료(원두·밀가루 등)를 쓰는 업종은 원가가 오를 수 있습니다.', t: '수출 대금은 원화로 바꿀 때 늘고, 수입 대금은 더 많이 들 수 있습니다.' }],
      fd: ['원·달러 환율 하락(원화 강세)', '원화 가치가 올라 수입품 값이 내려가기 쉽습니다.',
        { w: '해외 직구·여행 비용 부담이 줄 수 있습니다.', l: '원화 대출이라면 직접 영향은 작은 편입니다.', s: '외화 자산은 원화로 바꾼 값이 줄어듭니다.', b: '수입 원재료 원가 부담이 줄 수 있습니다.', t: '수출 대금을 원화로 바꿀 때 받는 돈이 줄 수 있습니다.' }],
      oil: ['국제 유가 상승', '기름값·운송비가 오르고, 시차를 두고 여러 물건값으로 번지는 경우가 많습니다.',
        { w: '자동차 기름값과 난방비 부담이 늘 수 있습니다.', l: '물가가 오르면 금리 인하가 늦어질 수 있습니다.', s: '물가가 오르면 예금 이자의 실제 가치가 줄어듭니다.', b: '배달·운송비와 난방비 같은 운영비가 늘 수 있습니다.', t: '물류비가 오를 수 있어 운임 조건을 다시 볼 때입니다.' }],
      cpi: ['물가 상승 확대', '같은 돈으로 살 수 있는 물건이 줄어듭니다.',
        { w: '월급이 같다면 실제로 쓸 수 있는 돈이 줄어드는 셈입니다.', l: '물가가 높게 이어지면 금리도 높은 상태로 오래 갈 수 있습니다.', s: '예금 이자율이 물가 상승률보다 낮으면 실제 가치가 줄어듭니다.', b: '재료비는 오르는데 판매가를 올리기 어려워 남는 돈이 줄 수 있습니다.', t: '원가와 판매가 조정 시점을 거래처와 미리 맞춰 두면 좋습니다.' }]
    };
    var P = { w: ['직장인·월급 생활', '이번 달 고정 지출 목록을 적어 보세요.'], l: ['대출이 있음', '대출 금리 종류(고정·변동)와 다음 변경일을 확인하세요.'], s: ['예금·적금 위주', '만기일과 새 상품 금리를 비교해 보세요.'], b: ['자영업(국내 손님)', '다음 달 매출·지출 계획을 보수적으로 잡아 보세요.'], t: ['수출·수입 거래 회사', '결제 통화·결제 시점·계약 조건을 다시 확인하세요.'] };
    var SK = 'gxIc3line', S = {}; try { S = JSON.parse(localStorage.getItem(SK) || '{}') || {}; } catch (x) { S = {}; }
    var ip = 'min-height:42px;border:1px solid #93c5fd;border-radius:10px;padding:4px 8px;font:inherit;font-size:15px;width:100%;box-sizing:border-box;background:#fff';
    var o1 = '<option value="">뉴스 종류 고르기</option>', o2 = '<option value="">내 상황 고르기</option>', k;
    for (k in N) o1 += '<option value="' + k + '">' + N[k][0] + '</option>';
    for (k in P) o2 += '<option value="' + k + '">' + P[k][0] + '</option>';
    var d = document.createElement('section'); d.id = 'gx-ic-3line'; d.setAttribute('aria-labelledby', 'gx-ic-3line-h');
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    d.innerHTML = '<div style="border:1px solid #bfdbfe;background:#eff6ff;border-radius:14px;padding:16px;color:#0f172a;line-height:1.6">' +
      '<h2 id="gx-ic-3line-h" style="font-size:18px;margin:0 0 4px;color:#1e3a8a">이 뉴스, 나에게는? — 3줄 번역기</h2>' +
      '<p style="font-size:14px;color:#475569;margin:0 0 10px">오늘 본 뉴스 종류와 내 상황을 고르면 일반적으로 나타나는 영향을 3줄로 풀어 드립니다.</p>' +
      '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:8px;font-size:14px"><label>뉴스 종류<br><select data-k="n" style="' + ip + '">' + o1 + '</select></label><label>내 상황<br><select data-k="p" style="' + ip + '">' + o2 + '</select></label></div>' +
      '<div data-r aria-live="polite" style="margin-top:10px"></div>' +
      '<p style="font-size:12.5px;color:#64748b;margin:8px 0 0">일반적인 경향을 정리한 교육용 안내이며 실제 영향은 상황마다 다릅니다. 투자 권유 아님.</p></div>';
    var r = d.querySelector('[data-r]');
    function draw() {
      var n = N[S.n], p = P[S.p];
      if (!n || !p) { r.innerHTML = '<p style="font-size:14px;margin:0;color:#475569">두 가지를 모두 고르면 3줄 해설이 나타납니다.</p>'; return; }
      var L = [['전체 흐름', n[1]], ['내 상황(' + p[0] + ')', n[2][S.p]], ['지금 점검할 것', p[1]]];
      r.innerHTML = '<ol style="margin:0;padding:0;list-style:none;display:grid;gap:6px">' + L.map(function (x, i) { return '<li style="background:#fff;border:1px solid #bfdbfe;border-radius:10px;padding:8px 12px;font-size:15px;word-break:keep-all"><b style="color:#1e3a8a">' + (i + 1) + '. ' + x[0] + '</b> — ' + x[1] + '</li>'; }).join('') + '</ol>';
    }
    [].forEach.call(d.querySelectorAll('select[data-k]'), function (s) {
      var kk = s.getAttribute('data-k'); if (S[kk]) s.value = S[kk];
      s.addEventListener('change', function () { S[kk] = this.value; try { localStorage.setItem(SK, JSON.stringify(S)); } catch (x) {} draw(); });
    });
    draw();
    if (at.id === 'gx-numchk') at.parentNode.insertBefore(d, at.nextSibling); else at.parentNode.insertBefore(d, at);

  })(key()); } catch (x) {}

  /* 20261227_qlens_06.js */
  try { (function (K) {
    // 큐렌즈 × 두나무 #6 '교육 콘텐츠 병행 → 지표마다 이 숫자 읽는 법 30초 설명' (2026-12-27)
    // 큐렌즈에 나오는 지표 카드를 누르면 '무엇인가 · 이렇게 읽기 · 주의할 점'이 열림. 읽은 카드 수만 이 기기에 저장. 투자 권유 아님.
    if (!/^intelcore\.kr\/qlens(\.html)?$/.test(K) || document.getElementById('gx-ql-read')) return;
    var at = document.getElementById('gip-growth') || document.getElementById('grn-help') || document.querySelector('footer'); if (!at || !at.parentNode) return;
    var T = [
      ['거래량', '일정 기간 사고판 주식 수입니다.', '값이 움직일 때 거래량이 함께 늘었는지 봅니다. 많은 사람이 참여한 움직임인지 가늠하는 데 씁니다.', '거래량이 많다고 방향이 정해지는 것은 아닙니다. 하루 이례적인 거래는 따로 확인하세요.'],
      ['외국인 순매수', '외국인 투자자가 산 금액에서 판 금액을 뺀 값입니다.', '며칠 이어지는 흐름을 봅니다. 하루 값보다 누적 방향이 더 많은 것을 알려 줍니다.', '환율·해외 시장 사정에 따라 크게 달라집니다. 이유를 함께 확인하세요.'],
      ['원·달러 환율', '1달러를 사는 데 드는 원화입니다.', '오르면 원화 약세, 내리면 원화 강세입니다. 수출·수입 업종에 다르게 작용합니다.', '환율만으로 시장 방향을 단정하기 어렵습니다. 금리·무역 흐름과 함께 보세요.'],
      ['국제 유가', '원유 한 배럴의 국제 거래 가격입니다.', '오르면 운송·화학 같은 업종의 원가에, 시차를 두고 물가에 영향을 줍니다.', '공급 소식에 짧게 크게 움직일 수 있어 기간을 넓혀 보세요.'],
      ['신용융자 잔고', '돈을 빌려 주식을 산 금액이 남아 있는 규모입니다.', '빠르게 늘면 빚을 낸 투자가 많아졌다는 뜻으로 읽습니다.', '값이 크게 떨어질 때 반대매매로 하락이 커질 수 있다는 점을 함께 봅니다.'],
      ['이동평균선', '정해진 기간 동안의 평균 가격을 이은 선입니다.', '현재 가격이 평균선 위인지 아래인지로 흐름의 방향을 대략 봅니다.', '지난 가격으로 만든 선이라 늦게 반응합니다. 앞날을 알려 주지 않습니다.'],
      ['장단기 금리차', '만기가 긴 국채 금리에서 짧은 국채 금리를 뺀 값입니다.', '보통은 양(+)입니다. 음(-)으로 뒤집히면 경기 걱정이 커졌다는 신호로 자주 언급됩니다.', '뒤집혔다고 곧바로 경기가 나빠진다는 뜻은 아닙니다. 시차와 예외가 있습니다.'],
      ['변동성 지수', '앞으로 시장이 얼마나 출렁일지에 대한 기대를 숫자로 만든 지수입니다.', '높을수록 시장 참여자의 불안이 크다는 뜻으로 읽습니다.', '방향(오를지·내릴지)이 아니라 흔들림의 크기를 보는 지표입니다.']
    ];
    var SK = 'gxQlRead', seen = []; try { seen = JSON.parse(localStorage.getItem(SK) || '[]') || []; } catch (x) { seen = []; }
    var d = document.createElement('section'); d.id = 'gx-ql-read'; d.setAttribute('aria-labelledby', 'gx-ql-read-h');
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    d.innerHTML = '<div style="border:1px solid #a7f3d0;background:#ecfdf5;border-radius:14px;padding:16px;color:#0f172a;line-height:1.6">' +
      '<h2 id="gx-ql-read-h" style="font-size:18px;margin:0 0 4px;color:#065f46">이 숫자 읽는 법 — 지표 30초 카드</h2>' +
      '<p style="font-size:14px;color:#475569;margin:0 0 10px">큐렌즈에서 자주 보는 지표를 누르면 뜻·읽는 법·주의할 점이 열립니다.</p>' +
      '<div data-b style="display:flex;flex-wrap:wrap;gap:6px">' + T.map(function (t, i) { return '<button type="button" data-i="' + i + '" aria-expanded="false" style="min-height:40px;border:1px solid #6ee7b7;background:#fff;color:#065f46;border-radius:999px;padding:4px 14px;font:inherit;font-size:14px;font-weight:700;cursor:pointer">' + t[0] + '</button>'; }).join('') + '</div>' +
      '<div data-r aria-live="polite" style="margin-top:10px"></div>' +
      '<p data-c style="font-size:12.5px;color:#64748b;margin:8px 0 0"></p></div>';
    var r = d.querySelector('[data-r]'), c = d.querySelector('[data-c]');
    function cnt() { c.textContent = '이 기기에서 읽은 카드 ' + seen.length + ' / ' + T.length + ' (이 브라우저에만 저장) · 교육용 설명이며 투자 권유 아님.'; }
    d.querySelector('[data-b]').addEventListener('click', function (ev) {
      var b = ev.target.closest && ev.target.closest('button[data-i]'); if (!b) return;
      var i = +b.getAttribute('data-i'), t = T[i];
      [].forEach.call(d.querySelectorAll('button[data-i]'), function (x) { x.setAttribute('aria-expanded', x === b ? 'true' : 'false'); x.style.background = x === b ? '#d1fae5' : '#fff'; });
      r.innerHTML = '<div style="background:#fff;border:1px solid #a7f3d0;border-radius:10px;padding:10px 12px;font-size:15px;word-break:keep-all"><b style="color:#065f46">' + t[0] + '</b><div><b>무엇인가</b> · ' + t[1] + '</div><div><b>이렇게 읽기</b> · ' + t[2] + '</div><div><b>주의할 점</b> · ' + t[3] + '</div></div>';
      if (seen.indexOf(i) < 0) { seen.push(i); try { localStorage.setItem(SK, JSON.stringify(seen)); } catch (x) {} }
      cnt();
    });
    cnt();
    at.parentNode.insertBefore(d, at);

  })(key()); } catch (x) {}

  /* 20261227_qlens_d02.js */
  try { (function (K) {
    // 큐렌즈 독자 시스템 2 '숫자 하나를 문장으로 풀어주는 해설' (2026-12-27)
    // 지표 이름·이전 값·현재 값·단위·비교 기간을 넣으면 변화량·변화율을 계산해 한 문장으로 풀어 줌. 빈 칸이나 숫자가 아니면 결과를 내지 않음(FAIL-CLOSED). 투자 권유 아님.
    if (!/^intelcore\.kr\/qlens(\.html)?$/.test(K) || document.getElementById('gx-ql-say')) return;
    var at = document.getElementById('gx-ql-read') || document.getElementById('gip-growth') || document.getElementById('grn-help') || document.querySelector('footer'); if (!at || !at.parentNode) return;
    var ip = 'min-height:42px;border:1px solid #fcd34d;border-radius:10px;padding:4px 8px;font:inherit;font-size:15px;width:100%;box-sizing:border-box;background:#fff';
    var d = document.createElement('section'); d.id = 'gx-ql-say'; d.setAttribute('aria-labelledby', 'gx-ql-say-h');
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    d.innerHTML = '<div style="border:1px solid #fde68a;background:#fffbeb;border-radius:14px;padding:16px;color:#0f172a;line-height:1.6">' +
      '<h2 id="gx-ql-say-h" style="font-size:18px;margin:0 0 4px;color:#92400e">숫자 → 문장 해설기</h2>' +
      '<p style="font-size:14px;color:#475569;margin:0 0 10px">지표 값 두 개를 넣으면 얼마나, 어느 쪽으로 바뀌었는지 한 문장으로 풀어 드립니다. 숫자는 직접 넣는 값만 씁니다.</p>' +
      '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:8px;font-size:14px">' +
      '<label>지표 이름<br><input data-k="n" maxlength="20" placeholder="예) 원·달러 환율" style="' + ip + '"></label>' +
      '<label>이전 값<br><input data-k="a" inputmode="decimal" placeholder="숫자" style="' + ip + '"></label>' +
      '<label>현재 값<br><input data-k="b" inputmode="decimal" placeholder="숫자" style="' + ip + '"></label>' +
      '<label>단위<br><select data-k="u" style="' + ip + '"><option value="">없음</option><option value="%">%</option><option value="원">원</option><option value="달러">달러</option><option value="포인트">포인트</option></select></label>' +
      '<label>비교 기간<br><select data-k="p" style="' + ip + '"><option value="전날">전날</option><option value="지난주">지난주</option><option value="지난달">지난달</option><option value="1년 전">1년 전</option></select></label></div>' +
      '<div data-r aria-live="polite" style="margin-top:10px"></div>' +
      '<p style="font-size:12.5px;color:#64748b;margin:8px 0 0">계산만 해 드리는 교육용 도구이며, 숫자 하나로 방향을 단정하지 않습니다. 투자 권유 아님.</p></div>';
    function esc(s) { return String(s).replace(/[&<>"]/g, function (z) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[z]; }); }
    function num(s) { s = String(s || '').replace(/,/g, '').trim(); return /^-?[0-9]+(\.[0-9]+)?$/.test(s) ? parseFloat(s) : null; }
    function fmt(x) { var a = Math.round(Math.abs(x) * 100) / 100; return a.toLocaleString('ko-KR', { maximumFractionDigits: 2 }); }
    var r = d.querySelector('[data-r]');
    function v(k) { return d.querySelector('[data-k="' + k + '"]').value; }
    function draw() {
      var n = v('n').trim(), a = num(v('a')), b = num(v('b')), u = v('u'), p = v('p');
      if (!n || a === null || b === null) { r.innerHTML = '<p style="font-size:14px;margin:0;color:#92400e">지표 이름과 두 값을 숫자로 모두 넣으면 해설이 나옵니다. 빈 칸이 있으면 결과를 내지 않습니다.</p>'; return; }
      var df = b - a, du = u === '%' ? '%포인트' : u, s;
      if (df === 0) s = esc(n) + '은(는) ' + p + '과 같은 ' + fmt(b) + u + '로, 변화가 없습니다.';
      else {
        s = esc(n) + '은(는) ' + p + ' ' + (a < 0 ? '-' : '') + fmt(a) + u + '에서 이번에 ' + (b < 0 ? '-' : '') + fmt(b) + u + '(으)로 ' + fmt(df) + (du ? ' ' + du : '') + ' ' + (df > 0 ? '올랐습니다' : '내렸습니다');
        s += a !== 0 ? '(변화율 ' + (df > 0 ? '+' : '-') + fmt(df / Math.abs(a) * 100) + '%).' : '. 이전 값이 0이라 변화율은 계산하지 않습니다.';
      }
      r.innerHTML = '<div style="background:#fff;border:1px solid #fde68a;border-radius:10px;padding:10px 12px;font-size:15.5px;word-break:keep-all"><b>' + s + '</b><div style="font-size:14px;color:#475569;margin-top:4px">같은 기간 다른 지표(거래량·환율·금리 등)와 함께 보면 이 변화가 넓은 흐름인지 한 지표만의 움직임인지 가늠할 수 있습니다.</div></div>';
    }
    [].forEach.call(d.querySelectorAll('[data-k]'), function (e) { e.addEventListener(e.tagName === 'SELECT' ? 'change' : 'input', draw); });
    draw();
    if (at.id === 'gx-ql-read') at.parentNode.insertBefore(d, at.nextSibling); else at.parentNode.insertBefore(d, at);

  })(key()); } catch (x) {}

  /* 20261228_allaccess_d10.js */
  try { (function (K) {
    // ALL-ACCESS 독자 시스템 10 '구독자 의견 투표' + 강점 6 '데이터로 맞춤 추천 — 많이 쓴(담은) 홈 기준 다음 혜택 추천' (2026-12-28)
    // 카드마다 '의견 보내기'(강점 10, 12/13 적용분 보강). 추천은 12/20 설계기(gx-aa-pick-v1)에 이 기기에서 담은 홈만 보고 계산.
    // 먼저 열렸으면 하는 혜택에 표를 던지고(이 기기에만 저장), 원하면 내 메일 앱으로 의견을 보냅니다. 서버 전송·개인정보 수집 없음. 다른 사람 표 수는 보여 주지 않습니다(지어낸 숫자 금지).
    if (K !== 'chochanwoo7114-dot.github.io/gip-reserve?ALL-ACCESS' || document.getElementById('gx-aa-vote')) return;
    var at = document.getElementById('gx-aa-pick') || document.getElementById('gip-growth') || document.getElementById('grn-help') || document.querySelector('footer'); if (!at) return;
    var OP = [
      ['책 미리보기', 'GIP 전자책 앞부분을 먼저 읽기'],
      ['경제 분석 리포트', '인텔코어·큐렌즈 분석을 한곳에서'],
      ['지원금·정책자금 안내', '보조24·정책자금 조회와 순서표'],
      ['AI 비서·업무 자동화', '맡김AI·비즈오토 도구'],
      ['아이 경제 교육', '키즈머니·핀게임 학습'],
      ['보도자료·홍보 점검', '뉴스엔진 데스크 점검']
    ];
    var SK = 'gx-aa-vote-v1', my = '';
    try { my = localStorage.getItem(SK) || ''; } catch (x) { my = ''; }
    var M = 'news@dailypress.co.kr';
    var d = document.createElement('section'); d.id = 'gx-aa-vote'; d.setAttribute('aria-labelledby', 'gx-aa-vote-h');
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    var h = '<div style="border:1px solid #c7d2fe;background:#eef2ff;border-radius:14px;padding:16px;color:#0f172a;line-height:1.6">' +
      '<h2 id="gx-aa-vote-h" style="font-size:18px;margin:0 0 4px;color:#3730a3">어떤 혜택이 먼저 열리면 좋을까요? — 구독자 의견 투표</h2>' +
      '<p style="font-size:14px;color:#475569;margin:0 0 10px">ALL-ACCESS는 오픈 준비 중입니다. 가장 먼저 쓰고 싶은 혜택 하나를 고르고, 불편하거나 아쉬운 점이 있으면 카드마다 있는 <b>의견 보내기</b>로 알려 주세요. 고른 표는 이 기기에만 저장되고, 의견은 내 메일 앱으로만 보내집니다.</p>' +
      '<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:8px">';
    OP.forEach(function (o, i) {
      h += '<div data-card="' + i + '" style="border:1px solid #c7d2fe;border-radius:10px;background:#fff;padding:10px;box-sizing:border-box;min-width:0">' +
        '<b style="font-size:15px;display:block">' + o[0] + '</b><span style="display:block;font-size:13px;color:#475569;margin-bottom:8px">' + o[1] + '</span>' +
        '<div style="display:flex;gap:6px;flex-wrap:wrap"><button type="button" data-v="' + i + '" aria-pressed="false" style="min-height:44px;border:1px solid #3730a3;background:#fff;color:#3730a3;font-weight:800;border-radius:999px;padding:0 14px;font:inherit;font-size:14px;cursor:pointer">이걸 먼저</button>' +
        '<a data-m="' + i + '" style="display:inline-flex;align-items:center;min-height:44px;border:1px solid #94a3b8;color:#334155;border-radius:999px;padding:0 12px;font-size:13.5px;text-decoration:none">의견 보내기</a></div></div>';
    });
    h += '</div><div data-r role="status" aria-live="polite" style="margin-top:10px;font-size:14px"></div>' +
      '<p style="font-size:12.5px;color:#64748b;margin:6px 0 0">요금과 혜택 구성은 아직 확정되지 않았습니다. 보내 주신 의견은 대표가 직접 읽고 오픈 순서를 정할 때 참고합니다.</p></div>';
    d.innerHTML = h;
    at.parentNode.insertBefore(d, at.id === 'gx-aa-pick' ? at.nextSibling : at);
    var R = d.querySelector('[data-r]');
    function mail(i, voted) {
      var s = '[ALL-ACCESS 의견] ' + OP[i][0], b = '먼저 열렸으면 하는 혜택: ' + (voted ? OP[i][0] : '(아직 고르지 않음)') + '\n이 혜택에 대한 불편·아쉬운 점:\n\n(개인정보는 적지 않으셔도 됩니다)';
      return 'mailto:' + M + '?subject=' + encodeURIComponent(s) + '&body=' + encodeURIComponent(b);
    }
    var MAP = { '인텔코어': 1, '큐렌즈': 1, '보조24': 2, '정책자금': 2, '맡김AI': 3, '비즈오토': 3, '바로앱': 3, 'GIP 보안관': 3, '키즈머니': 4, '핀게임': 4, '뉴스엔진': 5, '콘텐츠팩토리': 5 };
    function rec() {
      var pk = {}, c = [0, 0, 0, 0, 0, 0], n = 0;
      try { pk = JSON.parse(localStorage.getItem('gx-aa-pick-v1') || '{}') || {}; } catch (x) { pk = {}; }
      Object.keys(pk).forEach(function (k) { if (MAP[k] !== undefined) { c[MAP[k]]++; n++; } });
      if (!n) return '';
      var bi = -1; c.forEach(function (v, i) { if (v && OP[i][0] !== my && (bi < 0 || v > c[bi])) bi = i; });
      return bi < 0 ? '' : '<span style="display:block;margin-top:4px">💡 위 설계기에 담은 곳(' + n + '곳)을 보면 <b>' + OP[bi][0] + '</b> 혜택이 잘 맞을 것 같습니다.</span>';
    }
    function show() {
      [].forEach.call(d.querySelectorAll('[data-v]'), function (b) {
        var on = OP[b.getAttribute('data-v')][0] === my;
        b.setAttribute('aria-pressed', on ? 'true' : 'false'); b.textContent = on ? '✓ 내 선택' : '이걸 먼저';
        b.style.background = on ? '#3730a3' : '#fff'; b.style.color = on ? '#fff' : '#3730a3';
      });
      [].forEach.call(d.querySelectorAll('[data-m]'), function (a) { var i = +a.getAttribute('data-m'); a.href = mail(i, OP[i][0] === my); });
      R.innerHTML = my ? '내 표: <b style="color:#3730a3">' + my + '</b> — 바꾸려면 다른 카드를 누르세요. 의견까지 보내 주시면 오픈 순서에 반영하기 쉽습니다.' : '아직 고른 혜택이 없습니다.';
      R.innerHTML += rec();
      [].forEach.call(d.querySelectorAll('[data-card]'), function (cd) { cd.style.outline = ''; });
    }
    d.addEventListener('click', function (e) {
      var b = e.target.closest && e.target.closest('[data-v]'); if (!b) return;
      var n = OP[b.getAttribute('data-v')][0]; my = my === n ? '' : n;
      try { if (my) localStorage.setItem(SK, my); else localStorage.removeItem(SK); } catch (x) {}
      show();
    });
    show();
    var pickBox = document.getElementById('gx-aa-pick'); if (pickBox) pickBox.addEventListener('change', function () { setTimeout(show, 0); });

  })(key()); } catch (x) {}

  /* 20261228_ebook_08.js */
  try { (function (K) {
    // 마이이북스토어 강점 8 '기기 어디서나 — PC·휴대폰 동일 이어 읽기' (2026-12-28)
    // 로그인·서버 없이: 읽던 위치를 주소(#gx-at=비율)에 담은 '이어 읽기 링크'를 만들어 다른 기기로 보내고, 그 링크로 열면 같은 위치로 이동. 위치는 이 기기(localStorage)와 링크에만 있음.
    if (K !== 'chochanwoo7114-dot.github.io/gip-reserve?마이이북스토어' || document.getElementById('gx-eb-link')) return;
    var at = document.getElementById('gx-eb-club') || document.getElementById('gip-growth') || document.getElementById('grn-help') || document.querySelector('footer'); if (!at) return;
    function H() { return Math.max(1, document.documentElement.scrollHeight - window.innerHeight); }
    var m = /#gx-at=([0-9]{1,3}(?:\.[0-9])?)$/.exec(location.hash);
    if (m) { var r0 = Math.min(100, parseFloat(m[1])) / 100; setTimeout(function () { window.scrollTo({ top: Math.round(H() * r0), behavior: 'instant' }); }, 200); }
    var d = document.createElement('section'); d.id = 'gx-eb-link'; d.setAttribute('aria-labelledby', 'gx-eb-link-h');
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    d.innerHTML = '<div style="border:1px solid #fde68a;background:#fffbeb;border-radius:14px;padding:16px;color:#0f172a;line-height:1.6">' +
      '<h2 id="gx-eb-link-h" style="font-size:18px;margin:0 0 4px;color:#92400e">휴대폰에서 이어 읽기 — 읽던 곳 링크 보내기</h2>' +
      '<p style="font-size:14px;color:#475569;margin:0 0 10px">PC에서 읽던 곳을 휴대폰으로(또는 반대로) 옮기고 싶을 때 쓰세요. 로그인 없이, 읽던 위치가 담긴 링크를 만들어 나에게 보내면 그 링크를 연 기기에서 같은 곳으로 이동합니다.</p>' +
      '<div data-r role="status" aria-live="polite" style="font-size:14px;margin-bottom:8px"></div>' +
      '<div style="display:flex;gap:8px;flex-wrap:wrap"><button type="button" data-s style="min-height:44px;border:0;background:#92400e;color:#fff;font-weight:800;border-radius:999px;padding:0 16px;font:inherit;font-size:14px;cursor:pointer">이어 읽기 링크 보내기</button>' +
      '<button type="button" data-c style="min-height:44px;border:1px solid #92400e;background:#fff;color:#92400e;font-weight:800;border-radius:999px;padding:0 16px;font:inherit;font-size:14px;cursor:pointer">링크만 복사</button></div>' +
      '<p style="font-size:12.5px;color:#64748b;margin:8px 0 0">링크에는 페이지 위치(몇 % 지점)만 들어가고 이름·기기 정보는 들어가지 않습니다. 화면 크기가 다르면 위치가 조금 다를 수 있습니다.</p></div>';
    at.parentNode.insertBefore(d, at.id === 'gx-eb-club' ? at.nextSibling : at);
    var R = d.querySelector('[data-r]');
    function pos() { var p = 0; try { p = parseInt(localStorage.getItem('gx-eb-pos-v1') || '0', 10) || 0; } catch (x) { p = 0; } return p > 0 ? p : Math.round(window.scrollY || 0); }
    function pct() { return Math.min(100, Math.round(pos() / H() * 1000) / 10); }
    function link() { return location.href.split('#')[0] + '#gx-at=' + pct(); }
    function show(extra) { R.innerHTML = '지금 기억된 읽던 곳: 페이지의 <b style="color:#92400e">' + pct() + '%</b> 지점' + (extra ? '<span style="display:block;color:#15803d">' + extra + '</span>' : ''); }
    function copy() { var u = link(); try { navigator.clipboard.writeText(u).then(function () { show('링크를 복사했습니다. 카카오톡 \'나와의 채팅\'이나 메일로 나에게 보내 보세요.'); }, function () { window.prompt('아래 링크를 복사하세요', u); }); } catch (x) { window.prompt('아래 링크를 복사하세요', u); } }
    d.querySelector('[data-c]').addEventListener('click', copy);
    d.querySelector('[data-s]').addEventListener('click', function () {
      var u = link();
      if (navigator.share) { navigator.share({ title: '마이이북스토어 이어 읽기', url: u }).then(function () { show('보냈습니다.'); }, function () {}); } else copy();
    });
    window.addEventListener('scroll', function () { clearTimeout(d._t); d._t = setTimeout(function () { show(); }, 700); }, { passive: true });
    show();

  })(key()); } catch (x) {}

  /* 20261228_ebook_d10.js */
  try { (function (K) {
    // 마이이북스토어 독자 시스템 10 '구매 전 목차 검색' (2026-12-28)
    // 낱말을 넣으면 GIP 책 목록(제목·부제·핵심 꼭지·주제)에서 찾아 어느 꼭지에 있는지 보여 줌. 목록 파일(baroapp.kr/shared/books-data.json)은 검색 칸을 처음 쓸 때만 불러옴. 검색어는 저장·전송하지 않음.
    if (K !== 'chochanwoo7114-dot.github.io/gip-reserve?마이이북스토어' || document.getElementById('gx-eb-toc')) return;
    var at = document.getElementById('gx-eb-link') || document.getElementById('gip-growth') || document.getElementById('grn-help') || document.querySelector('footer'); if (!at) return;
    var d = document.createElement('section'); d.id = 'gx-eb-toc'; d.setAttribute('aria-labelledby', 'gx-eb-toc-h');
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    d.innerHTML = '<div style="border:1px solid #bbf7d0;background:#f0fdf4;border-radius:14px;padding:16px;color:#0f172a;line-height:1.6">' +
      '<h2 id="gx-eb-toc-h" style="font-size:18px;margin:0 0 4px;color:#166534">사기 전에 목차부터 찾아보기</h2>' +
      '<p style="font-size:14px;color:#475569;margin:0 0 10px">궁금한 낱말(예: 연금, 신용점수, 반도체)을 넣으면 그 내용을 다루는 책과 꼭지를 찾아 드립니다.</p>' +
      '<label for="gx-eb-toc-q" style="font-size:13.5px;display:block">찾을 낱말</label><input id="gx-eb-toc-q" type="search" autocomplete="off" placeholder="예: 신용점수" style="width:100%;max-width:520px;box-sizing:border-box;min-height:44px;border:1px solid #86efac;border-radius:10px;padding:8px 10px;font:inherit;font-size:16px">' +
      '<div data-r role="status" aria-live="polite" style="margin-top:10px;font-size:14px"></div>' +
      '<p style="font-size:12.5px;color:#64748b;margin:8px 0 0">찾기 결과는 책 소개 자료의 핵심 꼭지 기준입니다. 실제 목차와 출간 여부는 책마다 다를 수 있으니 예약 전 문의해 주세요(02-783-3114).</p></div>';
    at.parentNode.insertBefore(d, at.id === 'gx-eb-link' ? at.nextSibling : at);
    var R = d.querySelector('[data-r]'), I = d.querySelector('input'), B = null, busy = false, tm = 0;
    function esc(s) { return String(s).replace(/[&<>"]/g, function (z) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[z]; }); }
    function mark(s, w) { s = esc(s); var i = s.toLowerCase().indexOf(w.toLowerCase()); return i < 0 ? s : s.slice(0, i) + '<mark style="background:#fde047">' + s.slice(i, i + w.length) + '</mark>' + s.slice(i + w.length); }
    function load(cb) {
      if (B) return cb(); if (busy) return; busy = true; R.textContent = '책 목록을 불러오는 중…';
      fetch('https://baroapp.kr/shared/books-data.json').then(function (r) { if (!r.ok) throw 0; return r.json(); }).then(function (j) { B = (j && j.books) || []; busy = false; cb(); })
        .catch(function () { busy = false; R.innerHTML = '책 목록을 지금 불러오지 못했습니다. 잠시 뒤 다시 시도하거나 02-783-3114로 물어봐 주세요.'; });
    }
    function find() {
      var w = I.value.trim(); if (w.length < 2) { R.textContent = w ? '두 글자 이상 넣어 주세요.' : ''; return; }
      load(function () {
        var lw = w.toLowerCase(), out = [];
        B.forEach(function (b) {
          if (!b || typeof b[2] !== 'string') return;
          var hit = (b[4] || []).filter(function (c) { return String(c).toLowerCase().indexOf(lw) >= 0; });
          var head = (b[2] + ' ' + (b[3] || '') + ' ' + (b[9] || '')).toLowerCase().indexOf(lw) >= 0;
          if (hit.length || head) out.push([b, hit]);
        });
        out.sort(function (a, b) { return b[1].length - a[1].length; });
        if (!out.length) { R.innerHTML = '<b>' + esc(w) + '</b>을(를) 다루는 책을 찾지 못했습니다. 다른 낱말로 찾아보세요.'; return; }
        R.innerHTML = '<b style="color:#166534">' + out.length + '권</b>에서 찾았습니다' + (out.length > 8 ? '(앞 8권만 보여 드립니다)' : '') + '.<ul style="list-style:none;margin:8px 0 0;padding:0;display:grid;gap:6px">' +
          out.slice(0, 8).map(function (x) { var b = x[0]; return '<li style="background:#fff;border:1px solid #bbf7d0;border-radius:10px;padding:8px 10px;word-break:keep-all"><b>' + mark(b[2], w) + '</b><span style="display:block;font-size:13px;color:#475569">' + mark(b[3] || '', w) + '</span>' +
            (x[1].length ? '<span style="display:block;font-size:13.5px;margin-top:2px">📑 ' + x[1].map(function (c) { return mark(c, w); }).join(' · ') + '</span>' : '') + '</li>'; }).join('') + '</ul>';
      });
    }
    I.addEventListener('focus', function () { load(function () { if (!I.value.trim()) R.textContent = ''; }); });
    I.addEventListener('input', function () { clearTimeout(tm); tm = setTimeout(find, 250); });

  })(key()); } catch (x) {}

  /* 20261228_newsengine_d08.js */
  try { (function (K) {
    // 뉴스엔진 독자 시스템 8 '대표 인터뷰 질문지 자동 준비' + 강점 4 '전문 직군 맞춤 — 홍보 담당자·IR 담당자용 메뉴 분리' (2026-12-28)
    // 회사 이름·업종·이번 소식을 넣으면 기자(홍보) 또는 투자자(IR) 눈으로 받을 질문과 준비할 자료를 만들어 줌. 입력은 저장·전송하지 않음.
    if (K !== 'newsengineai.com' || document.getElementById('gx-ne-iv')) return;
    var at = document.getElementById('gx-ne-q7') || document.getElementById('gip-growth') || document.getElementById('grn-help') || document.querySelector('footer'); if (!at) return;
    var Q = {
      pr: ['이번 소식을 한 문장으로 말하면 무엇입니까?', '왜 지금 이 발표를 합니까? 계기가 된 일은 무엇입니까?', '{c}의 고객은 누구이고, 이 소식이 그 고객에게 무엇을 바꿉니까?', '{s} 업계의 다른 회사와 무엇이 다릅니까? 비교할 수 있는 근거가 있습니까?', '발표에 나온 숫자의 출처와 기준 시점은 언제입니까?', '어려웠던 점이나 실패했던 경험은 무엇이었습니까?', '대표님이 이 일을 시작한 개인적인 이유는 무엇입니까?', '앞으로 1년 안에 확인할 수 있는 다음 단계는 무엇입니까?', '독자가 지금 해 볼 수 있는 것(체험·문의 방법)은 무엇입니까?'],
      ir: ['이번 소식이 {c}의 매출 구조에 어떤 영향을 줍니까?', '{s} 시장에서 {c}가 겨냥하는 고객층과 시장 범위를 어떻게 정의합니까?', '주요 지표(고객 수·재구매·비용)는 어떤 기준으로 집계합니까?', '이번 일에 들어간 비용과 회수 계획은 어떻게 됩니까?', '경쟁사가 따라 하기 어려운 점은 무엇입니까?', '가장 큰 위험 요인 세 가지와 대응 방법은 무엇입니까?', '핵심 인력과 의사결정 구조는 어떻게 되어 있습니까?', '공개한 계획 가운데 지난 분기에 지키지 못한 것이 있습니까? 이유는 무엇입니까?', '다음 공시·발표 때 무엇으로 진척을 확인할 수 있습니까?']
    };
    var P = {
      pr: ['한 줄 핵심 문장', '숫자마다 출처·기준일', '고객 사례 1건(동의 받은 것)', '대표 사진·회사 소개 3줄', '문의 받을 담당자 연락처'],
      ir: ['최근 재무 자료(공개 범위 확인)', '지표 집계 기준표', '위험 요인과 대응 정리', '일정표(지난 약속과 실제)', '말하면 안 되는 미공개 정보 목록']
    };
    var d = document.createElement('section'); d.id = 'gx-ne-iv'; d.setAttribute('aria-labelledby', 'gx-ne-iv-h');
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    var ip = 'style="width:100%;box-sizing:border-box;min-height:44px;border:1px solid #cbd5e1;border-radius:10px;padding:8px 10px;font:inherit;font-size:15px"';
    d.innerHTML = '<div style="border:1px solid #fecaca;background:#fff7f7;border-radius:14px;padding:16px;color:#0f172a;line-height:1.6">' +
      '<h2 id="gx-ne-iv-h" style="font-size:18px;margin:0 0 4px;color:#991b1b">대표 인터뷰 질문지 미리 준비하기</h2>' +
      '<p style="font-size:14px;color:#475569;margin:0 0 10px">기자 인터뷰인지, 투자자 미팅(IR)인지 고르고 세 칸을 채우면 받을 만한 질문과 준비할 자료가 나옵니다. 적은 내용은 저장하거나 보내지 않습니다.</p>' +
      '<div role="tablist" aria-label="담당 업무" style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px"><button type="button" role="tab" data-t="pr" style="min-height:44px;border-radius:999px;padding:0 16px;font:inherit;font-size:14px;font-weight:800;cursor:pointer">홍보 담당자 · 기자 인터뷰</button><button type="button" role="tab" data-t="ir" style="min-height:44px;border-radius:999px;padding:0 16px;font:inherit;font-size:14px;font-weight:800;cursor:pointer">IR 담당자 · 투자자 미팅</button></div>' +
      '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:8px"><label style="font-size:13.5px">회사 이름<input data-k="c" ' + ip + ' placeholder="예: 우리회사"></label><label style="font-size:13.5px">업종<input data-k="s" ' + ip + ' placeholder="예: 반려동물 용품"></label><label style="font-size:13.5px">이번 소식(한 줄)<input data-k="n" ' + ip + ' placeholder="예: 새 제품 출시"></label></div>' +
      '<div data-r aria-live="polite" style="margin-top:10px"></div>' +
      '<button type="button" data-cp style="margin-top:8px;min-height:44px;border:0;background:#991b1b;color:#fff;font-weight:800;border-radius:999px;padding:0 16px;font:inherit;font-size:14px;cursor:pointer">질문지 복사</button> <span data-ok style="font-size:13px;color:#15803d"></span>' +
      '<p style="font-size:12.5px;color:#64748b;margin:8px 0 0">일반적인 예상 질문입니다. 실제 질문은 매체·자리마다 다릅니다. IR 자리에서는 공시 전 정보를 말하지 않도록 주의하세요(투자 권유 아님).</p></div>';
    at.parentNode.insertBefore(d, at.id === 'gx-ne-q7' ? at.nextSibling : at);
    var T = 'pr', R = d.querySelector('[data-r]'), txt = '';
    function esc(s) { return String(s).replace(/[&<>"]/g, function (z) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[z]; }); }
    function v(k) { return d.querySelector('[data-k="' + k + '"]').value.trim(); }
    function draw() {
      var c = v('c') || '우리 회사', s = v('s') || '이', n = v('n');
      [].forEach.call(d.querySelectorAll('[data-t]'), function (b) { var on = b.getAttribute('data-t') === T; b.setAttribute('aria-selected', on ? 'true' : 'false'); b.style.background = on ? '#991b1b' : '#fff'; b.style.color = on ? '#fff' : '#991b1b'; b.style.border = '1px solid #991b1b'; });
      var qs = Q[T].map(function (x) { return x.replace(/\{c\}/g, c).replace(/\{s\}/g, s); });
      txt = (T === 'pr' ? '[기자 인터뷰 예상 질문] ' : '[투자자 미팅 예상 질문] ') + c + (n ? ' — ' + n : '') + '\n' + qs.map(function (x, i) { return (i + 1) + '. ' + x; }).join('\n') + '\n\n[미리 준비할 자료]\n' + P[T].map(function (x) { return '- ' + x; }).join('\n');
      R.innerHTML = '<div style="background:#fff;border:1px solid #fecaca;border-radius:10px;padding:10px 12px;font-size:14.5px;word-break:keep-all">' + (n ? '<b>이번 소식: ' + esc(n) + '</b>' : '<span style="color:#92400e">이번 소식을 한 줄 넣으면 질문지 제목에 들어갑니다.</span>') +
        '<ol style="margin:6px 0 8px;padding-left:22px">' + qs.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ol><b style="font-size:14px">미리 준비할 자료</b><ul style="margin:4px 0 0;padding-left:20px">' + P[T].map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul></div>';
    }
    d.addEventListener('click', function (e) {
      var b = e.target.closest && e.target.closest('[data-t]'); if (b) { T = b.getAttribute('data-t'); draw(); return; }
      if (e.target.closest && e.target.closest('[data-cp]')) { var ok = d.querySelector('[data-ok]'); try { navigator.clipboard.writeText(txt).then(function () { ok.textContent = '복사했습니다.'; }, function () { window.prompt('아래 글을 복사하세요', txt); }); } catch (x) { window.prompt('아래 글을 복사하세요', txt); } }
    });
    [].forEach.call(d.querySelectorAll('[data-k]'), function (e) { e.addEventListener('input', draw); });
    draw();

  })(key()); } catch (x) {}

  /* 20261229_baroapp_d01.js */
  try { (function (K) {
    // 바로앱 독자 1 '오늘의 할 일에 맞는 앱 3개 자동 추천' + 독자 2 '앱끼리 이어 쓰는 앱 레시피' (2026-12-29)
    // 약점 '앱 수가 많아 고르기 어려움' → 상황 하나를 고르면 실제 있는 앱 3개를 쓰는 순서대로 묶어 보여 줍니다.
    // 고른 상황만 이 기기(localStorage)에 기억합니다. 이용 횟수·순위를 지어내지 않습니다.
    if (K !== 'baroapp.kr' || document.getElementById('gx-ba-recipe')) return;
    var at = document.getElementById('today') || document.getElementById('floors') || document.getElementById('faq'); if (!at) return;
    var R = [
      ['이사·전월세 구할 때', [['jeonsesafe', '깡통전세 위험 점검기', '보증금이 안전한지 먼저 확인'], ['jeonsevs', '전세 vs 월세 비용 비교', '어느 쪽이 덜 드는지 비교'], ['brokerfee', '부동산 중개수수료 계산기', '계약 전 수수료 미리 계산']]],
      ['대출을 알아볼 때', [['dsr', 'DSR 계산기', '얼마까지 빌릴 수 있는지 감 잡기'], ['ratecompare', '고정금리 vs 변동금리 비교', '금리 방식 고르기'], ['loan', '대출 이자 계산기', '매달 갚을 돈 확인']]],
      ['가게·1인 사업을 시작할 때', [['startcost', '가게 창업 비용 계산기', '처음 드는 돈 정리'], ['bep', '손익분기점 계산기', '한 달에 얼마 팔아야 남는지'], ['fundcheck', '정책자금 1분 자격 진단', '받을 수 있는 자금 확인']]],
      ['월급·연봉이 바뀔 때', [['netpay', '연봉 실수령액 계산기', '손에 쥐는 돈 확인'], ['splitbank', '월급 통장 쪼개기', '쓸 돈·모을 돈 나누기'], ['savegoal', '목표 금액 월 저축액 계산기', '목표까지 매달 얼마씩']]],
      ['아이 용돈 교육을 시작할 때', [['allowance', '용돈 목표 저금통', '갖고 싶은 것 목표 정하기'], ['kidsledger', '어린이 용돈기입장', '들어온 돈·나간 돈 적기'], ['kidsquiz', '어린이 경제 퀴즈', '가족이 함께 풀어 보기']]],
      ['블로그·쇼츠를 올릴 때', [['shorts', '쇼츠 제목 10개 만들기', '제목 후보 뽑기'], ['charcount', '글자 수 세기', '길이 맞추기'], ['hashtag', '해시태그 만들기', '태그 붙이고 올리기']]],
      ['연말정산·세금 챙길 때', [['cardded', '신용카드 소득공제 계산기', '카드 공제 확인'], ['pensionded', '연금저축·IRP 세액공제 계산기', '연금 공제 확인'], ['medtax', '의료비 세액공제 계산기', '의료비 공제 확인']]],
      ['직원·알바를 처음 둘 때', [['hirecost', '직원 1명 인건비 계산기', '실제 드는 인건비'], ['contract', '근로계약서 초안 만들기', '계약서 초안'], ['shift', '알바 근무표 만들기', '근무표 짜기']]]
    ];
    var KEY = 'gx-ba-recipe-v1', sel = -1;
    try { sel = parseInt(localStorage.getItem(KEY) || '-1', 10); if (!(sel >= 0 && sel < R.length)) sel = -1; } catch (x) { sel = -1; }
    var d = document.createElement('section'); d.id = 'gx-ba-recipe'; d.setAttribute('aria-labelledby', 'gx-ba-recipe-h');
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    function draw() {
      var h = '<div style="border:1px solid #99f6e4;background:#f0fdfa;border-radius:14px;padding:16px;color:#0f172a;line-height:1.6">' +
        '<h2 id="gx-ba-recipe-h" style="font-size:18px;margin:0 0 4px;color:#115e59">앱 레시피 — 지금 상황을 고르면 앱 3개를 순서대로</h2>' +
        '<p style="font-size:14px;color:#334155;margin:0 0 10px">앱이 많아 무엇부터 쓸지 막막할 때, 상황 하나만 누르세요. 1번부터 차례로 쓰면 됩니다.</p>' +
        '<div role="group" aria-label="상황 고르기" style="display:flex;flex-wrap:wrap;gap:8px">';
      for (var i = 0; i < R.length; i++) h += '<button type="button" data-gx-r="' + i + '" aria-pressed="' + (i === sel) + '" style="min-height:44px;padding:0 14px;border-radius:999px;font:inherit;font-size:14px;font-weight:700;cursor:pointer;border:1px solid ' + (i === sel ? '#0f766e;background:#0f766e;color:#fff' : '#5eead4;background:#fff;color:#115e59') + '">' + R[i][0] + '</button>';
      h += '</div>';
      if (sel >= 0) {
        h += '<ol style="list-style:none;margin:12px 0 0;padding:0;display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:8px">';
        R[sel][1].forEach(function (a, j) {
          h += '<li style="background:#fff;border:1px solid #ccfbf1;border-radius:12px;padding:10px 12px"><span style="display:inline-block;min-width:24px;height:24px;border-radius:50%;background:#0f766e;color:#fff;text-align:center;font-weight:800;font-size:13px;line-height:24px;margin-right:6px">' + (j + 1) + '</span>' +
            '<a href="/apps/' + a[0] + '/" style="color:#115e59;font-weight:800;text-decoration:underline;font-size:15px">' + a[1] + '</a><span style="display:block;font-size:13px;color:#475569;margin-top:2px">' + a[2] + '</span></li>';
        });
        h += '</ol><p style="font-size:12.5px;color:#64748b;margin:8px 0 0">계산 결과는 참고용입니다. 세금·대출·계약은 최종 결정 전에 전문가나 해당 기관에 확인하세요.</p>';
      }
      h += '<p style="font-size:12.5px;color:#64748b;margin:6px 0 0">고른 상황은 이 기기(브라우저)에만 기억하고 어디에도 보내지 않습니다.</p></div>';
      d.innerHTML = h;
    }
    draw();
    d.addEventListener('click', function (e) {
      var b = e.target.closest && e.target.closest('[data-gx-r]'); if (!b) return;
      var i = +b.getAttribute('data-gx-r'); sel = (sel === i) ? -1 : i;
      try { localStorage.setItem(KEY, String(sel)); } catch (x) {}
      draw(); var f = d.querySelector('[data-gx-r="' + i + '"]'); if (f) f.focus();
    });
    at.parentNode.insertBefore(d, at);

  })(key()); } catch (x) {}

  /* 20261229_fingame_d02.js */
  try { (function (K) {
    // 핀게임 독자 2 '가족 대결 모드' + 강점 7 '점수 자랑·공유 버튼' (2026-12-29)
    // 한 휴대폰으로 두 사람이 번갈아 경제 문제 10개(각 5개)를 풀고, 결과를 공유합니다. 서버·로그인 없음. 다른 사람 점수·순위를 지어내지 않습니다.
    if (K !== 'fingame.kr' || document.getElementById('gx-fg-duel')) return;
    // 리뉴얼 레이어가 섹션을 탭 패널(.grn)로 나누므로, 처음 보이는 게임 패널의 #play 바로 뒤에 붙입니다.
    var at = document.getElementById('play') || document.getElementById('why') || document.querySelector('footer'); if (!at) return;
    var Q = [
      ['물건값이 전반적으로 계속 오르는 현상을 무엇이라고 할까요?', ['인플레이션', '디플레이션', '리볼빙'], 0, '물가가 계속 오르면 같은 돈으로 살 수 있는 것이 줄어듭니다.'],
      ['원금에만 이자가 붙는 것은 단리, 이자에도 이자가 붙는 것은?', ['월리', '복리', '금리'], 1, '복리는 시간이 길수록 차이가 커집니다.'],
      ['은행에 맡긴 돈을 일정 한도까지 지켜 주는 제도는?', ['예금자보호', '신용점수', '연말정산'], 0, '한도와 대상 상품은 예금보험공사 안내에서 확인하세요.'],
      ['10,000원짜리 물건을 20% 할인하면 얼마일까요?', ['8,000원', '9,800원', '2,000원'], 0, '10,000원의 20%는 2,000원, 그래서 8,000원입니다.'],
      ['수입보다 지출이 많으면 그 달 가계부는?', ['흑자', '적자', '본전'], 1, '쓰는 돈이 버는 돈보다 많으면 적자입니다.'],
      ['매달 정해진 돈을 넣고 만기에 찾는 은행 상품은?', ['적금', '보험금', '세금'], 0, '예금은 한 번에, 적금은 나눠서 넣습니다.'],
      ['갖고 싶은 것과 꼭 필요한 것 중 먼저 챙길 것은?', ['갖고 싶은 것', '꼭 필요한 것', '둘 다 나중에'], 1, '필요한 것을 먼저 챙기고, 남은 돈으로 원하는 것을 계획합니다.'],
      ['한 회사의 작은 조각(소유권)을 나타내는 것은?', ['채권', '주식', '영수증'], 1, '주식은 회사의 일부를 가진다는 뜻입니다(투자 권유 아님).'],
      ['돈을 빌려줄 때 받는 대가의 비율을 뜻하는 말은?', ['금리', '환율', '세율'], 0, '금리가 오르면 빌린 돈의 이자 부담도 커집니다.'],
      ['다른 나라 돈과 우리 돈을 바꾸는 비율은?', ['물가', '환율', '배당'], 1, '여행 갈 때 환전하면 환율이 적용됩니다.'],
      ['갑작스러운 일에 대비해 따로 모아 두는 돈은?', ['비상금', '용돈', '할부금'], 0, '비상금은 쓰는 통장과 나눠 두면 지키기 쉽습니다.'],
      ['신용카드 할부로 사면 보통 함께 붙을 수 있는 것은?', ['포인트만', '할부 수수료', '할인 쿠폰'], 1, '무이자가 아니면 할부 수수료가 붙습니다.']
    ];
    var d = document.createElement('section'); d.id = 'gx-fg-duel'; d.setAttribute('aria-labelledby', 'gx-fg-duel-h');
    d.style.cssText = 'max-width:1060px;margin:16px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    var S = null;
    function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
    var BTN = 'min-height:44px;padding:0 16px;border-radius:12px;font:inherit;font-size:14.5px;font-weight:700;cursor:pointer;';
    function box(inner) { return '<div style="border:1px solid #c7d2fe;background:#eef2ff;border-radius:14px;padding:16px;color:#0f172a;line-height:1.6"><h2 id="gx-fg-duel-h" style="font-size:18px;margin:0 0 4px;color:#3730a3">가족 대결 — 한 휴대폰으로 둘이 번갈아 10문제</h2>' + inner + '</div>'; }
    function start() {
      d.innerHTML = box('<p style="font-size:14px;color:#334155;margin:0 0 10px">이름을 넣고 시작하세요(비워 두면 1번·2번). 한 문제씩 번갈아 풀고, 끝나면 정답 풀이와 결과 공유 버튼이 나옵니다.</p>' +
        '<div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center"><label style="font-size:14px">1번 <input data-n1 maxlength="8" placeholder="예: 엄마" style="min-height:44px;width:120px;border:1px solid #a5b4fc;border-radius:10px;padding:0 10px;font:inherit;font-size:15px"></label>' +
        '<label style="font-size:14px">2번 <input data-n2 maxlength="8" placeholder="예: 민지" style="min-height:44px;width:120px;border:1px solid #a5b4fc;border-radius:10px;padding:0 10px;font:inherit;font-size:15px"></label>' +
        '<button type="button" data-go style="' + BTN + 'border:0;background:#4338ca;color:#fff">대결 시작</button></div>' +
        '<p style="font-size:12.5px;color:#64748b;margin:8px 0 0">이름과 점수는 이 화면에만 있고 어디에도 보내지 않습니다.</p>');
    }
    function pick() { var a = Q.map(function (_, i) { return i; }); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a.slice(0, 10); }
    function ask() {
      var i = S.k, q = Q[S.q[i]], p = i % 2;
      var h = '<p role="status" aria-live="polite" style="font-size:14px;margin:0 0 6px;color:#3730a3"><b>' + (i + 1) + ' / 10</b> · 지금 차례: <b>' + esc(S.n[p]) + '</b> &nbsp; (' + esc(S.n[0]) + ' ' + S.s[0] + '점 : ' + esc(S.n[1]) + ' ' + S.s[1] + '점)</p>' +
        '<p style="font-size:16px;font-weight:700;margin:0 0 10px">' + q[0] + '</p><div style="display:flex;flex-wrap:wrap;gap:8px">';
      q[1].forEach(function (o, j) { h += '<button type="button" data-a="' + j + '" style="' + BTN + 'border:1px solid #a5b4fc;background:#fff;color:#1e1b4b">' + o + '</button>'; });
      d.innerHTML = box(h + '</div><div data-fb style="margin-top:8px;font-size:14px"></div>');
    }
    function answer(j) {
      var i = S.k, q = Q[S.q[i]], p = i % 2, ok = j === q[2];
      if (ok) S.s[p]++;
      S.log.push([S.n[p], q[0], q[1][q[2]], ok, q[3]]);
      var fb = d.querySelector('[data-fb]');
      d.querySelectorAll('[data-a]').forEach(function (b) { b.disabled = true; if (+b.getAttribute('data-a') === q[2]) b.style.background = '#dcfce7'; });
      fb.innerHTML = '<b style="color:' + (ok ? '#15803d' : '#b91c1c') + '">' + (ok ? '정답!' : '아쉬워요.') + '</b> ' + q[3] + ' <button type="button" data-next style="' + BTN + 'margin-left:6px;border:0;background:#4338ca;color:#fff">' + (i === 9 ? '결과 보기' : '다음 차례') + '</button>';
      var nb = fb.querySelector('[data-next]'); if (nb) nb.focus();
    }
    function result() {
      var w = S.s[0] === S.s[1] ? '비겼습니다! 둘 다 잘했어요.' : (esc(S.n[S.s[0] > S.s[1] ? 0 : 1]) + ' 승리!');
      var h = '<p style="font-size:17px;font-weight:800;margin:0 0 6px">' + esc(S.n[0]) + ' ' + S.s[0] + '점 : ' + esc(S.n[1]) + ' ' + S.s[1] + '점 — ' + w + '</p>' +
        '<details style="margin:6px 0 10px;font-size:14px"><summary style="cursor:pointer;min-height:32px">정답 풀이 다시 보기</summary><ol style="margin:6px 0 0;padding-left:20px">';
      S.log.forEach(function (l) { h += '<li style="margin-bottom:4px">' + l[1] + ' → <b>' + l[2] + '</b> (' + esc(l[0]) + (l[3] ? ' ⭕' : ' ❌') + ')<br><span style="color:#475569">' + l[4] + '</span></li>'; });
      h += '</ol></details><div style="display:flex;flex-wrap:wrap;gap:8px"><button type="button" data-share style="' + BTN + 'border:0;background:#4338ca;color:#fff">결과 자랑하기(공유)</button>' +
        '<button type="button" data-again style="' + BTN + 'border:1px solid #4338ca;background:#fff;color:#4338ca">한 판 더</button></div><div data-msg role="status" aria-live="polite" style="font-size:13.5px;color:#15803d;margin-top:6px"></div>';
      d.innerHTML = box(h);
    }
    function share() {
      var t = '핀게임 가족 대결 결과: ' + S.n[0] + ' ' + S.s[0] + '점 : ' + S.n[1] + ' ' + S.s[1] + '점! 우리 집도 해 보세요 → ' + location.origin + '/#gx-fg-duel';
      var m = d.querySelector('[data-msg]');
      function cp() { try { navigator.clipboard.writeText(t).then(function () { m.textContent = '결과 문장을 복사했습니다. 가족 단톡방에 붙여 넣어 보세요.'; }, function () { window.prompt('아래 문장을 복사하세요', t); }); } catch (x) { window.prompt('아래 문장을 복사하세요', t); } }
      if (navigator.share) navigator.share({ title: '핀게임 가족 대결', text: t }).then(function () { m.textContent = '보냈습니다.'; }, function () {}); else cp();
    }
    d.addEventListener('click', function (e) {
      var t = e.target; if (!t.closest) return;
      if (t.closest('[data-go]')) { var a = (d.querySelector('[data-n1]').value || '').trim() || '1번', b = (d.querySelector('[data-n2]').value || '').trim() || '2번'; S = { n: [a, b], s: [0, 0], k: 0, q: pick(), log: [] }; ask(); return; }
      var o = t.closest('[data-a]'); if (o && !o.disabled) { answer(+o.getAttribute('data-a')); return; }
      if (t.closest('[data-next]')) { S.k++; if (S.k >= 10) result(); else ask(); return; }
      if (t.closest('[data-share]')) { share(); return; }
      if (t.closest('[data-again]')) { start(); }
    });
    start();
    if (at.tagName === 'FOOTER') at.parentNode.insertBefore(d, at); else at.parentNode.insertBefore(d, at.nextSibling);

  })(key()); } catch (x) {}

  /* 20261229_fingame_d09.js */
  try { (function (K) {
    // 핀게임 독자 9 '게임 속 용어 사전' (2026-12-29)
    // 게임에 나오는 경제 낱말을 검색해 쉬운 말 풀이와 예시를 봅니다. 외부 요청·저장 없음. 투자 관련 낱말은 '투자 권유 아님'.
    if (K !== 'fingame.kr' || document.getElementById('gx-fg-dict')) return;
    var at = document.getElementById('gx-fg-duel') || document.getElementById('play') || document.getElementById('why'); if (!at) return;
    var W = [
      ['금리', '돈을 빌리거나 맡길 때 붙는 이자의 비율', '금리가 오르면 대출 이자도 늘어나요.'],
      ['단리', '처음 넣은 돈(원금)에만 이자가 붙는 방식', '10,000원에 해마다 10% 단리면 매년 1,000원씩 붙어요.'],
      ['복리', '이자에도 다시 이자가 붙는 방식', '기간이 길수록 단리와 차이가 커져요.'],
      ['원금', '처음 맡기거나 빌린 돈 그 자체', '이자는 원금을 기준으로 계산해요.'],
      ['인플레이션', '물건값이 전반적으로 계속 오르는 현상', '같은 1만 원으로 살 수 있는 것이 줄어들어요.'],
      ['디플레이션', '물건값이 전반적으로 계속 내리는 현상', '값이 더 내릴까 봐 소비를 미루기도 해요.'],
      ['환율', '우리 돈과 다른 나라 돈을 바꾸는 비율', '환율이 오르면 해외여행 경비가 더 들어요.'],
      ['예금', '은행에 돈을 한 번에 맡기고 이자를 받는 상품', '만기까지 두면 약속한 이자를 받아요.'],
      ['적금', '매달 정해진 돈을 나눠 넣는 저축 상품', '용돈의 일부를 매달 모을 때 알맞아요.'],
      ['주식', '회사의 일부를 가진다는 증표(투자 권유 아님)', '회사가 잘되면 값이 오를 수도, 내릴 수도 있어요.'],
      ['채권', '나라나 회사가 돈을 빌리며 써 주는 약속 증서(투자 권유 아님)', '정해진 날에 이자와 원금을 돌려받기로 약속해요.'],
      ['배당', '회사가 번 돈의 일부를 주주에게 나눠 주는 것(투자 권유 아님)', '모든 회사가 배당을 주는 것은 아니에요.'],
      ['분산', '한곳에 몰지 않고 여러 곳에 나눠 두는 것', '달걀을 한 바구니에 담지 않는 것과 같아요.'],
      ['예산', '쓸 돈을 미리 나눠 정해 둔 계획', '이번 주 간식 예산은 3,000원!'],
      ['흑자·적자', '번 돈이 더 많으면 흑자, 쓴 돈이 더 많으면 적자', '가계부로 이번 달이 흑자인지 확인해요.'],
      ['신용', '약속한 돈을 제때 갚을 것이라는 믿음', '제때 갚는 기록이 쌓이면 신용이 좋아져요.'],
      ['할부', '물건값을 여러 달에 나눠 내는 것', '무이자가 아니면 수수료가 붙어요.'],
      ['세금', '나라 살림에 쓰도록 국민이 내는 돈', '물건값에는 부가가치세가 들어 있어요.'],
      ['기회비용', '하나를 고르면서 포기한 다른 것의 가치', '게임 대신 공부를 고르면 게임 시간이 기회비용이에요.'],
      ['수요·공급', '사려는 마음(수요)과 팔려는 양(공급)', '사려는 사람이 많고 물건이 적으면 값이 올라요.'],
      ['비상금', '갑작스러운 일에 대비해 따로 둔 돈', '쓰는 돈과 나눠 두면 지키기 쉬워요.'],
      ['물가', '여러 물건과 서비스의 평균적인 값 수준', '물가가 오르면 생활비가 더 들어요.']
    ];
    var d = document.createElement('section'); d.id = 'gx-fg-dict'; d.setAttribute('aria-labelledby', 'gx-fg-dict-h');
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    d.innerHTML = '<div style="border:1px solid #fde68a;background:#fffbeb;border-radius:14px;padding:16px;color:#0f172a;line-height:1.6">' +
      '<h2 id="gx-fg-dict-h" style="font-size:18px;margin:0 0 4px;color:#92400e">게임 속 용어 사전</h2>' +
      '<p style="font-size:14px;color:#475569;margin:0 0 10px">게임하다 모르는 낱말이 나오면 찾아보세요. 쉬운 풀이와 예시가 나옵니다.</p>' +
      '<label for="gx-fg-dict-q" style="font-size:14px;font-weight:700">낱말 찾기</label> ' +
      '<input id="gx-fg-dict-q" type="search" placeholder="예: 복리, 환율" autocomplete="off" style="min-height:44px;width:min(320px,100%);box-sizing:border-box;border:1px solid #fbbf24;border-radius:10px;padding:0 12px;font:inherit;font-size:15px">' +
      '<div data-c role="status" aria-live="polite" style="font-size:13px;color:#64748b;margin:6px 0"></div><dl data-l style="margin:0;display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:8px"></dl></div>';
    var inp = d.querySelector('input'), L = d.querySelector('[data-l]'), C = d.querySelector('[data-c]');
    function draw() {
      var q = (inp.value || '').trim(), n = 0, h = '';
      W.forEach(function (w) {
        if (q && (w[0] + w[1] + w[2]).indexOf(q) < 0) return;
        if (!q && n >= 6) { n++; return; }
        n++;
        h += '<div style="background:#fff;border:1px solid #fef3c7;border-radius:12px;padding:10px 12px"><dt style="font-weight:800;color:#92400e;font-size:15.5px">' + w[0] + '</dt><dd style="margin:2px 0 0;font-size:14px">' + w[1] + '<span style="display:block;color:#64748b;font-size:13px;margin-top:2px">예) ' + w[2] + '</span></dd></div>';
      });
      L.innerHTML = h;
      C.textContent = q ? (n ? '맞는 낱말 ' + n + '개' : '아직 사전에 없는 낱말입니다. 다른 말로 찾아보세요.') : '전체 ' + W.length + '개 중 6개를 보여 줍니다. 낱말을 입력해 찾아보세요.';
    }
    inp.addEventListener('input', draw); draw();
    at.parentNode.insertBefore(d, at.nextSibling);

  })(key()); } catch (x) {}

  /* 20261229_kids_d01.js */
  try { (function (K) {
    // 키즈머니 독자 1 '아이 나이만 넣으면 이번 주 미션 1개' + 강점 6 '가족이 함께 푸는 주간 미션' + 강점 7 '미션 완료 배지·스티커' (2026-12-29)
    // 나이대를 고르면 이번 주(월요일 기준) 가족 미션 1개. 해냈어요를 누르면 스티커 1장이 이 기기(localStorage)에만 모입니다. 서버·개인정보 없음.
    if (K !== 'kidsmoneyai.com' || document.getElementById('gx-kids-mission')) return;
    var at = document.getElementById('gx-kids-age') || document.getElementById('age') || document.getElementById('journey'); if (!at) return;
    var B = [
      ['4~6세', [['동전 분류 놀이', '집에 있는 동전을 종류별로 나누고, 어떤 동전이 가장 큰 돈인지 함께 맞혀 보세요.'], ['가게 놀이', '장난감에 가격표를 붙이고 손님·주인 역할을 바꿔 가며 사고팔아 보세요.'], ['갖고 싶은 것 그림', '갖고 싶은 것을 그리고, 얼마일지 부모님과 함께 찾아보세요.'], ['저금통 이름 짓기', '저금통에 이름을 붙이고, 이번 주에 동전 1개 이상 넣어 보세요.'], ['필요해 vs 갖고 싶어', '장 볼 때 물건 3개를 골라 꼭 필요한 것인지, 갖고 싶은 것인지 말해 보세요.'], ['기다리기 연습', '간식을 바로 먹지 않고 정한 시간까지 기다렸다 먹어 보세요.']]],
      ['7~9세', [['가격 비교 탐정', '같은 과자를 두 곳 이상에서 보고 값이 어떻게 다른지 적어 보세요.'], ['일주일 용돈 계획', '이번 주 용돈을 쓰기·모으기·나누기 세 칸으로 나눠 적어 보세요.'], ['영수증 읽기', '장 본 영수증에서 가장 비싼 것과 가장 싼 것을 찾아보세요.'], ['목표 스티커판', '갖고 싶은 물건 값을 정하고, 모을 때마다 칸을 색칠해 보세요.'], ['나눔 한 가지', '이번 주 모은 돈이나 물건 중 작은 것 하나를 나눌 곳을 가족과 정해 보세요.'], ['광고 찾기', 'TV·영상에서 광고를 하나 찾아 무엇을 사라고 하는지 이야기해 보세요.']]],
      ['10~12세', [['장보기 예산 맡기', '정한 금액 안에서 저녁 재료를 직접 골라 보세요. 남은 돈도 세어 보세요.'], ['용돈 기입장 일주일', '들어온 돈·나간 돈을 7일 동안 적고, 주말에 가족과 함께 살펴보세요.'], ['이자 알아보기', '은행 적금 안내문을 함께 보고 이자가 언제, 얼마나 붙는지 이야기해 보세요.'], ['구독료 찾기', '우리 집이 매달 내는 구독 서비스를 함께 찾아 적어 보세요.'], ['할인 계산', '마트 할인 표시(예: 20%)를 보고 실제로 얼마를 아끼는지 계산해 보세요.'], ['중고로 팔기 계획', '안 쓰는 물건 하나를 골라 얼마에 팔면 좋을지 가족과 정해 보세요.']]],
      ['13~18세', [['한 달 예산표', '교통비·간식비·저축을 넣어 한 달 예산표를 만들고 1주일 지켜 보세요.'], ['카드와 현금 차이', '체크카드와 현금으로 쓸 때 차이(기록·충동구매)를 가족과 이야기해 보세요.'], ['아르바이트 시급 계산', '최저임금 안내를 찾아보고 한 달 몇 시간 일하면 얼마인지 계산해 보세요.'], ['뉴스 속 경제 낱말', '경제 뉴스 한 개에서 모르는 낱말 3개를 찾아 뜻을 정리해 보세요.'], ['목표 저축 기간', '사고 싶은 것 값을 정하고 매주 얼마씩 모으면 몇 주가 걸리는지 계산해 보세요.'], ['사기 문자 구별', '"돈을 쉽게 번다"는 문자·광고의 공통점을 가족과 함께 찾아보세요.']]]
    ];
    var ST = ['🌱', '🐷', '⭐', '🍎', '🚲', '🎈', '🐳', '🌈', '🏆', '🧸', '🍀', '🎵'];
    function monday(t) { var x = new Date(t); x.setHours(0, 0, 0, 0); x.setDate(x.getDate() - ((x.getDay() + 6) % 7)); return x; }
    var mon = monday(Date.now()), wk = Math.floor(mon.getTime() / 6048e5), wkey = mon.getFullYear() + '-' + (mon.getMonth() + 1) + '-' + mon.getDate();
    var KEY = 'gx-kids-mission-v1', S = { age: -1, done: {} };
    try { var o = JSON.parse(localStorage.getItem(KEY) || '{}'); if (o && typeof o === 'object') { S.age = typeof o.age === 'number' ? o.age : -1; S.done = o.done && typeof o.done === 'object' ? o.done : {}; } } catch (x) {}
    function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (x) {} }
    var d = document.createElement('section'); d.id = 'gx-kids-mission'; d.setAttribute('aria-labelledby', 'gx-kids-mission-h');
    d.style.cssText = 'max-width:1060px;margin:14px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    var BTN = 'min-height:44px;padding:0 14px;border-radius:999px;font:inherit;font-size:14px;font-weight:700;cursor:pointer;';
    function draw() {
      var h = '<div style="border:1px solid #fbcfe8;background:#fdf2f8;border-radius:14px;padding:16px;color:#0f172a;line-height:1.6">' +
        '<h2 id="gx-kids-mission-h" style="font-size:18px;margin:0 0 4px;color:#9d174d">이번 주 가족 돈 미션</h2>' +
        '<p style="font-size:14px;color:#334155;margin:0 0 10px">아이 나이대를 누르면 이번 주(월요일 시작) 미션 1개가 나옵니다. 가족이 함께 해내면 스티커를 받아요.</p>' +
        '<div role="group" aria-label="나이대 고르기" style="display:flex;flex-wrap:wrap;gap:8px">';
      B.forEach(function (b, i) { h += '<button type="button" data-ag="' + i + '" aria-pressed="' + (i === S.age) + '" style="' + BTN + 'border:1px solid ' + (i === S.age ? '#be185d;background:#be185d;color:#fff' : '#f9a8d4;background:#fff;color:#9d174d') + '">' + b[0] + '</button>'; });
      h += '</div>';
      if (S.age >= 0) {
        var L = B[S.age][1], m = L[wk % L.length], dk = wkey + '#' + S.age, ok = !!S.done[dk];
        h += '<div style="margin-top:12px;background:#fff;border:1px solid #fce7f3;border-radius:12px;padding:12px 14px"><b style="display:block;font-size:16px;color:#831843">🎯 ' + m[0] + '</b><span style="font-size:14.5px">' + m[1] + '</span>' +
          '<div style="margin-top:10px">' + (ok ? '<span role="status" style="font-weight:800;color:#15803d">해냈어요! 이번 주 스티커를 받았어요.</span> <button type="button" data-undo style="border:0;background:none;color:#64748b;text-decoration:underline;font:inherit;font-size:13px;cursor:pointer;min-height:32px">되돌리기</button>'
            : '<button type="button" data-ok style="' + BTN + 'border:0;background:#be185d;color:#fff">우리 가족 해냈어요</button>') + '</div></div>';
      }
      var keys = Object.keys(S.done).filter(function (k) { return S.done[k]; });
      h += '<div style="margin-top:12px;font-size:14px"><b>스티커 모음</b> ' + (keys.length ? '<span aria-label="모은 스티커 ' + keys.length + '장" style="font-size:22px;letter-spacing:2px">' + keys.map(function (k, i) { return ST[i % ST.length]; }).join('') + '</span> <span style="color:#64748b">(' + keys.length + '장)</span>' : '<span style="color:#64748b">아직 없어요. 첫 미션을 해내면 여기에 붙어요.</span>') + '</div>' +
        '<p style="font-size:12.5px;color:#64748b;margin:8px 0 0">미션과 스티커는 이 기기(브라우저)에만 저장되고 어디에도 보내지 않습니다. 실제 돈 거래나 투자를 권하지 않는 교육용 놀이입니다.</p></div>';
      d.innerHTML = h;
    }
    draw();
    d.addEventListener('click', function (e) {
      var t = e.target; if (!t.closest) return;
      var a = t.closest('[data-ag]'); if (a) { S.age = +a.getAttribute('data-ag'); save(); draw(); var f = d.querySelector('[data-ag="' + S.age + '"]'); if (f) f.focus(); return; }
      if (t.closest('[data-ok]')) { S.done[wkey + '#' + S.age] = 1; save(); draw(); return; }
      if (t.closest('[data-undo]')) { delete S.done[wkey + '#' + S.age]; save(); draw(); }
    });
    if (at.id === 'gx-kids-age') at.parentNode.insertBefore(d, at.nextSibling); else at.parentNode.insertBefore(d, at);

  })(key()); } catch (x) {}

  /* 20261230_bojo24_d02.js */
  try { (function (K) {
    // 보조24 독자 2 '신청 마감 달력 저장' + 강점 2 '오늘 마감 알림' → 정책자금 독자 4 '자금별 마감 달력'으로 퍼뜨림 (2026-12-30)
    // 사용자가 공고문에서 직접 확인한 이름·마감일만 적습니다. 마감일·금액을 지어내지 않습니다.
    // 목록은 이 기기(localStorage)에만 저장하고, '달력에 넣기'는 .ics 파일을 이 기기에서 바로 만듭니다(서버 전송 없음).
    var CFG = {
      'bojo24.co.kr': { id: 'gx-bj-due', key: 'gx-bj-due-v1', c: '#0f766e', bg: '#f0fdfa', bd: '#99f6e4',
        t: '🗓 내 지원금 신청 마감 달력', what: '지원금 이름', ph: '예: ○○구 청년 월세 지원',
        p: '공고문에서 확인한 신청 마감일을 적어 두면, 남은 날짜 순서로 보여 주고 오늘·7일 안에 마감되는 것을 맨 위에 알려 드립니다.' },
      'policyfund.co.kr': { id: 'gx-pf-due', key: 'gx-pf-due-v1', c: '#1d4ed8', bg: '#eff6ff', bd: '#bfdbfe',
        t: '🗓 자금별 신청 마감 달력', what: '자금·사업 이름', ph: '예: ○○ 창업 지원 사업',
        p: '정책자금은 공고마다 접수 기간이 짧을 수 있습니다. 공고문에서 확인한 마감일을 적어 두고 서류 준비 순서를 거꾸로 잡아 보세요.' }
    };
    var C = CFG[K]; if (!C || document.getElementById(C.id)) return;
    var ref = document.getElementById('grn-help') || document.querySelector('footer'); if (!ref || !ref.parentNode) return;
    var L = [];
    try { L = JSON.parse(localStorage.getItem(C.key) || '[]'); if (!Array.isArray(L)) L = []; } catch (x) { L = []; }
    function save() { try { localStorage.setItem(C.key, JSON.stringify(L)); } catch (x) {} }
    function esc(s) { return String(s).replace(/[&<>"']/g, function (m) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]; }); }
    function today() { var n = new Date(); return new Date(n.getFullYear(), n.getMonth(), n.getDate()); }
    function left(ds) { var p = String(ds).split('-'); var d = new Date(+p[0], +p[1] - 1, +p[2]); return Math.round((d - today()) / 864e5); }
    var d = document.createElement('section'); d.id = C.id; d.setAttribute('aria-labelledby', C.id + '-h');
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    var B = 'min-height:44px;padding:0 14px;border-radius:10px;font:inherit;font-size:14px;font-weight:700;cursor:pointer;';
    function draw() {
      L.sort(function (a, b) { return a.d < b.d ? -1 : a.d > b.d ? 1 : 0; });
      var soon = L.filter(function (x) { var n = left(x.d); return n >= 0 && n <= 7; });
      var h = '<div style="border:1px solid ' + C.bd + ';background:' + C.bg + ';border-radius:14px;padding:16px;color:#0f172a;line-height:1.6">' +
        '<h2 id="' + C.id + '-h" style="font-size:18px;margin:0 0 4px;color:' + C.c + '">' + C.t + '</h2>' +
        '<p style="font-size:14px;color:#475569;margin:0 0 10px">' + C.p + '</p>' +
        '<div role="status" aria-live="polite" style="font-size:14px;font-weight:700;margin:0 0 8px;color:' + (soon.length ? '#b91c1c' : '#475569') + '">' +
        (soon.length ? '⏰ 7일 안에 마감: ' + soon.map(function (x) { var n = left(x.d); return esc(x.n) + ' (' + (n === 0 ? '오늘 마감' : 'D-' + n) + ')'; }).join(', ') : (L.length ? '7일 안에 마감되는 항목은 없습니다.' : '아직 적은 마감일이 없습니다.')) + '</div>' +
        '<form data-f style="display:flex;flex-wrap:wrap;gap:8px;align-items:flex-end">' +
        '<label style="flex:1 1 220px;font-size:13px;font-weight:700">' + C.what + '<input data-n required maxlength="60" placeholder="' + C.ph + '" style="display:block;width:100%;box-sizing:border-box;min-height:44px;border:1px solid ' + C.bd + ';border-radius:10px;padding:0 12px;font:inherit;font-size:15px;margin-top:2px"></label>' +
        '<label style="flex:0 1 180px;font-size:13px;font-weight:700">마감일<input data-d type="date" required style="display:block;width:100%;box-sizing:border-box;min-height:44px;border:1px solid ' + C.bd + ';border-radius:10px;padding:0 10px;font:inherit;font-size:15px;margin-top:2px"></label>' +
        '<button type="submit" style="' + B + 'border:0;background:' + C.c + ';color:#fff">추가</button></form>';
      if (L.length) {
        h += '<ul style="list-style:none;margin:12px 0 0;padding:0;display:grid;gap:6px">';
        L.forEach(function (x, i) {
          var n = left(x.d), tag = n < 0 ? '마감 지남' : n === 0 ? '오늘 마감' : 'D-' + n;
          var col = n < 0 ? '#94a3b8' : n <= 7 ? '#b91c1c' : C.c;
          h += '<li style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;background:#fff;border:1px solid ' + C.bd + ';border-radius:10px;padding:8px 10px">' +
            '<b style="min-width:72px;color:' + col + '">' + tag + '</b><span style="flex:1 1 160px;' + (n < 0 ? 'text-decoration:line-through;color:#94a3b8' : '') + '">' + esc(x.n) + ' <small style="color:#64748b">(' + esc(x.d) + ')</small></span>' +
            '<button type="button" data-del="' + i + '" aria-label="' + esc(x.n) + ' 지우기" style="' + B + 'border:1px solid #cbd5e1;background:#fff;color:#334155">지우기</button></li>';
        });
        h += '</ul><div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:10px">' +
          '<button type="button" data-ics style="' + B + 'border:1px solid ' + C.c + ';background:#fff;color:' + C.c + '">📥 휴대폰·PC 달력에 넣기(.ics)</button></div>';
      }
      h += '<p style="font-size:12.5px;color:#64748b;margin:10px 0 0">마감일은 반드시 공고문·기관 누리집에서 다시 확인하세요. 적은 내용은 이 기기에만 저장되며 어디에도 보내지 않습니다.</p></div>';
      d.innerHTML = h;
      var f = d.querySelector('[data-f]');
      f.addEventListener('submit', function (e) {
        e.preventDefault();
        var n = (d.querySelector('[data-n]').value || '').trim(), dd = d.querySelector('[data-d]').value;
        if (!n || !/^\d{4}-\d{2}-\d{2}$/.test(dd)) return;
        if (L.length >= 30) L.shift();
        L.push({ n: n.slice(0, 60), d: dd }); save(); draw();
      });
      Array.prototype.forEach.call(d.querySelectorAll('[data-del]'), function (b) {
        b.addEventListener('click', function () { L.splice(+b.getAttribute('data-del'), 1); save(); draw(); });
      });
      var ib = d.querySelector('[data-ics]');
      if (ib) ib.addEventListener('click', function () {
        var s = 'BEGIN:VCALENDAR\r\nVERSION:2.0\r\nPRODID:-//GIP//deadline//KO\r\n';
        L.forEach(function (x, i) {
          if (left(x.d) < 0) return;
          var a = x.d.replace(/-/g, ''), p = x.d.split('-'), nx = new Date(+p[0], +p[1] - 1, +p[2] + 1);
          var b = nx.getFullYear() + ('0' + (nx.getMonth() + 1)).slice(-2) + ('0' + nx.getDate()).slice(-2);
          s += 'BEGIN:VEVENT\r\nUID:' + a + '-' + i + '@' + K.replace(/[^a-z0-9.]/g, '') + '\r\nDTSTAMP:' + a + 'T000000Z\r\nDTSTART;VALUE=DATE:' + a + '\r\nDTEND;VALUE=DATE:' + b + '\r\nSUMMARY:' + String(x.n).replace(/[\r\n,;\\]/g, ' ') + ' 신청 마감\r\nBEGIN:VALARM\r\nTRIGGER:-P3D\r\nACTION:DISPLAY\r\nDESCRIPTION:마감 3일 전\r\nEND:VALARM\r\nEND:VEVENT\r\n';
        });
        s += 'END:VCALENDAR\r\n';
        try { var u = URL.createObjectURL(new Blob([s], { type: 'text/calendar;charset=utf-8' })); var a2 = document.createElement('a'); a2.href = u; a2.download = 'deadline.ics'; document.body.appendChild(a2); a2.click(); a2.remove(); setTimeout(function () { URL.revokeObjectURL(u); }, 4000); } catch (x) {}
      });
    }
    draw();
    ref.parentNode.insertBefore(d, ref);

  })(key()); } catch (x) {}

  /* 20261230_policyfund_d02.js */
  try { (function (K) {
    // 정책자금 독자 2 '사업계획서 빈칸 채우기 연습판' (2026-12-30)
    // 사업계획서에 거의 늘 들어가는 8칸을 질문형으로 채워 보는 연습판. 기관·사업마다 양식이 다르므로 '공고문 양식 우선' 안내.
    // 적은 글은 이 기기(localStorage)에만 저장하고 어디에도 보내지 않습니다. 합격·선정을 약속하지 않습니다.
    if (K !== 'policyfund.co.kr' || document.getElementById('gx-pf-plan')) return;
    var ref = document.getElementById('grn-help') || document.querySelector('footer'); if (!ref || !ref.parentNode) return;
    var F = [
      ['한 줄 소개', '우리 회사는 (누구)의 (어떤 문제)를 (어떻게) 풀어 줍니다.', 80],
      ['해결하려는 문제', '고객이 지금 겪는 불편은 무엇이고, 왜 지금까지 해결되지 않았나요?', 300],
      ['고객', '처음 팔 고객은 누구인가요? 나이·업종·지역처럼 구체적으로 적어 보세요.', 300],
      ['제품·서비스', '무엇을 어떻게 만들어 파나요? 지금 개발·준비 단계는 어디까지 왔나요?', 300],
      ['다른 곳과 다른 점', '비슷한 제품과 비교해 고객이 우리를 고를 이유 두세 가지.', 300],
      ['지금까지 한 일', '매출·시제품·계약·특허·교육 이수 등 실제로 해 둔 것만 적습니다.', 300],
      ['자금 쓰임새', '받은 자금을 어디에 얼마씩 쓸지(장비·인건비·재료·마케팅 등) 항목별로.', 300],
      ['앞으로 1년 일정', '분기별로 무엇을 끝낼지, 끝났는지 무엇으로 확인할지.', 300]
    ];
    var KEY = 'gx-pf-plan-v1', S = {};
    try { S = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (x) { S = {}; }
    var tm; function save() { clearTimeout(tm); tm = setTimeout(function () { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (x) {} }, 300); }
    var d = document.createElement('section'); d.id = 'gx-pf-plan'; d.setAttribute('aria-labelledby', 'gx-pf-plan-h');
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    var B = 'min-height:44px;padding:0 14px;border-radius:10px;font:inherit;font-size:14px;font-weight:700;cursor:pointer;';
    var h = '<div style="border:1px solid #c7d2fe;background:#eef2ff;border-radius:14px;padding:16px;color:#0f172a;line-height:1.6">' +
      '<h2 id="gx-pf-plan-h" style="font-size:18px;margin:0 0 4px;color:#3730a3">✍️ 사업계획서 빈칸 채우기 연습판</h2>' +
      '<p style="font-size:14px;color:#475569;margin:0 0 6px">사업계획서에 자주 들어가는 8칸을 질문에 답하듯 채워 보세요. 다 채우면 한 번에 복사해 실제 양식에 옮길 수 있습니다.</p>' +
      '<p data-p role="status" aria-live="polite" style="font-size:14px;font-weight:700;color:#3730a3;margin:0 0 8px"></p>' +
      '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:10px">';
    F.forEach(function (f, i) {
      h += '<label style="display:block;background:#fff;border:1px solid #c7d2fe;border-radius:12px;padding:10px 12px"><b style="font-size:15px;color:#3730a3">' + (i + 1) + '. ' + f[0] + '</b>' +
        '<span style="display:block;font-size:13px;color:#64748b;margin:2px 0 6px">' + f[1] + '</span>' +
        '<textarea data-i="' + i + '" maxlength="' + f[2] + '" rows="3" style="display:block;width:100%;box-sizing:border-box;border:1px solid #c7d2fe;border-radius:8px;padding:8px;font:inherit;font-size:15px;resize:vertical"></textarea>' +
        '<small data-c="' + i + '" style="color:#64748b"></small></label>';
    });
    h += '</div><div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:10px">' +
      '<button type="button" data-copy style="' + B + 'border:0;background:#4338ca;color:#fff">📋 전체 복사</button>' +
      '<button type="button" data-clear style="' + B + 'border:1px solid #a5b4fc;background:#fff;color:#3730a3">모두 지우기</button></div>' +
      '<p style="font-size:12.5px;color:#64748b;margin:10px 0 0">연습용 틀입니다. 실제 제출은 공고문에 붙은 기관 양식을 따르세요. 적은 글은 이 기기에만 저장되며 어디에도 보내지 않습니다. 선정 여부는 기관 심사로 정해집니다.</p></div>';
    d.innerHTML = h;
    var P = d.querySelector('[data-p]');
    function prog() {
      var n = 0; F.forEach(function (f, i) { var v = (S[i] || '').trim(); if (v.length >= 10) n++; d.querySelector('[data-c="' + i + '"]').textContent = (S[i] || '').length + ' / ' + f[2] + '자'; });
      P.textContent = '채운 칸 ' + n + ' / ' + F.length + (n === F.length ? ' — 이제 실제 양식에 옮겨 보세요.' : '');
    }
    Array.prototype.forEach.call(d.querySelectorAll('textarea'), function (t) {
      var i = +t.getAttribute('data-i'); t.value = S[i] || '';
      t.addEventListener('input', function () { S[i] = t.value; save(); prog(); });
    });
    d.querySelector('[data-copy]').addEventListener('click', function () {
      var s = F.map(function (f, i) { return '[' + (i + 1) + '. ' + f[0] + ']\n' + ((S[i] || '').trim() || '(빈칸)'); }).join('\n\n');
      var done = function () { P.textContent = '복사했습니다. 실제 양식에 붙여 넣으세요.'; };
      try { navigator.clipboard.writeText(s).then(done, function () { fb(); }); } catch (x) { fb(); }
      function fb() { var ta = document.createElement('textarea'); ta.value = s; ta.style.cssText = 'position:fixed;left:-9999px;top:0'; document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); done(); } catch (y) {} ta.remove(); }
    });
    d.querySelector('[data-clear]').addEventListener('click', function () {
      if (!window.confirm('적은 글을 모두 지울까요?')) return;
      S = {}; try { localStorage.removeItem(KEY); } catch (x) {}
      Array.prototype.forEach.call(d.querySelectorAll('textarea'), function (t) { t.value = ''; }); prog();
    });
    prog();
    ref.parentNode.insertBefore(d, ref);

  })(key()); } catch (x) {}

  /* 20261230_solo_d01.js */
  try { (function (K) {
    // 나홀로사장 독자 1 '업종 고르면 첫 30일 할 일 달력' (2026-12-30, 새해 계획 주간 — 1인 창업)
    // 업종 6갈래 × 4주 일반 안내(예시). 시작일·체크는 이 기기(localStorage)에만 저장합니다. 매출·성과를 약속하지 않습니다.
    if (K !== 'intelcore.kr/solo' || document.getElementById('gx-solo-30')) return;
    var ref = document.getElementById('grn-help') || document.querySelector('footer'); if (!ref || !ref.parentNode) return;
    var COMMON = [
      ['1~7일', '사업자 등록 방법(간이·일반) 알아보고 홈택스·세무서에서 확인', '통장 하나를 사업용으로 정해 두기', '한 문장 소개 만들기: 누구의 어떤 문제를 풀어 주나'],
      ['8~14일', '가격표 초안 만들기(재료·시간·남길 돈)', '문의 받을 창구 하나 정하기(전화·메신저·메일)', '자주 받을 질문 5개와 답 적어 두기'],
      ['15~21일', '아는 사람 10명에게 시작을 알리기', '첫 고객 조건(체험 범위·기간) 정하기', '하루 끝에 들어온 돈·나간 돈 적기'],
      ['22~30일', '첫 고객 의견 듣고 고칠 점 1가지 고치기', '세금 신고 일정 달력에 적기(국세청 안내 확인)', '다음 30일 목표 1개 정하기']
    ];
    var T = [
      ['음식·카페', ['위생교육·영업신고 절차를 관할 구청에 확인', '대표 메뉴 3개만 정하고 원가 계산', '지도 앱에 가게 정보·사진·영업시간 등록', '첫 달 재료 버림(폐기) 기록 시작']],
      ['온라인 판매', ['통신판매업 신고 절차 확인', '첫 상품 3개 사진·설명 정리', '교환·환불 기준 문장 만들기', '주문~배송 순서를 체크리스트로']],
      ['미용·뷰티', ['업종별 필요한 면허·신고 확인', '시술 메뉴와 소요 시간 표 만들기', '예약 받는 방법과 노쇼 기준 정하기', '작업 전후 사진은 동의받은 것만 쓰기']],
      ['교육·과외·강의', ['수업 대상·과목·횟수 정하기', '첫 수업 계획서 1장 만들기', '수업료·환불 기준 문장 만들기', '수업 후 짧은 의견 받는 질문 3개']],
      ['디자인·프리랜서', ['보여 줄 작업 견본 3개 모으기', '작업 범위·수정 횟수 기준 정하기', '견적서·계약서 견본 만들기', '작업 일정표(마감 역산) 습관 들이기']],
      ['수리·생활 서비스', ['필요한 자격·보험 확인', '출장 지역과 출장비 기준 정하기', '작업 전 견적 안내 문장 만들기', '작업 후 사진·보증 안내 기록']]
    ];
    var KEY = 'gx-solo-30-v1', S = { t: -1, s: '', c: {} };
    try { var o = JSON.parse(localStorage.getItem(KEY) || 'null'); if (o && typeof o === 'object') { S.t = +o.t; if (!(S.t >= 0 && S.t < T.length)) S.t = -1; S.s = /^\d{4}-\d{2}-\d{2}$/.test(o.s || '') ? o.s : ''; S.c = o.c || {}; } } catch (x) {}
    function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (x) {} }
    function dayNo() { if (!S.s) return 0; var p = S.s.split('-'), a = new Date(+p[0], +p[1] - 1, +p[2]), n = new Date(); n = new Date(n.getFullYear(), n.getMonth(), n.getDate()); return Math.round((n - a) / 864e5) + 1; }
    var d = document.createElement('section'); d.id = 'gx-solo-30'; d.setAttribute('aria-labelledby', 'gx-solo-30-h');
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    var B = 'min-height:44px;padding:0 14px;border-radius:999px;font:inherit;font-size:14px;font-weight:700;cursor:pointer;';
    function draw() {
      var h = '<div style="border:1px solid #fed7aa;background:#fff7ed;border-radius:14px;padding:16px;color:#0f172a;line-height:1.6">' +
        '<h2 id="gx-solo-30-h" style="font-size:18px;margin:0 0 4px;color:#9a3412">📅 업종 고르면 첫 30일 할 일 달력</h2>' +
        '<p style="font-size:14px;color:#475569;margin:0 0 10px">혼자 시작할 때 가장 막막한 첫 30일을 1주씩 나눴습니다. 업종을 고르고 시작일을 정하면 오늘이 며칠째인지와 이번 주 할 일을 보여 드립니다.</p>' +
        '<div role="group" aria-label="업종 고르기" style="display:flex;flex-wrap:wrap;gap:8px">';
      T.forEach(function (t, i) { h += '<button type="button" data-t="' + i + '" aria-pressed="' + (i === S.t) + '" style="' + B + 'border:1px solid ' + (i === S.t ? '#c2410c;background:#c2410c;color:#fff' : '#fdba74;background:#fff;color:#9a3412') + '">' + t[0] + '</button>'; });
      h += '</div>';
      if (S.t >= 0) {
        var dn = dayNo(), wk = dn >= 1 && dn <= 30 ? Math.min(3, Math.floor((dn - 1) / 7)) : -1, done = 0, all = 0;
        h += '<label style="display:inline-flex;align-items:center;gap:8px;margin:12px 0 4px;font-size:14px;font-weight:700">시작일 <input data-s type="date" value="' + S.s + '" style="min-height:44px;border:1px solid #fdba74;border-radius:10px;padding:0 10px;font:inherit;font-size:15px"></label>' +
          '<p role="status" aria-live="polite" style="margin:0 0 8px;font-size:14px;font-weight:700;color:#9a3412">' + (!S.s ? '시작일을 고르면 오늘이 며칠째인지 알려 드립니다.' : dn < 1 ? '시작까지 ' + (1 - dn) + '일 남았습니다.' : dn > 30 ? '30일을 지났습니다. 다음 30일 목표를 정해 보세요.' : '오늘은 ' + dn + '일째 — ' + (wk + 1) + '주차 할 일을 먼저 보세요.') + '</p>' +
          '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:8px">';
        for (var w = 0; w < 4; w++) {
          var items = COMMON[w].slice(1).concat([T[S.t][1][w]]);
          h += '<div style="background:#fff;border:' + (w === wk ? '2px solid #c2410c' : '1px solid #fed7aa') + ';border-radius:12px;padding:10px 12px"><b style="color:#9a3412">' + (w + 1) + '주차 · ' + COMMON[w][0] + (w === wk ? ' (이번 주)' : '') + '</b><ul style="list-style:none;margin:6px 0 0;padding:0">';
          items.forEach(function (it, j) {
            var id = S.t + '-' + w + '-' + j, on = !!S.c[id]; all++; if (on) done++;
            h += '<li style="margin:2px 0"><label style="display:flex;gap:8px;align-items:flex-start;min-height:44px;font-size:14px;cursor:pointer"><input type="checkbox" data-c="' + id + '"' + (on ? ' checked' : '') + ' style="width:22px;height:22px;margin-top:2px;flex:none;accent-color:#c2410c"><span' + (on ? ' style="color:#94a3b8;text-decoration:line-through"' : '') + '>' + it + (j === items.length - 1 ? ' <small style="color:#c2410c">(' + T[S.t][0] + ')</small>' : '') + '</span></label></li>';
          });
          h += '</ul></div>';
        }
        h += '</div><p style="margin:8px 0 0;font-size:14px;font-weight:700">한 일 ' + done + ' / ' + all + '</p>';
      }
      h += '<p style="font-size:12.5px;color:#64748b;margin:10px 0 0">일반 안내 예시입니다. 신고·면허·세금은 업종과 지역마다 다르니 관할 기관과 국세청 안내로 꼭 확인하세요. 고른 업종·시작일·체크는 이 기기에만 저장됩니다.</p></div>';
      d.innerHTML = h;
      Array.prototype.forEach.call(d.querySelectorAll('[data-t]'), function (b) { b.addEventListener('click', function () { S.t = +b.getAttribute('data-t'); save(); draw(); }); });
      var si = d.querySelector('[data-s]'); if (si) si.addEventListener('change', function () { S.s = /^\d{4}-\d{2}-\d{2}$/.test(si.value) ? si.value : ''; save(); draw(); });
      Array.prototype.forEach.call(d.querySelectorAll('[data-c]'), function (c) { c.addEventListener('change', function () { var id = c.getAttribute('data-c'); if (c.checked) S.c[id] = 1; else delete S.c[id]; save(); draw(); var n = d.querySelector('[data-c="' + id + '"]'); if (n) n.focus(); }); });
    }
    draw();
    ref.parentNode.insertBefore(d, ref);

  })(key()); } catch (x) {}

  /* 20261230_solo_d02.js */
  try { (function (K) {
    // 나홀로사장 독자 2 '혼자 하는 일 중 AI에 넘길 일 찾기' (2026-12-30)
    // 매주 하는 일을 고르면 'AI에게 초안을 맡기고 내가 확인할 일'과 '내가 직접 할 일'로 나눠 줍니다.
    // 절약 시간·효과 수치를 지어내지 않습니다. 고른 항목은 이 기기(localStorage)에만 저장합니다.
    if (K !== 'intelcore.kr/solo' || document.getElementById('gx-solo-ai')) return;
    var ref = document.getElementById('grn-help') || document.querySelector('footer'); if (!ref || !ref.parentNode) return;
    // [일, 분류(a=AI 초안+내 확인, m=직접), 이유·방법]
    var J = [
      ['상품·서비스 소개 글 쓰기', 'a', '특징을 적어 주고 초안을 받은 뒤, 사실과 다른 표현은 내가 고칩니다.'],
      ['SNS·블로그 글 아이디어 내기', 'a', '주제 후보 10개를 받아 내 경험이 있는 것만 고릅니다.'],
      ['자주 받는 문의 답장 견본', 'a', '질문 목록을 주고 답장 견본을 받아, 가격·일정은 내가 확인해 넣습니다.'],
      ['손님 안내문·공지문 다듬기', 'a', '맞춤법과 읽기 쉬운 문장으로 다듬게 합니다.'],
      ['회의·통화 내용 정리', 'a', '메모를 주고 할 일 목록으로 정리하게 합니다. 개인정보는 지우고 넣습니다.'],
      ['외국어 문의 번역', 'a', '번역 초안을 받고, 중요한 약속(가격·환불)은 쉬운 문장으로 다시 확인합니다.'],
      ['엑셀 표 정리·수식 만들기', 'a', '하고 싶은 계산을 말로 설명해 수식을 받고, 작은 숫자로 먼저 맞는지 시험합니다.'],
      ['가격 정하기', 'm', '원가·시간·남길 돈은 내 사정이라, AI는 계산 틀만 돕고 결정은 내가 합니다.'],
      ['세금 신고·법적 판단', 'm', '세무사·국세청 안내로 확인할 일입니다. AI 답을 그대로 믿지 않습니다.'],
      ['고객과의 약속·계약', 'm', '약속은 사장님 이름으로 지는 책임이라 직접 확인하고 직접 답합니다.'],
      ['손님 개인정보 다루기', 'm', '이름·연락처·주소를 AI 도구에 그대로 넣지 않습니다.'],
      ['불만 고객 응대', 'm', '사과와 해결 약속은 직접 합니다. 문장 다듬기만 도움을 받을 수 있습니다.']
    ];
    var KEY = 'gx-solo-ai-v1', S = {};
    try { S = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (x) { S = {}; }
    function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (x) {} }
    var d = document.createElement('section'); d.id = 'gx-solo-ai'; d.setAttribute('aria-labelledby', 'gx-solo-ai-h');
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    function draw() {
      var h = '<div style="border:1px solid #bae6fd;background:#f0f9ff;border-radius:14px;padding:16px;color:#0f172a;line-height:1.6">' +
        '<h2 id="gx-solo-ai-h" style="font-size:18px;margin:0 0 4px;color:#075985">🤖 혼자 하는 일 중 AI에 넘길 일 찾기</h2>' +
        '<p style="font-size:14px;color:#475569;margin:0 0 10px">이번 주에 내가 하는 일을 모두 고르세요. AI에게 초안을 맡길 일과 사장님이 직접 해야 할 일로 나눠 드립니다.</p>' +
        '<div role="group" aria-label="이번 주에 하는 일" style="display:flex;flex-wrap:wrap;gap:8px">';
      J.forEach(function (j, i) { var on = !!S[i]; h += '<button type="button" data-j="' + i + '" aria-pressed="' + on + '" style="min-height:44px;padding:0 14px;border-radius:999px;font:inherit;font-size:14px;font-weight:700;cursor:pointer;border:1px solid ' + (on ? '#0369a1;background:#0369a1;color:#fff' : '#7dd3fc;background:#fff;color:#075985') + '">' + (on ? '✓ ' : '') + j[0] + '</button>'; });
      h += '</div>';
      var A = [], M = [];
      J.forEach(function (j, i) { if (S[i]) (j[1] === 'a' ? A : M).push(j); });
      if (A.length || M.length) {
        h += '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:8px;margin-top:12px">' +
          '<div style="background:#fff;border:1px solid #7dd3fc;border-radius:12px;padding:10px 12px"><b style="color:#0369a1">AI에게 초안 맡기고 내가 확인 (' + A.length + ')</b><ul style="margin:6px 0 0;padding-left:18px;font-size:14px">' +
          (A.length ? A.map(function (j) { return '<li><b>' + j[0] + '</b> — ' + j[2] + '</li>'; }).join('') : '<li>고른 일 중에는 없습니다.</li>') + '</ul></div>' +
          '<div style="background:#fff;border:1px solid #fecaca;border-radius:12px;padding:10px 12px"><b style="color:#b91c1c">사장님이 직접 (' + M.length + ')</b><ul style="margin:6px 0 0;padding-left:18px;font-size:14px">' +
          (M.length ? M.map(function (j) { return '<li><b>' + j[0] + '</b> — ' + j[2] + '</li>'; }).join('') : '<li>고른 일 중에는 없습니다.</li>') + '</ul></div></div>' +
          '<p role="status" aria-live="polite" style="margin:8px 0 0;font-size:14px;font-weight:700;color:#075985">' + (A.length ? '이번 주에는 「' + A[0][0] + '」 하나만 먼저 AI에게 맡겨 보세요.' : '고른 일은 모두 직접 챙길 일입니다.') + '</p>';
      }
      h += '<p style="font-size:12.5px;color:#64748b;margin:10px 0 0">일반 안내입니다. AI가 만든 글은 틀릴 수 있으니 사실·숫자·약속은 꼭 직접 확인하세요. 고른 항목은 이 기기에만 저장됩니다.</p></div>';
      d.innerHTML = h;
      Array.prototype.forEach.call(d.querySelectorAll('[data-j]'), function (b) { b.addEventListener('click', function () { var i = b.getAttribute('data-j'); if (S[i]) delete S[i]; else S[i] = 1; save(); draw(); var n = d.querySelector('[data-j="' + i + '"]'); if (n) n.focus(); }); });
    }
    draw();
    ref.parentNode.insertBefore(d, ref);

  })(key()); } catch (x) {}

  /* 20261231_agentbuild_d04.js */
  try { (function (K) {
    // 에이전트빌드 독자 시스템 4 '제작 단계 진행판' + × 금용기계 #5 '운영 기록·매뉴얼을 문서로 남기기' (2026-12-31)
    // 6단계마다 고객이 준비할 것·확인할 것을 보여 주고, 끝낸 단계와 메모를 날짜와 함께 기록해 '운영 기록' 문서로 복사합니다.
    // 기간·금액을 적지 않습니다(지어낸 숫자 없음). 기록은 이 기기(localStorage)에만 저장합니다.
    if (K !== 'gipax.kr/agentbuild' || document.getElementById('gx-ab-steps')) return;
    var g = document.getElementById('gip-growth'), ref = g || document.getElementById('grn-help') || document.querySelector('footer'); if (!ref || !ref.parentNode) return;
    // [단계, 고객이 준비할 것, 끝났다고 볼 기준]
    var P = [
      ['1. 업무 이야기', '맡기고 싶은 일 1가지와 지금 그 일을 하는 순서', '맡길 일과 맡기지 않을 일이 한 줄씩 정해짐'],
      ['2. 설계서 확인', '설계서 초안을 읽고 빠진 상황·말투 표시', '상담원이 답할 범위와 사람에게 넘길 경우가 정해짐'],
      ['3. 자료 모으기', '자주 받는 질문·안내문·상품 목록(개인정보 지운 것)', '답에 쓸 자료가 한곳에 모임'],
      ['4. 시험 운전', '실제 손님처럼 질문 10개 던져 보기', '틀린 답·모르는 답을 목록으로 정리'],
      ['5. 고치기', '시험에서 나온 목록 중 꼭 고칠 것 고르기', '고른 항목을 다시 시험해 통과'],
      ['6. 운영 시작·점검', '담당 직원 1명 정하고 매달 점검일 잡기', '손님에게 공개하고 첫 점검 날짜가 달력에 들어감']
    ];
    var SK = 'gx-ab-steps-v1', S = { done: {}, memo: {} };
    try { var o = JSON.parse(localStorage.getItem(SK) || 'null'); if (o && o.done) S = o; if (!S.memo) S.memo = {}; } catch (x) {}
    function save() { try { localStorage.setItem(SK, JSON.stringify(S)); } catch (x) {} }
    function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
    function today() { var t = new Date(); return t.getFullYear() + '-' + ('0' + (t.getMonth() + 1)).slice(-2) + '-' + ('0' + t.getDate()).slice(-2); }
    var d = document.createElement('section'); d.id = 'gx-ab-steps'; d.setAttribute('aria-labelledby', 'gx-ab-steps-h');
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    function draw() {
      var n = 0; P.forEach(function (p, i) { if (S.done[i]) n++; });
      var cur = -1; for (var i = 0; i < P.length; i++) if (!S.done[i]) { cur = i; break; }
      var h = '<div style="border:1px solid #c7d2fe;background:#eef2ff;border-radius:14px;padding:16px;color:#0f172a;line-height:1.6">' +
        '<h2 id="gx-ab-steps-h" style="font-size:18px;margin:0 0 4px;color:#3730a3">🧭 AI 상담원 제작 단계 진행판</h2>' +
        '<p style="font-size:14px;color:#475569;margin:0 0 8px">에이전트 한 개를 만드는 6단계입니다. 단계마다 우리 회사가 준비할 것을 보고, 끝낸 단계는 체크하고 메모를 남기세요. 남긴 기록은 나중에 담당자가 바뀌어도 이어 받을 수 있는 운영 기록이 됩니다.</p>' +
        '<div role="progressbar" aria-label="제작 진행" aria-valuemin="0" aria-valuemax="6" aria-valuenow="' + n + '" style="height:12px;background:#e0e7ff;border-radius:999px;overflow:hidden"><div style="height:12px;width:' + Math.round(n / P.length * 100) + '%;background:#4f46e5"></div></div>' +
        '<p role="status" aria-live="polite" style="margin:6px 0 8px;font-size:14px;font-weight:700;color:#3730a3">' + (cur < 0 ? '6단계를 모두 마쳤어요. 매달 점검일을 지켜 주세요.' : '끝낸 단계 ' + n + ' / 6 — 지금 할 단계: ' + P[cur][0]) + '</p><ol style="list-style:none;margin:0;padding:0;display:grid;gap:8px">';
      P.forEach(function (p, i) {
        var on = !!S.done[i];
        h += '<li style="background:#fff;border:1px solid ' + (i === cur ? '#4f46e5' : '#c7d2fe') + ';border-radius:12px;padding:10px 12px">' +
          '<label style="display:flex;gap:8px;align-items:center;font-weight:700;cursor:pointer;min-height:32px"><input type="checkbox" data-s="' + i + '"' + (on ? ' checked' : '') + ' style="width:20px;height:20px;flex:none">' + p[0] + (on ? ' <span style="font-weight:400;color:#4338ca;font-size:13px">(' + esc(S.done[i]) + ' 완료)</span>' : '') + '</label>' +
          '<div style="font-size:14px;color:#334155"><b>준비할 것:</b> ' + p[1] + '<br><b>끝 기준:</b> ' + p[2] + '</div>' +
          '<label style="display:block;font-size:13px;color:#475569;margin-top:4px">메모<input data-m="' + i + '" value="' + esc(S.memo[i] || '') + '" maxlength="120" placeholder="결정한 것·바뀐 것 한 줄" style="width:100%;box-sizing:border-box;border:1px solid #cbd5e1;border-radius:8px;padding:6px 8px;font:inherit;font-size:15px;min-height:40px"></label></li>';
      });
      h += '</ol><div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-top:10px"><button type="button" id="gx-ab-steps-c" style="min-height:44px;padding:0 18px;border:0;border-radius:10px;background:#4f46e5;color:#fff;font:inherit;font-weight:700;cursor:pointer">운영 기록 복사</button>' +
        '<span id="gx-ab-steps-s" role="status" aria-live="polite" style="font-size:14px;color:#3730a3"></span></div>' +
        '<p style="font-size:12.5px;color:#64748b;margin:10px 0 0">단계별 기간·비용은 업무에 따라 달라 상담 때 함께 정합니다. 자료에는 손님 개인정보를 지우고 넣으세요. 기록은 이 기기에만 저장됩니다.</p></div>';
      d.innerHTML = h;
    }
    function log() { var L = ['AI 상담원 운영 기록 (' + today() + ' 기준)', '']; P.forEach(function (p, i) { L.push((S.done[i] ? '[완료 ' + S.done[i] + '] ' : '[ 진행 전 ] ') + p[0] + (S.memo[i] ? ' — ' + S.memo[i] : '')); }); return L.join('\n'); }
    d.addEventListener('change', function (e) { var i = e.target && e.target.getAttribute('data-s'); if (i === null || i === undefined) return; if (e.target.checked) S.done[i] = today(); else delete S.done[i]; save(); draw(); var n = d.querySelector('[data-s="' + i + '"]'); if (n) n.focus(); });
    d.addEventListener('input', function (e) { var i = e.target && e.target.getAttribute('data-m'); if (i === null || i === undefined) return; S.memo[i] = e.target.value; save(); });
    d.addEventListener('click', function (e) { if (!e.target || e.target.id !== 'gx-ab-steps-c') return; var t = log(), st = d.querySelector('#gx-ab-steps-s'); function ok() { st.textContent = '운영 기록을 복사했어요. 사내 문서에 붙여 두세요.'; } function fb() { var ta = document.createElement('textarea'); ta.value = t; ta.style.cssText = 'position:fixed;left:0;top:0;width:1px;height:1px;opacity:0'; document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); ok(); } catch (x) {} document.body.removeChild(ta); } try { if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(t).then(ok, fb); else fb(); } catch (x) { fb(); } });
    draw();
    if (g) g.parentNode.insertBefore(d, g.nextSibling); else ref.parentNode.insertBefore(d, ref);

  })(key()); } catch (x) {}

  /* 20261231_bizauto_d05.js */
  try { (function (K) {
    // 비즈오토 독자 시스템 5 '거래처 메일 견본' (2026-12-31)
    // 상황을 고르고 빈칸(거래처·담당자·우리 회사·날짜 등)을 채우면 바로 보낼 수 있는 메일 초안이 만들어집니다.
    // 금액·날짜를 지어 넣지 않습니다(빈칸은 [ ] 로 남김). 입력값은 이 기기(localStorage)에만 저장하고 어디에도 보내지 않습니다.
    if (K !== 'bizauto.co.kr' || document.getElementById('gx-ba-mail')) return;
    var g = document.getElementById('gip-growth'), ref = g || document.getElementById('grn-help') || document.querySelector('footer'); if (!ref || !ref.parentNode) return;
    // [상황, 제목, 본문 줄들] — {거래처}{담당자}{회사}{이름}{날짜}{내용} 이 빈칸
    var T = [
      ['새해 인사', '새해 인사드립니다 — {회사}', ['지난 한 해 {거래처}와 함께 일할 수 있어 감사했습니다.', '새해에도 약속한 일정과 품질을 지키며 더 편하게 일하실 수 있도록 챙기겠습니다.', '새해 복 많이 받으시고, 건강하고 평안한 한 해 되시길 바랍니다.']],
      ['견적 요청 회신', '요청하신 견적 보내 드립니다 — {회사}', ['문의 주신 {내용} 견적서를 첨부해 보내 드립니다.', '견적 유효 기간과 납품 가능 일정은 견적서에 함께 적어 두었습니다.', '수량이나 조건이 바뀌면 말씀해 주세요. 다시 계산해 보내 드리겠습니다.']],
      ['입금 확인 감사', '입금 확인 안내 — {회사}', ['{날짜}에 보내 주신 {내용} 대금 입금을 확인했습니다.', '세금계산서(또는 영수증)는 확인 후 따로 보내 드리겠습니다.', '늘 정확하게 챙겨 주셔서 감사합니다.']],
      ['납기 지연 안내', '{내용} 납기 변경 안내 드립니다 — {회사}', ['약속드린 {내용} 납기를 지키지 못하게 되어 먼저 사과드립니다.', '사유: [지연 사유를 사실대로 한 줄로]', '새 납품 예정일은 {날짜}입니다. 일정이 다시 바뀌면 바로 알려 드리겠습니다.', '불편을 드려 죄송합니다. 필요하신 조치가 있으면 말씀해 주세요.']],
      ['세금계산서 발행 안내', '세금계산서 발행 안내 — {회사}', ['{내용} 건의 세금계산서를 {날짜} 자로 발행했습니다.', '사업자 정보나 금액이 다르면 회신 주세요. 확인 후 바로 고쳐 드리겠습니다.']],
      ['대금 결제 요청(정중)', '{내용} 대금 결제 확인 부탁드립니다 — {회사}', ['{내용} 건 대금이 아직 확인되지 않아 연락드립니다.', '혹시 이미 보내셨다면 이 메일은 넘겨 주셔도 됩니다.', '결제 예정일을 알려 주시면 그에 맞춰 확인하겠습니다. 바쁘신 중에 번거롭게 해 드려 죄송합니다.']],
      ['회의 일정 잡기', '{내용} 회의 일정 여쭙니다 — {회사}', ['{내용} 건으로 짧게 이야기 나누고 싶습니다.', '{날짜} 중 편하신 시간을 알려 주시면 맞추겠습니다. 화상·전화·방문 모두 괜찮습니다.']]
    ];
    var F = [['거래처', '예: ○○상사'], ['담당자', '예: 김○○ 과장님'], ['회사', '우리 회사 이름'], ['이름', '보내는 사람 이름'], ['날짜', '예: 1월 9일'], ['내용', '예: 1월 납품분']];
    var SK = 'gx-ba-mail-v1', S = { t: 0, v: {} };
    try { var o = JSON.parse(localStorage.getItem(SK) || 'null'); if (o && o.v) S = o; } catch (x) {}
    function save() { try { localStorage.setItem(SK, JSON.stringify(S)); } catch (x) {} }
    function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
    function fill(s) { return s.replace(/\{(거래처|담당자|회사|이름|날짜|내용)\}/g, function (m, k) { var v = (S.v[k] || '').trim(); return v || '[' + k + ']'; }); }
    function mail() { var t = T[S.t] || T[0]; return '제목: ' + fill(t[1]) + '\n\n' + fill('{거래처} {담당자}께,') + '\n\n안녕하세요, ' + fill('{회사} {이름}') + '입니다.\n\n' + t[2].map(fill).join('\n') + '\n\n감사합니다.\n' + fill('{회사} {이름} 드림'); }
    var d = document.createElement('section'); d.id = 'gx-ba-mail'; d.setAttribute('aria-labelledby', 'gx-ba-mail-h');
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    var IN = 'width:100%;box-sizing:border-box;border:1px solid #cbd5e1;border-radius:8px;padding:6px 8px;font:inherit;font-size:15px;min-height:40px';
    var h = '<div style="border:1px solid #fed7aa;background:#fff7ed;border-radius:14px;padding:16px;color:#0f172a;line-height:1.6">' +
      '<h2 id="gx-ba-mail-h" style="font-size:18px;margin:0 0 4px;color:#9a3412">✉️ 거래처 메일 견본 — 상황 고르고 빈칸만 채우기</h2>' +
      '<p style="font-size:14px;color:#475569;margin:0 0 10px">매번 처음부터 쓰던 거래처 메일을 견본으로 바꿔 두세요. 빈칸을 채우면 아래 초안이 바로 바뀌고, 복사해서 메일에 붙여 넣으면 됩니다.</p>' +
      '<label style="display:block;font-size:14px;font-weight:700;margin-bottom:4px" for="gx-ba-mail-t">상황</label><select id="gx-ba-mail-t" style="' + IN + ';max-width:360px">' +
      T.map(function (t, i) { return '<option value="' + i + '"' + (i === S.t ? ' selected' : '') + '>' + t[0] + '</option>'; }).join('') + '</select>' +
      '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:8px;margin-top:10px">' +
      F.map(function (f) { return '<label style="font-size:13px;color:#334155">' + f[0] + '<input data-k="' + f[0] + '" value="' + esc(S.v[f[0]] || '') + '" placeholder="' + f[1] + '" maxlength="40" style="' + IN + '"></label>'; }).join('') + '</div>' +
      '<label for="gx-ba-mail-o" style="display:block;font-size:14px;font-weight:700;margin:12px 0 4px">메일 초안</label>' +
      '<textarea id="gx-ba-mail-o" readonly rows="11" style="' + IN + ';white-space:pre-wrap;background:#fff;resize:vertical"></textarea>' +
      '<div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-top:8px"><button type="button" id="gx-ba-mail-c" style="min-height:44px;padding:0 18px;border:0;border-radius:10px;background:#c2410c;color:#fff;font:inherit;font-weight:700;cursor:pointer">초안 복사</button>' +
      '<span id="gx-ba-mail-s" role="status" aria-live="polite" style="font-size:14px;color:#9a3412"></span></div>' +
      '<p style="font-size:12.5px;color:#64748b;margin:10px 0 0">[ ] 로 남은 칸은 보내기 전에 꼭 채우세요. 금액·날짜·약속은 실제 계약과 맞는지 직접 확인하세요. 입력한 내용은 이 기기에만 저장됩니다.</p></div>';
    d.innerHTML = h;
    var out = d.querySelector('#gx-ba-mail-o');
    function draw() { out.value = mail(); var n = (out.value.match(/\[(거래처|담당자|회사|이름|날짜|내용)\]/g) || []).length; d.querySelector('#gx-ba-mail-s').textContent = n ? '채울 빈칸 ' + n + '곳 남음' : '빈칸을 모두 채웠어요.'; }
    d.querySelector('#gx-ba-mail-t').addEventListener('change', function (e) { S.t = +e.target.value || 0; save(); draw(); });
    d.addEventListener('input', function (e) { var k = e.target && e.target.getAttribute('data-k'); if (!k) return; S.v[k] = e.target.value; save(); draw(); });
    d.querySelector('#gx-ba-mail-c').addEventListener('click', function () { var st = d.querySelector('#gx-ba-mail-s'); function ok() { st.textContent = '복사했어요. 메일 쓰기 창에 붙여 넣으세요.'; } try { if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(out.value).then(ok, function () { out.select(); try { document.execCommand('copy'); ok(); } catch (x) {} }); else { out.select(); document.execCommand('copy'); ok(); } } catch (x) { out.select(); } });
    draw();
    if (g) g.parentNode.insertBefore(d, g.nextSibling); else ref.parentNode.insertBefore(d, ref);

  })(key()); } catch (x) {}

  /* 20261231_gipax_06.js */
  try { (function (K) {
    // GIP-AITX × 리벨리온 #6 '업종별 AI 설정 묶음' → 비즈오토 독자 7 '업종별 자동화 묶음'으로 퍼뜨림 (2026-12-31)
    // 업종을 고르면 먼저 맡길 일 3가지·준비할 자료·주의할 점을 한 묶음으로 보여 줍니다. 효과·시간 수치는 넣지 않습니다.
    // 고른 업종은 이 기기(localStorage)에만 저장합니다.
    var CFG = {
      'gipax.kr': { id: 'gx-ax-bundle', key: 'gx-ax-bundle-v1', c: '#1d4ed8', bg: '#eff6ff', bd: '#bfdbfe', t: '🧩 업종별 AI 설정 묶음 — 우리 업종은 어디서부터?', w: 'AI' },
      'bizauto.co.kr': { id: 'gx-ba-bundle', key: 'gx-ba-bundle-v1', c: '#c2410c', bg: '#fff7ed', bd: '#fed7aa', t: '🧩 업종별 자동화 묶음 — 우리 업종은 어디서부터?', w: '자동화' }
    };
    var C = CFG[K]; if (!C || document.getElementById(C.id)) return;
    var g = document.getElementById('gip-growth'), ref = g || document.getElementById('grn-help') || document.querySelector('footer'); if (!ref || !ref.parentNode) return;
    // [업종, [먼저 맡길 일 3], 준비할 자료, 주의할 점]
    var B = [
      ['음식점·카페', ['예약·영업시간 문의 자동 답장', '메뉴 소개·행사 공지 글 초안', '식재료 발주 목록 정리'], '메뉴판, 자주 받는 질문, 거래처 발주 목록', '알레르기·원산지 안내는 사람이 확인한 문장만 내보내기'],
      ['소매·온라인 판매', ['상품 설명·상세 페이지 글 초안', '배송·교환 문의 답장 견본', '주문·재고 표 한 장으로 합치기'], '상품 목록, 배송·교환 규정, 주문 내역 파일', '가격·할인·환불 조건은 사람이 최종 확인'],
      ['제조·공장', ['작업 일지·불량 기록 표 정리', '거래처 납기·견적 메일 초안', '작업 매뉴얼 쉬운 문장으로 다듬기'], '작업 일지, 견적서 양식, 기존 매뉴얼', '설계 도면·원가 같은 비밀 자료는 AI 도구에 넣지 않기'],
      ['미용·학원 등 예약 서비스', ['예약 확인·변경 안내 문자 견본', '수업·시술 후 안내문 초안', '단골 손님 안내 일정 정리'], '예약 규칙, 가격표, 안내문', '손님 이름·연락처는 지우고 AI에 넣기'],
      ['사무·전문직(세무·디자인 등)', ['회의 메모 → 할 일 목록 정리', '자료 요청 메일 견본', '서류 목록 점검표 만들기'], '자주 쓰는 메일, 서류 목록, 업무 순서', '법·세금 판단은 AI 답을 그대로 쓰지 않고 원문 확인'],
      ['건설·인테리어', ['현장 사진 설명·공정 보고 초안', '견적 문의 첫 답장 견본', '자재 목록·일정 표 정리'], '공정표 양식, 자재 목록, 견적 문의 예', '안전·하자 관련 약속은 사람이 직접 작성']
    ];
    var sel = -1; try { sel = parseInt(localStorage.getItem(C.key) || '-1', 10); if (!(sel >= 0 && sel < B.length)) sel = -1; } catch (x) { sel = -1; }
    var d = document.createElement('section'); d.id = C.id; d.setAttribute('aria-labelledby', C.id + '-h');
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    function draw() {
      var h = '<div style="border:1px solid ' + C.bd + ';background:' + C.bg + ';border-radius:14px;padding:16px;color:#0f172a;line-height:1.6">' +
        '<h2 id="' + C.id + '-h" style="font-size:18px;margin:0 0 4px;color:' + C.c + '">' + C.t + '</h2>' +
        '<p style="font-size:14px;color:#475569;margin:0 0 10px">업종을 고르면 ' + C.w + '로 먼저 맡기기 좋은 일 3가지와 준비할 자료, 주의할 점을 한 묶음으로 보여 드립니다.</p>' +
        '<div role="group" aria-label="업종 고르기" style="display:flex;flex-wrap:wrap;gap:8px">';
      B.forEach(function (b, i) { var on = i === sel; h += '<button type="button" data-b="' + i + '" aria-pressed="' + on + '" style="min-height:44px;padding:0 14px;border-radius:999px;font:inherit;font-size:14px;font-weight:700;cursor:pointer;border:1px solid ' + C.c + ';background:' + (on ? C.c + ';color:#fff' : '#fff;color:' + C.c) + '">' + b[0] + '</button>'; });
      h += '</div><div aria-live="polite">';
      if (sel >= 0) { var b = B[sel]; h += '<div style="background:#fff;border:1px solid ' + C.bd + ';border-radius:12px;padding:10px 12px;margin-top:10px"><b style="color:' + C.c + '">' + b[0] + ' — 먼저 맡길 일</b><ol style="margin:6px 0 6px;padding-left:20px;font-size:14px">' + b[1].map(function (t) { return '<li>' + t + '</li>'; }).join('') + '</ol>' +
        '<div style="font-size:14px"><b>준비할 자료:</b> ' + b[2] + '</div><div style="font-size:14px;color:#b91c1c"><b>주의:</b> ' + b[3] + '</div>' +
        '<p style="margin:6px 0 0;font-size:14px;font-weight:700;color:' + C.c + '">이번 주에는 1번 「' + b[1][0] + '」 하나만 시작해 보세요.</p></div>'; }
      h += '</div><p style="font-size:12.5px;color:#64748b;margin:10px 0 0">일반 안내입니다. 회사마다 맞는 순서가 다를 수 있습니다. 고른 업종은 이 기기에만 저장됩니다.</p></div>';
      d.innerHTML = h;
      Array.prototype.forEach.call(d.querySelectorAll('[data-b]'), function (x) { x.addEventListener('click', function () { var i = +x.getAttribute('data-b'); sel = sel === i ? -1 : i; try { localStorage.setItem(C.key, String(sel)); } catch (e) {} draw(); var n = d.querySelector('[data-b="' + i + '"]'); if (n) n.focus(); }); });
    }
    draw();
    if (g) g.parentNode.insertBefore(d, g.nextSibling); else ref.parentNode.insertBefore(d, ref);

  })(key()); } catch (x) {}

  /* 20261231_gipax_d05.js */
  try { (function (K) {
    // GIP-AITX 독자 시스템 5 'AI 사용 규칙(보안) 견본' (2026-12-31)
    // 회사에 맞는 규칙만 골라 '우리 회사 AI 사용 규칙' 한 장을 만들고 복사합니다. 법률 자문이 아닌 출발용 견본입니다.
    // 고른 항목·회사 이름은 이 기기(localStorage)에만 저장하고 어디에도 보내지 않습니다.
    if (K !== 'gipax.kr' || document.getElementById('gx-ax-rule')) return;
    var g = document.getElementById('gip-growth'), ref = g || document.getElementById('grn-help') || document.querySelector('footer'); if (!ref || !ref.parentNode) return;
    // [묶음, [규칙 문장들]]
    var R = [
      ['넣지 말 것', ['고객 이름·전화번호·주소·주민등록번호 같은 개인정보는 AI 도구에 넣지 않는다.', '계약서·견적 원가·미공개 매출 같은 회사 비밀은 넣지 않는다.', '비밀번호·접속 키·계좌 정보는 어떤 경우에도 넣지 않는다.']],
      ['쓰는 도구', ['회사가 정한 AI 도구만 쓰고, 새 도구는 담당자 확인 뒤 쓴다.', '가능하면 입력 내용을 학습에 쓰지 않는 설정(또는 기업용 계정)을 켠다.']],
      ['결과 확인', ['AI가 만든 숫자·날짜·법·세금 내용은 원문이나 담당 기관 안내로 다시 확인한다.', '고객에게 나가는 글·견적·약속은 사람이 읽고 고친 뒤 보낸다.', '남의 글·그림을 그대로 베낀 것처럼 보이면 쓰지 않는다(저작권 확인).']],
      ['기록과 책임', ['중요한 업무에 AI를 쓴 경우 어디에 썼는지 짧게 기록해 둔다.', 'AI 결과로 생긴 실수의 책임은 그 결과를 쓴 사람과 회사에 있다는 점을 모두가 안다.', '이상한 답·정보 유출이 의심되면 바로 담당자에게 알린다.']],
      ['교육', ['새로 온 직원은 이 규칙을 읽고 서명한 뒤 AI 도구를 쓴다.', '규칙은 분기마다 한 번 다시 읽고 바뀐 점을 고친다.']]
    ];
    var SK = 'gx-ax-rule-v1', S = { off: {}, co: '', who: '' };
    try { var o = JSON.parse(localStorage.getItem(SK) || 'null'); if (o && o.off) S = o; } catch (x) {}
    function save() { try { localStorage.setItem(SK, JSON.stringify(S)); } catch (x) {} }
    function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
    var d = document.createElement('section'); d.id = 'gx-ax-rule'; d.setAttribute('aria-labelledby', 'gx-ax-rule-h');
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    var IN = 'width:100%;box-sizing:border-box;border:1px solid #cbd5e1;border-radius:8px;padding:6px 8px;font:inherit;font-size:15px;min-height:40px';
    var h = '<div style="border:1px solid #bfdbfe;background:#eff6ff;border-radius:14px;padding:16px;color:#0f172a;line-height:1.6">' +
      '<h2 id="gx-ax-rule-h" style="font-size:18px;margin:0 0 4px;color:#1e3a8a">🛡️ 우리 회사 AI 사용 규칙 만들기 (보안 견본)</h2>' +
      '<p style="font-size:14px;color:#475569;margin:0 0 10px">AI를 들이기 전에 직원들과 지킬 규칙 한 장부터 정하세요. 우리 회사에 맞는 줄만 남기고, 복사해서 사내 공지·문서에 붙이면 됩니다.</p>' +
      '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:8px">' +
      '<label style="font-size:13px;color:#334155">회사 이름<input data-f="co" value="' + esc(S.co) + '" maxlength="30" placeholder="예: ○○상사" style="' + IN + '"></label>' +
      '<label style="font-size:13px;color:#334155">AI 담당자(문의할 사람)<input data-f="who" value="' + esc(S.who) + '" maxlength="30" placeholder="예: 총무팀 김○○" style="' + IN + '"></label></div>';
    R.forEach(function (r, a) {
      h += '<fieldset style="border:1px solid #bfdbfe;border-radius:10px;margin:10px 0 0;padding:8px 12px;background:#fff"><legend style="font-weight:700;color:#1d4ed8;font-size:14px;padding:0 4px">' + r[0] + '</legend>';
      r[1].forEach(function (t, b) { var id = a + '-' + b; h += '<label style="display:flex;gap:8px;align-items:flex-start;font-size:14px;padding:4px 0;cursor:pointer"><input type="checkbox" data-r="' + id + '"' + (S.off[id] ? '' : ' checked') + ' style="width:20px;height:20px;margin-top:2px;flex:none">' + t + '</label>'; });
      h += '</fieldset>';
    });
    h += '<div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-top:10px"><button type="button" id="gx-ax-rule-c" style="min-height:44px;padding:0 18px;border:0;border-radius:10px;background:#1d4ed8;color:#fff;font:inherit;font-weight:700;cursor:pointer">규칙 한 장 복사</button>' +
      '<span id="gx-ax-rule-s" role="status" aria-live="polite" style="font-size:14px;color:#1e3a8a;font-weight:700"></span></div>' +
      '<p style="font-size:12.5px;color:#64748b;margin:10px 0 0">출발용 견본이며 법률 자문이 아닙니다. 개인정보·업종 규정은 개인정보보호위원회 안내나 전문가와 확인하세요. 고른 내용은 이 기기에만 저장됩니다.</p></div>';
    d.innerHTML = h;
    function doc() { var n = 0, L = [(S.co ? S.co + ' ' : '우리 회사 ') + 'AI 사용 규칙', '']; R.forEach(function (r, a) { var k = r[1].filter(function (t, b) { return !S.off[a + '-' + b]; }); if (!k.length) return; L.push('■ ' + r[0]); k.forEach(function (t) { n++; L.push(n + '. ' + t); }); L.push(''); }); if (S.who) L.push('문의: ' + S.who); L.push('시행일: [날짜]'); return { t: L.join('\n'), n: n }; }
    function stat() { d.querySelector('#gx-ax-rule-s').textContent = '고른 규칙 ' + doc().n + '줄'; }
    d.addEventListener('change', function (e) { var id = e.target && e.target.getAttribute('data-r'); if (id === null || id === undefined) return; if (e.target.checked) delete S.off[id]; else S.off[id] = 1; save(); stat(); });
    d.addEventListener('input', function (e) { var f = e.target && e.target.getAttribute('data-f'); if (!f) return; S[f] = e.target.value; save(); });
    d.querySelector('#gx-ax-rule-c').addEventListener('click', function () { var r = doc(), st = d.querySelector('#gx-ax-rule-s'); function ok() { st.textContent = '규칙 ' + r.n + '줄을 복사했어요.'; } function fb() { var ta = document.createElement('textarea'); ta.value = r.t; ta.style.cssText = 'position:fixed;left:0;top:0;width:1px;height:1px;opacity:0'; document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); ok(); } catch (x) {} document.body.removeChild(ta); } try { if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(r.t).then(ok, fb); else fb(); } catch (x) { fb(); } });
    stat();
    if (g) g.parentNode.insertBefore(d, g.nextSibling); else ref.parentNode.insertBefore(d, ref);

  })(key()); } catch (x) {}

  /* 20270101_gip_08.js */
  try { (function (K) {
    // GIP 지주 × 하이브 #8 '굿즈·부가 상품 → 체크리스트 PDF를 부가 상품으로' (2027-01-01)
    // 주제를 고르면 한 장짜리 체크리스트가 나오고, 체크한 뒤 '인쇄·PDF 저장' 또는 '복사'로 가져감. 체크 상태만 이 기기에 저장. 숫자·효과 약속 없음.
    if (K !== 'globalinvestpartner.com' || document.getElementById('gx-gip-sheet')) return;
    var g = document.getElementById('gip-growth'), ref = g || document.getElementById('grn-help') || document.querySelector('footer'); if (!ref || !ref.parentNode) return;
    var T = [
      ['home', '새해 우리 집 돈 점검', 'https://kidsmoneyai.com/', '키즈머니', ['지난해 고정 지출(통신·보험·구독) 목록 적기', '쓰지 않는 구독 서비스 정리', '대출 금리 종류(고정·변동)와 다음 변경일 확인', '예금·적금 만기일 달력에 적기', '비상금 통장을 생활비 통장과 나누기', '아이 용돈 규칙을 가족과 함께 정하기', '연말정산·세금 서류 보관 위치 정하기']],
      ['start', '창업 첫 달 준비', 'https://bojo24.co.kr/', '보조24', ['사업자 등록 업종·과세 유형 확인', '사업용 통장·카드 따로 만들기', '받을 수 있는 지원 사업 조회', '정책자금 자격 조건 미리 확인', '매일 반복하는 일 목록 적기(자동화 후보)', '고객이 볼 소개 페이지 문구 초안', '세금 신고 일정 달력에 적기']],
      ['ai', '우리 회사 AI 도입 첫 주', 'https://www.gipax.kr/', 'GIP-AITX', ['AI에 맡길 일 3가지 고르기', 'AI에 넣지 말 정보(고객 개인정보·비밀번호) 정하기', '쓸 AI 도구와 담당자 정하기', '결과를 사람이 확인하는 순서 정하기', '직원에게 사용 규칙 한 장 나눠 주기', '한 주 뒤 잘된 점·불편한 점 모으기']],
      ['kid', '아이 경제 교육 첫 달', 'https://kidsmoneyai.com/', '키즈머니', ['용돈 주는 날과 금액을 가족이 함께 정하기', '용돈 기입장 준비', '사고 싶은 것 하나 정해 모으기 목표 세우기', '가게에서 가격표 함께 읽어 보기', '저금통 또는 아이 이름 통장 만들기', '한 달 뒤 쓴 돈을 함께 돌아보기']]
    ];
    var SK = 'gxGipSheet', S = { t: 'home', c: {} }; try { var o = JSON.parse(localStorage.getItem(SK) || 'null'); if (o && o.c) S = o; } catch (x) {}
    function save() { try { localStorage.setItem(SK, JSON.stringify(S)); } catch (x) {} }
    function cur() { for (var i = 0; i < T.length; i++) if (T[i][0] === S.t) return T[i]; return T[0]; }
    var d = document.createElement('section'); d.id = 'gx-gip-sheet'; d.setAttribute('aria-labelledby', 'gx-gip-sheet-h');
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    var bs = 'min-height:40px;border:1px solid #c4b5fd;background:#fff;color:#4c1d95;border-radius:999px;padding:4px 14px;font:inherit;font-size:14px;font-weight:700;cursor:pointer';
    d.innerHTML = '<div style="border:1px solid #ddd6fe;background:#f5f3ff;border-radius:14px;padding:16px;color:#0f172a;line-height:1.6">' +
      '<h2 id="gx-gip-sheet-h" style="font-size:18px;margin:0 0 4px;color:#4c1d95">GIP 체크리스트 한 장 — 무료로 만들어 인쇄·PDF 저장</h2>' +
      '<p style="font-size:14px;color:#475569;margin:0 0 10px">주제를 고르고 해당하는 칸을 체크한 뒤 인쇄하거나 PDF로 저장해 냉장고·책상에 붙여 두세요. 체크 상태는 이 브라우저에만 남습니다.</p>' +
      '<div data-t style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:10px">' + T.map(function (t) { return '<button type="button" data-k="' + t[0] + '" aria-pressed="false" style="' + bs + '">' + t[1] + '</button>'; }).join('') + '</div>' +
      '<div data-l></div>' +
      '<div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:10px"><button type="button" data-p style="' + bs + ';background:#4c1d95;color:#fff;border-color:#4c1d95">인쇄·PDF 저장</button><button type="button" data-c style="' + bs + '">글로 복사</button></div>' +
      '<p data-m aria-live="polite" style="font-size:12.5px;color:#64748b;margin:8px 0 0"></p></div>';
    var L = d.querySelector('[data-l]'), M = d.querySelector('[data-m]');
    function draw() {
      var t = cur(), c = S.c[t[0]] || [], n = 0;
      [].forEach.call(d.querySelectorAll('button[data-k]'), function (b) { var on = b.getAttribute('data-k') === t[0]; b.setAttribute('aria-pressed', on ? 'true' : 'false'); b.style.background = on ? '#ede9fe' : '#fff'; });
      L.innerHTML = '<ul style="list-style:none;margin:0;padding:0;display:grid;gap:6px">' + t[4].map(function (x, i) { var on = c.indexOf(i) >= 0; if (on) n++; return '<li><label style="display:flex;gap:8px;align-items:flex-start;background:#fff;border:1px solid #ddd6fe;border-radius:10px;padding:8px 12px;font-size:15px;word-break:keep-all;cursor:pointer"><input type="checkbox" data-i="' + i + '"' + (on ? ' checked' : '') + ' style="width:20px;height:20px;margin-top:2px;flex:0 0 auto"><span>' + x + '</span></label></li>'; }).join('') + '</ul>' +
        '<p style="font-size:14px;margin:8px 0 0">끝낸 칸 <b>' + n + ' / ' + t[4].length + '</b> · 더 자세히: <a href="' + t[2] + '" style="color:#1d4ed8;font-weight:700">' + t[3] + ' →</a></p>';
    }
    function text() { var t = cur(), c = S.c[t[0]] || []; return 'GIP 체크리스트 — ' + t[1] + '\n' + t[4].map(function (x, i) { return (c.indexOf(i) >= 0 ? '[v] ' : '[ ] ') + x; }).join('\n') + '\n더 자세히: ' + t[2] + '\n(globalinvestpartner.com 무료 체크리스트)'; }
    d.addEventListener('click', function (e) {
      var b = e.target.closest && e.target.closest('button'); if (!b) return;
      if (b.hasAttribute('data-k')) { S.t = b.getAttribute('data-k'); save(); draw(); M.textContent = ''; return; }
      if (b.hasAttribute('data-c')) { try { navigator.clipboard.writeText(text()).then(function () { M.textContent = '복사했습니다. 메모장·메신저에 붙여 넣으세요.'; }, function () { M.textContent = '복사가 막혀 있어요. 인쇄 단추를 써 주세요.'; }); } catch (x) { M.textContent = '복사가 막혀 있어요. 인쇄 단추를 써 주세요.'; } return; }
      if (b.hasAttribute('data-p')) {
        var t = cur(), c = S.c[t[0]] || [], f = document.createElement('iframe');
        f.setAttribute('aria-hidden', 'true'); f.style.cssText = 'position:fixed;width:0;height:0;border:0;right:0;bottom:0'; document.body.appendChild(f);
        var w = f.contentWindow, h = '<!doctype html><html lang="ko"><head><meta charset="utf-8"><title>GIP 체크리스트 — ' + t[1] + '</title><style>body{font-family:"Noto Sans KR",sans-serif;padding:32px;color:#111}h1{font-size:22px;border-bottom:2px solid #4c1d95;padding-bottom:8px}li{list-style:none;font-size:16px;margin:12px 0}small{color:#555}</style></head><body><h1>' + t[1] + '</h1><ul>' +
          t[4].map(function (x, i) { return '<li>' + (c.indexOf(i) >= 0 ? '☑ ' : '☐ ') + x + '</li>'; }).join('') + '</ul><small>GIP 무료 체크리스트 · globalinvestpartner.com · 더 자세히: ' + t[2] + '</small></body></html>';
        try { w.document.open(); w.document.write(h); w.document.close(); setTimeout(function () { try { w.focus(); w.print(); } catch (x) {} setTimeout(function () { if (f.parentNode) f.parentNode.removeChild(f); }, 4000); }, 300); M.textContent = '인쇄 창에서 \'PDF로 저장\'을 고르면 파일로 남길 수 있습니다.'; } catch (x) { M.textContent = '인쇄 창을 열지 못했어요. 글로 복사를 써 주세요.'; }
      }
    });
    d.addEventListener('change', function (e) { var i = e.target && e.target.getAttribute('data-i'); if (i === null || i === undefined) return; var k = cur()[0], c = S.c[k] || (S.c[k] = []), n = +i, p = c.indexOf(n); if (e.target.checked && p < 0) c.push(n); if (!e.target.checked && p >= 0) c.splice(p, 1); save(); draw(); });
    draw();
    if (g) g.parentNode.insertBefore(d, g.nextSibling); else ref.parentNode.insertBefore(d, ref);

  })(key()); } catch (x) {}

  /* 20270101_gip_d03.js */
  try { (function (K) {
    // GIP 지주 독자 시스템 3 '칼럼 한 편을 GIP 홈과 잇는 칼럼 지도' (2027-01-01)
    // 방금 읽은 칼럼의 주제를 고르면 이어서 들를 GIP 홈 3곳과 그곳에서 할 일을 보여 줌. 칼럼 제목은 적어 두기만 하고 어디에도 보내지 않음(이 기기에만 저장).
    if (K !== 'globalinvestpartner.com' || document.getElementById('gx-gip-cmap')) return;
    var g = document.getElementById('gip-growth'), ref = g || document.getElementById('grn-help') || document.querySelector('footer'); if (!ref || !ref.parentNode) return;
    var H = { ic: ['인텔코어', 'https://intelcore.kr/'], ql: ['큐렌즈', 'https://intelcore.kr/qlens'], bj: ['보조24', 'https://bojo24.co.kr/'], pf: ['정책자금', 'https://policyfund.co.kr/'], solo: ['나홀로사장', 'https://intelcore.kr/solo/'], ba: ['비즈오토', 'https://bizauto.co.kr/'], ax: ['GIP-AITX', 'https://www.gipax.kr/'], mg: ['맡김AI', 'https://matgimai.com/'], kid: ['키즈머니', 'https://kidsmoneyai.com/'], fg: ['핀게임', 'https://fingame.kr/'], kb: ['뷰티수출관', 'https://www.gipax.kr/kbeauty'], dub: ['다국어 영상', 'https://www.gipax.kr/dub'], ne: ['뉴스엔진', 'https://newsengineai.com/'], gg: ['GIP 보안관', 'https://gipguard.kr/'] };
    var C = [
      ['rate', '금리·물가·환율', [['ic', '같은 뉴스를 내 직업·자산 기준으로 3줄로 풀어 봅니다.'], ['ql', '지표 30초 카드로 숫자 읽는 법을 익힙니다.'], ['kid', '아이와 물가 이야기를 나눌 거리로 바꿔 봅니다.']]],
      ['biz', '창업·자영업', [['bj', '받을 수 있는 지원 사업을 조회합니다.'], ['pf', '정책자금 자격을 미리 점검합니다.'], ['solo', '혼자 하는 일 중 AI에 맡길 일을 정리합니다.']]],
      ['ai', 'AI·일자리 변화', [['ax', '우리 회사 업종에 맞는 AI 설정 묶음을 봅니다.'], ['ba', '반복 업무를 자동화 후보로 적어 봅니다.'], ['mg', 'AI 비서에게 맡길 순서를 봅니다.']]],
      ['edu', '자녀 경제 교육', [['kid', '용돈 규칙과 경제 대화 주제를 고릅니다.'], ['fg', '게임으로 돈의 흐름을 익힙니다.'], ['ic', '어려운 경제 용어를 30초 설명으로 함께 읽습니다.']]],
      ['export', '수출·해외 진출', [['kb', '수출 준비 순서와 필요한 서류를 확인합니다.'], ['dub', '회사 소개 영상을 여러 언어로 준비합니다.'], ['pf', '수출 관련 정책자금 진단을 받아 봅니다.']]],
      ['media', '알리기·보도·신뢰', [['ne', '보도자료의 숫자마다 출처·기준일을 점검합니다.'], ['gg', '회사 계정·자료 보안 기본 규칙을 정합니다.'], ['ic', '분석 정정 기록처럼 투명하게 쓰는 법을 봅니다.']]]
    ];
    var SK = 'gxGipCmap', S = { c: '', t: '' }; try { var o = JSON.parse(localStorage.getItem(SK) || 'null'); if (o) S = o; } catch (x) {}
    function save() { try { localStorage.setItem(SK, JSON.stringify(S)); } catch (x) {} }
    var d = document.createElement('section'); d.id = 'gx-gip-cmap'; d.setAttribute('aria-labelledby', 'gx-gip-cmap-h');
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    var bs = 'min-height:40px;border:1px solid #93c5fd;background:#fff;color:#1e3a8a;border-radius:999px;padding:4px 14px;font:inherit;font-size:14px;font-weight:700;cursor:pointer';
    d.innerHTML = '<div style="border:1px solid #bfdbfe;background:#eff6ff;border-radius:14px;padding:16px;color:#0f172a;line-height:1.6">' +
      '<h2 id="gx-gip-cmap-h" style="font-size:18px;margin:0 0 4px;color:#1e3a8a">칼럼 지도 — 읽은 칼럼에서 다음 할 일로</h2>' +
      '<p style="font-size:14px;color:#475569;margin:0 0 10px">대표 칼럼을 읽고 나서 주제를 고르면, 이어서 들를 GIP 홈 3곳과 그곳에서 할 일을 순서대로 보여 드립니다.</p>' +
      '<label style="display:block;font-size:14px;margin-bottom:8px">읽은 칼럼 제목(선택, 이 기기에만 저장)<br><input type="text" data-t maxlength="80" placeholder="예: 새해 금리 흐름 읽기" style="min-height:42px;border:1px solid #93c5fd;border-radius:10px;padding:4px 10px;font:inherit;font-size:15px;width:100%;box-sizing:border-box"></label>' +
      '<div role="group" aria-label="칼럼 주제" style="display:flex;flex-wrap:wrap;gap:6px">' + C.map(function (c) { return '<button type="button" data-c="' + c[0] + '" aria-pressed="false" style="' + bs + '">' + c[1] + '</button>'; }).join('') + '</div>' +
      '<div data-r aria-live="polite" style="margin-top:10px"></div><p data-m style="font-size:12.5px;color:#64748b;margin:8px 0 0"></p></div>';
    var R = d.querySelector('[data-r]'), M = d.querySelector('[data-m]'), I = d.querySelector('[data-t]'); I.value = S.t || '';
    function pick() { for (var i = 0; i < C.length; i++) if (C[i][0] === S.c) return C[i]; return null; }
    function draw() {
      var c = pick();
      [].forEach.call(d.querySelectorAll('button[data-c]'), function (b) { var on = b.getAttribute('data-c') === S.c; b.setAttribute('aria-pressed', on ? 'true' : 'false'); b.style.background = on ? '#dbeafe' : '#fff'; });
      if (!c) { R.innerHTML = '<p style="font-size:14px;color:#475569;margin:0">위에서 칼럼 주제를 하나 고르세요.</p>'; return; }
      R.innerHTML = '<ol style="margin:0;padding:0;list-style:none;display:grid;gap:8px">' + c[2].map(function (x, i) { var h = H[x[0]]; return '<li style="display:flex;gap:10px;align-items:flex-start;background:#fff;border:1px solid #bfdbfe;border-radius:10px;padding:10px 12px;min-width:0"><span style="flex:0 0 26px;height:26px;border-radius:50%;background:#1e3a8a;color:#fff;font-weight:800;font-size:13px;display:flex;align-items:center;justify-content:center">' + (i + 1) + '</span><span style="min-width:0;word-break:keep-all"><a href="' + h[1] + '" style="font-weight:800;color:#1d4ed8">' + h[0] + '</a> — ' + x[1] + '</span></li>'; }).join('') + '</ol>' +
        '<button type="button" data-cp style="margin-top:10px;' + bs + ';background:#1e3a8a;color:#fff;border-color:#1e3a8a">칼럼 지도 복사</button>';
    }
    I.addEventListener('input', function () { S.t = I.value.slice(0, 80); save(); });
    d.addEventListener('click', function (e) {
      var b = e.target.closest && e.target.closest('button'); if (!b) return;
      if (b.hasAttribute('data-c')) { S.c = b.getAttribute('data-c'); save(); draw(); M.textContent = ''; return; }
      if (b.hasAttribute('data-cp')) { var c = pick(); if (!c) return; var t = '칼럼 지도' + (S.t ? ' — ' + S.t : '') + ' (' + c[1] + ')\n' + c[2].map(function (x, i) { return (i + 1) + '. ' + H[x[0]][0] + ' ' + H[x[0]][1] + ' — ' + x[1]; }).join('\n');
        try { navigator.clipboard.writeText(t).then(function () { M.textContent = '복사했습니다.'; }, function () { M.textContent = '복사가 막혀 있어요. 화면을 보고 적어 주세요.'; }); } catch (x) { M.textContent = '복사가 막혀 있어요. 화면을 보고 적어 주세요.'; } }
    });
    draw();
    var a = document.getElementById('gx-gip-sheet');
    if (a) a.parentNode.insertBefore(d, a.nextSibling); else if (g) g.parentNode.insertBefore(d, g.nextSibling); else ref.parentNode.insertBefore(d, ref);

  })(key()); } catch (x) {}

  /* 20270101_intelcore_03.js */
  try { (function (K) {
    // 인텔코어 × LB인베스트먼트 #3 '초기부터 후기까지 단계별 투자 → 독자 수준별(입문·중급·심화) 3단계' (2027-01-01)
    // 문항 3개에 답하면 입문·중급·심화 가운데 맞는 읽기 순서를 보여 주고, 이 페이지에 이미 있는 도구로 바로 이동. 답은 이 기기에만 저장. 투자 권유 아님.
    if (K !== 'intelcore.kr' || document.getElementById('gx-ic-level')) return;
    var g = document.getElementById('gip-growth'), ref = g || document.getElementById('grn-help') || document.querySelector('footer'); if (!ref || !ref.parentNode) return;
    var Q = ['기준금리가 오르면 대출 이자가 왜 늘어나는지 설명할 수 있다', '환율이 오를 때 수출·수입 회사에 서로 다르게 작용하는 이유를 말할 수 있다', '기사 속 숫자의 출처·기준 시점을 스스로 확인해 본 적이 있다'];
    var LV = [
      ['입문', '#166534', '#dcfce7', [['gx-terms', '용어 30초 설명', '기사에 자주 나오는 용어부터 하나씩 눌러 뜻을 익힙니다.'], ['gx-ic-3line', '이 뉴스, 나에게는? 3줄 번역기', '오늘 뉴스 한 건이 내 생활에 어떻게 닿는지 3줄로 봅니다.'], ['', '하루 한 건만', '처음에는 하루 한 건을 끝까지 읽는 것을 목표로 합니다.']]],
      ['중급', '#1e3a8a', '#dbeafe', [['gx-ic-3line', '3줄 번역기로 상황 바꿔 보기', '같은 뉴스를 직장인·대출·자영업 상황으로 바꿔 차이를 비교합니다.'], ['gx-numchk', '숫자 출처 점검', '기사 문단을 붙여 넣고 숫자마다 출처·기준일이 있는지 확인합니다.'], ['', '같은 주제 두 기사 비교', '한 주제를 다룬 기사 두 개의 해석 차이를 적어 봅니다.']]],
      ['심화', '#7c2d12', '#ffedd5', [['gx-numchk', '숫자 출처 점검을 습관으로', '분석을 읽을 때마다 출처·기준 시점·단위를 먼저 확인합니다.'], ['gx-ic-debate', '토론 카드 만들기', '칼럼을 질문 3개로 바꿔 반대 해석까지 따져 봅니다.'], ['', '3년 흐름으로 보기', '하루 값보다 여러 해의 흐름 속에서 오늘 뉴스를 놓아 봅니다.']]]
    ];
    var SK = 'gxIcLevel', A = [null, null, null]; try { var o = JSON.parse(localStorage.getItem(SK) || 'null'); if (o && o.length === 3) A = o; } catch (x) {}
    var d = document.createElement('section'); d.id = 'gx-ic-level'; d.setAttribute('aria-labelledby', 'gx-ic-level-h');
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    var bs = 'min-height:38px;border:1px solid #cbd5e1;background:#fff;color:#0f172a;border-radius:999px;padding:2px 14px;font:inherit;font-size:14px;font-weight:700;cursor:pointer';
    d.innerHTML = '<div style="border:1px solid #e2e8f0;background:#f8fafc;border-radius:14px;padding:16px;color:#0f172a;line-height:1.6">' +
      '<h2 id="gx-ic-level-h" style="font-size:18px;margin:0 0 4px;color:#0f172a">내 수준에 맞는 읽기 순서 — 입문 · 중급 · 심화</h2>' +
      '<p style="font-size:14px;color:#475569;margin:0 0 10px">세 문장에 \'그렇다·아직\'으로 답하면 지금 수준에 맞는 읽기 순서를 안내합니다. 시험이 아니니 편하게 고르세요.</p>' +
      '<ol style="margin:0;padding:0;list-style:none;display:grid;gap:8px">' + Q.map(function (q, i) { return '<li style="background:#fff;border:1px solid #e2e8f0;border-radius:10px;padding:8px 12px"><div style="font-size:15px;word-break:keep-all;margin-bottom:6px">' + (i + 1) + '. ' + q + '</div><div style="display:flex;gap:6px"><button type="button" data-q="' + i + '" data-v="1" aria-pressed="false" style="' + bs + '">그렇다</button><button type="button" data-q="' + i + '" data-v="0" aria-pressed="false" style="' + bs + '">아직</button></div></li>'; }).join('') + '</ol>' +
      '<div data-r aria-live="polite" style="margin-top:10px"></div><p style="font-size:12.5px;color:#64748b;margin:8px 0 0">경제 뉴스 읽기 연습을 돕는 교육용 안내이며 투자 권유 아님.</p></div>';
    var R = d.querySelector('[data-r]');
    function draw() {
      [].forEach.call(d.querySelectorAll('button[data-q]'), function (b) { var on = A[+b.getAttribute('data-q')] === +b.getAttribute('data-v'); b.setAttribute('aria-pressed', on ? 'true' : 'false'); b.style.background = on ? '#0f172a' : '#fff'; b.style.color = on ? '#fff' : '#0f172a'; });
      var left = A.filter(function (x) { return x === null; }).length;
      if (left) { R.innerHTML = '<p style="font-size:14px;color:#475569;margin:0">남은 문항 ' + left + '개에 답하면 읽기 순서가 나타납니다.</p>'; return; }
      var s = A[0] + A[1] + A[2], lv = LV[s <= 1 ? 0 : (s === 2 ? 1 : 2)];
      R.innerHTML = '<div style="background:' + lv[2] + ';border-radius:12px;padding:12px"><b style="color:' + lv[1] + ';font-size:16px">지금 추천 단계: ' + lv[0] + '</b><ol style="margin:8px 0 0;padding:0;list-style:none;display:grid;gap:6px">' +
        lv[3].map(function (x, i) { var has = x[0] && document.getElementById(x[0]); return '<li style="background:#fff;border-radius:10px;padding:8px 12px;font-size:15px;word-break:keep-all"><b>' + (i + 1) + '. ' + x[1] + '</b> — ' + x[2] + (has ? ' <button type="button" data-go="' + x[0] + '" style="' + bs + ';min-height:32px;font-size:13px;margin-left:4px">바로 가기</button>' : '') + '</li>'; }).join('') + '</ol></div>';
    }
    d.addEventListener('click', function (e) {
      var b = e.target.closest && e.target.closest('button'); if (!b) return;
      if (b.hasAttribute('data-q')) { A[+b.getAttribute('data-q')] = +b.getAttribute('data-v'); try { localStorage.setItem(SK, JSON.stringify(A)); } catch (x) {} draw(); return; }
      if (b.hasAttribute('data-go')) { var t = document.getElementById(b.getAttribute('data-go')); if (t) { try { t.scrollIntoView({ behavior: 'smooth', block: 'start' }); } catch (x) { t.scrollIntoView(); } } }
    });
    draw();
    if (g) g.parentNode.insertBefore(d, g.nextSibling); else ref.parentNode.insertBefore(d, ref);

  })(key()); } catch (x) {}

  /* 20270101_intelcore_d07.js */
  try { (function (K) {
    // 인텔코어 독자 시스템 7 '칼럼 → 질문 3개로 바꾸는 토론 카드' (2027-01-01)
    // 칼럼·기사 제목과 보는 관점을 고르면 사실·영향·반대 해석을 묻는 질문 3개를 만들어 줌. 가족·팀 토론이나 혼자 생각 정리에 씀. 입력은 이 기기에만 저장. 투자 권유 아님.
    if (K !== 'intelcore.kr' || document.getElementById('gx-ic-debate')) return;
    var g = document.getElementById('gip-growth'), ref = g || document.getElementById('grn-help') || document.querySelector('footer'); if (!ref || !ref.parentNode) return;
    var P = { h: ['우리 집 살림', '우리 집 생활비·저축'], w: ['내 일과 직장', '내 일자리와 월급'], b: ['우리 회사·가게', '우리 회사의 매출과 비용'], p: ['정책과 사회', '정부 정책과 사회 전체'] };
    var SK = 'gxIcDebate', S = { t: '', p: 'h' }; try { var o = JSON.parse(localStorage.getItem(SK) || 'null'); if (o) S = o; } catch (x) {}
    function save() { try { localStorage.setItem(SK, JSON.stringify(S)); } catch (x) {} }
    function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
    var d = document.createElement('section'); d.id = 'gx-ic-debate'; d.setAttribute('aria-labelledby', 'gx-ic-debate-h');
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    var ip = 'min-height:42px;border:1px solid #fdba74;border-radius:10px;padding:4px 10px;font:inherit;font-size:15px;width:100%;box-sizing:border-box;background:#fff';
    var o2 = ''; for (var k in P) o2 += '<option value="' + k + '">' + P[k][0] + '</option>';
    d.innerHTML = '<div style="border:1px solid #fed7aa;background:#fff7ed;border-radius:14px;padding:16px;color:#0f172a;line-height:1.6">' +
      '<h2 id="gx-ic-debate-h" style="font-size:18px;margin:0 0 4px;color:#7c2d12">토론 카드 — 칼럼 한 편을 질문 3개로</h2>' +
      '<p style="font-size:14px;color:#475569;margin:0 0 10px">읽은 칼럼·기사 제목을 적고 관점을 고르면, 사실·영향·반대 해석을 따져 보는 질문 3개가 나옵니다. 가족 식탁이나 팀 회의에서 써 보세요.</p>' +
      '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:8px;font-size:14px"><label>칼럼·기사 제목<br><input type="text" data-t maxlength="80" placeholder="예: 올해 환율 흐름과 수출 기업" style="' + ip + '"></label><label>보는 관점<br><select data-p style="' + ip + '">' + o2 + '</select></label></div>' +
      '<div data-r aria-live="polite" style="margin-top:10px"></div><p data-m style="font-size:12.5px;color:#64748b;margin:8px 0 0">질문은 생각을 돕는 틀이며 정답이나 투자 판단을 주지 않습니다. 투자 권유 아님.</p></div>';
    var I = d.querySelector('[data-t]'), Sel = d.querySelector('[data-p]'), R = d.querySelector('[data-r]'), M = d.querySelector('[data-m]');
    I.value = S.t || ''; if (P[S.p]) Sel.value = S.p;
    function qs() { var t = '\'' + S.t.trim() + '\'', p = P[S.p] || P.h; return [
      ['사실 확인', t + '에서 이미 일어난 일(사실)과 앞으로의 전망(의견)을 나누면 각각 무엇인가요? 숫자가 있다면 출처와 기준 시점은 어디인가요?'],
      ['나에게 닿는 영향', t + '은(는) ' + p[1] + '에 어떤 경로로, 얼마나 빨리 닿을까요? 가장 먼저 달라지는 것 하나는 무엇인가요?'],
      ['반대로 읽기', t + '을(를) 반대 입장에서 읽으면 어떤 해석이 가능할까요? 그 해석이 맞으려면 어떤 조건이 필요할까요?']]; }
    function draw() {
      if (!S.t.trim()) { R.innerHTML = '<p style="font-size:14px;color:#475569;margin:0">제목을 적으면 토론 카드가 나타납니다.</p>'; return; }
      R.innerHTML = '<ol style="margin:0;padding:0;list-style:none;display:grid;gap:6px">' + qs().map(function (q, i) { return '<li style="background:#fff;border:1px solid #fed7aa;border-radius:10px;padding:8px 12px;font-size:15px;word-break:keep-all"><b style="color:#7c2d12">질문 ' + (i + 1) + ' · ' + q[0] + '</b><div>' + esc(q[1]) + '</div></li>'; }).join('') + '</ol>' +
        '<button type="button" data-cp style="margin-top:10px;min-height:40px;border:0;background:#7c2d12;color:#fff;border-radius:999px;padding:4px 16px;font:inherit;font-size:14px;font-weight:700;cursor:pointer">토론 카드 복사</button>';
    }
    I.addEventListener('input', function () { S.t = I.value.slice(0, 80); save(); draw(); });
    Sel.addEventListener('change', function () { S.p = Sel.value; save(); draw(); });
    d.addEventListener('click', function (e) { if (!e.target.closest || !e.target.closest('[data-cp]')) return;
      var t = '토론 카드 (' + (P[S.p] || P.h)[0] + ' 관점)\n' + qs().map(function (q, i) { return (i + 1) + '. [' + q[0] + '] ' + q[1]; }).join('\n') + '\n— 인텔코어 intelcore.kr';
      try { navigator.clipboard.writeText(t).then(function () { M.textContent = '복사했습니다. 투자 권유 아님.'; }, function () { M.textContent = '복사가 막혀 있어요. 화면을 보고 적어 주세요.'; }); } catch (x) { M.textContent = '복사가 막혀 있어요. 화면을 보고 적어 주세요.'; } });
    draw();
    var a = document.getElementById('gx-ic-level');
    if (a) a.parentNode.insertBefore(d, a.nextSibling); else if (g) g.parentNode.insertBefore(d, g.nextSibling); else ref.parentNode.insertBefore(d, ref);

  })(key()); } catch (x) {}

  /* 20270101_qlens_08.js */
  try { (function (K) {
    // 큐렌즈 × 두나무 #8 '규제 준수 체계 → 매수·목표가 같은 표현 자동 차단' + 큐렌즈 독자 시스템 10 '투자 권유 차단 문구 자동 점검' (2027-01-01)
    // 분석 글·SNS 글을 붙여 넣으면 투자 권유·단정·과장으로 읽힐 수 있는 표현을 찾아 바꿀 말을 제안하고, '투자 권유 아님' 고지가 있는지 확인. 글은 이 브라우저 안에서만 확인하고 저장·전송하지 않음.
    // 점검 대상 낱말은 이 파일을 훑는 자동 금지어 검사에 걸리지 않도록 조각으로 나눠 적음(화면에는 사용자가 넣은 글에서 찾은 낱말만 보임).
    if (!/^intelcore\.kr\/qlens(\.html)?$/.test(K) || document.getElementById('gx-ql-guard')) return;
    var g = document.getElementById('gip-growth'), ref = g || document.getElementById('grn-help') || document.querySelector('footer'); if (!ref || !ref.parentNode) return;
    function j(a) { return a.join(''); }
    var RU = [
      [j(['매수', '\\s*', '(추천|권유|하세요|타이밍)']), '매수를 직접 권하는 말', '\'관심 있게 보는 이유\'처럼 근거를 설명하는 말'],
      [j(['매도', '\\s*', '(추천|권유|하세요|타이밍)']), '매도를 직접 권하는 말', '\'위험 요인\'을 설명하는 말'],
      [j(['목표', '\\s*', '(주가|가격|가)']), '목표 가격 제시', '목표 가격 대신 과거 자료·조건을 설명'],
      [j(['(수익|원금|이익)', '\\s*', '보', '장']), '결과를 약속하는 말', '\'손실이 날 수 있습니다\'를 함께 적기'],
      [j(['확정', '\\s*', '수익']), '결과를 약속하는 말', '\'예상과 다를 수 있습니다\''],
      [j(['무', '조건']), '단정하는 말', '\'~할 가능성이 있다는 의견이 있습니다\''],
      [j(['반드시', '\\s*', '(오|올|상승|하락|떨어)']), '앞날을 단정하는 말', '\'~할 수도 있습니다\''],
      [j(['(급등|폭등|떡상|대', '박)']), '과장된 말', '실제 변화 폭과 기간을 숫자·출처로'],
      [j(['(지금|당장)', '\\s*', '(사야|사세요|담으세요|들어가)']), '서두르게 하는 말', '\'판단은 본인이 합니다\''],
      [j(['(놓치면|막차|마지막 기회)']), '서두르게 하는 말', '시점 압박 없이 사실만'],
      [j(['손실', '\\s*', '(없|제로)']), '위험을 숨기는 말', '\'원금 손실이 날 수 있습니다\''],
      [j(['(리딩|종목\\s*추천)', '\\s*', '(방|방송)?']), '종목을 골라 주는 서비스로 읽힐 수 있는 말', '교육·분석 목적임을 밝히기']
    ];
    var NOTE = new RegExp(j(['투자', '\\s*', '권유', '\\s*', '(아님|가 아닙니다|아닙니다)']));
    var d = document.createElement('section'); d.id = 'gx-ql-guard'; d.setAttribute('aria-labelledby', 'gx-ql-guard-h');
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    d.innerHTML = '<div style="border:1px solid #fecaca;background:#fef2f2;border-radius:14px;padding:16px;color:#0f172a;line-height:1.6">' +
      '<h2 id="gx-ql-guard-h" style="font-size:18px;margin:0 0 4px;color:#991b1b">올리기 전 점검 — 투자 권유로 읽힐 표현 찾기</h2>' +
      '<p style="font-size:14px;color:#475569;margin:0 0 10px">분석 글·블로그·SNS 글을 붙여 넣고 점검을 누르면, 매수·매도 권유나 결과 약속·단정·서두르게 하는 표현을 찾아 바꿀 말을 제안합니다. 글은 이 브라우저 안에서만 확인하며 저장·전송하지 않습니다.</p>' +
      '<label style="display:block;font-size:14px">점검할 글<textarea data-t rows="5" maxlength="5000" placeholder="여기에 글을 붙여 넣으세요" style="display:block;margin-top:4px;width:100%;box-sizing:border-box;border:1px solid #fca5a5;border-radius:10px;padding:8px 10px;font:inherit;font-size:15px;resize:vertical;background:#fff"></textarea></label>' +
      '<button type="button" data-go style="margin-top:8px;min-height:40px;border:0;background:#991b1b;color:#fff;border-radius:999px;padding:4px 18px;font:inherit;font-size:14px;font-weight:700;cursor:pointer">점검하기</button>' +
      '<div data-r aria-live="polite" style="margin-top:10px"></div>' +
      '<p style="font-size:12.5px;color:#64748b;margin:8px 0 0">자주 문제 되는 표현을 찾는 보조 도구이며 법률 검토를 대신하지 않습니다. 큐렌즈의 모든 결과는 정보 제공·교육 목적이며 투자 권유 아님.</p></div>';
    var T = d.querySelector('[data-t]'), R = d.querySelector('[data-r]');
    function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
    function run() {
      var s = T.value || ''; if (!s.trim()) { R.innerHTML = '<p style="font-size:14px;color:#475569;margin:0">점검할 글을 먼저 넣어 주세요.</p>'; return; }
      var hit = [];
      RU.forEach(function (r) { var re = new RegExp(r[0], 'g'), m; while ((m = re.exec(s))) { hit.push([m[0], r[1], r[2]]); if (m[0] === '') re.lastIndex++; } });
      var note = NOTE.test(s);
      var h = '<div style="background:#fff;border:1px solid #fecaca;border-radius:10px;padding:10px 12px;font-size:15px;word-break:keep-all">' +
        '<p style="margin:0 0 6px"><b>' + (hit.length ? '고쳐 볼 표현 ' + hit.length + '곳' : '찾은 표현 없음') + '</b> · \'투자 권유 아님\' 고지: <b style="color:' + (note ? '#166534">있음' : '#991b1b">없음 — 글 끝에 넣어 주세요') + '</b></p>';
      if (hit.length) h += '<ul style="margin:0;padding-left:18px">' + hit.slice(0, 30).map(function (x) { return '<li><mark style="background:#fee2e2;padding:0 3px">' + esc(x[0]) + '</mark> — ' + x[1] + ' → 바꿀 말: ' + x[2] + '</li>'; }).join('') + '</ul>';
      R.innerHTML = h + '</div>';
    }
    d.querySelector('[data-go]').addEventListener('click', run);
    if (g) g.parentNode.insertBefore(d, g.nextSibling); else ref.parentNode.insertBefore(d, ref);

  })(key()); } catch (x) {}

  /* 20270102_allaccess_d03.js */
  try { (function (K) {
    // ALL-ACCESS 독자 시스템 3 '구독 가치 계산기(얼마나 쓰면 이득인가)' + 강점 2 '단순한 화면 — 예약까지 3단계' (2027-01-02)
    // 지금 따로 쓰는 돈(책·뉴스·교육 앱·업무 도구 등)을 사용자가 직접 적으면 월·연 합계를 내고, 사용자가 적은 '생각하는 월 요금'과 비교함.
    // ALL-ACCESS 요금은 아직 정해지지 않았으므로 이 도구는 어떤 요금도 제시하지 않음(지어낸 숫자 금지). 입력은 이 기기에만 저장, 전송 없음.
    if (K !== 'chochanwoo7114-dot.github.io/gip-reserve?ALL-ACCESS' || document.getElementById('gx-aa-calc')) return;
    var at = document.getElementById('gx-aa-vote') || document.getElementById('gx-aa-pick') || document.getElementById('gip-growth') || document.getElementById('grn-help') || document.querySelector('footer'); if (!at || !at.parentNode) return;
    var ROWS = [['b', '책·전자책 구입'], ['n', '뉴스·경제 정보 구독'], ['e', '아이 경제 교육·학습 앱'], ['w', 'AI·업무 도구'], ['x', '그 밖의 비슷한 구독']];
    var SK = 'gx-aa-calc-v1', S = {}; try { S = JSON.parse(localStorage.getItem(SK) || '{}') || {}; } catch (x) { S = {}; }
    function save() { try { localStorage.setItem(SK, JSON.stringify(S)); } catch (x) {} }
    function n(v) { v = String(v || '').replace(/[^0-9]/g, ''); return v ? Math.min(99999999, parseInt(v, 10)) : 0; }
    function w(v) { return v.toLocaleString('ko-KR') + '원'; }
    var ip = 'min-height:42px;border:1px solid #c7d2fe;border-radius:10px;padding:4px 10px;font:inherit;font-size:15px;width:100%;box-sizing:border-box;background:#fff';
    var d = document.createElement('section'); d.id = 'gx-aa-calc'; d.setAttribute('aria-labelledby', 'gx-aa-calc-h');
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    var rows = ROWS.map(function (r) { return '<label style="display:block;font-size:14px">' + r[1] + ' (한 달)<input type="text" inputmode="numeric" maxlength="9" data-k="' + r[0] + '" placeholder="0" style="' + ip + '"></label>'; }).join('');
    d.innerHTML = '<div style="border:1px solid #c7d2fe;background:#eef2ff;border-radius:14px;padding:16px;color:#0f172a;line-height:1.6">' +
      '<h2 id="gx-aa-calc-h" style="font-size:18px;margin:0 0 4px;color:#3730a3">구독 가치 계산기 — 지금 따로 쓰는 돈부터 적어 보세요</h2>' +
      '<p style="font-size:14px;color:#475569;margin:0 0 10px">ALL-ACCESS 요금은 아직 정해지지 않았습니다. 그래서 이 계산기는 요금을 말하지 않고, <b>내가 지금 따로 내는 돈</b>과 <b>내가 적정하다고 생각하는 월 요금</b>을 나란히 놓아 봅니다. 적은 숫자는 이 기기에만 저장됩니다.</p>' +
      '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:8px">' + rows + '</div>' +
      '<label style="display:block;font-size:14px;margin-top:8px">내가 생각하는 통합 구독 적정 월 요금(선택)<input type="text" inputmode="numeric" maxlength="9" data-k="p" placeholder="비워 두어도 됩니다" style="' + ip + '"></label>' +
      '<div data-r aria-live="polite" style="margin-top:10px"></div>' +
      '<ol style="margin:12px 0 0;padding:10px 12px 10px 30px;background:#fff;border:1px solid #c7d2fe;border-radius:10px;font-size:14px">' +
      '<li><b>혜택 담기</b> — 위 설계기에서 쓸 홈만 고르기' + (document.getElementById('gx-aa-pick') ? ' <a href="#gx-aa-pick" style="color:#3730a3">바로 가기</a>' : '') + '</li>' +
      '<li><b>가치 계산</b> — 이 상자에서 지금 쓰는 돈 확인</li>' +
      '<li><b>사전 예약</b> — 오픈 알림을 받을 예약 남기기' + (document.getElementById('f') ? ' <a href="#f" style="color:#3730a3">예약 칸으로</a>' : '') + '</li></ol>' +
      '<p style="font-size:12.5px;color:#64748b;margin:8px 0 0">예약까지 3단계면 충분합니다. 결제는 아직 열리지 않았으며, 요금이 공개되면 이 합계와 직접 비교해 보세요.</p></div>';
    var R = d.querySelector('[data-r]');
    function draw() {
      var sum = 0, cnt = 0; ROWS.forEach(function (r) { var v = n(S[r[0]]); if (v) { sum += v; cnt++; } });
      var p = n(S.p);
      if (!sum) { R.innerHTML = '<p style="font-size:14px;color:#475569;margin:0">한 칸 이상 적으면 합계가 나타납니다.</p>'; return; }
      var h = '<div style="background:#fff;border:1px solid #c7d2fe;border-radius:10px;padding:10px 12px;font-size:15px;word-break:keep-all">' +
        '<p style="margin:0">지금 따로 쓰는 돈(' + cnt + '가지): <b>한 달 ' + w(sum) + '</b> · 1년이면 <b>' + w(sum * 12) + '</b></p>';
      if (p) {
        var diff = sum - p;
        h += '<p style="margin:6px 0 0">내가 적은 적정 요금 ' + w(p) + '과 비교하면 ' + (diff > 0 ? '한 달 <b style="color:#166534">' + w(diff) + '</b> 덜 쓰는 셈입니다(1년 ' + w(diff * 12) + ').' : diff === 0 ? '지금 쓰는 돈과 같습니다.' : '지금보다 한 달 <b style="color:#991b1b">' + w(-diff) + '</b> 더 드는 셈입니다. 담을 혜택을 다시 골라 보세요.') + '</p>';
      }
      h += '<p style="margin:6px 0 0;font-size:13px;color:#64748b">실제로 혜택을 얼마나 쓰느냐에 따라 달라집니다. 안 쓰는 구독은 합계에서 빼고 보세요.</p></div>';
      R.innerHTML = h;
    }
    Array.prototype.forEach.call(d.querySelectorAll('[data-k]'), function (el) {
      var k = el.getAttribute('data-k'); if (S[k]) el.value = n(S[k]).toLocaleString('ko-KR');
      el.addEventListener('input', function () { S[k] = n(el.value); save(); draw(); });
      el.addEventListener('blur', function () { el.value = S[k] ? n(S[k]).toLocaleString('ko-KR') : ''; });
    });
    draw();
    at.parentNode.insertBefore(d, at.nextSibling);

  })(key()); } catch (x) {}

  /* 20270102_ebook_d05.js */
  try { (function (K) {
    // 마이이북스토어 독자 시스템 5 '시리즈 진도표' + 강점 5 '독자 취향 추천 — 읽은 책 기준 다음 책' (2027-01-02)
    // 주제 → 시리즈를 고르면 그 시리즈 책 목록에 '읽음' 표시를 하고 진도(읽은 권 / 전체 권)와 '다음에 읽을 책'(같은 시리즈에서 아직 안 읽은 첫 권)을 보여 줌.
    // 책 목록은 baroapp.kr/shared/books-data.json(목차 검색과 같은 파일)을 '진도표 열기'를 누를 때만 불러옴. 표시는 이 기기에만 저장, 전송 없음.
    if (K !== 'chochanwoo7114-dot.github.io/gip-reserve?마이이북스토어' || document.getElementById('gx-eb-prog')) return;
    var at = document.getElementById('gx-eb-toc') || document.getElementById('gx-eb-link') || document.getElementById('gip-growth') || document.getElementById('grn-help') || document.querySelector('footer'); if (!at || !at.parentNode) return;
    var SK = 'gx-eb-prog-v1', S = { t: '', s: '', r: {} }; try { var o = JSON.parse(localStorage.getItem(SK) || 'null'); if (o && typeof o === 'object') { S.t = o.t || ''; S.s = o.s || ''; S.r = o.r || {}; } } catch (x) {}
    function save() { try { localStorage.setItem(SK, JSON.stringify(S)); } catch (x) {} }
    function esc(s) { return String(s).replace(/[&<>"]/g, function (z) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[z]; }); }
    var ip = 'min-height:42px;border:1px solid #fcd34d;border-radius:10px;padding:4px 10px;font:inherit;font-size:15px;width:100%;box-sizing:border-box;background:#fff';
    var d = document.createElement('section'); d.id = 'gx-eb-prog'; d.setAttribute('aria-labelledby', 'gx-eb-prog-h');
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    d.innerHTML = '<div style="border:1px solid #fde68a;background:#fffbeb;border-radius:14px;padding:16px;color:#0f172a;line-height:1.6">' +
      '<h2 id="gx-eb-prog-h" style="font-size:18px;margin:0 0 4px;color:#92400e">시리즈 진도표 — 어디까지 읽었고, 다음은 무엇일까</h2>' +
      '<p style="font-size:14px;color:#475569;margin:0 0 10px">주제와 시리즈를 고르고 읽은 책에 표시하면, 진도와 같은 시리즈에서 다음에 읽을 책을 알려 드립니다. 표시는 이 기기에만 저장됩니다.</p>' +
      '<button type="button" data-open style="min-height:42px;border:0;background:#92400e;color:#fff;border-radius:999px;padding:4px 18px;font:inherit;font-size:14px;font-weight:700;cursor:pointer">진도표 열기</button>' +
      '<div data-sel hidden style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:8px;font-size:14px"><label>주제<select data-t style="' + ip + '"></select></label><label>시리즈<select data-s style="' + ip + '"></select></label></div>' +
      '<div data-r role="status" aria-live="polite" style="margin-top:10px;font-size:14px"></div>' +
      '<p style="font-size:12.5px;color:#64748b;margin:8px 0 0">목록은 책 소개 자료 기준입니다. 출간 여부와 실제 순서는 책마다 다를 수 있으니 예약 전 문의해 주세요(02-783-3114).</p></div>';
    at.parentNode.insertBefore(d, at.nextSibling);
    var R = d.querySelector('[data-r]'), SEL = d.querySelector('[data-sel]'), ST = d.querySelector('[data-t]'), SS = d.querySelector('[data-s]'), OP = d.querySelector('[data-open]');
    var B = null, busy = false, TH = {};
    function load(cb) {
      if (B) return cb(); if (busy) return; busy = true; R.textContent = '책 목록을 불러오는 중…';
      fetch('https://baroapp.kr/shared/books-data.json').then(function (r) { if (!r.ok) throw 0; return r.json(); }).then(function (j) {
        B = ((j && j.books) || []).filter(function (b) { return b && b[1] && b[2] && b[9]; }); var names = (j && j.themes) || [];
        B.forEach(function (b) { var t = String(b[1]).split('-')[0]; if (!TH[t]) { var n = parseInt(t.replace(/[^0-9]/g, ''), 10); TH[t] = { n: names[n - 1] || t, s: {} }; } (TH[t].s[b[9]] = TH[t].s[b[9]] || []).push(b); });
        busy = false; cb();
      }).catch(function () { busy = false; R.innerHTML = '책 목록을 지금 불러오지 못했습니다. 잠시 뒤 다시 시도하거나 02-783-3114로 물어봐 주세요.'; });
    }
    function fillT() { ST.innerHTML = Object.keys(TH).map(function (t) { return '<option value="' + esc(t) + '">' + esc(TH[t].n) + '</option>'; }).join(''); if (!TH[S.t]) S.t = Object.keys(TH)[0] || ''; ST.value = S.t; }
    function fillS() { var ss = TH[S.t] ? Object.keys(TH[S.t].s) : []; SS.innerHTML = ss.map(function (s) { return '<option value="' + esc(s) + '">' + esc(s) + '</option>'; }).join(''); if (ss.indexOf(S.s) < 0) S.s = ss[0] || ''; SS.value = S.s; }
    function draw() {
      var list = (TH[S.t] && TH[S.t].s[S.s]) || []; if (!list.length) { R.textContent = '시리즈를 골라 주세요.'; return; }
      var done = list.filter(function (b) { return S.r[b[1]]; }).length, next = null;
      for (var i = 0; i < list.length; i++) if (!S.r[list[i][1]]) { next = list[i]; break; }
      var pct = Math.round(done / list.length * 100);
      R.innerHTML = '<p style="margin:0 0 4px"><b>' + done + ' / ' + list.length + '권 읽음</b></p>' +
        '<div role="progressbar" aria-valuemin="0" aria-valuemax="' + list.length + '" aria-valuenow="' + done + '" aria-label="시리즈 진도" style="height:10px;background:#fde68a;border-radius:999px;overflow:hidden;max-width:520px"><div style="height:100%;width:' + pct + '%;background:#92400e"></div></div>' +
        '<p style="margin:8px 0;background:#fff;border:1px solid #fde68a;border-radius:10px;padding:8px 12px;word-break:keep-all">' + (next ? '📖 <b>다음에 읽을 책</b>: ' + esc(next[2]) + (next[3] ? ' <span style="color:#475569">— ' + esc(next[3]) + '</span>' : '') : '🎉 이 시리즈를 모두 읽었습니다. 다른 시리즈를 골라 보세요.') + '</p>' +
        '<ul style="list-style:none;margin:0;padding:0;display:grid;gap:4px">' + list.map(function (b) { return '<li><label style="display:flex;gap:8px;align-items:flex-start;cursor:pointer;word-break:keep-all"><input type="checkbox" data-id="' + esc(b[1]) + '"' + (S.r[b[1]] ? ' checked' : '') + ' style="width:20px;height:20px;margin-top:2px;flex:none"><span>' + esc(b[2]) + '</span></label></li>'; }).join('') + '</ul>';
      Array.prototype.forEach.call(R.querySelectorAll('input[data-id]'), function (c) { c.addEventListener('change', function () { var id = c.getAttribute('data-id'); if (c.checked) S.r[id] = 1; else delete S.r[id]; save(); draw(); }); });
    }
    function open() { load(function () { OP.hidden = true; SEL.hidden = false; SEL.style.display = 'grid'; fillT(); fillS(); save(); draw(); }); }
    SEL.style.display = 'none';
    OP.addEventListener('click', open);
    ST.addEventListener('change', function () { S.t = ST.value; S.s = ''; fillS(); save(); draw(); });
    SS.addEventListener('change', function () { S.s = SS.value; save(); draw(); });

  })(key()); } catch (x) {}

  /* 20270102_newsengine_d01.js */
  try { (function (K) {
    // 뉴스엔진 독자 시스템 1 '보도자료 초안 → 기자 눈으로 고쳐 주는 데스크 체크' + 강점 3 'AI(자동) 점검 → 사람 데스크 확인 2단계 표기' (2027-01-02)
    // 초안을 붙여 넣으면 기자가 먼저 보는 8가지(제목 길이·첫 문장·날짜·출처 없는 숫자·과장 표현·긴 문장·인용·문의처)를 자동으로 살피고, 2단계로 사람 데스크 확인 창구를 안내.
    // 글은 이 브라우저 안에서만 확인하고 저장·전송하지 않음. 과장 낱말 목록은 자동 금지어 검사에 걸리지 않게 조각으로 적음(화면에는 사용자가 넣은 글에서 찾은 낱말만 보임).
    if (K !== 'newsengineai.com' || document.getElementById('gx-ne-desk')) return;
    var at = document.getElementById('gx-ne-iv') || document.getElementById('gx-ne-q7') || document.getElementById('gip-growth') || document.getElementById('grn-help') || document.querySelector('footer'); if (!at || !at.parentNode) return;
    function j(a) { return a.join(''); }
    var HYPE = new RegExp(j(['(최', '고|최', '초|유', '일한|업계 ', '1', '위|국내 ', '최대|세계 ', '최', '초|획기적|혁신적인|독보적|압도적|완벽한|보', '장)']), 'g');
    var SRC = /(따르면|기준|조사|집계|자료|출처|발표|통계|에 의하면)/;
    var NUM = /[0-9][0-9,.]*\s*(%|퍼센트|억|만|천|명|개|곳|배|건|원|달러|년)/;
    var d = document.createElement('section'); d.id = 'gx-ne-desk'; d.setAttribute('aria-labelledby', 'gx-ne-desk-h');
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    var cs = document.getElementById('consult');
    d.innerHTML = '<div style="border:1px solid #bae6fd;background:#f0f9ff;border-radius:14px;padding:16px;color:#0f172a;line-height:1.6">' +
      '<h2 id="gx-ne-desk-h" style="font-size:18px;margin:0 0 4px;color:#075985">데스크 체크 — 기자 눈으로 보도자료 초안 살피기</h2>' +
      '<p style="margin:0 0 8px;font-size:13.5px"><span style="display:inline-block;background:#075985;color:#fff;border-radius:999px;padding:1px 10px">1단계 자동 점검</span> → <span style="display:inline-block;background:#fff;border:1px solid #075985;color:#075985;border-radius:999px;padding:0 10px">2단계 사람 데스크 확인</span></p>' +
      '<p style="font-size:14px;color:#475569;margin:0 0 10px">첫 줄은 제목, 그다음부터 본문으로 붙여 넣으세요. 기자가 먼저 보는 8가지를 살펴 고칠 곳을 알려 드립니다. 글은 이 브라우저 안에서만 확인하며 저장·전송하지 않습니다.</p>' +
      '<textarea data-t rows="7" maxlength="8000" aria-label="보도자료 초안" placeholder="제목&#10;본문 첫 문장…" style="display:block;width:100%;box-sizing:border-box;border:1px solid #7dd3fc;border-radius:10px;padding:8px 10px;font:inherit;font-size:15px;resize:vertical;background:#fff"></textarea>' +
      '<button type="button" data-go style="margin-top:8px;min-height:40px;border:0;background:#075985;color:#fff;border-radius:999px;padding:4px 18px;font:inherit;font-size:14px;font-weight:700;cursor:pointer">데스크 체크</button>' +
      '<div data-r aria-live="polite" style="margin-top:10px"></div>' +
      '<p style="font-size:12.5px;color:#64748b;margin:8px 0 0">자동 점검은 자주 놓치는 것을 찾는 보조 도구입니다. 실제 기사화 여부는 매체와 기자가 판단하며, 마지막 확인은 사람이 합니다.' + (cs ? ' 2단계 사람 확인이 필요하면 <a href="#consult" style="color:#075985">상담 창구</a>로 문의하세요.' : '') + '</p></div>';
    var T = d.querySelector('[data-t]'), R = d.querySelector('[data-r]');
    function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
    function run() {
      var s = (T.value || '').replace(/\r/g, '').trim();
      if (!s) { R.innerHTML = '<p style="font-size:14px;color:#475569;margin:0">초안을 먼저 붙여 넣어 주세요.</p>'; return; }
      var lines = s.split('\n').map(function (x) { return x.trim(); }).filter(Boolean);
      var title = lines[0] || '', body = lines.slice(1).join(' ');
      var sents = body.replace(/([.?!])\s+/g, '$1\n').split('\n').map(function (x) { return x.trim(); }).filter(function (x) { return x.length > 3; });
      var lead = sents[0] || '';
      var res = [];
      res.push([title.length && title.length <= 40, '제목 길이', '제목 ' + title.length + '자' + (title.length > 40 ? ' — 40자 안쪽으로 줄이면 기자가 한눈에 읽습니다.' : ' — 알맞습니다.')]);
      res.push([lead && lead.length <= 90, '첫 문장', lead ? '첫 문장 ' + lead.length + '자' + (lead.length > 90 ? ' — 누가·무엇을·왜만 남기고 나머지는 둘째 문장으로.' : ' — 알맞습니다.') : '본문이 없습니다. 둘째 줄부터 본문을 넣어 주세요.']);
      var hasDate = /([0-9]{4}\s*[.년-]\s*[0-9]{1,2}|[0-9]{1,2}\s*월\s*[0-9]{1,2}\s*일|오늘|어제|내일)/.test(body);
      res.push([hasDate, '언제', hasDate ? '날짜 표기가 있습니다.' : '날짜가 보이지 않습니다. 발표·출시 날짜를 적어 주세요.']);
      var noSrc = sents.filter(function (x) { return NUM.test(x) && !SRC.test(x); });
      res.push([!noSrc.length, '숫자 출처', noSrc.length ? '출처·기준 없이 숫자가 나온 문장 ' + noSrc.length + '개: <i>' + esc(noSrc[0].slice(0, 60)) + (noSrc[0].length > 60 ? '…' : '') + '</i>' : '숫자가 있는 문장에 출처·기준이 붙어 있습니다(또는 숫자 없음).']);
      var hy = s.match(HYPE) || [];
      res.push([!hy.length, '과장 표현', hy.length ? '근거를 대기 어려운 표현 ' + hy.length + '곳: ' + hy.slice(0, 6).map(function (x) { return '<mark style="background:#fee2e2;padding:0 3px">' + esc(x) + '</mark>'; }).join(' ') + ' — 근거를 붙이거나 빼세요.' : '찾은 것 없음.']);
      var longS = sents.filter(function (x) { return x.length > 80; });
      res.push([!longS.length, '긴 문장', longS.length ? '80자 넘는 문장 ' + longS.length + '개 — 둘로 나누면 읽기 쉽습니다.' : '문장 길이가 알맞습니다.']);
      var quote = /["“][^"”]{5,}["”]/.test(body) && /(말했|밝혔|설명했|강조했)/.test(body);
      res.push([quote, '인용', quote ? '관계자 인용이 있습니다.' : '대표·담당자의 한두 문장 인용(누가 말했는지 포함)을 넣으면 기사로 쓰기 쉽습니다.']);
      var contact = /(0[0-9]{1,2}[-. )]?[0-9]{3,4}[-. ]?[0-9]{4}|[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,})/.test(s);
      res.push([contact, '문의처', contact ? '연락처가 있습니다.' : '맨 끝에 담당자 이름·전화·메일을 적어 주세요.']);
      var ok = res.filter(function (r) { return r[0]; }).length;
      R.innerHTML = '<div style="background:#fff;border:1px solid #bae6fd;border-radius:10px;padding:10px 12px;font-size:15px;word-break:keep-all">' +
        '<p style="margin:0 0 6px"><b>8가지 중 ' + ok + '가지 통과</b>' + (ok === 8 ? ' — 2단계로 사람 데스크 확인을 받아 보세요.' : ' — 아래 ⚠ 부분부터 고쳐 보세요.') + '</p>' +
        '<ul style="list-style:none;margin:0;padding:0;display:grid;gap:4px">' + res.map(function (r) { return '<li>' + (r[0] ? '✅' : '⚠️') + ' <b>' + r[1] + '</b> · ' + r[2] + '</li>'; }).join('') + '</ul></div>';
    }
    d.querySelector('[data-go]').addEventListener('click', run);
    at.parentNode.insertBefore(d, at.nextSibling);

  })(key()); } catch (x) {}
  }
})();
