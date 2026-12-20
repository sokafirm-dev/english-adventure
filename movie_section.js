/* ============================================================
   🎬 電影學院（每日換片）— 自注入區塊
   需先載入：movie_library.js（var MOVIE_LIB 片庫）
   movie_daily.json（當日內容；抓不到或日期過期則依片庫日期輪播備援）
   ============================================================ */
(function () {
  "use strict";

  var LIB = (typeof MOVIE_LIB !== "undefined" && MOVIE_LIB) || null;
  if (!LIB || !LIB.elem || !LIB.inter || !LIB.high) return;

  var LV = {
    elem: { name: "初級", en: "ELEMENTARY", emoji: "🌱", cls: "elem",
      tip: "動畫電影．單字約 1000 級" },
    inter: { name: "中級", en: "INTERMEDIATE", emoji: "🚀", cls: "inter",
      tip: "奇幻成長片．單字約 2000 級" },
    high: { name: "中高級", en: "HIGH-INTERMEDIATE", emoji: "🏆", cls: "high",
      tip: "傳記職場片．單字約 6000 級" }
  };

  /* ---------- 日期與選片 ---------- */
  var nowD = new Date(Date.now() + 8 * 3600000); // 台灣 UTC+8
  var todayStr = nowD.toISOString().slice(0, 10);
  var doy = Math.floor((nowD - new Date(nowD.getUTCFullYear(), 0, 0)) / 86400000);

  var daily = null;   // 今日卡：{date, movies:{elem,inter,high}}

  function pickRotation(level) {
    return LIB[level][doy % LIB[level].length];
  }
  function movieFor(level) {
    if (daily && daily.date === todayStr && daily.movies && daily.movies[level]) return daily.movies[level];
    return pickRotation(level);
  }

  /* ---------- 樣式注入 ---------- */
  var css = [
    ".movie-section{margin-top:34px}",
    ".movie-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:18px;margin:0}",
    ".movie-card{position:relative;overflow:hidden;text-align:left;border:2px solid var(--line);border-radius:var(--radius,18px);",
      "background:var(--card);box-shadow:var(--shadow);cursor:pointer;padding:0;font:inherit;color:var(--ink);",
      "transition:transform .2s,box-shadow .2s,border-color .2s;display:flex;flex-direction:column}",
    ".movie-card:hover{transform:translateY(-4px)}",
    ".movie-card.elem:hover{border-color:var(--teal)}",
    ".movie-card.inter:hover{border-color:var(--coral)}",
    ".movie-card.high:hover{border-color:var(--sun-dark)}",
    ".mv-poster{position:relative;aspect-ratio:16/9;background:var(--card-soft);overflow:hidden}",
    ".mv-poster img{width:100%;height:100%;object-fit:cover;display:block}",
    ".mv-poster .mv-play{position:absolute;inset:0;display:grid;place-items:center;background:rgba(10,40,55,.32);",
      "font-size:2.6rem;opacity:0;transition:opacity .2s}",
    ".movie-card:hover .mv-play{opacity:1}",
    ".mv-lv{position:absolute;left:10px;top:10px;background:var(--card);border:2px solid var(--line);border-radius:999px;",
      "padding:4px 12px;font-weight:900;font-size:.9rem;box-shadow:var(--shadow-sm,0 2px 8px rgba(18,58,77,.12))}",
    ".movie-card.elem .mv-lv{color:var(--teal-dark);border-color:var(--teal)}",
    ".movie-card.inter .mv-lv{color:var(--coral-dark);border-color:var(--coral)}",
    ".movie-card.high .mv-lv{color:#7a5200;border-color:var(--sun)}",
    ".mv-body{padding:14px 16px 16px;display:flex;flex-direction:column;gap:6px;flex:1}",
    ".mv-body h3{margin:0;font-size:1.12rem;line-height:1.35}",
    ".mv-zipt{font-weight:800;color:var(--teal-dark);font-size:.98rem}",
    ".mv-theme{font-size:.88rem;color:var(--ink-soft);font-weight:700}",
    ".mv-open{margin-top:auto;padding-top:10px}",
    ".mv-open span{display:inline-block;font-weight:900;color:#fff;border-radius:999px;padding:9px 18px;font-size:.92rem}",
    ".movie-card.elem .mv-open span{background:linear-gradient(145deg,var(--teal),#0b7ea8)}",
    ".movie-card.inter .mv-open span{background:linear-gradient(145deg,var(--coral),#f04e63)}",
    ".movie-card.high .mv-open span{background:linear-gradient(145deg,var(--sun),#ff9d2e);color:#5a3800}",
    ".mv-note{margin:10px 0 0;font-size:.86rem;color:var(--ink-soft);font-weight:600}",
    /* 彈窗 */
    ".mv-modal{position:fixed;inset:0;z-index:400;display:grid;place-items:center;padding:16px;background:rgba(9,30,42,.62);backdrop-filter:blur(3px)}",
    ".mv-modal[hidden]{display:none}",
    ".mv-panel{width:min(860px,100%);max-height:92vh;overflow:auto;background:var(--card);border:2px solid var(--line);",
      "border-radius:20px;box-shadow:var(--shadow);position:relative}",
    ".mv-panel-close{position:sticky;top:8px;margin-left:auto;display:grid;place-items:center;width:40px;height:40px;",
      "border-radius:999px;border:2px solid var(--line);background:var(--card);font-size:1.1rem;font-weight:900;color:var(--ink);cursor:pointer;z-index:5}",
    ".mv-inner{padding:6px 22px 26px}",
    ".mv-video{position:relative;aspect-ratio:16/9;background:#06121c;border-radius:14px;overflow:hidden;margin:6px 0 16px;border:2px solid var(--line)}",
    ".mv-video iframe{position:absolute;inset:0;width:100%;height:100%;border:0}",
    ".mv-meta{display:flex;gap:8px 14px;flex-wrap:wrap;align-items:center;font-size:.9rem;font-weight:800;color:var(--ink-soft)}",
    ".mv-meta b{color:var(--ink);font-family:\"Fredoka\",\"Noto Sans TC\",sans-serif;font-size:1.35rem}",
    ".mv-zipt-big{width:100%;font-weight:800;color:var(--teal-dark);font-size:1.05rem}",
    ".mv-tag{background:var(--card-soft);border:1.5px solid var(--line);border-radius:999px;padding:4px 12px}",
    ".mv-intro{margin:12px 0 4px;line-height:1.8;font-weight:600;color:var(--ink-soft)}",
    ".mv-sub{margin:18px 0 10px;font-size:1.06rem;display:flex;align-items:center;gap:8px}",
    ".mv-vocab{display:grid;gap:10px}",
    ".mv-vrow{background:var(--card-soft);border:2px solid var(--line);border-radius:14px;padding:12px 15px}",
    ".mv-vrow .top{display:flex;gap:8px 12px;flex-wrap:wrap;align-items:baseline}",
    ".mv-vrow .w{font-family:\"Fredoka\",\"Noto Sans TC\",sans-serif;font-size:1.18rem;font-weight:700;color:var(--teal-dark)}",
    ".mv-vrow .ipa{font-weight:700;color:var(--ink-soft)}",
    ".mv-vrow .pos{font-size:.82rem;font-weight:900;color:#7a5200;background:color-mix(in srgb,var(--sun) 22%,var(--card));border-radius:999px;padding:2px 10px}",
    ".mv-vrow .zh{font-weight:900}",
    ".mv-vrow .sent{margin-top:6px;font-size:.95rem;line-height:1.7;color:var(--ink-soft)}",
    ".mv-vrow .sent .ze{font-weight:700;color:var(--ink)}",
    ".mv-quiz{display:grid;gap:10px;margin-top:4px}",
    ".mv-opt{text-align:left;background:var(--card);border:2px solid var(--line);border-radius:14px;padding:12px 16px;",
      "font:inherit;font-weight:700;color:var(--ink);cursor:pointer;transition:all .15s;line-height:1.55}",
    ".mv-opt:hover{border-color:var(--teal);transform:translateY(-1px)}",
    ".mv-opt.is-ok{border-color:var(--green);background:color-mix(in srgb,var(--green) 14%,var(--card));color:var(--green-dark)}",
    ".mv-opt.is-no{border-color:var(--coral);background:color-mix(in srgb,var(--coral) 12%,var(--card));color:var(--coral-dark)}",
    ".mv-opt[disabled]{cursor:default;opacity:.95}",
    ".mv-explain{margin-top:12px;background:color-mix(in srgb,var(--sun) 14%,var(--card));border:2px solid var(--sun);",
      "border-radius:14px;padding:12px 16px;line-height:1.75;font-weight:600}",
    ".mv-quiz-again{margin-top:12px}",
    ".mv-watch{display:flex;gap:10px;flex-wrap:wrap}",
    ".mv-watch a{display:inline-flex;align-items:center;gap:6px;font-weight:900;color:#fff;text-decoration:none;border-radius:999px;padding:10px 18px;font-size:.92rem}",
    ".mv-watch a.a-jw{background:linear-gradient(145deg,var(--teal),#0b7ea8)}",
    ".mv-watch a.a-yt{background:linear-gradient(145deg,var(--coral),#f04e63)}",
    ".mv-legal{margin:12px 0 0;font-size:.82rem;color:var(--ink-soft);line-height:1.7}",
    "@media (max-width:560px){.mv-inner{padding:4px 14px 20px}}"
  ].join("");

  var style = document.createElement("style");
  style.id = "movie-section-style";
  style.textContent = css;
  document.head.appendChild(style);

  /* ---------- 標記注入 ---------- */
  var host = document.getElementById("movie-section");
  if (!host) return;
  host.className = "movie-section";

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  var IMG = function (vid, big) {
    return "https://i.ytimg.com/vi/" + encodeURIComponent(vid) + "/" + (big ? "hqdefault" : "mqdefault") + ".jpg";
  };

  var cardsHtml = "";
  ["elem", "inter", "high"].forEach(function (lv) {
    var m = movieFor(lv), t = LV[lv];
    cardsHtml +=
      '<button type="button" class="movie-card ' + t.cls + '" data-level="' + lv + '" aria-haspopup="dialog">' +
        '<span class="mv-poster">' +
          '<img src="' + IMG(m.trailer, false) + '" alt="' + esc(m.title) + ' 預告片畫面" loading="lazy">' +
          '<span class="mv-play" aria-hidden="true">▶</span>' +
          '<span class="mv-lv">' + t.emoji + " " + t.name + '</span>' +
        '</span>' +
        '<span class="mv-body">' +
          '<h3>' + esc(m.title) + '</h3>' +
          '<span class="mv-zipt">' + esc(m.zhTitle) + '</span>' +
          '<span class="mv-theme">🎯 ' + esc(m.theme) + '</span>' +
          '<span class="mv-open"><span>' + (daily && daily.date === todayStr ? "看今日電影卡" : "看今日電影卡") + '</span></span>' +
        '</span>' +
      '</button>';
  });

  host.innerHTML =
    '<div class="sec-head">' +
      '<h2 id="movie-h">🎬 電影學院<span class="mv-daily-today">（每日更新）</span></h2>' +
      '<p>每天的電影學習卡：預告片＋主題單字＋小測驗。挑一張卡片出發吧！</p>' +
    '</div>' +
    '<div class="movie-grid">' + cardsHtml + '</div>' +
    ((daily && daily.date === todayStr) ? "" :
      '<p class="mv-note">🛰️ 今日排程卡還沒送達，先依片庫日期輪播——明天會自動恢復排程內容。</p>') +
    '<p class="mv-note">✅ 預告片均取自電影公司官方 YouTube 頻道，單字與例句由 Professor Hoot 準備。</p>';

  /* ---------- 彈窗 ---------- */
  var modal = document.createElement("div");
  modal.className = "mv-modal";
  modal.hidden = true;
  modal.setAttribute("role", "dialog");
  modal.setAttribute("aria-modal", "true");
  modal.setAttribute("aria-label", "電影學習卡");
  document.body.appendChild(modal);

  var cur = { level: "elem", movie: null, done: false };

  function quizHtml(m) {
    var h = '<div class="mv-quiz">' + m.quiz.options.map(function (o, i) {
      return '<button type="button" class="mv-opt" data-i="' + i + '">' +
        String.fromCharCode(65 + i) + '. ' + esc(o) + '</button>';
    }).join("") + '</div><div class="mv-after" id="mv-quiz-after">未作答</div>';
    return h;
  }

  function renderModal(level) {
    var m = movieFor(level), t = LV[level];
    cur = { level: level, movie: m, done: false };
    modal.innerHTML =
      '<div class="mv-panel">' +
        '<button type="button" class="mv-panel-close" aria-label="關閉電影卡">✕</button>' +
        '<div class="mv-inner">' +
          '<div class="mv-video" id="mv-video"></div>' +
          '<div class="mv-meta">' +
            '<b>' + esc(m.title) + '</b>' +
            '<span class="mv-zipt-big">' + esc(m.zhTitle) + '</span>' +
            '<span class="mv-tag">' + t.emoji + ' ' + t.name + '</span>' +
            '<span class="mv-tag">📅 ' + esc(m.year) + '</span>' +
            '<span class="mv-tag">🎯 ' + esc(m.theme) + '</span>' +
            '<span class="mv-tag">📺 預告片：' + esc(m.channel) + '</span>' +
          '</div>' +
          '<p class="mv-intro">📖 ' + esc(m.zhIntro) + '</p>' +
          '<h3 class="mv-sub">📌 電影單字卡（6 個）</h3>' +
          '<div class="mv-vocab">' +
            m.vocab.map(function (w) {
              return '<div class="mv-vrow">' +
                '<div class="top">' +
                  '<span class="w">' + esc(w[0]) + '</span>' +
                  '<span class="ipa">' + esc(w[1]) + '</span>' +
                  '<span class="pos">' + esc(w[2]) + '</span>' +
                  '<span class="zh">' + esc(w[3]) + '</span>' +
                '</div>' +
                '<div class="sent">EN｜' + esc(w[4]) + '<br><span class="ze">中｜' + esc(w[5]) + '</span></div>' +
              '</div>';
            }).join("") +
          '</div>' +
          '<h3 class="mv-sub">✍️ 電影小測驗</h3>' +
          '<p style="font-weight:800;margin:0 0 10px">' + esc(m.quiz.q) + '</p>' +
          quizHtml(m) +
          '<h3 class="mv-sub">🍿 合法觀影入口</h3>' +
          '<div class="mv-watch">' +
            (m.platform === "disney"
              ? '<a class="a-jw" target="_blank" rel="noopener" href="https://www.disneyplus.com/">🏰 上 Disney+ 觀看</a>'
              : m.platform === "netflix"
                ? '<a class="a-jw" target="_blank" rel="noopener" href="https://www.netflix.com/tw/search?q=' + encodeURIComponent(m.title) + '">🎬 上 Netflix 搜尋</a>'
                : '<a class="a-jw" target="_blank" rel="noopener" href="https://www.justwatch.com/tw/search?q=' + encodeURIComponent(m.title) + '">🔎 JustWatch 台灣：查哪裡能看</a>') +
            '<a class="a-yt" target="_blank" rel="noopener" href="https://www.youtube.com/results?search_query=' + encodeURIComponent(m.title + " 電影 租片") + '">▶ YouTube 租片（約 60–90 元）</a>' +
          '</div>' +
          '<p class="mv-legal">※ 觀影請使用合法平台（訂閱／租片）。預告片版權屬電影公司所有，本站僅嵌入官方 YouTube 預告片。' +
          '完整正片請透過上方合法平台觀賞。</p>' +
        '</div>' +
      '</div>';

    // 事件
    modal.querySelector(".mv-panel-close").addEventListener("click", closeModal);
    modal.addEventListener("click", function (e) { if (e.target === modal) closeModal(); });
    var qz = modal.querySelector(".mv-quiz");
    qz.addEventListener("click", function (e) {
      var btn = e.target.closest(".mv-opt");
      if (!btn || cur.done) return;
      cur.done = true;
      var ai = parseInt(btn.getAttribute("data-i"), 10);
      var ok = ai === m.quiz.answer;
      modal.querySelectorAll(".mv-opt").forEach(function (b, i) {
        b.disabled = true;
        if (i === m.quiz.answer) b.classList.add("is-ok");
        else if (i === ai) b.classList.add("is-no");
      });
      var after = modal.querySelector("#mv-quiz-after");
      after.innerHTML =
        '<div class="mv-explain">' +
          (ok ? "🎉 答對了！" : "💪 正確答案是 " + String.fromCharCode(65 + m.quiz.answer) + "。") +
          '<br>' + esc(m.quiz.explain) +
        '</div>';
    });
  }

  function openModal(level) {
    renderModal(level);
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    var v = modal.querySelector("#mv-video");
    if (v) v.innerHTML = '<iframe src="https://www.youtube-nocookie.com/embed/' + encodeURIComponent(movieFor(level).trailer) +
      '?rel=0&modestbranding=1&playsinline=1" title="預告片" allow="accelerometer;autoplay;clipboard-write;encrypted-media;picture-in-picture;web-share" allowfullscreen></iframe>';
    var panel = modal.querySelector(".mv-panel");
    if (panel) { panel.setAttribute("tabindex", "-1"); panel.focus(); }
  }

  function closeModal() {
    modal.hidden = true;
    document.body.style.overflow = "";
    modal.innerHTML = ""; // 拔掉 iframe 停止播放
  }

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && !modal.hidden) closeModal();
  });

  host.addEventListener("click", function (e) {
    var card = e.target.closest(".movie-card");
    if (card) openModal(card.getAttribute("data-level"));
  });

  /* ---------- 載入今日 JSON（含破快取） ---------- */
  fetch("movie_daily.json?t=" + Date.now(), { cache: "no-store" })
    .then(function (r) { return r.ok ? r.json() : null; })
    .then(function (j) {
      if (!(j && j.date && j.movies && j.movies.elem && j.movies.inter && j.movies.high)) return;
      if (j.date !== todayStr) return; // 過期排程：維持片庫輪播
      daily = j;
      // 用今日內容重繪三張卡片
      var grid = host.querySelector(".movie-grid");
      ["elem", "inter", "high"].forEach(function (lv) {
        var m = movieFor(lv);
        var card = grid.querySelector('.movie-card[data-level="' + lv + '"]');
        card.querySelector("img").src = IMG(m.trailer, false);
        card.querySelector("img").alt = m.title + " 預告片畫面";
        card.querySelector("h3").textContent = m.title;
        card.querySelector(".mv-zipt").textContent = m.zhTitle;
        card.querySelector(".mv-theme").textContent = "🎯 " + m.theme;
      });
      var notes = host.querySelectorAll(".mv-note");
      for (var i = 0; i < notes.length; i++) {
        if (notes[i].textContent.indexOf("還沒送達") !== -1) notes[i].remove();
      }
    })
    .catch(function () { /* 抓不到就維持輪播 */ });
})();
