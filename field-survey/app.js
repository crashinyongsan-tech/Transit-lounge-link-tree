/* Transit Lounge Yongsan · 4-language field survey
 * Submits responses to Google Forms (formResponse, no-cors) with the
 * standard English option values so every language lands in one form. */
(function () {
  'use strict';

  // ---- Google Form wiring -------------------------------------------------
  // Form: "Transit Lounge Yongsan · Field Survey (Global)" — jessica@crash-in.com
  // Form ID: 1IynFgJd0M8C_l-TNuGHZI3fkYcZ4uJWpA_bqx3jjR-w
  // Entry IDs extracted from FB_PUBLIC_LOAD_DATA_ of the published responderUri.
  var FORM_RESPONSE_URL =
    'https://docs.google.com/forms/d/e/1FAIpQLScA6Eda0ArIJ-ckCCVbaF5HTypg6ly-pt0Nt2pnz4SrY_sZew/formResponse';

  var ENTRIES = {
    lang: '1972174791',
    q1: '107011121',
    q2: '12584747',
    q3: '801401442',
    q4: '631730771',
    q5: '1896731704',
    q6: '183458948',
    q7: '1658972825',
    q7_1: '2027457243',
    q8: '1108144487',
    q8_1: '1758758452',
    q9: '741072660'
  };

  // Standard English option values — must match the Google Form options exactly.
  var EN_VALUES = {
    q1: ['Leisure / Travel', 'Business / Work', 'Bleisure (Travel + Business)', 'Transit / Other'],
    q2: ['First time in Korea', '2nd–3rd visit', '1–2+ times every year', 'Frequently (every few months)'],
    q3: ['Incheon Arrival · Midnight (00:00–04:00)', 'Incheon Arrival · Early Morning (04:00–08:00)', 'Incheon Arrival · Day/Night (08:00–24:00)', 'Gimpo Airport Arrival', 'Flying out today', 'No flight today'],
    q4: ['Jjimjilbang / Sauna', 'Wait at the airport', 'Café / Convenience store', 'Hotel early check-in / late check-out (or extra night)', 'Other'],
    q5: ['Shower', 'Private recliner sleep area', 'Hair & makeup', 'Luggage storage', 'Pickup & hotel luggage delivery'],
    q6: ["Wouldn't come without it", 'Nice to have', "Don't need it"],
    q7: ['Next to Incheon Airport (Unseo Station)', 'Seoul Station · Yongsan', 'Near my hotel'],
    q8: ['Want to use it on this trip', 'Definitely next time I visit Korea', 'Would consider if price/schedule fits', 'Probably not']
  };

  EN_VALUES.nq1 = ['Go sightseeing right away', 'Cafe or restaurant', 'Wait at the airport', 'Jjimjilbang (sauna) or capsule hotel', 'Hotel early check-in', 'Not sure yet']; EN_VALUES.nq2 = ['Knew about it', "Didn't know"]; EN_VALUES.nq3 = ['HK$100 or less', 'HK$100-150', 'HK$150-200', "I wouldn't use it"]; EN_VALUES.nq0 = ['Hong Kong', 'Japan', 'Mainland China', 'Taiwan', 'Korea', 'Other']; EN_VALUES.nq4 = ['Yes, today', 'Yes, on my next trip', 'Depends on the price', 'No, I already have plans', "No, I don't want a detour", "No, I don't need a rest"];   var REQUIRED = ['nq0', 'nq1', 'nq2', 'nq3', 'nq4'];
  var LANGS = ['EN', 'ZH-TW', 'ZH-CN', 'JA'];
  var BOOKING_URL = 'https://linktr.ee/transitlounge';

  // ---- Translations -------------------------------------------------------
  var I18N = {
    EN: {
      htmlLang: 'en',
      title: 'Transit Lounge Yongsan · 1-Minute Survey',
      tagline: 'Shower, rest and recharge between flights — in the heart of Yongsan, Seoul.',
      address: '6F, Daedong Bldg, 154 Saechang-ro, Yongsan-gu, Seoul',
      pickup: '06:00–10:00 Free Pickup at Seoul Station Exit 15',
      heroVideo: 'Watch 27s Video',
      heroSurvey: 'Start 1-Min Survey',
      videoTitle: 'Concept Video · Arrived Before Hotel Check-in?',
      videoSummary: 'Imagine a private recliner & shower lounge near Seoul Station — free pickup at Seoul Station Exit 15, a curtained single recliner, shower & powder room, and hotel luggage delivery.',
      videoSteps: [
        { title: 'Arrived early, with hours before check-in', desc: 'A concept for travelers who land at dawn or on a late-night flight and have hours to wait before hotel check-in.' },
        { title: 'Curtained recliner, shower & powder room', desc: 'Single recliners separated by curtains, a shared shower room, a powder room and luggage storage.' },
        { title: 'Free pickup & hotel luggage delivery (4hr+)', desc: 'With a 4-hour or longer pass: free pickup at Seoul Station Exit 15 (06:00–10:00) and free luggage delivery to hotels in Myeongdong · Hongdae · Itaewon · Sinchon.' }
      ],
      videoNote: 'This concept guide follows the language you selected above · Video on-screen text: English',
      refTitle: 'Reference · Current Space & Rates',
      spaceTitle: 'Our Space',
      amenities: [
        'Private single recliner sleep area, separated by curtains for privacy',
        'Shared shower room',
        'Powder room',
        'Luggage storage'
      ],
      priceTitle: 'Price Guide',
      passes: [
        { name: '1 Hour Pass', price: '₩10,000' },
        { name: '3 Hour Pass', price: '₩35,000', note: 'Seoul Station pickup ₩6,000' },
        { name: '4–6 Hour Pass', price: '₩40,000~', badge: 'Recommended', note: 'Includes Free Seoul Station Pickup (06:00–10:00) & Free Hotel Luggage Delivery to Myeongdong · Hongdae · Itaewon · Sinchon' },
        { name: '6–8 Hour Pass', price: '₩50,000~', note: 'Free Pickup & Hotel Luggage Delivery included' },
        { name: 'Overnight (21:00–07:00)', price: '₩40,000–50,000' }
      ],
      surveyTitle: '1-Minute Survey',
      surveySub: 'Help us make Transit Lounge Yongsan better for travelers like you. About 1 minute — thank you!',
      timeChip: 'About 1 minute',
      progressLabel: 'Answered',
      requiredNote: '* Required questions',
      q: {
        q1: { title: 'What is the main purpose of your visit to Korea?', opts: ['Leisure / Travel', 'Business / Work', 'Bleisure (Travel + Business)', 'Transit / Other'] },
        q2: { title: 'How many times have you visited Korea?', opts: ['First time in Korea', '2nd–3rd visit', '1–2+ times every year', 'Frequently (every few months)'] },
        q3: { title: 'What is your flight schedule?', opts: ['Incheon Arrival · Midnight (00:00–04:00)', 'Incheon Arrival · Early Morning (04:00–08:00)', 'Incheon Arrival · Day/Night (08:00–24:00)', 'Gimpo Airport Arrival', 'Flying out today', 'No flight today'] },
        q4: { title: "If this lounge didn't exist, where would you go?", opts: ['Jjimjilbang / Sauna', 'Wait at the airport', 'Café / Convenience store', 'Hotel early check-in / late check-out (or extra night)', 'Other'] },
        q5: { title: 'Which service do you need most? (Choose 1)', opts: ['Shower', 'Private recliner sleep area', 'Hair & makeup', 'Luggage storage', 'Pickup & hotel luggage delivery'] },
        q6: { title: "How important is 'Free Pickup & Hotel Luggage Delivery (4hr+)' to you?", opts: ["Wouldn't come without it", 'Nice to have', "Don't need it"] },
        q7: { title: 'Where would you most like the lounge to be?', opts: ['Next to Incheon Airport (Unseo Station)', 'Seoul Station · Yongsan', 'Near my hotel'] },
        q7_1: { label: '7-1. Hotel name or area (optional)', placeholder: 'e.g. Myeongdong, Hongdae, hotel name' },
        q8: { title: 'Would you use Transit Lounge Yongsan?', opts: ['Want to use it on this trip', 'Definitely next time I visit Korea', 'Would consider if price/schedule fits', 'Probably not'] },
        q8_1: { label: '8-1. One-line reason (optional)', placeholder: 'Tell us briefly why' },
        q9: { title: 'Contact for return-visit discount & updates (optional)', placeholder: 'Email / WhatsApp / WeChat', hint: 'We will only use this to send your return-visit discount and updates.' }
      },
      submit: 'Submit',
      submitting: 'Sending…',
      requiredError: 'Please answer all required questions.',
      formError: 'Could not send your response. Please check your connection and try again.',
      done: {
        heading: 'Thank you!',
        message: 'Take a screenshot of this screen and send it via WhatsApp or WeChat before your visit to get ₩5,000 off (or 1 free extra hour).',
        chips: ['₩5,000 OFF', 'or 1 free extra hour'],
        button: 'Official Booking Link',
        sub: 'Show your screenshot when you visit to claim your reward.'
      },
      footer: 'Transit Lounge Yongsan · 6F, Daedong Bldg, 154 Saechang-ro, Yongsan-gu, Seoul'
    },

    'ZH-TW': {
      htmlLang: 'zh-Hant',
      title: 'Transit Lounge Yongsan · 1 分鐘問卷',
      tagline: '轉機、候機之間，在首爾龍山好好淋浴、休息、充電。',
      address: '6F, Daedong Bldg, 154 Saechang-ro, Yongsan-gu, Seoul',
      pickup: '06:00–10:00 首爾站 15 號出口免費接送',
      heroVideo: '觀看 27 秒影片',
      heroSurvey: '開始 1 分鐘問卷',
      videoTitle: '概念影片 · 在飯店入住前抵達首爾？',
      videoSummary: '想像首爾站附近有一間私人躺椅＆淋浴貴賓室——首爾站 15 號出口免費接送、簾幕單人躺椅、淋浴＆化妝間，以及酒店行李配送。',
      videoSteps: [
        { title: '提早抵達，距離入住還有很多時間', desc: '針對清晨或深夜班機抵達、距離飯店入住還有一段時間的旅客所設計的空間概念。' },
        { title: '簾幕單人躺椅、淋浴＆化妝間', desc: '以簾幕隔開的單人躺椅、共用淋浴間、化妝間與行李寄放。' },
        { title: '免費接送＆酒店行李配送（4 小時以上方案）', desc: '4 小時以上方案：06:00–10:00 首爾站 15 號出口免費接送，以及明洞 · 弘大 · 梨泰院 · 新村酒店免費行李配送。' }
      ],
      videoNote: '此概念說明會依上方選擇的語言自動切換 · 影片畫面文字：英文',
      refTitle: '參考資訊 · 空間與現行價目',
      spaceTitle: '空間設施',
      amenities: [
        '以簾幕隔開的 1 人專屬躺椅睡眠區，保有私人空間',
        '共用淋浴間',
        '化妝間',
        '行李寄放'
      ],
      priceTitle: '價目表',
      passes: [
        { name: '1 小時方案', price: '₩10,000' },
        { name: '3 小時方案', price: '₩35,000', note: '首爾站接送 ₩6,000' },
        { name: '4–6 小時方案', price: '₩40,000~', badge: '推薦', note: '包含 06:00–10:00 免費首爾站接送 & 免費酒店行李配送（明洞 · 弘大 · 梨泰院 · 新村）' },
        { name: '6–8 小時方案', price: '₩50,000~', note: '包含免費接送 & 酒店行李配送' },
        { name: '過夜 (21:00–07:00)', price: '₩40,000–50,000' }
      ],
      surveyTitle: '1 分鐘問卷',
      surveySub: '請協助我們為像您一樣的旅客提供更好的服務。約 1 分鐘，謝謝您！',
      timeChip: '約 1 分鐘',
      progressLabel: '已回答',
      requiredNote: '* 必填問題',
      q: {
        q1: { title: '本次訪韓的主要目的是？', opts: ['休閒 / 旅遊', '商務 / 工作', '商務旅遊（Bleisure：旅遊 + 商務）', '過境 / 其他'] },
        q2: { title: '您來過韓國幾次？', opts: ['第一次來韓國', '第 2–3 次', '每年 1–2 次或以上', '經常來（每隔幾個月）'] },
        q3: { title: '您的航班行程是？', opts: ['仁川機場抵達 · 凌晨 (00:00–04:00)', '仁川機場抵達 · 清晨 (04:00–08:00)', '仁川機場抵達 · 白天／晚上 (08:00–24:00)', '金浦機場抵達', '今天搭機離境', '今天沒有航班'] },
        q4: { title: '如果沒有這間貴賓室，您會去哪裡？', opts: ['汗蒸幕 / 三溫暖', '在機場等待', '咖啡廳 / 便利店', '酒店提早入住 / 延遲退房（或多住一晚）', '其他'] },
        q5: { title: '您最需要哪一項服務？（選 1 項）', opts: ['淋浴', '私人躺椅睡眠區', '美髮造型 & 化妝', '行李寄放', '接送 & 酒店行李配送'] },
        q6: { title: '「免費接送 & 酒店行李配送（4 小時以上）」對您有多重要？', opts: ['沒有它我就不會來', '有會更好', '不需要'] },
        q7: { title: '您最希望貴賓室位於哪裡？', opts: ['仁川機場旁（雲西站）', '首爾站 · 龍山', '我的酒店附近'] },
        q7_1: { label: '7-1. 酒店名稱或地區（選填）', placeholder: '例：明洞、弘大、酒店名稱' },
        q8: { title: '您會使用 Transit Lounge Yongsan 嗎？', opts: ['這次旅程就想使用', '下次來韓國一定會用', '如果價格／時間合適會考慮', '應該不會'] },
        q8_1: { label: '8-1. 一句話原因（選填）', placeholder: '簡單告訴我們原因' },
        q9: { title: '想收到再次到訪優惠及最新消息的聯絡方式（選填）', placeholder: 'Email / WhatsApp / WeChat', hint: '只會用於發送再次到訪優惠及最新消息。' }
      },
      submit: '提交',
      submitting: '送出中…',
      requiredError: '請回答所有必填問題。',
      formError: '送出失敗，請檢查網絡連線後再試一次。',
      done: {
        heading: '謝謝您！',
        message: '請將此畫面截圖，於到訪前透過 WhatsApp 或 WeChat 傳送給我們，即可獲得 ₩5,000 折扣（或免費加 1 小時）。',
        chips: ['減 ₩5,000', '或免費加 1 小時'],
        button: '官方預約連結',
        sub: '到訪時出示截圖即可使用優惠。'
      },
      footer: 'Transit Lounge Yongsan · 6F, Daedong Bldg, 154 Saechang-ro, Yongsan-gu, Seoul'
    },

    'ZH-CN': {
      htmlLang: 'zh-Hans',
      title: 'Transit Lounge Yongsan · 1 分钟问卷',
      tagline: '转机、候机之间，在首尔龙山洗个热水澡、休息充电。',
      address: '6F, Daedong Bldg, 154 Saechang-ro, Yongsan-gu, Seoul',
      pickup: '06:00–10:00 首尔站 15 号出口免费接送',
      heroVideo: '观看 27 秒视频',
      heroSurvey: '开始 1 分钟问卷',
      videoTitle: '概念视频 · 在酒店入住前抵达首尔？',
      videoSummary: '想象首尔站附近有一间私人躺椅＆淋浴休息室——首尔站 15 号出口免费接送、帘子隔开的单人躺椅、淋浴＆化妆间，以及酒店行李配送。',
      videoSteps: [
        { title: '提早抵达，离入住还有很久', desc: '针对清晨或深夜航班抵达、离酒店入住还有一段时间的旅客所设计的空间概念。' },
        { title: '帘子隔开的单人躺椅、淋浴＆化妆间', desc: '用帘子隔开的单人躺椅、共用淋浴间、化妆间和行李寄存。' },
        { title: '免费接送＆酒店行李配送（4 小时以上套餐）', desc: '4 小时以上套餐：06:00–10:00 首尔站 15 号出口免费接送，以及明洞 · 弘大 · 梨泰院 · 新村酒店免费行李配送。' }
      ],
      videoNote: '此概念说明会随上方选择的语言自动切换 · 视频画面文字：英文',
      refTitle: '参考信息 · 空间与现行价格',
      spaceTitle: '空间设施',
      amenities: [
        '用帘子隔开的 1 人独立躺椅睡眠区，保护您的隐私',
        '共用淋浴间',
        '化妆间',
        '行李寄存'
      ],
      priceTitle: '价格表',
      passes: [
        { name: '1 小时套餐', price: '₩10,000' },
        { name: '3 小时套餐', price: '₩35,000', note: '首尔站接送 ₩6,000' },
        { name: '4–6 小时套餐', price: '₩40,000~', badge: '推荐', note: '含 06:00–10:00 免费首尔站接送 & 免费酒店行李配送（明洞 · 弘大 · 梨泰院 · 新村）' },
        { name: '6–8 小时套餐', price: '₩50,000~', note: '含免费接送 & 酒店行李配送' },
        { name: '过夜 (21:00–07:00)', price: '₩40,000–50,000' }
      ],
      surveyTitle: '1 分钟问卷',
      surveySub: '请帮助我们为像您一样的旅客提供更好的服务。约 1 分钟，谢谢您！',
      timeChip: '约 1 分钟',
      progressLabel: '已回答',
      requiredNote: '* 必填问题',
      q: {
        q1: { title: '您本次访韩的主要目的是？', opts: ['休闲 / 旅游', '商务 / 工作', '商务旅游（Bleisure：旅游 + 商务）', '过境 / 其他'] },
        q2: { title: '您来过韩国几次？', opts: ['第一次来韩国', '第 2–3 次', '每年 1–2 次或以上', '经常来（每隔几个月）'] },
        q3: { title: '您的航班行程是？', opts: ['仁川机场抵达 · 凌晨 (00:00–04:00)', '仁川机场抵达 · 清晨 (04:00–08:00)', '仁川机场抵达 · 白天／晚上 (08:00–24:00)', '金浦机场抵达', '今天乘机离境', '今天没有航班'] },
        q4: { title: '如果没有这个休息室，您会去哪里？', opts: ['汗蒸幕 / 桑拿', '在机场等待', '咖啡厅 / 便利店', '酒店提前入住 / 延迟退房（或多住一晚）', '其他'] },
        q5: { title: '您最需要哪一项服务？（选 1 项）', opts: ['淋浴', '私人躺椅睡眠区', '美发造型 & 化妆', '行李寄存', '接送 & 酒店行李配送'] },
        q6: { title: '「免费接送 & 酒店行李配送（4 小时以上）」对您有多重要？', opts: ['没有它我就不会来', '有会更好', '不需要'] },
        q7: { title: '您最希望休息室位于哪里？', opts: ['仁川机场旁（云西站）', '首尔站 · 龙山', '我的酒店附近'] },
        q7_1: { label: '7-1. 酒店名称或地区（选填）', placeholder: '例如：明洞、弘大、酒店名称' },
        q8: { title: '您会使用 Transit Lounge Yongsan 吗？', opts: ['这次旅行就想使用', '下次来韩国一定会用', '如果价格／时间合适会考虑', '应该不会'] },
        q8_1: { label: '8-1. 一句话原因（选填）', placeholder: '简单告诉我们原因' },
        q9: { title: '想收到再次到访优惠及最新消息的联系方式（选填）', placeholder: 'Email / WhatsApp / WeChat', hint: '仅用于发送再次到访优惠及最新消息。' }
      },
      submit: '提交',
      submitting: '发送中…',
      requiredError: '请回答所有必填问题。',
      formError: '发送失败，请检查网络连接后重试。',
      done: {
        heading: '谢谢您！',
        message: '请将此画面截图，在到访前通过 WhatsApp 或 WeChat 发送给我们，即可获得 ₩5,000 折扣（或免费加 1 小时）。',
        chips: ['立减 ₩5,000', '或免费加 1 小时'],
        button: '官方预约链接',
        sub: '到访时出示截图即可享受优惠。'
      },
      footer: 'Transit Lounge Yongsan · 6F, Daedong Bldg, 154 Saechang-ro, Yongsan-gu, Seoul'
    },

    JA: {
      htmlLang: 'ja',
      title: 'Transit Lounge Yongsan · 1分アンケート',
      tagline: 'フライトの合間に、ソウル・龍山でシャワーと休息を。',
      address: '6F, Daedong Bldg, 154 Saechang-ro, Yongsan-gu, Seoul',
      pickup: '06:00–10:00 ソウル駅 15 番出口で無料送迎',
      heroVideo: '27秒動画を見る',
      heroSurvey: '1分アンケートを始める',
      videoTitle: 'コンセプト動画 · ホテルのチェックイン前にソウル到着？',
      videoSummary: 'ソウル駅近くのプライベートリクライナー＆シャワーラウンジのイメージ——ソウル駅15番出口で無料送迎、カーテン付き一人用リクライナー、シャワー＆パウダールーム、ホテルへの荷物配送。',
      videoSteps: [
        { title: '早朝・深夜の到着で、チェックインまで時間があるとき', desc: '早朝や深夜のフライトで到着し、ホテルのチェックインまで時間がある旅行者のための空間コンセプトです。' },
        { title: 'カーテン付きリクライナー・シャワー＆パウダールーム', desc: 'カーテンで仕切られた一人用リクライナー、共用シャワールーム、パウダールーム、荷物預かりがあります。' },
        { title: '無料送迎＆ホテルへの荷物配送（4時間以上のパス）', desc: '4時間以上のパス：06:00–10:00 ソウル駅15番出口での無料送迎、明洞・弘大・梨泰院・新村のホテルへの無料荷物配送。' }
      ],
      videoNote: 'このコンセプト説明は上の言語選択に合わせて切り替わります · 動画の画面テキスト：英語',
      refTitle: '参考情報 · 施設と現行料金',
      spaceTitle: '施設・空間',
      amenities: [
        'カーテンで仕切られたお一人様専用リクライナー睡眠エリア',
        '共用シャワールーム',
        'パウダールーム',
        '荷物預かり'
      ],
      priceTitle: '料金表',
      passes: [
        { name: '1時間パス', price: '₩10,000' },
        { name: '3時間パス', price: '₩35,000', note: 'ソウル駅送迎 ₩6,000' },
        { name: '4–6時間パス', price: '₩40,000~', badge: 'おすすめ', note: '06:00–10:00 無料ソウル駅送迎 & 無料ホテル荷物配送付き（明洞・弘大・梨泰院・新村）' },
        { name: '6–8時間パス', price: '₩50,000~', note: '無料送迎 & ホテル荷物配送付き' },
        { name: 'オーバーナイト (21:00–07:00)', price: '₩40,000–50,000' }
      ],
      surveyTitle: '1分アンケート',
      surveySub: '同じように旅するみなさまのために、より良いラウンジづくりにご協力ください。約1分、ありがとうございます！',
      timeChip: '約1分',
      progressLabel: '回答済み',
      requiredNote: '* 必須回答',
      q: {
        q1: { title: '今回の韓国訪問の主な目的は？', opts: ['レジャー / 観光', 'ビジネス / 仕事', 'ブリージャー（観光 + ビジネス）', '乗り継ぎ / その他'] },
        q2: { title: '韓国への訪問は何回目ですか？', opts: ['韓国は初めて', '2〜3回目', '年に1〜2回以上', '頻繁に訪れる（数か月ごと）'] },
        q3: { title: 'フライトの予定は？', opts: ['仁川空港 到着・深夜 (00:00–04:00)', '仁川空港 到着・早朝 (04:00–08:00)', '仁川空港 到着・昼／夜 (08:00–24:00)', '金浦空港 到着', '今日出発', '今日はフライトなし'] },
        q4: { title: 'もしこのラウンジがなかったら、どこに行きますか？', opts: ['チムジルバン / サウナ', '空港で待つ', 'カフェ / コンビニ', 'ホテルのアーリーチェックイン / レイトチェックアウト（または追加1泊）', 'その他'] },
        q5: { title: '最も必要なサービスはどれですか？（1つ選択）', opts: ['シャワー', 'プライベートなリクライナー睡眠エリア', 'ヘアメイク', '荷物預かり', '送迎 & ホテル荷物配送'] },
        q6: { title: '「無料送迎 & ホテル荷物配送（4時間以上）」はどのくらい重要ですか？', opts: ['これがなければ来ない', 'あればうれしい', '必要ない'] },
        q7: { title: 'ラウンジを置いてほしい場所は？', opts: ['仁川空港のすぐ近く（雲西駅）', 'ソウル駅・龍山', 'ホテルの近く'] },
        q7_1: { label: '7-1. ホテル名またはエリア（任意）', placeholder: '例：明洞、弘大、ホテル名' },
        q8: { title: 'Transit Lounge Yongsan を利用したいですか？', opts: ['今回の旅で利用したい', '次回の韓国旅行で必ず利用したい', '料金・時間が合えば検討したい', '利用しないと思う'] },
        q8_1: { label: '8-1. 一言理由（任意）', placeholder: '理由を簡単にご記入ください' },
        q9: { title: 'リピート割引やお知らせを受け取る連絡先（任意）', placeholder: 'Email / WhatsApp / WeChat', hint: 'リピート割引とお知らせの送付のみに使用します。' }
      },
      submit: '送信する',
      submitting: '送信中…',
      requiredError: '必須の質問すべてにお答えください。',
      formError: '送信できませんでした。接続を確認して、もう一度お試しください。',
      done: {
        heading: 'ありがとうございました！',
        message: 'この画面をスクリーンショットして、ご来店前に WhatsApp または WeChat でお送りいただくと、₩5,000 割引（または1時間無料延長）が受けられます。',
        chips: ['₩5,000 OFF', 'または1時間無料延長'],
        button: '公式予約リンク',
        sub: 'ご来店時にスクリーンショットをご提示ください。'
      },
      footer: 'Transit Lounge Yongsan · 6F, Daedong Bldg, 154 Saechang-ro, Yongsan-gu, Seoul'
    }
  };

  // ---- Icons --------------------------------------------------------------
  I18N.EN.q.nq0={title:'What is your nationality?',opts:['Hong Kong','Japan','Mainland China','Taiwan','Korea','Other']}; I18N['ZH-TW'].q.nq0={title:'您的國籍是？',opts:['香港','日本','中國大陸','台灣','韓國','其他']}; I18N['ZH-CN'].q.nq0={title:'您的国籍是？',opts:['香港','日本','中国大陆','台湾','韩国','其他']}; I18N.JA.q.nq0={title:'国籍を教えてください',opts:['香港','日本','中国本土','台湾','韓国','その他']}; I18N.EN.q.nq1={title:'Where will you go until hotel check-in?',opts:['Go sightseeing right away','Cafe or restaurant','Wait at the airport','Jjimjilbang (sauna) or capsule hotel','Hotel early check-in','Not sure yet']}; I18N.EN.q.nq2={title:"Did you know there is an hourly space near Seoul Station where you can shower and sleep?",opts:['Knew about it',"Didn't know"]}; I18N.EN.q.nq3={title:'How much would you pay for 3 hours?',opts:['HK$100 or less','HK$100-150','HK$150-200',"I wouldn't use it"]}; I18N['ZH-TW'].q.nq1={title:'入住飯店前，您會去哪裡？',opts:['直接去觀光','咖啡廳・餐廳','在機場等待','汗蒸幕・膠囊旅館','飯店提早入住','還不確定']}; I18N['ZH-TW'].q.nq2={title:'您知道首爾站附近有可以淋浴和睡覺的計時空間嗎？',opts:['知道','不知道']}; I18N['ZH-TW'].q.nq3={title:'3 小時多少錢您會使用？',opts:['HK$100 以下','HK$100-150','HK$150-200','不會使用']}; I18N['ZH-CN'].q.nq1={title:'入住酒店前，您会去哪里？',opts:['直接去观光','咖啡厅・餐厅','在机场等待','汗蒸幕・胶囊酒店','酒店提前入住','还不确定']}; I18N['ZH-CN'].q.nq2={title:'您知道首尔站附近有可以淋浴和睡觉的计时空间吗？',opts:['知道','不知道']}; I18N['ZH-CN'].q.nq3={title:'3 小时多少钱您会使用？',opts:['HK$100 以下','HK$100-150','HK$150-200','不会使用']}; I18N.JA.q.nq1={title:'ホテルのチェックインまで、どこへ行きますか？',opts:['すぐに観光へ','カフェ・レストラン','空港で待つ','チムジルバン・カプセルホテル','ホテルのアーリーチェックイン','まだ決めていない']}; I18N.JA.q.nq2={title:'ソウル駅近くに、シャワーを浴びて眠れる時間制の空間があることを知っていましたか？',opts:['知っていた','知らなかった']}; I18N.JA.q.nq3={title:'3時間でいくらなら利用しますか？',opts:['HK$100以下','HK$100-150','HK$150-200','利用しない']}; I18N.EN.q.nq4={title:'Would you go to a place like this?',opts:['Yes, today','Yes, on my next trip','Depends on the price','No, I already have plans',"No, I don't want a detour","No, I don't need a rest"]};   I18N['ZH-TW'].q.nq4={title:'如果有這樣的地方，你會想去嗎？',opts:['會，今天就想去','會，下次來首爾時','要看價錢','不會，已經有安排','不會，不想繞路','不會，不需要休息']};   I18N['ZH-CN'].q.nq4={title:'如果有这样的地方，你会想去吗？',opts:['会，今天就想去','会，下次来首尔时','要看价钱','不会，已经有安排','不会，不想绕路','不会，不需要休息']};   I18N.JA.q.nq4={title:'こんな場所があったら、行ってみたいですか？',opts:['はい、今日行きたい','はい、次にソウルに来たときに','料金次第','いいえ、すでに予定がある','いいえ、遠回りしたくない','いいえ、休む必要はない']};   var ICONS = {
    pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21s7-5.2 7-11a7 7 0 1 0-14 0c0 5.8 7 11 7 11Z"/><circle cx="12" cy="10" r="2.6"/></svg>',
    clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.2 2"/></svg>',
    recliner: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 17v-4.5A2.5 2.5 0 0 1 7.5 10h1A2.5 2.5 0 0 1 11 12.5V14h5.5a2.5 2.5 0 0 1 2.5 2.5V17"/><path d="M3 17h18"/><path d="M6.5 17v2"/><path d="M17.5 17v2"/></svg>',
    shower: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 5h6"/><path d="M12 5v4"/><path d="M7 13a5 5 0 0 1 10 0Z"/><path d="M9 16v2"/><path d="M12 17v2"/><path d="M15 16v2"/></svg>',
    vanity: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="6" y="3" width="12" height="10" rx="2"/><path d="M12 13v4"/><path d="M8 20h8"/><path d="M15.5 6.5v3"/><path d="M14 8h3"/></svg>',
    luggage: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="6" y="7" width="12" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2"/><path d="M10 11v5"/><path d="M14 11v5"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.2 4.2L19 7"/></svg>',
    ticket: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 8a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v2a2 2 0 0 0 0 4v2a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-2a2 2 0 0 0 0-4Z"/><path d="M9 6v12" stroke-dasharray="2 3"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="M13 6l6 6-6 6"/></svg>',
    play: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.5v13a1 1 0 0 0 1.5.86l11-6.5a1 1 0 0 0 0-1.72l-11-6.5A1 1 0 0 0 8 5.5Z"/></svg>'
  };

  var AMENITY_ICONS = ['recliner', 'shower', 'vanity', 'luggage'];

  // ---- State --------------------------------------------------------------
  var state = {
    lang: 'EN',
    answers: {},
    errors: [],
    submitted: false,
    submitting: false
  };

  var app = document.getElementById('app');
  var langTabs = Array.prototype.slice.call(document.querySelectorAll('.langtab'));

  function t() { return I18N[state.lang]; }

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  // ---- Templates ----------------------------------------------------------
  var RADIO_QS = [{ key: 'nq0', num: '1' }, { key: 'nq1', num: '2' }, { key: 'nq2', num: '3' }, { key: 'nq3', num: '4' }, { key: 'nq4', num: '5' }];

  function heroHTML() {
    var T = t();
    return ''
      + '<section class="hero">'
      + '  <div class="hero-top">'
      + '    <span class="brand-mark" aria-hidden="true">TL</span>'
      + '    <span class="hero-kicker">TRANSIT LOUNGE · YONGSAN</span>'
      + '  </div>'
      + '  <h1>Transit Lounge Yongsan</h1>'
      + '  <p class="tagline">' + esc(T.tagline) + '</p>'
      + '  <div class="hero-meta">'
      + '    <p class="hero-line">' + ICONS.pin + '<span>' + esc(T.address) + '</span></p>'
      + '    <p class="hero-line hero-pickup">' + ICONS.clock + '<span>' + esc(T.pickup) + '</span></p>'
      + '  </div>'
      + '  <div class="hero-cta">'
      + '    <a class="hero-btn hero-btn-primary" href="#video">' + ICONS.play + '<span>' + esc(T.heroVideo) + '</span></a>'
      + '    <a class="hero-btn hero-btn-ghost" href="#survey"><span>' + esc(T.heroSurvey) + '</span>' + ICONS.arrow + '</a>'
      + '  </div>'
      + '</section>';
  }

  function videoHTML() {
    var T = t();
    return ''
      + '<section class="video-card card" id="video" aria-labelledby="video-title">'
      + '  <div class="video-head">'
      + '    <h2 class="sec-title" id="video-title">' + esc(T.videoTitle) + '</h2>'
      + '    <span class="video-chip">' + ICONS.play + '<span>27s</span></span>'
      + '  </div>'
      + '  <div class="video-frame">'
      + '    <video class="lounge-video" autoplay muted loop playsinline controls width="100%" style="width:100%" poster="assets/lounge-poster.jpg?v=russell2" oncanplay="this.muted=true;var p=this.play();if(p)p.catch(function(){})" height="1280" aria-label="' + esc(T.videoTitle) + '">'
      + '      <source src="https://crashinyongsan-tech.github.io/Transit-lounge-link-tree/field-survey/assets/lounge-tour.mp4" type="video/mp4">'
      + '    </video>'
      + '  </div>'
      + '  <p class="video-summary">' + esc(T.videoSummary) + '</p>'
      + '  <ol class="lounge-steps">'
      + T.videoSteps.map(function (s, i) {
          return ''
            + '<li class="lounge-step">'
            + '  <span class="step-num" aria-hidden="true">' + (i + 1) + '</span>'
            + '  <div class="step-body"><p class="step-title">' + esc(s.title) + '</p><p class="step-desc">' + esc(s.desc) + '</p></div>'
            + '</li>';
        }).join('')
      + '  </ol>'
      + '  <p class="video-note">' + esc(T.videoNote) + '</p>'
      + '</section>';
  }

  function spaceHTML() {
    var T = t();
    return ''
      + '<section class="card section-card" aria-labelledby="space-title">'
      + '  <h2 class="sec-title" id="space-title">' + esc(T.spaceTitle) + '</h2>'
      + '  <ul class="amenities">'
      + T.amenities.map(function (a, i) {
          return '<li class="amenity"><span class="amen-ic">' + ICONS[AMENITY_ICONS[i]] + '</span><span>' + esc(a) + '</span></li>';
        }).join('')
      + '  </ul>'
      + '</section>';
  }

  function priceHTML() {
    var T = t();
    return ''
      + '<section class="section-block" aria-labelledby="price-title">'
      + '  <h2 class="sec-title" id="price-title">' + esc(T.priceTitle) + '</h2>'
      + '  <div class="price-list">'
      + T.passes.map(function (p) {
          var rec = !!p.badge;
          return ''
            + '<article class="price-card' + (rec ? ' recommended' : '') + '">'
            + (rec ? '<span class="badge">' + esc(p.badge) + '</span>' : '')
            + '  <div class="price-row">'
            + '    <h3 class="pass-name">' + esc(p.name) + '</h3>'
            + '    <p class="pass-price">' + esc(p.price) + '</p>'
            + '  </div>'
            + (p.note ? '<p class="pass-note">' + esc(p.note) + '</p>' : '')
            + '</article>';
        }).join('')
      + '  </div>'
      + '</section>';
  }

  function radioCardHTML(def) {
    var T = t();
    var q = T.q[def.key];
    var selected = state.answers[def.key];
    var missing = state.errors.indexOf(def.key) !== -1;
    var html = ''
      + '<section class="q card' + (missing ? ' missing' : '') + '" data-q="' + def.key + '">'
      + '  <div class="q-head"><span class="q-num" aria-hidden="true">' + def.num + '</span><h3 class="q-title">' + esc(q.title) + '</h3></div>'
      + '  <div class="opts" role="radiogroup" aria-label="' + esc(q.title) + '">'
      + q.opts.map(function (label, i) {
          var on = selected === i;
          return ''
            + '<button type="button" class="opt' + (on ? ' selected' : '') + '" role="radio" aria-checked="' + on + '" data-q="' + def.key + '" data-i="' + i + '">'
            + '  <span class="dot" aria-hidden="true"></span>'
            + '  <span class="opt-label">' + esc(label) + '</span>'
            + '</button>';
        }).join('')
      + '  </div>';
    if (def.extra) html += textFieldHTML(def.extra);
    html += '</section>';
    return html;
  }

  function textFieldHTML(key) {
    var T = t();
    var f = T.q[key];
    var val = state.answers[key] || '';
    return ''
      + '<div class="sub-field">'
      + '  <label for="f-' + key + '">' + esc(f.label) + '</label>'
      + '  <input id="f-' + key + '" data-text="' + key + '" type="text" value="' + esc(val) + '" placeholder="' + esc(f.placeholder || '') + '" autocomplete="off">'
      + (f.hint ? '<p class="hint">' + esc(f.hint) + '</p>' : '')
      + '</div>';
  }

  function q9HTML() {
    var T = t();
    var q = T.q.q9;
    var val = state.answers.q9 || '';
    return ''
      + '<section class="q card" data-q="q9">'
      + '  <div class="q-head"><span class="q-num optional" aria-hidden="true">9</span><label class="q-title" for="f-q9">' + esc(q.title) + '</label></div>'
      + '  <div class="q9-body">'
      + '    <input id="f-q9" data-text="q9" type="text" value="' + esc(val) + '" placeholder="' + esc(q.placeholder || '') + '" autocomplete="off">'
      + '    <p class="hint">' + esc(q.hint || '') + '</p>'
      + '  </div>'
      + '</section>';
  }

  function doneHTML() {
    var T = t();
    var d = T.done;
    return ''
      + '<section class="done card" aria-live="polite">'
      + '  <div class="done-check">' + ICONS.check + '</div>'
      + '  <h2 class="done-title">' + esc(d.heading) + '</h2>'
      + '  <div class="coupon">'
      + '    <div class="coupon-ic">' + ICONS.ticket + '</div>'
      + '    <p class="coupon-msg">' + esc(d.message) + '</p>'
      + '    <div class="chips">'
      + '      <span class="chip chip-primary">' + esc(d.chips[0]) + '</span>'
      + '      <span class="chip">' + esc(d.chips[1]) + '</span>'
      + '    </div>'
      + '  </div>'
      + '  <a class="book-btn" href="' + BOOKING_URL + '" target="_blank" rel="noopener">'
      + '    <span>' + esc(d.button) + '</span>' + ICONS.arrow
      + '  </a>'
      + '  <p class="book-url">linktr.ee/transitlounge</p>'
      + '  <p class="done-sub">' + esc(d.sub) + '</p>'
      + '</section>';
  }

  function footerHTML() {
    var T = t();
    return '<footer class="footer"><p>' + esc(T.footer) + '</p></footer>';
  }

  function referenceHTML() {
    var T = t();
    return ''
      + '<section class="ref-section" id="reference" aria-labelledby="ref-title">'
      + '  <h2 class="ref-title" id="ref-title">' + esc(T.refTitle) + '</h2>'
      + spaceHTML()
      + priceHTML()
      + '</section>';
  }

  function surveyHTML() {
    var T = t();
    return ''
      + heroHTML()
      + videoHTML()
      + '<section class="survey-head" id="survey">'
      + '  <div class="survey-title-row"><h2 class="sec-title" id="survey-title">' + esc(T.surveyTitle) + '</h2>'
      + '  <span class="time-chip">' + ICONS.clock + '<span>' + esc(T.timeChip) + '</span></span></div>'
      + '  <p class="survey-sub">' + esc(T.surveySub) + '</p>'
      + '  <div class="progress-wrap">'
      + '    <div class="progress-label"><span>' + esc(T.progressLabel) + '</span><span id="progress-count">0 / ' + REQUIRED.length + '</span></div>'
      + '    <div class="progress-track"><div class="progress-fill" id="progress-fill" style="width:0%"></div></div>'
      + '  </div>'
      + '</section>'
      + '<form id="survey-form" novalidate>'
      + RADIO_QS.map(radioCardHTML).join('')
     
      + '  <p class="req-note">' + esc(T.requiredNote) + '</p>'
      + '  <p class="form-error" id="form-error" role="alert" hidden></p>'
      + '  <button type="submit" class="submit-btn" id="submit-btn">' + esc(T.submit) + '</button>'
      + '</form>'
      + referenceHTML()
      + footerHTML();
  }

  // ---- Render -------------------------------------------------------------
  function updateTabs() {
    langTabs.forEach(function (btn) {
      var on = btn.dataset.lang === state.lang;
      btn.setAttribute('aria-selected', on ? 'true' : 'false');
      btn.tabIndex = on ? 0 : -1;
    });
  }

  function updateProgress() {
    var count = REQUIRED.filter(function (q) {
      return typeof state.answers[q] === 'number';
    }).length;
    var c = document.getElementById('progress-count');
    var f = document.getElementById('progress-fill');
    if (c) c.textContent = count + ' / ' + REQUIRED.length;
    if (f) f.style.width = (count / REQUIRED.length * 100) + '%';
  }

  var savedVideo = null;

  function render() {
    var T = t();
    var oldVideo = app.querySelector('video.lounge-video');
    if (oldVideo) {
      savedVideo = { time: oldVideo.currentTime || 0, paused: oldVideo.paused };
    }
    document.documentElement.lang = T.htmlLang;
    document.title = T.title;
    updateTabs();
    app.innerHTML = state.submitted ? doneHTML() : surveyHTML();
    var newVideo = app.querySelector('video.lounge-video');
    if (newVideo && savedVideo) {
      var sv = savedVideo;
      savedVideo = null;
      var restore = function () {
        if (sv.time > 0) { try { newVideo.currentTime = sv.time; } catch (e) {} }
        if (!sv.paused) { var p = newVideo.play(); if (p && p.catch) p.catch(function () {}); }
      };
      if (newVideo.readyState >= 1) restore();
      else newVideo.addEventListener('loadedmetadata', restore, { once: true });
    }
    if (!state.submitted) updateProgress();
  }

  function setLang(lang) {
    if (LANGS.indexOf(lang) === -1 || lang === state.lang) return;
    state.lang = lang;
    render();
  }

  // ---- Interaction --------------------------------------------------------
  function selectOption(q, i) {
    state.answers[q] = i;
    if (state.errors.indexOf(q) !== -1) {
      state.errors = state.errors.filter(function (x) { return x !== q; });
    }
    var card = app.querySelector('.q[data-q="' + q + '"]');
    if (card) {
      card.classList.remove('missing');
      var btns = card.querySelectorAll('.opt');
      Array.prototype.forEach.call(btns, function (b) {
        var on = Number(b.dataset.i) === i;
        b.classList.toggle('selected', on);
        b.setAttribute('aria-checked', on ? 'true' : 'false');
      });
    }
    var err = document.getElementById('form-error');
    if (err && state.errors.length === 0) err.hidden = true;
    updateProgress();
  }

  function buildFormData() { var fd = new FormData(); var a = state.answers; function put(key, val) { if (val != null && val !== '') fd.append('entry.' + ENTRIES[key], val); } function en(key) { var i = a[key]; return (i != null && EN_VALUES[key]) ? EN_VALUES[key][i] : ''; } /* 3-question survey mapped onto the legacy Google Form: nq1 -> q4 (closest option), nq3 -> q8 (price interest), and the exact 3 answers are written to the q8_1 text field as the source of truth. Legacy required fields with no new equivalent (q1,q2,q3,q5,q6,q7) get fixed placeholder values so Google accepts the submission; ignore them for [3Q] rows and update the Google Form to remove them. */ var q4map = ['Other', EN_VALUES.q4[2], EN_VALUES.q4[1], EN_VALUES.q4[0], EN_VALUES.q4[3], 'Other']; put('q1', EN_VALUES.q1[3]); put('q2', EN_VALUES.q2[0]); put('q3', EN_VALUES.q3[2]); put('q4', q4map[a.nq1]); put('q5', EN_VALUES.q5[0]); put('q6', EN_VALUES.q6[1]); put('q7', EN_VALUES.q7[1]); put('q8', a.nq3 === 3 ? EN_VALUES.q8[3] : EN_VALUES.q8[2]); put('q8_1', '[5Q] Nationality=' + en('nq0') + ' | Q1=' + en('nq1') + ' | Q2=' + en('nq2') + ' | Q3=' + en('nq3') + ' | Q4=' + en('nq4')); put('lang', state.lang); return fd; } function handleSubmit() { if (state.submitting || state.submitted) return; var missing = REQUIRED.filter(function (k) { return state.answers[k] == null; }); if (missing.length) { state.errors = missing; render(); var fe = document.getElementById('form-error'); if (fe) { fe.textContent = t().requiredError; fe.hidden = false; } var el = document.querySelector('[data-q="' + missing[0] + '"]'); if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' }); return; } state.errors = []; state.submitting = true; render(); fetch(FORM_RESPONSE_URL, { method: 'POST', mode: 'no-cors', body: buildFormData() }).then(function () { state.submitting = false; state.submitted = true; render(); window.scrollTo({ top: 0, behavior: 'smooth' }); }).catch(function () { state.submitting = false; render(); var fe2 = document.getElementById('form-error'); if (fe2) { fe2.textContent = t().requiredError; fe2.hidden = false; } }); } var langTabs = Array.prototype.slice.call(document.querySelectorAll('.langtab')); langTabs.forEach(function (tab, i) { tab.addEventListener('click', function () { setLang(tab.getAttribute('data-lang')); }); tab.addEventListener('keydown', function (ev) { if (ev.key !== 'ArrowRight' && ev.key !== 'ArrowLeft') return; ev.preventDefault(); var d = ev.key === 'ArrowRight' ? 1 : -1; var next = langTabs[(i + d + langTabs.length) % langTabs.length]; next.focus(); setLang(next.getAttribute('data-lang')); }); }); app.addEventListener('click', function (ev) { var opt = ev.target.closest('.opt'); if (opt) { var q = opt.getAttribute('data-q'); var idx = Number(opt.getAttribute('data-i')); selectOption(q, idx); return; } if (ev.target.closest('#submit-btn')) { ev.preventDefault(); handleSubmit(); } }); app.addEventListener('input', function (ev) { var el = ev.target; if (el && el.getAttribute && el.getAttribute('data-text')) state.answers[el.getAttribute('data-text')] = el.value; }); window.__fieldSurvey = { state: state, EN_VALUES: EN_VALUES, ENTRIES: ENTRIES, FORM_RESPONSE_URL: FORM_RESPONSE_URL, setLang: setLang, render: render }; render(); })();
