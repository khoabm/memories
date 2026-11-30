/* JLPT N4 study tabs: vocab quiz, grammar, exams, progress. Data: N4_VOCABULARY, N4_GRAMMAR, N4_KANJI. */
(() => {
  "use strict";
  // Đường dẫn tính từ vị trí file script (không phụ thuộc trang mở là /flashcards hay /flashcards/index.html).
  const SCRIPT_URL = document.currentScript ? document.currentScript.src : location.href;
  const ASSET = p => new URL("../" + p, SCRIPT_URL).href;
  const words = window.N4_VOCABULARY || [], G = window.N4_GRAMMAR || [], K = window.N4_KANJI || {};
  const KEY = "memories:n4-study:v1", FC = "memories:n4-flashcards:v1", SIZE = 50;
  const $ = id => document.getElementById(id);
  const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

  let st = load();
  function load() { try { const x = JSON.parse(localStorage.getItem(KEY)); if (x && x.v === 1) return x; } catch {} return { v: 1, quiz: {}, grammar: {}, exams: {} }; }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch {} }
  function bestUpdate(bucket, key, pct) { const o = bucket[key] || { best: 0, runs: 0 }; o.best = Math.max(o.best, pct); o.runs++; bucket[key] = o; save(); }

  const secCount = Math.ceil(words.length / SIZE);
  const LO = window.N4_LESSON_OF || [];
  const lessonList = [...new Set(LO.filter(Boolean))].sort((a, b) => a - b);
  const isL = s => typeof s === "string" && s[0] === "L";
  const secWords = s => s === "all" ? words : isL(s) ? words.filter((w, i) => (LO[i] || 0) === +s.slice(1)) : words.slice(s * SIZE, (s + 1) * SIZE);
  const secLabel = s => s === "all" ? "Tất cả " + words.length + " từ" : isL(s) ? (s === "L0" ? "Chưa gắn bài" : "Bài " + s.slice(1)) + " · " + secWords(s).length + " từ" : "Phần " + (s + 1) + " · " + (s * SIZE + 1) + "–" + Math.min((s + 1) * SIZE, words.length);
  const parseSec = v => v === "all" || isL(v) ? v : +v;
  const hasKanji = w => /[一-鿿]/.test(w.kanji) && w.kanji !== w.hiragana;
  const hints = w => [...w.kanji].filter(c => K[c]).map(c => c + " " + K[c][0] + " – " + K[c][1]);

  /* ---------- tabs ---------- */
  const panels = () => document.querySelectorAll(".tab-panel");
  function showTab(name) {
    document.querySelectorAll("[data-tab]").forEach(b => b.classList.toggle("selected", b.dataset.tab === name));
    panels().forEach(p => { p.hidden = p.id !== "tab-" + name; });
    activeQuiz = null;
    if (name === "quiz") renderQuizHome();
    if (name === "grammar") renderGrammar();
    if (name === "exams") renderExams();
    if (name === "progress") renderProgress();
    try { history.replaceState(null, "", "#" + name); } catch {}
  }
  document.querySelectorAll("[data-tab]").forEach(b => b.addEventListener("click", () => showTab(b.dataset.tab)));

  /* ---------- generic quiz runner ---------- */
  let activeQuiz = null;
  document.addEventListener("keydown", e => {
    if (!activeQuiz || e.altKey || e.ctrlKey || e.metaKey || /INPUT|SELECT|TEXTAREA/.test(document.activeElement?.tagName)) return;
    if (/^[1-4]$/.test(e.key)) activeQuiz.choose(+e.key - 1);
    else if (e.key === "Enter" || e.key === "ArrowRight" || e.code === "Space") { if (activeQuiz.answered()) { e.preventDefault(); activeQuiz.next(); } }
  });

  // questions: [{prompt:{big?,small?,text?,tag?}, choices:[str], answer:int, explain:str}]
  function runQuiz(root, questions, opts) {
    let i = 0, score = 0, wrong = [], done = false;
    const q = () => questions[i];
    function view() {
      root.replaceChildren();
      const cur = q();
      const head = el("div", "qz-head");
      head.append(el("span", "", opts.title), el("span", "", (i + 1) + " / " + questions.length + " · Đúng " + score));
      const bar = el("div", "progress"); const fill = el("i"); fill.style.width = (i / questions.length * 100) + "%"; bar.append(fill);
      const box = el("div", "qz-box");
      if (cur.prompt.tag) box.append(el("span", "qz-tag", cur.prompt.tag));
      if (cur.prompt.big) box.append(el("div", "qz-big", cur.prompt.big));
      if (cur.prompt.text) box.append(el("div", "qz-text", cur.prompt.text));
      if (cur.prompt.small) box.append(el("div", "qz-small", cur.prompt.small));
      const list = el("div", "qz-choices");
      cur.choices.forEach((c, k) => {
        const b = el("button", "qz-choice"); b.type = "button";
        b.append(el("kbd", "", k + 1), document.createTextNode(c));
        b.addEventListener("click", () => choose(k));
        list.append(b);
      });
      const fb = el("div", "qz-fb"); fb.hidden = true;
      const nb = el("button", "primary qz-next", i === questions.length - 1 ? "Xem kết quả →" : "Tiếp →"); nb.type = "button"; nb.hidden = true;
      nb.addEventListener("click", next);
      root.append(head, bar, box, list, fb, nb);
      view.list = list; view.fb = fb; view.nb = nb; view.answeredFlag = false;
    }
    function choose(k) {
      if (view.answeredFlag || k >= q().choices.length) return;
      view.answeredFlag = true;
      const ok = k === q().answer;
      if (ok) score++; else wrong.push(q());
      [...view.list.children].forEach((b, n) => { b.disabled = true; if (n === q().answer) b.classList.add("ok"); else if (n === k) b.classList.add("bad"); });
      view.fb.hidden = false; view.fb.className = "qz-fb " + (ok ? "ok" : "bad");
      view.fb.textContent = (ok ? "✓ Đúng. " : "✗ Sai. ") + (q().explain || "");
      view.nb.hidden = false; view.nb.focus();
    }
    function next() { if (!view.answeredFlag) return; i++; if (i >= questions.length) finish(); else view(); }
    function finish() {
      done = true; activeQuiz = null; root.replaceChildren();
      const pct = Math.round(score / questions.length * 100);
      if (opts.onFinish) opts.onFinish(pct, !!opts.retry);
      const box = el("div", "qz-result");
      box.append(el("div", "qz-score", score + " / " + questions.length), el("p", "", "Đúng " + pct + "%" + (pct >= 80 ? " · Tốt!" : pct >= 50 ? " · Khá, lặp lại để nhớ chắc hơn." : " · Làm lại để ghi nhớ.")));
      const act = el("div", "qz-actions");
      if (wrong.length) { const r = el("button", "primary", "Làm lại " + wrong.length + " câu sai"); r.type = "button"; r.addEventListener("click", () => runQuiz(root, shuffle(wrong), { ...opts, title: opts.title + " · câu sai", retry: true, onFinish: null, back: opts.back })); act.append(r); }
      const again = el("button", "outline", "Làm lại từ đầu"); again.type = "button"; again.addEventListener("click", () => opts.restart && opts.restart());
      const back = el("button", "outline", "← Quay lại"); back.type = "button"; back.addEventListener("click", () => opts.back && opts.back());
      act.append(again, back); box.append(act);
      if (wrong.length) {
        const ul = el("ul", "qz-wrong"); wrong.forEach(w => ul.append(el("li", "", w.explain || "")));
        box.append(el("h3", "", "Các câu sai"), ul);
      }
      root.append(box);
    }
    activeQuiz = { choose, next, answered: () => view.answeredFlag };
    view();
  }

  /* ---------- vocab quiz ---------- */
  function vocabQuestions(sec, mode) {
    const pool = secWords(sec), key = mode === "read" ? "hiragana" : "meaning";
    const items = mode === "read" ? pool.filter(hasKanji) : pool;
    const dp = (pool.length >= 8 ? pool : words).filter(w => mode !== "read" || hasKanji(w));
    return shuffle(items).map(w => {
      const seen = new Set([w[key]]), others = [];
      for (const x of shuffle(dp)) { if (!seen.has(x[key])) { seen.add(x[key]); others.push(x[key]); if (others.length === 3) break; } }
      const choices = shuffle([w[key], ...others]);
      const h = hints(w);
      return {
        prompt: { big: w.kanji, small: mode === "read" ? "Chọn cách đọc (hiragana) đúng" : "Chọn nghĩa đúng" },
        choices, answer: choices.indexOf(w[key]),
        explain: w.kanji + "「" + w.hiragana + "」= " + w.meaning + (h.length ? " · " + h.join(" · ") : "")
      };
    });
  }
  function renderQuizHome() {
    const root = $("tab-quiz"); root.replaceChildren();
    const card = el("div", "panel");
    card.append(el("h2", "", "Trắc nghiệm từ vựng"), el("p", "muted", "Nhìn chữ → chọn đáp án thật nhanh. Đáp án nhiễu lấy từ cùng phần. Phím 1–4 để chọn, Enter để sang câu tiếp."));
    const secSel = el("select"); secSel.id = "qz-sec";
    const all = el("option", "", secLabel("all")); all.value = "all"; secSel.append(all);
    const g1 = el("optgroup"); g1.label = "Theo khối 50 từ";
    for (let s = 0; s < secCount; s++) { const o = el("option", "", secLabel(s)); o.value = s; g1.append(o); }
    secSel.append(g1);
    if (lessonList.length) { const g2 = el("optgroup"); g2.label = "Theo bài Minna II"; lessonList.forEach(l => { const o = el("option", "", secLabel("L" + l)); o.value = "L" + l; g2.append(o); }); secSel.append(g2); }
    try { const sv = localStorage.getItem("memories:n4-section"); if (sv) secSel.value = sv; } catch {}
    const modes = el("div", "mode-pills");
    let mode = "meaning";
    [["meaning", "Kanji → Nghĩa"], ["read", "Kanji → Cách đọc"]].forEach(([m, label]) => {
      const b = el("button", m === mode ? "selected" : "", label); b.type = "button";
      b.addEventListener("click", () => { mode = m; [...modes.children].forEach(x => x.classList.toggle("selected", x === b)); showBest(); });
      modes.append(b);
    });
    const best = el("p", "muted");
    const showBest = () => { const o = st.quiz[secSel.value + ":" + mode]; best.textContent = o ? "Điểm cao nhất: " + o.best + "% · đã làm " + o.runs + " lần" : "Chưa làm phần này."; };
    secSel.addEventListener("change", showBest); showBest();
    const go = el("button", "primary", "Bắt đầu"); go.type = "button";
    const area = el("div", "qz-area");
    const start = () => {
      const sec = parseSec(secSel.value);
      let qs = vocabQuestions(sec, mode);
      if (qs.length > 50) qs = qs.slice(0, 50);
      if (!qs.length) { area.textContent = "Không có câu hỏi phù hợp."; return; }
      card.hidden = true;
      runQuiz(area, qs, {
        title: secLabel(sec) + " · " + (mode === "read" ? "Cách đọc" : "Nghĩa"),
        onFinish: pct => bestUpdate(st.quiz, secSel.value + ":" + mode, pct),
        restart: start, back: () => { area.replaceChildren(); card.hidden = false; showBest(); }
      });
    };
    go.addEventListener("click", start);
    const row = el("div", "qz-setup"); row.append(secSel, modes, go);
    card.append(row, best, el("p", "muted small", "Nếu phần chọn có hơn 50 từ (ví dụ \"Tất cả\"), sẽ lấy ngẫu nhiên 50 câu."));
    root.append(card, area);
  }

  /* ---------- grammar ---------- */
  let gLesson = null;
  const gq = (p, e) => {
    const c = shuffle(e.choices.map((t, i) => ({ t, ok: i === e.answer })));
    return { prompt: { text: e.q, tag: "Bài " + p.lesson + " · " + p.title }, choices: c.map(x => x.t), answer: c.findIndex(x => x.ok), explain: e.explain };
  };
  function renderGrammar() {
    const root = $("tab-grammar"); root.replaceChildren();
    if (!G.length) { root.append(el("p", "muted", "Chưa có dữ liệu ngữ pháp.")); return; }
    const lessons = [...new Set(G.map(g => g.lesson))].sort((a, b) => a - b);
    if (gLesson == null) gLesson = lessons[0];
    const wrap = el("div", "workspace gr");
    const side = el("aside", "sidebar");
    side.append(el("p", "mode-label", "Chọn bài Minna"));
    const ul = el("ul", "word-list gr-list");
    lessons.forEach(n => {
      const li = el("li"), b = el("button", n === gLesson ? "active" : ""); b.type = "button";
      const o = st.grammar["l" + n];
      b.append(el("strong", "", "Bài " + n), el("span", "", o ? o.best + "%" : ""));
      b.addEventListener("click", () => { gLesson = n; renderGrammar(); });
      li.append(b); ul.append(li);
    });
    side.append(ul);
    const mix = el("button", "outline gr-mix", "Luyện tổng hợp (20 câu)"); mix.type = "button";
    side.append(mix);
    const main = el("div", "study");
    wrap.append(side, main); root.append(wrap);

    const points = G.filter(g => g.lesson === gLesson);
    const info = el("div");
    main.append(info);
    const back = () => { main.replaceChildren(info); };
    const train = (qs, title, bucketKey) => {
      main.replaceChildren(); const area = el("div", "qz-area"); main.append(area);
      runQuiz(area, qs, { title, onFinish: pct => bucketKey && bestUpdate(st.grammar, bucketKey, pct), restart: () => train(buildQs(), title, bucketKey), back: () => renderGrammar() });
    };
    let buildQs = () => shuffle(points.flatMap(p => p.exercises.map(e => gq(p, e))));
    points.forEach(p => {
      const c = el("article", "panel gp");
      c.append(el("h3", "", p.title), el("p", "gp-form", p.form));
      c.append(el("p", "", p.use));
      const sig = el("p", "gp-sig"); sig.append(el("b", "", "Nhận diện: "), document.createTextNode(p.signal)); c.append(sig);
      const ex = el("ul", "gp-ex"); p.examples.forEach(e => { const li = el("li"); li.append(el("span", "jp", e.jp), el("span", "vi", e.vi)); ex.append(li); });
      c.append(ex); info.append(c);
    });
    const tr = el("button", "primary", "Luyện tập Bài " + gLesson + " (" + points.reduce((s, p) => s + p.exercises.length, 0) + " câu)"); tr.type = "button";
    tr.addEventListener("click", () => train(buildQs(), "Ngữ pháp Bài " + gLesson, "l" + gLesson));
    info.append(tr);
    mix.addEventListener("click", () => {
      buildQs = () => shuffle(G.flatMap(p => p.exercises.map(e => gq(p, e)))).slice(0, 20);
      train(buildQs(), "Ngữ pháp · Tổng hợp", "mix");
    });
  }

  /* ---------- exams ---------- */
  const D = ASSET("Đề n4 các năm qua/");
  const exams = [
    ["12-2025", "11.N4 12-2025", "11.N4 12-2025  (260409).pdf", "11.Script N4 12-2025 _260410.pdf", "MP3-N4 12.2025 Choukai.mp3"],
    ["7-2025", "10.N4 7-2025", "10.N4 7-2025  (260409).pdf", "10.Script N4 7-2025 _260409.pdf", "MP3-N4 Choukai 07.2025 [Original].mp3"],
    ["7-2024", "9. N4 7-2024", "9. N4 7-2024.pdf", "9. Script N4 7-2024.pdf", "Nghe N4 T7-2024.mp3"],
    ["12-2021", "8. N4 12-2021", "8.N4   12-2021.pdf", "8. Script N4 12-2021.pdf", null],
    ["7-2021", "7. N4 7-2021", "7.N4   7-2021.pdf", "7. Script N4 7-2021.pdf", "7.Nghe N4 7-2021.mp3"],
    ["2018", "6. N4 2018", "6.N4   2018.pdf", "6. Script N4 2018.pdf", "6.Nghe-N4-2018.mp3"],
    ["7-2014", "5. N4 7-2014", "5.N4  7-2014.pdf", "5. Script N4 7-2014.pdf", "5.Nghe-N4-7-2014.mp3"],
    ["12-2013", "4. N4 12-2013", "4.N4  12-2013.pdf", "4. Script N4 12-2013.pdf", "4.Nghe-N4-12-2013.mp3"],
    ["7-2013", "3. N4 7-2013", "3.N4  7-2013.pdf", "3. Script N4 7-2013.pdf", null],
    ["12-2012", "2. N4 12-2012", "2.N4  12-2012.pdf", "2. Script N4 12-2012.pdf", null],
    ["2010", "1.N4 2010", "1.N4  2010.pdf", "1. Script N4 2010.pdf", "1.Nghe N4 2010.m4a"],
    ["Luyện đề 01", "LĐ N4-01", "LĐ N4-01.pdf", "Script Luyện đề N4-01.pdf", "File nghe LĐ N4-01.mp3"]
  ];
  const url = (dir, f) => D + encodeURIComponent(dir) + "/" + encodeURIComponent(f);
  // ?online=1 giả lập bản online (ẩn link tới thư mục đề gốc) để thử trên máy.
  const LOCAL = !/[?&]online=1/.test(location.search) && (location.protocol === "file:" || ["localhost", "127.0.0.1", "[::1]"].includes(location.hostname));
  function renderExams() {
    const root = $("tab-exams"); root.replaceChildren();
    const p = el("div", "panel");
    p.append(el("h2", "", "Đề N4 các năm"), el("p", "muted", "Bấm \"Làm & chấm\": đề PDF hiện bên trái, chọn đáp án 1–4 ở bảng bên phải rồi chấm bài (tự tính điểm từng phần, bỏ phần nghe). Làm theo giờ thi: chữ–từ vựng 30′, ngữ pháp + đọc hiểu 60′. Ghi điểm/ghi chú vào ô bên phải để theo dõi."));
    if (LOCAL) {
      const key = el("a", "btn", "Đáp án tất cả các đề (PDF)");
      key.href = D + encodeURIComponent("ĐÁP ÁN JLPT N4 (update 10.4.2026).pdf"); key.target = "_blank"; key.rel = "noopener";
      p.append(key);
    }
    const tbl = el("div", "ex-list");
    exams.forEach(([label, dir, pdf, script, audio]) => {
      const ex = (window.N4_EXAMS || {})[label];
      const r = el("div", "ex-row");
      r.append(el("strong", "", label));
      const links = el("div", "ex-links");
      const add = (t, href) => { const a = el("a", "", t); a.href = href; a.target = "_blank"; a.rel = "noopener"; links.append(a); };
      if (ex) { const rb = el("a", "btn-run", "Làm & chấm"); rb.href = "#"; rb.addEventListener("click", e => { e.preventDefault(); openRunner(label); }); links.append(rb); add("PDF đề (không nghe)", ASSET("flashcards/" + ex.file)); }
      if (LOCAL) {
        add("Đề gốc", url(dir, pdf)); add("Script nghe", url(dir, script));
        if (!audio) links.append(el("span", "muted small", "audio: chỉ có file .rar"));
      }
      r.append(links);
      if (LOCAL && audio) { const au = el("audio"); au.controls = true; au.preload = "none"; au.src = url(dir, audio); r.append(au); }
      const sc = el("input"); sc.type = "text"; sc.placeholder = "Điểm / ghi chú (vd 98/180)"; sc.value = st.exams[label] || "";
      sc.addEventListener("change", () => { st.exams[label] = sc.value.trim(); save(); });
      r.append(sc);
      tbl.append(r);
    });
    p.append(tbl, el("p", "muted small", LOCAL ? "Bản chạy trên máy: link \"Đề gốc\", script và audio mở từ thư mục \"Đề n4 các năm qua\" cùng cấp với repo." : "Bản online chỉ có phần chữ–từ vựng, ngữ pháp, đọc hiểu (đã cắt phần nghe). Audio và script nghe chỉ dùng được khi chạy trên máy có thư mục đề gốc."));
    root.append(p);
  }

  /* ---------- exam runner (PDF + answer sheet, auto-grade) ---------- */
  const PDFJS = "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js";
  const PDFJS_WORKER = "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";
  function loadPdfJs() {
    if (window.pdfjsLib) return Promise.resolve(window.pdfjsLib);
    return new Promise((ok, no) => {
      const s = document.createElement("script"); s.src = PDFJS;
      s.onload = () => { window.pdfjsLib.GlobalWorkerOptions.workerSrc = PDFJS_WORKER; ok(window.pdfjsLib); };
      s.onerror = () => no(new Error("Không tải được pdf.js (cần mạng)."));
      document.head.append(s);
    });
  }
  const pdfCache = {};
  function examQuestions(sec) {
    const qs = [];
    sec.groups.forEach(([label, from, str]) => { [...str].forEach((c, i) => qs.push({ key: sec.id + ":" + (from + i), n: from + i, g: label, ans: +c })); });
    return qs;
  }
  function openRunner(label) {
    const ex = window.N4_EXAMS[label], root = $("tab-exams");
    st.runs = st.runs || {};
    const run = st.runs[label] = st.runs[label] || { a: {} };
    let secIdx = 0, graded = false;
    root.replaceChildren();
    const top = el("div", "er-top");
    const back = el("button", "outline", "← Danh sách đề"); back.type = "button"; back.addEventListener("click", renderExams);
    top.append(back, el("strong", "", ex.title + " · bỏ phần nghe"));
    const tabs = el("div", "mode-pills er-tabs");
    ex.sections.forEach((s, i) => { const b = el("button", i === 0 ? "selected" : "", s.name); b.type = "button"; b.addEventListener("click", () => { secIdx = i; [...tabs.children].forEach(x => x.classList.toggle("selected", x === b)); renderSection(); }); tabs.append(b); });
    const body = el("div", "er-body");
    const pdfCol = el("div", "er-pdf"), sheet = el("aside", "er-sheet");
    body.append(pdfCol, sheet);
    root.append(top, tabs, body);

    function sectionScore(sec) { const qs = examQuestions(sec); let c = 0; qs.forEach(q => { if (run.a[q.key] === q.ans) c++; }); return [c, qs.length]; }
    function renderSheet() {
      sheet.replaceChildren();
      const sec = ex.sections[secIdx], qs = examQuestions(sec);
      let curG = null, box = null;
      qs.forEach(q => {
        if (q.g !== curG) { curG = q.g; sheet.append(el("div", "sh-g", curG)); box = el("div", "sh-grid"); sheet.append(box); }
        const row = el("div", "sh-q"); row.append(el("span", "sh-n", q.n));
        for (let k = 1; k <= 4; k++) {
          const b = el("button", "sh-opt", k); b.type = "button";
          if (run.a[q.key] === k) b.classList.add("sel");
          if (graded) { if (k === q.ans) b.classList.add("ok"); else if (run.a[q.key] === k) b.classList.add("bad"); b.disabled = true; }
          b.addEventListener("click", () => { run.a[q.key] = run.a[q.key] === k ? undefined : k; save(); renderSheet(); });
          row.append(b);
        }
        if (graded && run.a[q.key] == null) row.classList.add("miss");
        if (graded && ex.doubts && ex.doubts[q.key]) { row.classList.add("doubt"); row.title = ex.doubts[q.key]; row.querySelector(".sh-n").textContent = "⚠" + q.n; }
        box.append(row);
      });
      const done = qs.filter(q => run.a[q.key] != null).length;
      sheet.append(el("p", "muted small", "Đã chọn " + done + " / " + qs.length + " câu trong phần này."));
      const act = el("div", "er-act");
      if (!graded) { const gb = el("button", "primary", "Chấm bài (cả 3 phần)"); gb.type = "button"; gb.addEventListener("click", grade); act.append(gb); }
      else { const rb = el("button", "outline", "Làm lại"); rb.type = "button"; rb.addEventListener("click", () => { run.a = {}; graded = false; save(); renderSection(); }); act.append(rb); }
      sheet.append(act);
      if (graded) {
        const res = el("div", "er-res"); let C = 0, T = 0;
        ex.sections.forEach(s => { const [c, t] = sectionScore(s); C += c; T += t; res.append(el("div", "", s.name + ": " + c + " / " + t)); });
        res.prepend(el("strong", "", "Tổng: " + C + " / " + T + " (" + Math.round(C / T * 100) + "%)"));
        sheet.append(res);
        const dk = ex.doubts ? Object.keys(ex.doubts) : [];
        if (dk.length) { const d = el("div", "er-doubt"); d.append(el("strong", "", "⚠ Câu cần lưu ý (đáp án theo PDF)")); dk.forEach(k => { const [sid, n] = k.split(":"); const sname = (ex.sections.find(s => s.id === sid) || {}).name; d.append(el("p", "", sname + " câu " + n + ": " + ex.doubts[k])); }); sheet.append(d); }
      }
    }
    function grade() {
      graded = true; let C = 0, T = 0; const parts = [];
      ex.sections.forEach(s => { const [c, t] = sectionScore(s); C += c; T += t; parts.push(s.name + " " + c + "/" + t); });
      st.exams[label] = "Tự chấm " + C + "/" + T + " (" + Math.round(C / T * 100) + "%) · " + parts.join(" · ");
      save(); renderSheet();
    }
    async function renderSection() {
      renderSheet();
      const sec = ex.sections[secIdx], token = {}; renderSection.t = token;
      pdfCol.replaceChildren(el("p", "muted", "Đang tải đề…"));
      try {
        const lib = await loadPdfJs();
        const url = ASSET("flashcards/" + ex.file);
        const pdf = pdfCache[label] || (pdfCache[label] = await lib.getDocument(url).promise);
        if (renderSection.t !== token) return;
        pdfCol.replaceChildren();
        const w = Math.min(760, Math.max(320, pdfCol.clientWidth || 640)), dpr = window.devicePixelRatio || 1;
        for (let p = sec.pages[0]; p <= Math.min(sec.pages[1], pdf.numPages); p++) {
          if (renderSection.t !== token) return;
          const page = await pdf.getPage(p), v0 = page.getViewport({ scale: 1 }), sc = w / v0.width;
          const vp = page.getViewport({ scale: sc * dpr }), c = document.createElement("canvas");
          c.width = vp.width; c.height = vp.height; c.style.width = w + "px"; c.className = "er-page";
          pdfCol.append(c);
          await page.render({ canvasContext: c.getContext("2d"), viewport: vp }).promise;
        }
      } catch (e) {
        pdfCol.replaceChildren(el("p", "muted", "Không hiển thị được PDF: " + e.message));
        const a = el("a", "btn", "Mở PDF ở tab mới"); a.href = ASSET("flashcards/" + ex.file); a.target = "_blank"; pdfCol.append(a);
      }
    }
    renderSection();
  }

  /* ---------- progress ---------- */
  function fcKnown() { try { return JSON.parse(localStorage.getItem(FC)).cardProgress || {}; } catch { return {}; } }
  function renderProgress() {
    const root = $("tab-progress"); root.replaceChildren();
    const cp = fcKnown();
    const p1 = el("div", "panel"); p1.append(el("h2", "", "Từ vựng theo phần và theo bài"));
    const t = el("table", "pg"); t.append(...["Phần", "Đã nhớ", "Đang học", "Trắc nghiệm nghĩa", "Trắc nghiệm đọc"].map(h => el("th", "", h)));
    const tb = el("tbody");
    for (let s = 0; s < secCount; s++) {
      const ws = secWords(s); let k = 0, l = 0;
      ws.forEach(w => { const x = cp[w.id]?.status; if (x === "known") k++; else if (x === "learning") l++; });
      const tr = el("tr"); const qm = st.quiz[s + ":meaning"], qr = st.quiz[s + ":read"];
      [secLabel(s), k + " / " + ws.length, l, qm ? qm.best + "%" : "—", qr ? qr.best + "%" : "—"].forEach(v => tr.append(el("td", "", v)));
      tb.append(tr);
    }
    lessonList.forEach(l => {
      const ws = secWords("L" + l); let k = 0, lr = 0;
      ws.forEach(w => { const x = cp[w.id]?.status; if (x === "known") k++; else if (x === "learning") lr++; });
      const tr = el("tr"); const qm = st.quiz["L" + l + ":meaning"], qr = st.quiz["L" + l + ":read"];
      [secLabel("L" + l), k + " / " + ws.length, lr, qm ? qm.best + "%" : "—", qr ? qr.best + "%" : "—"].forEach(v => tr.append(el("td", "", v)));
      tb.append(tr);
    });
    t.append(tb); p1.append(t);
    const p2 = el("div", "panel"); p2.append(el("h2", "", "Ngữ pháp theo bài"));
    const lessons = [...new Set(G.map(g => g.lesson))].sort((a, b) => a - b);
    const g = el("div", "pg-grid");
    lessons.forEach(n => { const o = st.grammar["l" + n]; g.append(el("span", o ? (o.best >= 80 ? "ok" : "mid") : "", "Bài " + n + ": " + (o ? o.best + "%" : "—"))); });
    p2.append(g);
    const p3 = el("div", "panel"); p3.append(el("h2", "", "Đặt lại"));
    const rb = el("button", "danger", "Xóa điểm trắc nghiệm, ngữ pháp và điểm đề"); rb.type = "button";
    rb.addEventListener("click", () => { if (confirm("Xóa toàn bộ điểm trắc nghiệm / ngữ pháp / đề thi? (Flashcard giữ nguyên)")) { st = { v: 1, quiz: {}, grammar: {}, exams: {} }; save(); renderProgress(); } });
    p3.append(rb);
    root.append(p1, p2, p3);
  }

  const start = (location.hash || "").slice(1);
  if (["quiz", "grammar", "exams", "progress"].includes(start)) showTab(start);
})();
