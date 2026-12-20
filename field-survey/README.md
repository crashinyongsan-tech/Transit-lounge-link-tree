# Transit Lounge Yongsan — 4-Language Field Survey

Mobile-first field survey page for international visitors (English · 繁體中文 · 简体中文 · 日本語).

- `index.html` — page shell (language tab bar + app mount)
- `styles.css` — mobile-first styling
- `app.js` — translations, questions, price guide, and Google Forms submission

## Google Form backend

- Form: `Transit Lounge Yongsan · Field Survey (Global)` (owner `jessica@crash-in.com`)
- Form ID: `1IynFgJd0M8C_l-TNuGHZI3fkYcZ4uJWpA_bqx3jjR-w`
- Edit: https://docs.google.com/forms/d/1IynFgJd0M8C_l-TNuGHZI3fkYcZ4uJWpA_bqx3jjR-w/edit
- Responses: https://docs.google.com/forms/d/1IynFgJd0M8C_l-TNuGHZI3fkYcZ4uJWpA_bqx3jjR-w/edit#responses

Every submission posts `entry.<id>` fields to the `formResponse` endpoint with
`fetch(..., { method: 'POST', mode: 'no-cors', body: FormData })`:

- `Language` (`1972174791`): `EN` / `ZH-TW` / `ZH-CN` / `JA` (the language tab selected on the page)
- Q1–Q8 radio answers are always sent as the **standard English option values**, regardless of the
  language shown on screen, so all four languages land in the same columns.
- Q7-1 (`2027457243`), Q8-1 (`1758758452`), Q9 (`741072660`) are optional free-text fields.

## Video assets

- `assets/lounge-tour.mp4` — 26.5-second concept video for the visitor survey, cut from creator Russell Joy's (@tasicjoi) Transit Lounge reel (720×1280, H.264 + AAC, faststart, ~4.7 MB, English burned-in captions + overlaid English text badges):
  0:00–0:04 early-arrival question ("Arrived in Seoul at 4:30 AM?" / "Hours left before hotel check-in?") from the reel's airport, luggage and night-city opening → "Imagine this →" over the 6F sign → lounge / coffee / shower / work space → free pickup at Seoul Station Exit 15 → free luggage storage → curtained single recliner → shower & powder room → hotel luggage delivery → closing concept line ("Imagine a private recliner & shower lounge near Seoul Station").
- `assets/lounge-poster.jpg` — poster frame extracted at 0.5s of the concept video (airport arrival scene + opening question badge).
- The `#video` section shows the player plus a neutral 3-step concept guide (EN / 繁體中文 / 简体中文 / 日本語)
  that switches with the language tabs, written for survey participants rather than as a sales pitch. Hero buttons jump to `#video` and `#survey`.
- Page order: hero → concept video → `#survey` (Q1–Q9) → `#reference` (Our Space + Price Guide) → footer.
  No prices appear above the survey; the price guide sits below the survey as bottom reference so answers are not price-biased.
- Video/poster URLs use the cache-busting query `?v=russell2`; CSS/JS use `?v=noprice1`.

## Live URL

https://crashinyongsan-tech.github.io/Transit-lounge-link-tree/field-survey/

Hosted in the `crashinyongsan-tech/Transit-lounge-link-tree` repository (folder `field-survey/`),
served by GitHub Pages.

Note: the submission fetch uses `credentials: 'include'` because Google Forms now serves the
"Allow Google Forms access to your necessary cookies" gate (HTTP 401) to cookieless POSTs.
With credentials omitted the response is silently not recorded.

