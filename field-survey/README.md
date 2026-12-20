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

- `assets/lounge-tour.mp4` — 25-second highlight tour cut from creator Russell Joy's (@tasicjoi) Transit Lounge reel (720×1280, H.264 + AAC, faststart, ~4.7 MB, English burned-in captions):
  Crashin Yongsan Transit Lounge 6F → lounge / coffee / shower / work space → free Seoul Station pickup & hotel luggage drop-off → free storage → recliner, shower & powder room.
- `assets/lounge-poster.jpg` — poster frame extracted from the first frame of the highlight video.
- The `#video` section shows the player plus a 3-step lounge guide (EN / 繁體中文 / 简体中文 / 日本語)
  that switches with the language tabs. Hero buttons jump to `#video` and `#survey`.

## Live URL

https://crashinyongsan-tech.github.io/Transit-lounge-link-tree/field-survey/

Hosted in the `crashinyongsan-tech/Transit-lounge-link-tree` repository (folder `field-survey/`),
served by GitHub Pages.

Note: the submission fetch uses `credentials: 'include'` because Google Forms now serves the
"Allow Google Forms access to your necessary cookies" gate (HTTP 401) to cookieless POSTs.
With credentials omitted the response is silently not recorded.

