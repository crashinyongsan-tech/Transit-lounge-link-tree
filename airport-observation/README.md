# 공항 관찰표 (Airport Observation)

한 손으로 누르는 인천공항 관찰 카운터 + 번체/영어 손님 인터뷰 페이지.

- Live URL: https://crashinyongsan-tech.github.io/Transit-lounge-link-tree/airport-observation/
- 구글 시트: `[공항 관찰표] 응답 집계 시트` (`1J4cB8iRxfA6iwYmgzz4KwQG-fLj_cJuQDb7N0s4hTmk`, `jessica@crash-in.com`) — `응답` 탭(원본 기록) / `집계 요약` 탭(자동 수식 집계)
- 전송: Google Apps Script 웹앱 `doPost` (`공항 관찰표 응답 수집 (doPost)`) — 페이지의 `SUBMIT_URL`
  - 배포 ID: `AKfycbwGSG34CbEFpjhYtcHgt1Kry5gCwuDloSFO2E3WpSUWE2vjgmQdDc3vCwi3K2-S88M`
  - `응답` 탭을 만들고 연결한 Google Form `[공항 관찰표] 자동 수집용` (`10csuumBkoUEeG7vLsGm10cS8GA9jB3YeyLjO4EvRBhg`)의 응답 시트 탭을 그대로 사용 (Forms POST는 쿠키 게이트로 막혀서 스크립트로 기록)
- `응답` 탭 컬럼: A 타임스탬프 · B 기록ID · C 구분(rest/go/ask/undo/memo) · D 시각(KST) · E 장소 · F 선택항목 · G 국적 · H Q1 · I Q2 · J Q3 · K Q6 · L Q5 · M Q4(pay) · N 메모 · O 대상기록ID · P 원본JSON
- 오프라인: 전송 대기 큐가 localStorage(`tly-airport-v1-queue`)에 남고, 온라인/15초 간격/화면 전환 때 자동 재전송. `정리` 탭에서 `미전송 N건 지금 보내기`·`구글 시트 열기` 가능.
