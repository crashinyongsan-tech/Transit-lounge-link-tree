# 비품 구매 요청 · Supply Request (CrashInn · Transit Lounge)

직원이 QR을 찍고 폰 브라우저에서 **로그인 없이** 사진 카드를 탭해 비품을 요청하는 페이지.

- 주소: https://crashinyongsan-tech.github.io/Transit-lounge-link-tree/supply-request/
- 제출처: Google Form `12xLc7hYbrT_XgHaEVBFQFKf2K3kRXXO6x5Gdm6a4J5Y` → 연결 시트 `설문지 응답 시트2` (`1NIgU0EVv791Q_QAmordhr0o2EmtKo0CECbzd40EY2Gw`) 에 자동 적재

## 파일

| 파일 | 역할 |
| --- | --- |
| `items.js` | **품목·문항 ID 데이터 (수정은 여기만)** |
| `index.html` | 화면 뼈대 |
| `styles.css` | 디자인 |
| `app.js` | 선택·검증·제출 로직 |
| `images/` | 품목 사진 (webp 400×400, 물티슈·바닥걸레는 svg 아이콘) |

## 수정 방법

1. **이름 바꾸기** — `items.js` 의 `kr`(한국어) / `en`(영어) 만 고친다.
2. **사진 바꾸기** — `images/` 의 같은 이름 파일을 새 사진으로 덮는다.
3. **새 품목 추가** — `items.js` 의 `items` 배열에 한 줄 복사해서 넣고 `img` 에 사진 파일 이름을 적는다.
   - `entry` 를 비워 두면 그 품목은 시트의 `Qty` 메모 칸에 `[추가 품목] 이름` 으로 들어간다.
   - Google Form 에도 문항을 만들었다면 그 문항의 `entry.XXXX` 를 적으면 전용 칸에 체크로 기록된다.
4. **순서 바꾸기** — `items.js` 의 줄 순서가 화면 순서다.
5. 반영: `git add . && git commit -m "..." && git push` → 1분 안에 반영. **QR 주소는 바뀌지 않는다.**

## Google Form 연결 메모

- 모든 품목 체크박스 값은 `Need / 필요` (한 칸짜리 체크박스 문항).
- 장소 선택에 따라 Google Form 분기 페이지가 달라서 `pageHistory` 를 `0,1`(라운지) / `0,2`(게하) 로 보낸다.
- 하단 텍스트 문항(`Qty / New item name & Coupang link`) 하나에 아래를 합쳐 보낸다.
  - 수량 메모 그대로
  - `[추가 품목] 이름` (entry 없는 품목)
  - `[새 상품] 이름 · 링크: URL · 사진: 단톡방 공유`
  - `요청자: 이름` (요청자에서 `Other / 기타` 를 골랐을 때만)
- 비로그인 POST 라 이미지 파일 업로드는 지원하지 않는다. 사진은 단톡방에 올리거나 사진 링크를 붙여 넣는다.
