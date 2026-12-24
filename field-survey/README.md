# Transit Lounge Yongsan — Field Survey (paper-card, 繁體中文 + English)

Mobile-first field survey page for international visitors.

- `index.html` — page shell
- `styles.css` — mobile-first styling
- `app.js` — questions, price guide, and Apps Script (JSON POST) submission with offline queue

## Submission backend (Google Apps Script + Google Sheet)

- Sheet: **`[현장 설문 field-survey] 응답 집계 시트`** (owner `jessica@crash-in.com`, `Crash-in` shared drive)
  - https://docs.google.com/spreadsheets/d/1JA-adMh5-pwgolxo47VVnjDdMgPVjA8ztQCb6jaGooY/edit
  - tab `응답` — raw rows (A 타임스탬프 KST · B 기록ID · C 구분 · D 언어 · E 동의(Consent) · F 국적(Nationality) ·
    G Q1_체크인전어디 · H Q2_가장하고싶은것 · I Q3_검색채널(복수) · J Q4_관심 · K 상태(완료/중단) ·
    L 원본기록(`[CARD] …`) · M 비고_원본JSON)
  - tab `집계 요약` — formula-only summary (COUNTIFS over `응답`, status = 완료): totals, nationality,
    Q1–Q4 option counts + %, recent response
- Apps Script project: **`현장 설문 응답 수집 (field-survey doPost)`** (`script.google.com`, owner `jessica@crash-in.com`)
  - Deployment ID: `AKfycbzUvcFNZbWrej1QPYXfdAGg061BvFlD2E0LSqOpH_bD5WVTY-twyjjjoXqcRvvvHWcO`
  - Web app URL (`SUBMIT_URL` in `app.js`):
    https://script.google.com/macros/s/AKfycbzUvcFNZbWrej1QPYXfdAGg061BvFlD2E0LSqOpH_bD5WVTY-twyjjjoXqcRvvvHWcO/exec
  - `doPost`: reads the JSON body, checks `기록ID` duplicates, appends one row inside `LockService`, returns
    `{"ok":true,"n":1,"total":N}` (CORS `Access-Control-Allow-Origin: *`). Deployed as "모든 사용자",
    executed as `jessica@crash-in.com`.
  - JSON fields sent by `app.js`: `id, type, lang, consent, nationality, where, want, search[], interest,
    completed, record`.
- Client behaviour: `fetch(SUBMIT_URL, { method:'POST', headers:{'Content-Type':'text/plain;charset=utf-8'},
  body: JSON.stringify(payload) })` and success is judged from `{ok:true}` (Google Forms `formResponse`
  is no longer used — cookieless POSTs get a 401 gate). If the request fails, the record stays in
  `localStorage['tly-field-survey-v1-queue']` and is retried on `online`, every 15s, and on next load.
  Status line under the price card: `✓ 已傳送至 Google Sheet · 구글 시트 저장됨` / `待傳送 N 件 · 전송 대기 N건`.

## Old Google Form (reference only)

- Form `Transit Lounge Yongsan · Field Survey (Global)` — `1IynFgJd0M8C_l-TNuGHZI3fkYcZ4uJWpA_bqx3jjR-w`
  (0 responses; not linked to any sheet; the page no longer submits to it).

## Video assets

- `assets/lounge-tour.mp4` — 26.5-second concept video for the visitor survey, cut from creator Russell Joy's (@tasicjoi) Transit Lounge reel (720×1280, H.264 + AAC, faststart, ~4.7 MB, English burned-in captions + overlaid English text badges):
  0:00–0:04 early-arrival question ("Arrived in Seoul at 4:30 AM?" / "Hours left before hotel check-in?") from the reel's airport, luggage and night-city opening → "Imagine this →" over the 6F sign → lounge / coffee / shower / work space → free pickup at Seoul Station Exit 15 → free luggage storage → curtained single recliner → shower & powder room → hotel luggage delivery → closing concept line ("Imagine a private recliner & shower lounge near Seoul Station").
- `assets/lounge-poster.jpg` — poster frame extracted at 0.5s of the concept video (airport arrival scene + opening question badge).
- Video/poster URLs use the cache-busting query `?v=russell2`; CSS/JS use `?v=sheet1`.

## Live URL

https://crashinyongsan-tech.github.io/Transit-lounge-link-tree/field-survey/

Hosted in the `crashinyongsan-tech/Transit-lounge-link-tree` repository (folder `field-survey/`),
served by GitHub Pages.
