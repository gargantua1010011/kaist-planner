// 학과별 타 학과 과목 전공선택 인정. 출처: 각 학과 이수요건 페이지(원문 raw/<학과>/, 2026-12-10에 읽음). 이름·학점·학기는 ERP 개설 목록(raw/erp/) 기준.
// 만드는 법: node tools/gen_recog.js. 엔진은 이 과목들을 해당 학과 과목 목록에 합치고, recog 묶음별 cap(학점)까지만 학과 전공 미터에 센다. 졸업학점 합계에는 전부 센다.
// 'coe' = 공과대학 개설 CoE코드 전공선택, 'other' = 타 학과 인정 목록.
window.CALC_RECOG = {
 "me": {
  "caps": { "coe": 3 },
  "note": "공과대학(CoE코드) 전공선택은 3학점까지 전공선택으로 인정하고 타 학과 전공과목은 불인정해요(2021학년도 이후 입학).",
  "courses": [ { "id": "RC_me_CoE49901", "code": "CoE.49901", "name": "스마트 융합특강 (공과대학 CoE)", "cat": "me", "kind": "전공선택", "sem": [ "봄", "가을" ], "off": true, "pre": [], "cr": 3, "est": 0, "recog": "coe", "multi": 1 }
  ]
 },
 "ae": {
  "caps": { "coe": 3 },
  "note": "공과대학 개설 전공선택(CoE49901)은 3학점까지 전공선택으로 인정해요.",
  "courses": [ { "id": "RC_ae_CoE49901", "code": "CoE.49901", "name": "스마트 융합특강 (공과대학 CoE)", "cat": "ae", "kind": "전공선택", "sem": [ "봄", "가을" ], "off": true, "pre": [], "cr": 3, "est": 0, "recog": "coe", "multi": 1 }
  ]
 },
 "ce": {
  "caps": { "coe": 6, "other": 9 },
  "note": "타 학과 인정 과목은 9학점 이내, 공과대학 CoE코드 전공선택은 6학점까지 전공선택으로 인정해요(심화전공은 인정과목 6학점 이내).",
  "courses": [ { "id": "RC_ce_CoE49901", "code": "CoE.49901", "name": "스마트 융합특강 (공과대학 CoE)", "cat": "ce", "kind": "전공선택", "sem": [ "봄", "가을" ], "off": true, "pre": [], "cr": 3, "est": 0, "recog": "coe", "multi": 1 }, { "id": "RC_ce_ME20003", "code": "ME.20003", "name": "[타과] 메카트로닉스 시스템설계", "cat": "ce", "kind": "전공선택", "sem": [ "가을" ], "off": true, "pre": [], "cr": 3, "est": 0, "recog": "other" }, { "id": "RC_ce_ME20007", "code": "ME.20007", "name": "[타과] 응용전자공학", "cat": "ce", "kind": "전공선택", "sem": [ "봄" ], "off": true, "pre": [], "cr": 3, "est": 0, "recog": "other" }, { "id": "RC_ce_ME20021", "code": "ME.20021", "name": "[타과] 유체역학", "cat": "ce", "kind": "전공선택", "sem": [ "가을" ], "off": true, "pre": [], "cr": 3, "est": 0, "recog": "other" }, { "id": "RC_ce_ME20031", "code": "ME.20031", "name": "[타과] 고체역학", "cat": "ce", "kind": "전공선택", "sem": [ "봄" ], "off": true, "pre": [], "cr": 3, "est": 0, "recog": "other" }, { "id": "RC_ce_ME30001", "code": "ME.30001", "name": "[타과] 수치해석", "cat": "ce", "kind": "전공선택", "sem": [ "봄" ], "off": true, "pre": [], "cr": 3, "est": 0, "recog": "other" }, { "id": "RC_ce_ME30011", "code": "ME.30011", "name": "[타과] 열전달", "cat": "ce", "kind": "전공선택", "sem": [ "봄" ], "off": true, "pre": [], "cr": 3, "est": 0, "recog": "other" }, { "id": "RC_ce_ME30030", "code": "ME.30030", "name": "[타과] 응력해석기초", "cat": "ce", "kind": "전공선택", "sem": [ "가을" ], "off": true, "pre": [], "cr": 3, "est": 0, "recog": "other" }, { "id": "RC_ce_ME30051", "code": "ME.30051", "name": "[타과] 진동공학", "cat": "ce", "kind": "전공선택", "sem": [ "봄" ], "off": true, "pre": [], "cr": 3, "est": 0, "recog": "other" }, { "id": "RC_ce_ME30061", "code": "ME.30061", "name": "[타과] 시스템 모델링 및 제어", "cat": "ce", "kind": "전공선택", "sem": [ "가을" ], "off": true, "pre": [], "cr": 3, "est": 0, "recog": "other" }, { "id": "RC_ce_ME40011", "code": "ME.40011", "name": "[타과] 에너지 시스템 최적설계", "cat": "ce", "kind": "전공선택", "sem": [ "가을" ], "off": true, "pre": [], "cr": 3, "est": 1, "recog": "other" }, { "id": "RC_ce_ME40053", "code": "ME.40053", "name": "[타과] 로봇공학개론", "cat": "ce", "kind": "전공선택", "sem": [ "가을" ], "off": true, "pre": [], "cr": 3, "est": 0, "recog": "other" }, { "id": "RC_ce_ME40060", "code": "ME.40060", "name": "[타과] 자동제어", "cat": "ce", "kind": "전공선택", "sem": [ "봄", "가을" ], "off": true, "pre": [], "cr": 3, "est": 1, "recog": "other" }, { "id": "RC_ce_IE20032", "code": "IE.20032", "name": "[타과] OR: 추계적 모델", "cat": "ce", "kind": "전공선택", "sem": [ "가을" ], "off": true, "pre": [], "cr": 3, "est": 0, "recog": "other" }, { "id": "RC_ce_IE20041", "code": "IE.20041", "name": "[타과] 공학통계1", "cat": "ce", "kind": "전공선택", "sem": [ "봄" ], "off": true, "pre": [], "cr": 3, "est": 0, "recog": "other" }, { "id": "RC_ce_IE30031", "code": "IE.30031", "name": "[타과] OR: 최적화", "cat": "ce", "kind": "전공선택", "sem": [ "봄" ], "off": true, "pre": [], "cr": 3, "est": 0, "recog": "other" }, { "id": "RC_ce_IE30063", "code": "IE.30063", "name": "[타과] 모델링 및 시뮬레이션 개론", "cat": "ce", "kind": "전공선택", "sem": [ "가을" ], "off": true, "pre": [], "cr": 3, "est": 0, "recog": "other" }, { "id": "RC_ce_EE30081", "code": "EE.30081", "name": "[타과] 제어시스템공학", "cat": "ce", "kind": "전공선택", "sem": [ "봄" ], "off": true, "pre": [], "cr": 3, "est": 0, "recog": "other" }, { "id": "RC_ce_NQE20081", "code": "NQE.20081", "name": "[타과] 에너지, 환경 및 물", "cat": "ce", "kind": "전공선택", "sem": [ "봄" ], "off": true, "pre": [], "cr": 3, "est": 0, "recog": "other" }, { "id": "RC_ce_ID20019", "code": "ID.20019", "name": "[타과] 컴퓨터 응용 디자인", "cat": "ce", "kind": "전공선택", "sem": [ "봄" ], "off": true, "pre": [], "cr": 3, "est": 0, "recog": "other" }, { "id": "RC_ce_BS20002", "code": "BS.20002", "name": "[타과] 세포생물학", "cat": "ce", "kind": "전공선택", "sem": [ "봄" ], "off": true, "pre": [], "cr": 3, "est": 0, "recog": "other" }, { "id": "RC_ce_BS20005", "code": "BS.20005", "name": "[타과] 생화학 ", "cat": "ce", "kind": "전공선택", "sem": [ "가을" ], "off": true, "pre": [], "cr": 3, "est": 0, "recog": "other" }, { "id": "RC_ce_BS20009", "code": "BS.20009", "name": "[타과] 분자생물학", "cat": "ce", "kind": "전공선택", "sem": [ "봄" ], "off": true, "pre": [], "cr": 3, "est": 0, "recog": "other" }, { "id": "RC_ce_BS40014", "code": "BS.40014", "name": "[타과] 생태학", "cat": "ce", "kind": "전공선택", "sem": [ "봄" ], "off": true, "pre": [], "cr": 3, "est": 0, "recog": "other" }, { "id": "RC_ce_CH20011", "code": "CH.20011", "name": "[타과] 물리화학 I", "cat": "ce", "kind": "전공선택", "sem": [ "봄" ], "off": true, "pre": [], "cr": 3, "est": 0, "recog": "other" }, { "id": "RC_ce_CH20021", "code": "CH.20021", "name": "[타과] 유기화학 I", "cat": "ce", "kind": "전공선택", "sem": [ "봄", "가을" ], "off": true, "pre": [], "cr": 3, "est": 0, "recog": "other" }, { "id": "RC_ce_CH20051", "code": "CH.20051", "name": "[타과] 분석화학개론", "cat": "ce", "kind": "전공선택", "sem": [ "봄" ], "off": true, "pre": [], "cr": 3, "est": 0, "recog": "other" }
  ]
 },
 "bis": {
  "caps": { "coe": 6 },
  "note": "공과대학 CoE코드 전공선택은 6학점까지 전공선택으로 인정해요.",
  "courses": [ { "id": "RC_bis_CoE49901", "code": "CoE.49901", "name": "스마트 융합특강 (공과대학 CoE)", "cat": "bis", "kind": "전공선택", "sem": [ "봄", "가을" ], "off": true, "pre": [], "cr": 3, "est": 0, "recog": "coe", "multi": 1 }
  ]
 },
 "ms": {
  "caps": { "coe": 6 },
  "note": "공과대학 CoE코드 전공선택은 2과목까지 전공선택으로 인정해요(여기서는 6학점으로 셈).",
  "courses": [ { "id": "RC_ms_CoE49901", "code": "CoE.49901", "name": "스마트 융합특강 (공과대학 CoE)", "cat": "ms", "kind": "전공선택", "sem": [ "봄", "가을" ], "off": true, "pre": [], "cr": 3, "est": 0, "recog": "coe", "multi": 1 }
  ]
 },
 "nq": {
  "caps": { "coe": 3 },
  "note": "공과대학 CoE코드 전공선택은 3학점까지 전공선택으로 인정해요.",
  "courses": [ { "id": "RC_nq_CoE49901", "code": "CoE.49901", "name": "스마트 융합특강 (공과대학 CoE)", "cat": "nq", "kind": "전공선택", "sem": [ "봄", "가을" ], "off": true, "pre": [], "cr": 3, "est": 0, "recog": "coe", "multi": 1 }
  ]
 },
 "sse": {
  "caps": { "coe": 3 },
  "note": "공과대학 CoE코드 전공선택은 3학점까지 전공선택으로 인정해요.",
  "courses": [ { "id": "RC_sse_CoE49901", "code": "CoE.49901", "name": "스마트 융합특강 (공과대학 CoE)", "cat": "sse", "kind": "전공선택", "sem": [ "봄", "가을" ], "off": true, "pre": [], "cr": 3, "est": 0, "recog": "coe", "multi": 1 }
  ]
 },
 "ma": {
  "caps": { "other": 9 },
  "note": "타 학과 전공과목(고전역학Ⅰ·양자역학Ⅰ·유체역학·고체역학·OR·회귀분석 및 실험설계·신호 및 시스템·전기자기학·통신공학·데이터구조·알고리즘 개론 등)은 9학점까지 전공으로 인정해요. 수리물리학Ⅱ(PH212)·공학통계 Ⅱ(IE341)는 현재 개설 목록에 없어 빠졌어요.",
  "courses": [ { "id": "RC_ma_PH20021", "code": "PH.20021", "name": "[타과] 고전역학 I", "cat": "ma", "kind": "전공선택", "sem": [ "봄" ], "off": true, "pre": [], "cr": 3, "est": 0, "recog": "other" }, { "id": "RC_ma_PH30001", "code": "PH.30001", "name": "[타과] 양자역학 I", "cat": "ma", "kind": "전공선택", "sem": [ "봄" ], "off": true, "pre": [], "cr": 3, "est": 0, "recog": "other" }, { "id": "RC_ma_ME20021", "code": "ME.20021", "name": "[타과] 유체역학", "cat": "ma", "kind": "전공선택", "sem": [ "가을" ], "off": true, "pre": [], "cr": 3, "est": 0, "recog": "other" }, { "id": "RC_ma_ME20031", "code": "ME.20031", "name": "[타과] 고체역학", "cat": "ma", "kind": "전공선택", "sem": [ "봄" ], "off": true, "pre": [], "cr": 3, "est": 0, "recog": "other" }, { "id": "RC_ma_IE30031", "code": "IE.30031", "name": "[타과] OR: 최적화", "cat": "ma", "kind": "전공선택", "sem": [ "봄" ], "off": true, "pre": [], "cr": 3, "est": 0, "recog": "other" }, { "id": "RC_ma_IE30042", "code": "IE.30042", "name": "[타과] 실험설계와 분석", "cat": "ma", "kind": "전공선택", "sem": [ "봄" ], "off": true, "pre": [], "cr": 3, "est": 0, "recog": "other" }, { "id": "RC_ma_EE20002", "code": "EE.20002", "name": "[타과] 신호 및 시스템", "cat": "ma", "kind": "전공선택", "sem": [ "봄", "가을" ], "off": true, "pre": [], "cr": 3, "est": 0, "recog": "other" }, { "id": "RC_ma_EE20004", "code": "EE.20004", "name": "[타과] 전기자기학 I", "cat": "ma", "kind": "전공선택", "sem": [ "봄", "가을" ], "off": true, "pre": [], "cr": 3, "est": 0, "recog": "other" }, { "id": "RC_ma_PH20031", "code": "PH.20031", "name": "[타과] 전자기학 I", "cat": "ma", "kind": "전공선택", "sem": [ "봄" ], "off": true, "pre": [], "cr": 3, "est": 0, "recog": "other" }, { "id": "RC_ma_EE30021", "code": "EE.30021", "name": "[타과] 통신공학", "cat": "ma", "kind": "전공선택", "sem": [ "봄", "가을" ], "off": true, "pre": [], "cr": 3, "est": 0, "recog": "other" }, { "id": "RC_ma_CS20006", "code": "CS.20006", "name": "[타과] 데이타구조", "cat": "ma", "kind": "전공선택", "sem": [ "봄", "가을" ], "off": true, "pre": [], "cr": 3, "est": 0, "recog": "other" }, { "id": "RC_ma_CS30000", "code": "CS.30000", "name": "[타과] 알고리즘 개론", "cat": "ma", "kind": "전공선택", "sem": [ "봄", "가을" ], "off": true, "pre": [], "cr": 3, "est": 0, "recog": "other" }
  ]
 },
 "ie": {
  "caps": { "coe": 3 },
  "note": "공과대학 CoE코드 전공선택은 3학점까지 전공선택으로 인정해요. 학과 지정 타 학과 과목(6학점까지)은 목록을 못 구해 넣지 못했어요.",
  "courses": [ { "id": "RC_ie_CoE49901", "code": "CoE.49901", "name": "스마트 융합특강 (공과대학 CoE)", "cat": "ie", "kind": "전공선택", "sem": [ "봄", "가을" ], "off": true, "pre": [], "cr": 3, "est": 0, "recog": "coe", "multi": 1 }
  ]
 },
 "id": {
  "caps": { "coe": 3 },
  "note": "공과대학 CoE코드 전공선택은 1과목(3학점)만 전공선택으로 인정해요.",
  "courses": [ { "id": "RC_id_CoE49901", "code": "CoE.49901", "name": "스마트 융합특강 (공과대학 CoE)", "cat": "id", "kind": "전공선택", "sem": [ "봄", "가을" ], "off": true, "pre": [], "cr": 3, "est": 0, "recog": "coe", "multi": 1 }
  ]
 },
 "cs": {
  "caps": { "coe": 6 },
  "note": "공과대학 CoE코드 전공선택은 6학점까지 인정해요. 전공필수 전산기조직(CS.30101)은 EE.30012 컴퓨터구조개론으로, 이산구조(CS.20004)는 MAS.20075 이산수학으로 대체할 수 있어요(대체 과목은 \"[대체]\"로 보이고 전공필수로 세요).",
  "courses": [ { "id": "RC_cs_CoE49901", "code": "CoE.49901", "name": "스마트 융합특강 (공과대학 CoE)", "cat": "cs", "kind": "전공선택", "sem": [ "봄", "가을" ], "off": true, "pre": [], "cr": 3, "est": 0, "recog": "coe", "multi": 1 }, { "id": "RC_cs_EE30012", "code": "EE.30012", "name": "[대체] 컴퓨터구조개론", "cat": "cs", "kind": "전공필수", "sem": [ "봄", "가을" ], "off": true, "pre": [], "cr": 3, "est": 0, "recog": "sub" }, { "id": "RC_cs_MAS20075", "code": "MAS.20075", "name": "[대체] 이산수학", "cat": "cs", "kind": "전공필수", "sem": [ "봄" ], "off": true, "pre": [], "cr": 3, "est": 0, "recog": "sub" }
  ]
 },
 "bs": {
  "caps": {},
  "note": "화학과 4과목(CH.20021·20022·20051·30021)과 BiS.33005·BiS.43008은 전공선택으로 인정해요.",
  "courses": [ { "id": "RC_bs_CH20021", "code": "CH.20021", "name": "[타과] 유기화학 I", "cat": "bs", "kind": "전공선택", "sem": [ "봄", "가을" ], "off": true, "pre": [], "cr": 3, "est": 0, "recog": "other" }, { "id": "RC_bs_CH20022", "code": "CH.20022", "name": "[타과] 유기화학Ⅱ", "cat": "bs", "kind": "전공선택", "sem": [ "가을" ], "off": true, "pre": [], "cr": 3, "est": 0, "recog": "other" }, { "id": "RC_bs_CH20051", "code": "CH.20051", "name": "[타과] 분석화학개론", "cat": "bs", "kind": "전공선택", "sem": [ "봄" ], "off": true, "pre": [], "cr": 3, "est": 0, "recog": "other" }, { "id": "RC_bs_CH30021", "code": "CH.30021", "name": "[타과] 생유기화학", "cat": "bs", "kind": "전공선택", "sem": [ "봄" ], "off": true, "pre": [], "cr": 3, "est": 0, "recog": "other" }, { "id": "RC_bs_BiS33005", "code": "BiS.33005", "name": "[타과] 바이오통계 및 기계 학습", "cat": "bs", "kind": "전공선택", "sem": [ "봄", "가을" ], "off": true, "pre": [], "cr": 3, "est": 1, "recog": "other" }, { "id": "RC_bs_BiS43008", "code": "BiS.43008", "name": "[타과] 바이오정보학", "cat": "bs", "kind": "전공선택", "sem": [ "가을" ], "off": true, "pre": [], "cr": 3, "est": 0, "recog": "other" }
  ]
 }
};
