/* Transit Lounge Yongsan · paper-card field survey (one card per screen).
 * Video autoplay + bilingual (Traditional Chinese / English) big tap buttons,
 * with a small Korean meaning under each card for the staff member holding
 * the phone. Submits to the existing Google Form endpoint; the full set of
 * answers is recorded as text in the q8_1 field with a [CARD] tag. */
(function () {
  'use strict';

  var FORM_RESPONSE_URL =
    'https://docs.google.com/forms/d/e/1FAIpQLScA6Eda0ArIJ-ckCCVbaF5HTypg6ly-pt0Nt2pnz4SrY_sZew/formResponse';
  var ENTRIES = {
    lang: '1972174791', q1: '107011121', q2: '12584747', q3: '801401442',
    q4: '631730771', q5: '1896731704', q6: '183458948', q7: '1658972825',
    q7_1: '2027457243', q8: '1108144487', q8_1: '1758758452', q9: '741072660'
  };

  // Each option: [Traditional Chinese, English, Korean (small), recorded value]
  var STEPS = [
    {
      key: 'greet', ko: '안녕하세요! 짧은 질문 몇 개 해도 될까요? 약 1분, 손가락으로 답하면 돼요. 이름·연락처는 묻지 않아요.',
      title: '你好！可以問你幾條短問題嗎？',
      sub: 'Hi! May I ask you a few quick questions?',
      note: '大約 1 分鐘，用手指答就可以。不會問姓名和聯絡方法。',
      noteEn: 'About 1 minute. Just point. No names or contacts.',
      opts: [
        ['可以', 'Yes, sure', '네, 좋아요', 'Yes, sure'],
        ['不好意思，趕時間', "Sorry, I'm in a hurry", '죄송해요, 바빠요', "Sorry, I'm in a hurry"]
      ]
    },
    {
      key: 'nationality', ko: '국적은 어디세요?',
      title: '你來自哪裡？', sub: 'Where are you from?',
      opts: [
        ['香港', 'Hong Kong', '홍콩', 'Hong Kong'],
        ['日本', 'Japan', '일본', 'Japan'],
        ['中國大陸', 'Mainland China', '중국 본토', 'Mainland China'],
        ['台灣', 'Taiwan', '대만', 'Taiwan'],
        ['韓國', 'Korea', '한국', 'Korea'],
        ['其他', 'Other', '기타', 'Other']
      ]
    },
    {
      key: 'where', ko: '호텔 체크인 전까지 어디 계세요?',
      title: '酒店入住之前，你會在哪裡？',
      sub: 'Where will you be before hotel check-in?',
      opts: [
        ['留在機場', 'Stay at the airport', '공항에 머물러요', 'Stay at the airport'],
        ['先去酒店放行李', 'Drop my bags at the hotel', '호텔에 짐 먼저 맡겨요', 'Drop my bags at the hotel'],
        ['汗蒸幕', 'Jjimjilbang', '찜질방', 'Jjimjilbang'],
        ['咖啡店、餐廳', 'Café or restaurant', '카페·식당', 'Cafe or restaurant'],
        ['直接去玩', 'Straight to sightseeing', '바로 관광해요', 'Straight to sightseeing'],
        ['可以即刻入住', 'I can check in right away', '바로 체크인할 수 있어요', 'I can check in right away'],
        ['未決定', 'Not decided yet', '아직 못 정했어요', 'Not decided yet']
      ]
    },
    {
      key: 'want', ko: '지금 가장 하고 싶은 것은?',
      title: '現在你最想做甚麼？', sub: 'What do you want most right now?',
      opts: [
        ['沖涼', 'Take a shower', '샤워', 'Take a shower'],
        ['睡一會', 'Sleep for a while', '잠깐 자기', 'Sleep for a while'],
        ['放下行李', 'Drop my luggage', '짐 맡기기', 'Drop my luggage'],
        ['吃東西', 'Eat something', '먹기', 'Eat something'],
        ['化妝、整理頭髮', 'Makeup and hair', '화장·머리 정리', 'Makeup and hair'],
        ['盡快去市區', 'Get to the city', '빨리 시내로 가기', 'Get to the city']
      ]
    },
    {
      key: 'search', multi: true, ko: '출발 전에 어디서 찾아봤나요? (복수 선택 가능)',
      title: '出發前，你在哪裡找過「凌晨到首爾去哪裡好」？',
      sub: 'Before your trip, where did you search for what to do in Seoul in the early morning?',
      note: '可以選多個', noteEn: 'You can choose more than one.',
      opts: [
        ['Instagram', '', '인스타그램', 'Instagram'],
        ['Threads', '', '스레드', 'Threads'],
        ['小紅書', 'Xiaohongshu', '샤오홍슈', 'Xiaohongshu'],
        ['Google', '', '구글', 'Google'],
        ['AI（ChatGPT、Gemini）', '', 'AI', 'AI (ChatGPT, Gemini)'],
        ['朋友、其他', 'Friends / Other', '친구·기타', 'Friends / Other'],
        ['沒有找過', "I didn't search", '찾아보지 않았어요', "I didn't search"]
      ]
    },
    {
      key: 'interest', photo: true, ko: '이런 곳이 있으면 가고 싶으세요?',
      title: '如果有這樣的地方，你會想去嗎？',
      sub: 'Would you go to a place like this?',
      opts: [
        ['想去', 'Yes, I would', '가고 싶어요', 'Yes, I would'],
        ['要看價錢', 'Depends on the price', '가격 보고요', 'Depends on the price'],
        ['不需要', 'No, thanks', '필요 없어요', 'No, thanks']
      ]
    }
  ];

  var PRICE = {
    ko: '12월 25일 가격(공휴일) · 용산역 도보 5분 · 24시간 · 가고 싶으면 먼저 메시지, 현장 결제 · 이 페이지 사진 찍어가세요',
    html:
      '<h2 class="card-title">12月25日價錢（假日）</h2>' +
      '<p class="card-sub">Prices for 25 Dec (holiday)</p>' +
      '<div class="price-rows">' +
      '<div><span>3 小時 · 3 hours</span><b>₩35,000</b></div>' +
      '<div><span>4–6 小時 · 4–6 hours</span><b>₩45,000</b></div>' +
      '<div><span>6–8 小時 · 6–8 hours</span><b>₩55,000</b></div>' +
      '<div><span>1 小時 · 1 hour</span><b>₩10,000</b></div>' +
      '<div><span>2 小時 · 2 hours</span><b>₩20,000</b></div>' +
      '</div>' +
      '<p class="price-note">早上 6:00–10:00 只限沖涼和公共空間<br>' +
      '<span>6:00–10:00 AM: shower &amp; lounge area only</span></p>' +
      '<p class="price-big">龍山站步行 5 分鐘・24 小時開放</p>' +
      '<p class="price-note">5-minute walk from Yongsan Station · Open 24 hours</p>' +
      '<p class="price-big">4 小時以上：包首爾站接送（6:00–10:00）</p>' +
      '<p class="price-note">4+ hours: free Seoul Station pickup (6:00–10:00)</p>' +
      '<p class="price-big">想去的話，請先傳訊息，現場付款。</p>' +
      '<p class="price-note">Message us first, pay on site.</p>' +
      '<div class="contacts">' +
      '<div>WhatsApp <b>+82 10 2602 5597</b></div>' +
      '<div>LINE <b>@391fgmwc</b></div>' +
      '<div>WeChat <b>crashinyongsan</b></div>' +
      '</div>' +
      '<p class="price-big">📸 可以影低這一頁</p>' +
      '<p class="price-note">Feel free to take a photo</p>'
  };

  var app = document.getElementById('app');
  var answers = {};
  var step = 0; // index into STEPS; STEPS.length = price card; -1 = thanks
  var submitted = false;

  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  function recordText() {
    var a = answers;
    if (a.greet && a.greet !== 'Yes, sure') {
      return '[CARD] Consent=' + a.greet;
    }
    return '[CARD] Consent=' + (a.greet || '') +
      ' | Nationality=' + (a.nationality || '') +
      ' | Q1 Where before check-in=' + (a.where || '') +
      ' | Q2 Want most=' + (a.want || '') +
      ' | Q3 Searched=' + ((a.search || []).join(', ')) +
      ' | Q4 Interest=' + (a.interest || '');
  }

  function submit() {
    if (submitted) return;
    submitted = true;
    var fd = new FormData();
    function put(key, value) {
      if (value) fd.append('entry.' + ENTRIES[key], value);
    }
    // Legacy required fields of the existing form (kept valid as before).
    put('lang', 'ZH-TW');
    put('q1', 'Leisure / Travel');
    put('q2', 'First time in Korea');
    put('q3', 'Incheon Arrival · Early Morning (04:00–08:00)');
    put('q4', answers.where === 'Jjimjilbang' ? 'Jjimjilbang / Sauna' :
      answers.where === 'Stay at the airport' ? 'Wait at the airport' :
      answers.where === 'Cafe or restaurant' ? 'Café / Convenience store' :
      'Hotel early check-in / luggage drop');
    put('q5', answers.want === 'Take a shower' ? 'Shower' :
      answers.want === 'Sleep for a while' ? 'Private recliner sleep area' :
      answers.want === 'Makeup and hair' ? 'Hair & makeup' :
      answers.want === 'Drop my luggage' ? 'Luggage storage' : 'Shower');
    put('q6', answers.interest === 'Yes, I would' ? "Wouldn't come without it" : 'Nice to have');
    put('q7', '₩25,000–35,000');
    put('q7_1', '3 hours');
    put('q8', answers.interest === 'No, thanks' ? 'No, I don’t need it' : 'Yes, I would use it');
    put('q9', 'No, thanks');
    // Full card answers as one text record.
    put('q8_1', recordText());
    fetch(FORM_RESPONSE_URL, { method: 'POST', mode: 'no-cors', body: fd })
      .catch(function () { /* fire-and-forget, as before */ });
  }

  function videoHtml() {
    return '<div class="video-wrap">' +
      '<video id="tour" src="assets/lounge-tour.mp4" poster="assets/lounge-poster.jpg"' +
      ' autoplay muted loop playsinline preload="auto"></video>' +
      '<button type="button" class="video-btn" id="videoBtn" aria-label="Play or pause video">⏸</button>' +
      '</div>';
  }

  function bindVideo() {
    var v = document.getElementById('tour');
    var b = document.getElementById('videoBtn');
    if (!v || !b) return;
    v.muted = true;
    var p = v.play();
    if (p && p.catch) p.catch(function () { b.textContent = '▶'; });
    b.addEventListener('click', function () {
      if (v.paused) { v.play(); b.textContent = '⏸'; }
      else { v.pause(); b.textContent = '▶'; }
    });
  }

  function progressHtml() {
    var total = STEPS.length; // greet + nationality + 4 questions
    var cur = Math.min(step + 1, total);
    return '<div class="progress"><span>' + cur + ' / ' + total + '</span>' +
      '<div class="bar"><i style="width:' + Math.round(cur / total * 100) + '%"></i></div></div>';
  }

  function render() {
    var html = videoHtml();
    if (step >= 0 && step < STEPS.length) {
      var s = STEPS[step];
      html += progressHtml() + '<section class="card">';
      if (s.photo) {
        html += '<img class="lounge-photo" src="assets/lounge-poster.jpg" alt="Transit Lounge Yongsan">';
      }
      html += '<h2 class="card-title">' + esc(s.title) + '</h2>';
      if (s.sub) html += '<p class="card-sub">' + esc(s.sub) + '</p>';
      if (s.note) {
        html += '<p class="card-note">' + esc(s.note) + '<br><span>' + esc(s.noteEn || '') + '</span></p>';
      }
      html += '<div class="opts">';
      s.opts.forEach(function (o, i) {
        var sel = s.multi && (answers[s.key] || []).indexOf(o[3]) >= 0;
        html += '<button type="button" class="opt' + (sel ? ' sel' : '') + '" data-i="' + i + '">' +
          '<span class="num">' + (i + 1) + '</span>' +
          '<span class="opt-text"><b>' + esc(o[0]) + '</b>' +
          (o[1] ? '<span>' + esc(o[1]) + '</span>' : '') +
          '<small>' + esc(o[2]) + '</small></span>' +
          (sel ? '<span class="check">✓</span>' : '') +
          '</button>';
      });
      html += '</div>';
      if (s.multi) {
        var has = (answers[s.key] || []).length > 0;
        html += '<button type="button" class="next-btn" id="nextBtn"' + (has ? '' : ' disabled') + '>' +
          '下一步 Next →</button>';
      }
      html += '<p class="ko">' + esc(s.ko) + '</p>';
      if (step > 0) html += '<button type="button" class="back-btn" id="backBtn">← 上一頁 Back · 이전</button>';
      html += '</section>';
    } else if (step === STEPS.length) {
      html += '<section class="card price-card">' + PRICE.html +
        '<p class="ko">' + esc(PRICE.ko) + '</p>' +
        '<p class="sent">✓ 已記錄 · Saved · 기록 완료</p>' +
        '<button type="button" class="next-btn" id="restartBtn">重新開始 Restart · 처음부터</button>' +
        '</section>';
    } else {
      html += '<section class="card"><h2 class="card-title">謝謝你！</h2>' +
        '<p class="card-sub">Thank you! Have a great trip. ✈️</p>' +
        '<p class="ko">감사합니다! 즐거운 여행 되세요.</p>' +
        '<button type="button" class="next-btn" id="restartBtn">重新開始 Restart · 처음부터</button>' +
        '</section>';
    }
    app.innerHTML = html;
    bindVideo();
    window.scrollTo(0, 0);

    var s2 = STEPS[step];
    Array.prototype.forEach.call(app.querySelectorAll('.opt'), function (btn) {
      btn.addEventListener('click', function () {
        var o = s2.opts[Number(btn.getAttribute('data-i'))];
        if (s2.multi) {
          var arr = answers[s2.key] || (answers[s2.key] = []);
          var none = "I didn't search";
          if (o[3] === none) {
            answers[s2.key] = arr.indexOf(none) >= 0 ? [] : [none];
          } else {
            var idx = arr.indexOf(o[3]);
            if (idx >= 0) arr.splice(idx, 1); else arr.push(o[3]);
            var nIdx = arr.indexOf(none);
            if (nIdx >= 0) arr.splice(nIdx, 1);
          }
          render();
          return;
        }
        answers[s2.key] = o[3];
        if (s2.key === 'greet' && o[3] !== 'Yes, sure') {
          submit();
          step = -1;
        } else {
          step += 1;
          if (step === STEPS.length) submit();
        }
        render();
      });
    });
    var next = document.getElementById('nextBtn');
    if (next) next.addEventListener('click', function () { step += 1; render(); });
    var back = document.getElementById('backBtn');
    if (back) back.addEventListener('click', function () { step -= 1; render(); });
    var restart = document.getElementById('restartBtn');
    if (restart) restart.addEventListener('click', function () {
      answers = {}; step = 0; submitted = false; render();
    });
  }

  window.__fieldSurvey = { answers: answers, recordText: recordText };
  render();
})();
