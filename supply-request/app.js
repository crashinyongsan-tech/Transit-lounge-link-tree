/* CrashInn · Transit Lounge — Supply Request (비품 구매 요청)
   데이터(품목·문항 ID)는 items.js 에서 고칩니다. 이 파일은 화면·제출 로직입니다. */
(function () {
  "use strict";

  var CFG = window.SUPPLY_CONFIG;
  if (!CFG) { return; }

  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  function isOther(label) { return /other|기타/i.test(String(label || "")); }

  var LS_KEY = "supply-request:requester:v1";

  var state = {
    requester: null,
    location: null,
    selected: {},        // { itemId: true } — 현재 장소에서만 유효
    search: "",
    urgency: null,       // CFG.urgencyOptions 인덱스
    sending: false,
    pending: null        // 제출 확인 시점 스냅샷
  };

  /* ---------------- toast ---------------- */
  var toastTimer = null;
  function showToast(msg) {
    var el = $("#toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove("show"); }, 3400);
  }

  /* ---------------- requester ---------------- */
  function renderRequesterChips() {
    var box = $("#requesterChips");
    box.innerHTML = "";
    CFG.requester.options.forEach(function (label) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "chip";
      b.textContent = label;
      b.setAttribute("role", "radio");
      b.setAttribute("aria-checked", "false");
      b.dataset.value = label;
      b.addEventListener("click", function () { setRequester(label); });
      box.appendChild(b);
    });
  }

  function setRequester(label) {
    state.requester = label;
    $$("#requesterChips .chip").forEach(function (c) {
      var on = c.dataset.value === label;
      c.classList.toggle("is-on", on);
      c.setAttribute("aria-checked", on ? "true" : "false");
    });
    var other = isOther(label);
    $("#otherNameWrap").classList.toggle("hidden", !other);
    if (!other) { $("#otherName").value = ""; }
    saveRequester();
  }

  function saveRequester() {
    try {
      localStorage.setItem(LS_KEY, JSON.stringify({
        requester: state.requester,
        otherName: isOther(state.requester) ? $("#otherName").value.trim() : ""
      }));
    } catch (e) { /* ignore */ }
  }

  function restoreRequester() {
    try {
      var raw = localStorage.getItem(LS_KEY);
      if (!raw) { return; }
      var v = JSON.parse(raw);
      if (v && v.requester && CFG.requester.options.indexOf(v.requester) !== -1) {
        setRequester(v.requester);
        if (isOther(v.requester) && v.otherName) { $("#otherName").value = v.otherName; }
      }
    } catch (e) { /* ignore */ }
  }

  /* ---------------- location ---------------- */
  function setLocation(loc) {
    if (!CFG.sections[loc] || state.location === loc) { return; }
    var had = Object.keys(state.selected).length > 0;
    state.location = loc;
    state.selected = {};
    $$("#locationTabs .loc-tab").forEach(function (t) {
      var on = t.dataset.loc === loc;
      t.classList.toggle("is-on", on);
      t.setAttribute("aria-checked", on ? "true" : "false");
    });
    renderGrid();
    updateCounts();
    if (had) {
      showToast("장소를 바꿔서 고른 품목이 초기화됐어요.\nLocation changed — selections cleared.");
    }
  }

  /* ---------------- item grid ---------------- */
  function currentSection() { return state.location ? CFG.sections[state.location] : null; }

  function selectedItems() {
    var sec = currentSection();
    if (!sec) { return []; }
    return sec.items.filter(function (it) { return !!state.selected[it.id]; });
  }

  function renderGrid() {
    var grid = $("#itemGrid");
    var hint = $("#pickHint");
    var empty = $("#emptySearch");
    var sec = currentSection();
    if (!sec) {
      grid.innerHTML = "";
      hint.classList.remove("hidden");
      empty.classList.add("hidden");
      return;
    }
    hint.classList.add("hidden");
    var q = state.search.trim().toLowerCase();
    var list = sec.items.filter(function (it) {
      if (!q) { return true; }
      return (it.kr + " " + it.en).toLowerCase().indexOf(q) !== -1;
    });
    grid.innerHTML = list.map(function (it) {
      var on = !!state.selected[it.id];
      return '<button type="button" class="card' + (on ? " is-selected" : "") + '" data-id="' + esc(it.id) + '"' +
        ' aria-pressed="' + (on ? "true" : "false") + '" aria-label="' + esc(it.kr + " · " + it.en) + '">' +
        '<span class="card-media">' +
          '<img src="' + esc(it.img) + '" alt="" loading="lazy" width="400" height="400">' +
          '<span class="card-check" aria-hidden="true"><svg viewBox="0 0 24 24" width="17" height="17"><path d="M9.2 16.4 5 12.2l1.5-1.5 2.7 2.7 8.3-8.3L19 6.6z" fill="#fff"/></svg></span>' +
        '</span>' +
        '<span class="card-body">' +
          '<span class="card-kr">' + esc(it.kr) + '</span>' +
          '<span class="card-en">' + esc(it.en) + '</span>' +
        '</span>' +
      '</button>';
    }).join("");
    empty.classList.toggle("hidden", list.length > 0);
  }

  function toggleItem(id, card) {
    var on = !state.selected[id];
    if (on) { state.selected[id] = true; } else { delete state.selected[id]; }
    if (card) {
      card.classList.toggle("is-selected", on);
      card.setAttribute("aria-pressed", on ? "true" : "false");
    }
    updateCounts();
  }

  function updateCounts() {
    var n = Object.keys(state.selected).length;
    var pill = $("#itemCountPill");
    pill.textContent = String(n);
    pill.classList.toggle("hidden", n === 0);

    var newName = $("#newItemName").value.trim();
    $("#barCount").textContent = "선택한 품목 " + n + "개";

    var locShort = state.location === "gh" ? "CrashInn GH" : "Transit Lounge";
    var sub;
    if (n === 0) { sub = newName ? "new item only" : "tap photos above"; }
    else { sub = (n === 1 ? "1 item selected" : n + " items selected") + (newName ? " + new item" : ""); }
    $("#barSub").textContent = locShort + " · " + sub;
  }

  /* ---------------- urgency ---------------- */
  function renderUrgencyChips() {
    var box = $("#urgencyChips");
    box.innerHTML = "";
    CFG.urgencyOptions.forEach(function (opt, i) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "urg-chip tone-" + opt.tone;
      b.setAttribute("role", "radio");
      b.setAttribute("aria-checked", "false");
      b.dataset.idx = String(i);
      b.innerHTML = '<span class="urg-dot" aria-hidden="true"></span>' +
        '<span class="urg-main">' + esc(opt.label) + '</span>' +
        '<span class="urg-en">' + esc(opt.en) + '</span>';
      b.addEventListener("click", function () { setUrgency(i); });
      box.appendChild(b);
    });
  }

  function setUrgency(i) {
    state.urgency = i;
    $$("#urgencyChips .urg-chip").forEach(function (c) {
      var on = Number(c.dataset.idx) === i;
      c.classList.toggle("is-on", on);
      c.setAttribute("aria-checked", on ? "true" : "false");
    });
  }

  /* ---------------- validation ---------------- */
  function validate() {
    if (!state.requester) {
      return { el: "#stepRequester", msg: "요청자를 선택해 주세요.\nPlease choose the requester." };
    }
    if (!state.location) {
      return { el: "#stepLocation", msg: "장소를 선택해 주세요.\nPlease choose the location." };
    }
    var n = Object.keys(state.selected).length;
    var newName = $("#newItemName").value.trim();
    var newLink = $("#newItemLink").value.trim();
    var photo = $("#newItemPhotoShared").checked;
    if (n === 0 && !newName && !newLink) {
      return { el: "#stepItems", msg: "필요한 품목 사진을 탭하거나, 새 상품을 적어 주세요.\nTap an item photo or add a new item." };
    }
    if ((newLink || photo) && !newName) {
      return { el: "#stepNewItem", msg: "새 상품명을 적어 주세요.\nPlease enter the new item name." };
    }
    if (newName && !newLink && !photo) {
      return { el: "#stepNewItem", msg: "새 상품은 쿠팡 링크를 붙여 넣거나, 단톡방에 사진을 올리고 체크해 주세요.\nAdd a link, or share a photo in the group chat and tick the box." };
    }
    if (state.urgency === null) {
      return { el: "#stepUrgency", msg: "긴급도를 골라 주세요.\nPlease choose the urgency." };
    }
    return null;
  }

  function focusStep(sel) {
    var el = $(sel);
    if (!el) { return; }
    el.scrollIntoView({ behavior: "smooth", block: "center" });
    el.classList.remove("flash");
    void el.offsetWidth;
    el.classList.add("flash");
    setTimeout(function () { el.classList.remove("flash"); }, 1500);
  }

  /* ---------------- snapshot & confirm ---------------- */
  function buildSnapshot() {
    var sec = currentSection();
    var newName = $("#newItemName").value.trim();
    var newLink = $("#newItemLink").value.trim();
    var photo = $("#newItemPhotoShared").checked;
    var otherName = isOther(state.requester) ? $("#otherName").value.trim() : "";
    return {
      requester: state.requester,
      otherName: otherName,
      location: state.location,
      locationLabel: state.location === "lounge" ? "Transit Lounge · 트랜짓라운지" : "CrashInn GH · 게스트하우스",
      items: selectedItems(),
      memo: $("#qtyMemo").value.trim(),
      newName: newName,
      newLink: newLink,
      photoShared: photo,
      urgencyIndex: state.urgency,
      urgencyValue: CFG.urgencyOptions[state.urgency].value,
      urgencyLabel: CFG.urgencyOptions[state.urgency].label,
      urgencyEn: CFG.urgencyOptions[state.urgency].en
    };
  }

  function openConfirm() {
    var s = buildSnapshot();
    state.pending = s;
    var rows = [];
    rows.push('<div class="c-row"><dt>요청자</dt><dd>' + esc(s.requester + (s.otherName ? " (" + s.otherName + ")" : "")) + '</dd></div>');
    rows.push('<div class="c-row"><dt>장소</dt><dd>' + esc(s.locationLabel) + '</dd></div>');

    var chips = s.items.map(function (it) {
      return '<span class="c-item">' + esc(it.kr) + '</span>';
    });
    if (s.newName) { chips.push('<span class="c-item new">＋ ' + esc(s.newName) + '</span>'); }
    rows.push('<div class="c-row"><dt>품목</dt><dd><div class="c-items">' + (chips.length ? chips.join("") : "—") + '</div></dd></div>');

    if (s.memo) { rows.push('<div class="c-row"><dt>메모</dt><dd class="c-note">' + esc(s.memo) + '</dd></div>'); }
    if (s.newLink) { rows.push('<div class="c-row"><dt>링크</dt><dd class="c-note">' + esc(s.newLink) + '</dd></div>'); }
    if (s.photoShared) { rows.push('<div class="c-row"><dt>사진</dt><dd>단톡방에 공유 · Shared in group chat</dd></div>'); }
    rows.push('<div class="c-row"><dt>긴급도</dt><dd>' + esc(s.urgencyLabel + " · " + s.urgencyEn) + '</dd></div>');

    $("#confirmBody").innerHTML = rows.join("");
    $("#confirmBackdrop").classList.remove("hidden");
  }

  function closeConfirm() {
    $("#confirmBackdrop").classList.add("hidden");
  }

  /* ---------------- payload → Google Form ---------------- */
  function composeMemo(s, extraNames) {
    var lines = [];
    if (s.otherName) { lines.push("요청자: " + s.otherName); }
    if (s.memo) { lines.push(s.memo); }
    if (extraNames.length) { lines.push("[추가 품목] " + extraNames.join(", ")); }
    if (s.newName) {
      var t = "[새 상품] " + s.newName;
      if (s.newLink) { t += " · 링크: " + s.newLink; }
      if (s.photoShared) { t += " · 사진: 단톡방 공유"; }
      lines.push(t);
    }
    return lines.join("\n");
  }

  function buildPayload(s) {
    var sec = CFG.sections[s.location];
    var p = new URLSearchParams();
    p.append(CFG.requester.entry, s.requester);
    p.append(CFG.location.entry, CFG.location.options[s.location]);

    var extraNames = [];
    s.items.forEach(function (it) {
      if (it.entry) { p.append(it.entry, CFG.needValue); }
      else { extraNames.push(it.kr); }
    });

    var memo = composeMemo(s, extraNames);
    if (memo) { p.append(sec.qtyEntry, memo); }

    p.append(sec.urgencyEntry, s.urgencyValue);
    p.append("fvv", "1");
    p.append("pageHistory", sec.pageHistory);
    return p;
  }

  function setSending(on) {
    var btn = $("#confirmSend");
    btn.disabled = on;
    btn.innerHTML = on ? '보내는 중… <span>Sending</span>' : '제출하기 <span>Send</span>';
  }

  function send() {
    if (state.sending) { return; }
    var s = state.pending;
    if (!s) { return; }
    state.sending = true;
    setSending(true);

    var body = buildPayload(s).toString();
    var ctrl = ("AbortController" in window) ? new AbortController() : null;
    var timer = ctrl ? setTimeout(function () { ctrl.abort(); }, 25000) : null;

    fetch(CFG.formResponseUrl, {
      method: "POST",
      mode: "no-cors",
      headers: { "Content-Type": "application/x-www-form-urlencoded;charset=UTF-8" },
      body: body,
      signal: ctrl ? ctrl.signal : undefined,
      keepalive: true
    }).then(function () {
      if (timer) { clearTimeout(timer); }
      state.sending = false;
      setSending(false);
      closeConfirm();
      showSuccess(s);
    }).catch(function () {
      if (timer) { clearTimeout(timer); }
      state.sending = false;
      setSending(false);
      showToast("전송에 실패했어요. 인터넷 연결을 확인하고 다시 눌러 주세요.\nCouldn’t send — check your connection and try again.");
    });
  }

  /* ---------------- success ---------------- */
  function showSuccess(s) {
    var meta = [
      "요청자 " + s.requester + (s.otherName ? " (" + s.otherName + ")" : ""),
      s.location === "lounge" ? "🛋️ Transit Lounge" : "🏠 CrashInn GH",
      s.urgencyLabel
    ];
    $("#successMeta").innerHTML = meta.map(function (t) { return "<span>" + esc(t) + "</span>"; }).join("");

    var li = s.items.map(function (it) {
      return '<li><span class="s-name">' + esc(it.kr) + '<small>' + esc(it.en) + '</small></span></li>';
    });
    if (s.newName) {
      var note = [];
      if (s.newLink) { note.push("링크 있음"); }
      if (s.photoShared) { note.push("사진 단톡방 공유"); }
      li.push('<li class="new"><span class="s-name">＋ 새 상품: ' + esc(s.newName) +
        (note.length ? '<small>' + esc(note.join(" · ")) + '</small>' : '') + '</span></li>');
    }
    $("#successList").innerHTML = li.join("");

    $("#formView").classList.add("hidden");
    $("#submitBar").classList.add("hidden");
    $("#successView").classList.remove("hidden");
    window.scrollTo(0, 0);
  }

  function startAgain() {
    state.selected = {};
    state.search = "";
    state.urgency = null;
    state.pending = null;
    $("#searchInput").value = "";
    $("#qtyMemo").value = "";
    $("#newItemName").value = "";
    $("#newItemLink").value = "";
    $("#newItemPhotoShared").checked = false;
    $$("#urgencyChips .urg-chip").forEach(function (c) {
      c.classList.remove("is-on");
      c.setAttribute("aria-checked", "false");
    });
    $("#successView").classList.add("hidden");
    $("#formView").classList.remove("hidden");
    $("#submitBar").classList.remove("hidden");
    renderGrid();
    updateCounts();
    window.scrollTo(0, 0);
  }

  /* ---------------- events & init ---------------- */
  function bind() {
    $$("#locationTabs .loc-tab").forEach(function (tab) {
      tab.addEventListener("click", function () { setLocation(tab.dataset.loc); });
    });

    $("#searchInput").addEventListener("input", function (e) {
      state.search = e.target.value;
      renderGrid();
    });

    $("#itemGrid").addEventListener("click", function (e) {
      var card = e.target.closest ? e.target.closest(".card") : null;
      if (card) { toggleItem(card.dataset.id, card); }
    });

    $("#otherName").addEventListener("input", saveRequester);
    $("#newItemName").addEventListener("input", updateCounts);

    $("#submitBtn").addEventListener("click", function () {
      var err = validate();
      if (err) { showToast(err.msg); focusStep(err.el); return; }
      openConfirm();
    });

    $("#confirmCancel").addEventListener("click", closeConfirm);
    $("#confirmBackdrop").addEventListener("click", function (e) {
      if (e.target === $("#confirmBackdrop")) { closeConfirm(); }
    });
    $("#confirmSend").addEventListener("click", send);
    $("#againBtn").addEventListener("click", startAgain);
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && !$("#confirmBackdrop").classList.contains("hidden")) { closeConfirm(); }
    });
  }

  renderRequesterChips();
  renderUrgencyChips();
  restoreRequester();
  bind();
  setLocation("lounge");   // 기본 탭 = 트랜짓라운지 (다른 탭을 누르면 즉시 전환·선택 초기화)
})();
