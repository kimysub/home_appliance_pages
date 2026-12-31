{
  const SITE = window.SITE || {};
  const filled = v => v !== undefined && v !== null && String(v).trim() !== "";
  const esc = v => String(v == null ? "" : v).replace(/&/g, "&amp;").replace(/</g, "&lt;")
    .replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  const normStatus = s => { s = String(s || "").replace(/\s+/g, ""); return s === "확정" ? "확정" : s === "검토중" ? "검토 중" : "미정"; };

  const ITEMS = (window.ITEMS || []).map((it, i) => Object.assign({}, it, {
    _i: i, space: it.space || "기타", type: it.type || "가전", status: normStatus(it.status), size: it.size || {}
  }));
  const SPACES = (() => {
    const list = (window.SPACES || []).slice();
    ITEMS.forEach(it => { if (!list.includes(it.space)) list.push(it.space); });
    return list.filter(s => ITEMS.some(it => it.space === s));
  })();
  const state = { space: "전체", q: "" };

  const safeUrl = u => (u = String(u || "").trim(), /^https?:\/\//i.test(u) ? u : "");
  const safeImg = u => {
    u = String(u || "").trim();
    if (/^https?:\/\//i.test(u)) return u;
    return /^[\w\-./]+\.(png|jpe?g|webp|gif|svg)$/i.test(u) && !u.includes("..") ? u : "";
  };
  const link = (it, html) => {
    const l = safeUrl(it.link);
    return l ? `<a href="${esc(l)}" target="_blank" rel="noopener noreferrer">${html}</a>` : html;
  };

  const photo = it => {
    const u = safeImg(it.image);
    return u ? link(it, `<img class="thumb" src="${esc(u)}" alt="${esc(it.name || "")}" loading="lazy" referrerpolicy="no-referrer">`)
      : `<span class="nothumb">사진 없음</span>`;
  };
  const item = it => {
    const n = filled(it.choice) ? ITEMS.filter(x => x.choice === it.choice).length : 0;
    return `<span class="item">${esc(it.category || "")}</span>` +
      (filled(it.name) ? `<span class="sub2">${esc(it.name)}</span>` : "") +
      (n ? `<span class="pick">${esc(it.choice)} 택1 · ${n}개 중</span>` : "");
  };
  const product = it => {
    const name = filled(it.model) ? link(it, esc(it.model)) : `<span class="tbd">미정</span>`;
    return `<span class="prod">${name}</span>` + (filled(it.brand) ? `<span class="co">${esc(it.brand)}</span>` : "");
  };
  const size = it => {
    const s = it.size, f = x => filled(x) ? esc(x) : "?";
    if (!filled(s.w) && !filled(s.h) && !filled(s.d)) return `<span class="tbd">미정</span>`;
    const hint = it.type === "마감재" ? "원장 가로 × 세로 × 두께" : "가로 × 높이 × 깊이";
    return `<span class="dim">${f(s.w)} × ${f(s.h)} × ${f(s.d)}</span><span class="sub2">${hint}</span>`;
  };
  const etc = it => {
    const rows = [
      ["마감", esc(it.finish), filled(it.finish)],
      ["설치", esc(it.install), filled(it.install)],
      ["위치", esc(it.position), filled(it.position)],
      ["배관", esc(it.water), filled(it.water)],
      ["전원", esc(it.power), filled(it.power)]
    ].filter(r => r[2]);
    return `<ul class="etc">${rows.map(r => `<li><b>${r[0]}</b>${r[1]}</li>`).join("")}</ul>`;
  };

  const row = it => `<tr class="row">
    <td class="p">${photo(it)}</td>
    <td class="i" data-l="품목">${item(it)}</td>
    <td data-l="제품 이름 & 회사">${product(it)}</td>
    <td data-l="크기 (mm)">${size(it)}</td>
    <td class="when" data-l="설치 시기">${esc(it.when || "TBD")}</td>
    <td data-l="기타 사항">${etc(it)}</td>
    <td class="memo" data-l="메모">${esc(it.note || "")}${it.guide && /^[\w.-]+\.html$/.test(it.guide.href) ? `<a class="guide" href="${esc(it.guide.href)}">${esc(it.guide.label)} →</a>` : ""}</td>
  </tr>`;

  const matches = it => {
    if (state.space !== "전체" && it.space !== state.space) return false;
    if (!state.q) return true;
    const hay = [it.category, it.name, it.choice, it.brand, it.model, it.finish, it.install, it.note, it.space].join(" ").toLowerCase();
    return hay.includes(state.q.toLowerCase());
  };

  function render() {
    const shown = ITEMS.filter(matches);
    document.getElementById("list").innerHTML = SPACES.map(s => {
      const items = shown.filter(it => it.space === s);
      return items.length ? `<tr class="group"><td colspan="7">${esc(s)}<span>${items.length}개</span></td></tr>` + items.map(row).join("") : "";
    }).join("");
    document.getElementById("empty").hidden = shown.length > 0;
    document.getElementById("space-filter").innerHTML = ["전체", ...SPACES].map(s =>
      `<button type="button" class="chip" data-v="${esc(s)}" aria-pressed="${state.space === s}">${esc(s)}</button>`).join("");
  }

  const t = SITE.title || "사양표";
  document.title = t;
  document.getElementById("site-title").textContent = t;
  document.getElementById("site-subtitle").textContent = SITE.subtitle || "";
  document.getElementById("site-meta").textContent = [SITE.updated ? "업데이트 " + SITE.updated : "", `총 ${ITEMS.length}개 항목`, SITE.contact || ""].filter(Boolean).join(" · ");
  if (SITE.notice) { const n = document.getElementById("site-notice"); n.textContent = SITE.notice; n.hidden = false; }

  document.addEventListener("click", e => {
    const c = e.target.closest(".chip");
    if (c) { state.space = c.dataset.v; render(); }
  });
  document.getElementById("search").addEventListener("input", e => { state.q = e.target.value.trim(); render(); });
  render();
}
