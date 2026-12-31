/* ================================================================
   비품 구매 요청 사이트 · 품목/설정 데이터 (수정은 이 파일만!)
   ----------------------------------------------------------------
   ▶ 이름 바꾸기 : items 배열의 kr(한국어) / en(영어)만 고치세요.
   ▶ 사진 바꾸기 : images/ 폴더의 같은 이름 파일을 바꿔 넣으세요
                   (예: images/water-200.webp — 400×400 정사각)
   ▶ 새 품목 추가: items 배열에 한 줄 복사해서 넣고
                   img 에 images/안의 새 사진 파일 이름을 적으세요.
                   entry 는 Google Form 문항 ID(기존 39종 그대로).
                   entry 없이 추가한 품목은 메모(Qty)칸에
                   '[추가 품목] 이름' 으로 함께 전송됩니다.
   ▶ 순서 바꾸기 : 줄 위치를 옮기면 화면 순서도 그대로 바뀝니다.
   ▶ 저장(반영)  : git add . && git commit -m "수정" && git push
                   → 1분 안에 사이트·QR 그대로 반영 (QR 주소 불변)
   ================================================================ */
window.SUPPLY_CONFIG = {
  formResponseUrl: "https://docs.google.com/forms/d/e/1FAIpQLSe7ruZkqWj3MRFygldje5choE_a0Z6Tbbsb69Mfi3xNBqMVSg/formResponse",

  /* 1) 요청자 칩 */
  requester: {
    entry: "entry.1295642041",
    options: ["JOY", "JOJO", "VERONICA", "ANDY", "Other / 기타"],
  },

  /* 2) 장소 탭 (value 는 Google Form 보기 문자열 그대로) */
  location: {
    entry: "entry.1781759837",
    options: {
      lounge: "Transit Lounge / 트랜짓라운지",
      gh: "Guesthouse / 게스트하우스",
    },
  },

  /* 품목 체크박스 값 (Google Form 보기 문자열) */
  needValue: "Need / 필요",

  /* 긴급도 칩 — value 는 Google Form 보기 문자열 그대로 */
  urgencyOptions: [
    { value: "🟢 Can wait (next order) / 여유 있음 (다음 주문 때)", label: "여유 있음", en: "Can wait (next order)", tone: "calm" },
    { value: "🟡 Need in 2–3 days / 2~3일 내 필요", label: "2~3일 내 필요", en: "Need in 2–3 days", tone: "soon" },
    { value: "🔴 Order today! / 오늘 바로 주문 필요", label: "오늘 바로 주문", en: "Order today!", tone: "now" }
  ],

  sections: {
    lounge: {
      pageHistory: "0,1",   // Google Form 분기 페이지 기록
      qtyEntry: "entry.1605514901",      // 수량·새 상품·링크 메모
      urgencyEntry: "entry.730203268",   // 긴급도
      title: "Transit Lounge · 트랜짓라운지",
      items: [
        { id: "L01", kr: "탐사수 200ml", en: "Water 200ml · 60 bottles", img: "images/water-200.webp", entry: "entry.858106765" },
        { id: "L02", kr: "펠리스 아이스컵 410ml", en: "Ice cup 410ml · 200 pcs", img: "images/ice-cup-410.webp", entry: "entry.458016550" },
        { id: "L03", kr: "워나던 온열 안대", en: "Steam eye mask · 50 pcs ×2", img: "images/eye-mask.webp", entry: "entry.589460576" },
        { id: "L04", kr: "래빗커피 원두 1kg", en: "Coffee beans 1kg", img: "images/coffee-beans-1kg.webp", entry: "entry.615319628" },
        { id: "L05", kr: "닥터365 칫솔 200개", en: "Toothbrush 200 pcs", img: "images/toothbrush-200.webp", entry: "entry.1862320731" },
        { id: "L06", kr: "나드 샴푸 2.1L", en: "Nard Shampoo · Fresh Lavender", img: "images/shampoo-nard.webp", entry: "entry.1084353978" },
        { id: "L07", kr: "나드 컨디셔너 2.1L", en: "Nard Conditioner · White Musk", img: "images/conditioner-nard.webp", entry: "entry.1551088339" },
        { id: "L08", kr: "페리오 치약 170g×10", en: "Toothpaste · Perio 170g ×10", img: "images/toothpaste-perio.webp", entry: "entry.85452741" },
        { id: "L09", kr: "요이치 충전기 3 in 1", en: "Phone charger · 3-in-1 multi", img: "images/charger-3in1.webp", entry: "entry.744033168" },
        { id: "L10", kr: "잘풀리는집 각티슈 250매×6", en: "Facial tissue", img: "images/facial-tissue.webp", entry: "entry.1298519540" },
        { id: "L11", kr: "코멧 두루마리 휴지 30m×30롤 (3겹)", en: "Comet toilet paper", img: "images/toilet-paper-comet.webp", entry: "entry.972091734" },
        { id: "L12", kr: "탐사 락스와세제 폼 500ml×3", en: "Bleach foam spray", img: "images/bleach-foam.webp", entry: "entry.1128392824" },
        { id: "L13", kr: "포미올라 귀마개 100쌍", en: "Earplugs", img: "images/earplugs.webp", entry: "entry.412899502" },
        { id: "L14", kr: "프렌치카페 믹스커피", en: "Mix coffee · 100/160 sticks", img: "images/mix-coffee.webp", entry: "entry.1580450805" },
        { id: "L15", kr: "헤트라스 디퓨저 리필 1.01L", en: "Diffuser refill", img: "images/diffuser-refill.webp", entry: "entry.834222963" },
        { id: "L16", kr: "종이컵 185ml×1000개입", en: "Paper cups", img: "images/paper-cups.webp", entry: "entry.10881802" },
        { id: "L17", kr: "스틱원두커피 (cona) 150개입", en: "Stick ground coffee (Cona)", img: "images/stick-coffee.webp", entry: "entry.1099206912" },
        { id: "L18", kr: "물티슈", en: "Wet wipes", img: "images/wet-wipes.svg", entry: "entry.1415421873" },
        { id: "L19", kr: "바닥걸레", en: "Floor mop cloth", img: "images/floor-mop.svg", entry: "entry.37142607" }
      ],
    },
    gh: {
      pageHistory: "0,2",   // Google Form 분기 페이지 기록
      qtyEntry: "entry.29388716",      // 수량·새 상품·링크 메모
      urgencyEntry: "entry.1446673304",   // 긴급도
      title: "CrashInn Guesthouse · 게스트하우스",
      items: [
        { id: "G01", kr: "탐사수 500ml", en: "Water 500ml · 40 bottles", img: "images/water-500.webp", entry: "entry.900765916" },
        { id: "G02", kr: "크리넥스 두루마리 휴지", en: "Kleenex 40m×24 · Easy-flush (물에 잘 녹음)", img: "images/kleenex-toilet-paper.webp", entry: "entry.220439006" },
        { id: "G03", kr: "탐사 대용량 바디워시 4L", en: "Body wash 4L", img: "images/body-wash-4l.webp", entry: "entry.619703930" },
        { id: "G04", kr: "탐사 대용량 샴푸 4L", en: "Shampoo 4L", img: "images/shampoo-4l.webp", entry: "entry.1659234873" },
        { id: "G05", kr: "홈플래닛 AA 건전지 32개입", en: "AA batteries · 32 pcs", img: "images/aa-batteries.webp", entry: "entry.104894043" },
        { id: "G06", kr: "탁상거울", en: "Table mirror · rotating (gold)", img: "images/table-mirror.webp", entry: "entry.1231885982" },
        { id: "G07", kr: "엘라스틴 린스 2.1L", en: "Elastine conditioner 2.1L", img: "images/elastine-conditioner.webp", entry: "entry.1321468059" },
        { id: "G08", kr: "위생백 (롤백 35×45cm)", en: "Plastic bags / Food bags · roll 35×45cm", img: "images/plastic-bags.webp", entry: "entry.863167767" },
        { id: "G09", kr: "키친타올 150매×8", en: "Kitchen towels · 150 sheets ×8", img: "images/kitchen-towels.webp", entry: "entry.1204733921" },
        { id: "G10", kr: "화장실 트랩", en: "Bathroom drain trap · stainless", img: "images/drain-trap.webp", entry: "entry.1080348478" },
        { id: "G11", kr: "잘풀리는집 각티슈 250매×6", en: "Facial tissue", img: "images/facial-tissue.webp", entry: "entry.1718723910" },
        { id: "G12", kr: "코멧 두루마리 휴지 30m×30롤 (3겹)", en: "Comet toilet paper", img: "images/toilet-paper-comet.webp", entry: "entry.685108197" },
        { id: "G13", kr: "탐사 락스와세제 폼 500ml×3", en: "Bleach foam spray", img: "images/bleach-foam.webp", entry: "entry.1159167523" },
        { id: "G14", kr: "포미올라 귀마개 100쌍", en: "Earplugs", img: "images/earplugs.webp", entry: "entry.339449222" },
        { id: "G15", kr: "프렌치카페 믹스커피", en: "Mix coffee · 100/160 sticks", img: "images/mix-coffee.webp", entry: "entry.1781686672" },
        { id: "G16", kr: "헤트라스 디퓨저 리필 1.01L", en: "Diffuser refill", img: "images/diffuser-refill.webp", entry: "entry.795299225" },
        { id: "G17", kr: "종이컵 185ml×1000개입", en: "Paper cups", img: "images/paper-cups.webp", entry: "entry.292116404" },
        { id: "G18", kr: "스틱원두커피 (cona) 150개입", en: "Stick ground coffee (Cona)", img: "images/stick-coffee.webp", entry: "entry.1476972325" },
        { id: "G19", kr: "물티슈", en: "Wet wipes", img: "images/wet-wipes.svg", entry: "entry.402018942" },
        { id: "G20", kr: "바닥걸레", en: "Floor mop cloth", img: "images/floor-mop.svg", entry: "entry.277839622" }
      ],
    },
  },
};
