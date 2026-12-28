{
  const SITE = window.SITE || {};
  const STATUSES = ["확정", "검토 중", "미정"];
  const filled = v => v !== undefined && v !== null && String(v).trim() !== "";
  const esc = v => String(v == null ? "" : v).replace(/&/g, "&amp;").replace(/</g, "&lt;")
    .replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  const normStatus = s => { s = String(s || "").replace(/\s+/g, ""); return s === "확정" ? "확정" : s === "검토중" ? "검토 중" : "미정"; };

  const ITEMS = (window.ITEMS || []).map((it, i) => Object.assign({}, it, {
    _i: i, space: it.space || "기타", type: it.type || "가전", status: normStatus(it.status), size: it.size || {}
  }));
  const ordered = (base, key) => {
    const list = (base || []).slice();
    ITEMS.forEach(it => { if (!list.includes(it[key])) list.push(it[key]); });
    return list.filter(v => ITEMS.some(it => it[key] === v));
  };
  const SPACES = ordered(window.SPACES, "space");
  const TYPES = ordered(window.TYPES, "type");
  const state = { space: "전체", type: "전체", status: "전체", q: "" };

  const safeUrl = u => (u = String(u || "").trim(), /^https?:\/\//i.test(u) ? u : "");
  const safeImg = u => {
    u = String(u || "").trim();
    if (/^https?:\/\//i.test(u)) return u;
    return /^[\w\-./]+\.(png|jpe?g|webp|gif|svg)$/i.test(u) && !u.includes("..") ? u : "";
  };
  const linkWrap = (it, html) => {
    const l = safeUrl(it.link);
    return l ? `<a href="${esc(l)}" target="_blank" rel="noopener noreferrer">${html}</a>` : html;
  };
  const imgCell = it => {
    const u = safeImg(it.image);
    return u ? linkWrap(it, `<img class="thumb" src="${esc(u)}" alt="${esc(it.name || "")}" loading="lazy" referrerpolicy="no-referrer">`)
      : `<span class="nothumb">사진 없음</span>`;
  };
  const dims = it => {
    const s = it.size, f = x => filled(x) ? esc(x) : "?";
    if (!filled(s.w) && !filled(s.h) && !filled(s.d)) return `<span class="tbd">미정</span>`;
    const hint = it.type === "마감재" ? "원장 가로 × 세로 × 두께" : "가로 × 높이 × 깊이";
    return `<span class="dim">${f(s.w)} × ${f(s.h)} × ${f(s.d)}</span><span class="hint">${hint}</span>`;
  };
  const choiceTag = it => {
    if (!filled(it.choice)) return "";
    const n = ITEMS.filter(x => x.choice === it.choice).length;
    return `<span class="choice">${esc(it.choice)} 택1 · ${n}개 중</span>`;
  };
  const installLines = it => {
    const rows = [["설치", it.install], ["위치", it.position], ["배관", it.water], ["전원", it.power]].filter(r => filled(r[1]));
    return rows.length ? `<ul class="lines">${rows.map(r => `<li><b>${r[0]}</b>${esc(r[1])}</li>`).join("")}</ul>` : `<span class="tbd">미정</span>`;
  };
  const model = it => {
    const parts = [it.brand, it.model].filter(filled).map(esc).join(" · ");
    return parts ? linkWrap(it, parts) : `<span class="tbd">브랜드·모델 미정</span>`;
  };
  const badge = s => `<span class="badge s-${s.replace(/\s/g, "")}">${esc(s)}</span>`;

  const matches = it => {
    if (state.space !== "전체" && it.space !== state.space) return false;
    if (state.type !== "전체" && it.type !== state.type) return false;
    if (state.status !== "전체" && it.status !== state.status) return false;
    if (state.q) {
      const hay = [it.name, it.category, it.choice, it.type, it.brand, it.model, it.finish, it.position, it.note, it.install, it.space].join(" ").toLowerCase();
      if (!hay.includes(state.q.toLowerCase())) return false;
    }
    return true;
  };

  const row = it => `<tr>
    <td class="img">${imgCell(it)}</td>
    <td class="lab" data-l="품목"><div class="cat">${esc(it.category || "")}${choiceTag(it)}</div><div class="name">${esc(it.name || "")}</div><div class="model">${model(it)}</div></td>
    <td class="lab" data-l="크기 (mm)">${dims(it)}</td>
    <td class="lab" data-l="색상·마감">${filled(it.finish) ? esc(it.finish) : ""}</td>
    <td class="lab" data-l="설치·배관">${installLines(it)}</td>
    <td class="lab" data-l="상태">${badge(it.status)}</td>
    <td class="lab note" data-l="메모">${esc(it.note || "")}</td>
  </tr>`;

  const table = items => `<table>
    <colgroup><col class="c-img"><col class="c-item"><col class="c-size"><col><col><col class="c-st"><col></colgroup>
    <thead><tr><th>사진</th><th>품목 · 모델</th><th>크기 (mm)</th><th>색상·마감</th><th>설치·배관</th><th>상태</th><th>메모</th></tr></thead>
    <tbody>${items.map(row).join("")}</tbody></table>`;

  const slug = s => "sp-" + SPACES.indexOf(s);

  function renderList() {
    const shown = ITEMS.filter(matches);
    const groups = SPACES.map(s => [s, shown.filter(it => it.space === s)]).filter(g => g[1].length);
    document.getElementById("list").innerHTML = groups.map(([s, items]) =>
      `<section class="space" id="${slug(s)}"><h2>${esc(s)} <small>${items.length}개</small></h2>${table(items)}</section>`).join("");
    document.getElementById("jump").innerHTML = groups.map(([s, items]) => `<a href="#${slug(s)}">${esc(s)} ${items.length}</a>`).join("");
    document.getElementById("jump").hidden = groups.length < 2;
    document.getElementById("empty").hidden = shown.length > 0;
  }

  function renderChips() {
    const chip = (kind, label, n) => `<button type="button" class="chip" data-kind="${kind}" data-value="${esc(label)}" aria-pressed="${state[kind] === label}">${esc(label)}${n != null ? `<span class="n">${n}</span>` : ""}</button>`;
    const count = (key, v) => v === "전체" ? ITEMS.length : ITEMS.filter(it => it[key] === v).length;
    document.getElementById("space-filter").innerHTML = ["전체", ...SPACES].map(s => chip("space", s, count("space", s))).join("");
    document.getElementById("type-filter").innerHTML = TYPES.length > 1 ? ["전체", ...TYPES].map(t => chip("type", t, count("type", t))).join("") : "";
    document.getElementById("status-filter").innerHTML = ["전체", ...STATUSES].map(s => chip("status", s, null)).join("");
  }

  function renderHeader() {
    const t = SITE.title || "사양표";
    document.title = t;
    document.getElementById("site-title").textContent = t;
    document.getElementById("site-subtitle").textContent = SITE.subtitle || "";
    document.getElementById("site-meta").textContent = [SITE.updated ? "업데이트 " + SITE.updated : "", SITE.contact || ""].filter(Boolean).join(" · ");
    const n = document.getElementById("site-notice");
    if (SITE.notice) { n.textContent = SITE.notice; n.hidden = false; }
    const c = { "확정": 0, "검토 중": 0, "미정": 0 };
    ITEMS.forEach(it => c[it.status]++);
    document.getElementById("summary").innerHTML = [["전체", ITEMS.length], ["확정", c["확정"]], ["검토 중", c["검토 중"]], ["미정", c["미정"]]]
      .map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("");
  }

  document.addEventListener("click", e => {
    const chip = e.target.closest(".chip");
    if (chip) { state[chip.dataset.kind] = chip.dataset.value; renderChips(); renderList(); return; }
    if (e.target.id === "print-btn") { try { window.print(); } catch (err) {} }
  });
  document.getElementById("search").addEventListener("input", e => { state.q = e.target.value.trim(); renderList(); });

  renderHeader(); renderChips(); renderList();
}
