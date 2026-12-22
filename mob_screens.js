/* ===== Новогодние итоги (22 дек 2026) =====
   Личное (имя, письмо, числа, планы) — только в базе: students.recap (видит ученик) и students.recapTest (черновики у ученика «Тест»).
   Нет поля — нет карточки, поэтому у других преподавателей и их учеников ничего не появляется. */
/* начало показа — только кнопка «Опубликовать» у преподавателя; после RCP_TO карточка исчезает сама */
const RCP_TO = "2027-01-10";
const RCP_POOL = ["你好 没关系 早上 有名 姐姐 听写 容易 睡懒觉 好吃 毛病 继续 口语 参加 亲戚 报告 节目 母亲 搬家 人们 服务员 篮球 进去 钉子 延伸 不要 转眼 美术 周到 启发 似乎 新闻 能力 推销员 外语 从前 结论 商场 适应 母语 代表 相当 大胆", "你好 留学生 认识 杂志 对不起 那儿 不用 文学 卫生间 上课 讲座 下午 后边 听说 分钟 号码 小姐 爸爸 孩子 不太 比较 游泳 听写 自己 咱们 中心 毛衣 昨天 准备 比如 好好儿 出去 跳舞 客气 路上 好吃 面食 速冻 有意思 点钟 无聊 医生", "上午 不客气 今天 出租车 医生 后面 天气 学习 小姐 我们 明天 杯子 没关系 爸爸 电视 老师 说话 饭馆 为什么 眼睛 跑步 知道 报纸 房间 颜色 快乐 开始 准备 意思 羊肉 打篮球 经常 机场 告诉 第一 上班 鸡蛋 唱歌 可能 弟弟 路口 玩儿", "你好 谢谢 什么 介绍 高兴 词典 音乐 图书馆 学校 这儿 宿舍 右边 专业 研究生 东边 欢迎 教室 大学 大部分 五十 开始 你们 先生 外国 学习 男朋友 本子 东西 好看 哪些 家里 妈妈 弟弟 奶奶 小学生 学院 有名 今天 后天 星期 去年 新年", "你好 谢谢 名字 认识 词典 朋友 对不起 没关系 宿舍 不用谢 关系 东边 玩儿 旁边 上课 五十 现在 下午 钥匙 今天 电影 周末 校园 电话 啤酒 小姐 爷爷 哥哥 孩子 你们 再见 国外 男朋友 书包 好看 家人 小学 中学生 男生 前天 星期日 新年", "你好 不客气 同学 高兴 就是 请问 学校 教学 左边 专业 现代 时候 教室 早上 我们 开始 上午 没问题 今天 电影 周末 校园 电话 啤酒 这些 奶奶 姐姐 弟弟 他们 外国 外语 网友 东西 哪些 没有 中学 非常 后天 星期天 明年 放假 中午", "你好 什么 同屋 请问 这儿 右边 现代 卫生间 大部分 开始 可是 时间 不过 多少 一共 爸爸 弟弟 晴天 零下 星期三 对面 咱们 中心 好看 别的 蛋糕 主意 国家 网友 毛毛 小学生 女生 今年 小时 吃饭 工作 读书 网上 好听 那里 中间 鸡蛋", "你们 杯子 前天 上学 休息 别的 车上 回到 介绍 最近 常用 重点 计算机 路边 出发 院子 所以 青年 坏处 认为 分开 计划 老是 家长 科学 要是 停止 不安 衬衫 图画 老板 压力 过程 接待 读者 小桥 据说 状态 上升 生存 形式 保护"];
const RCP_LOGO = '<path d="M0,681 L233,680 L572,57 L642,200 L380,681 L613,681 L690,539 L761,681 L993,681 L1363,0 L1131,0 L791,624 L721,481 L982,0 L750,0 L673,142 L602,0 L370,0Z"/>';
const RCPlogo = (c) => '<svg class="' + c + '" viewBox="0 0 1363 681" fill="currentColor" aria-hidden="true">' + RCP_LOGO + "</svg>";
function RCPparse(x) { try { return x ? (typeof x === "string" ? JSON.parse(x) : x) : null; } catch (e) { return null; } }
function RCPesc(x) { return String(x == null ? "" : x).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]); }
/* d: n имя · y обращение на «вы» и «это был год китайского», иначе на «ты» · l уроки · a посчитаны по эту дату · w слова · p набор слов · h [знак, пиньинь, перевод, подпись] · t письмо · q планы · s подпись */
function RCPsections(d, extra) {
  const e = RCPesc, zh = (x) => e(x).replace(/([，。！？、“”：]+)/g, "<u>$1</u>"), L = d.l ? d.l + (extra || 0) : 0, out = [];
  const add = (k, bg, ink, dur, html, wait) => out.push({ k, bg, ink, dur, html, wait: !!wait });
  const V = ["#EAE5FD", "#43358A"];
  add("intro", V[0], V[1], 3.6, '<div class="big"><span data-in=".35">' + e(d.n) + ',</span><span data-in=".6">' + (d.y ? "это был год" : "вот твои") + '</span><span data-in=".85">' + (d.y ? "китайского" : "итоги года") + "</span></div>");
  if (L) add("lessons", "#DDF3E7", "#1E5A3D", 5, '<div class="cap" data-in=".3">За год мы провели</div><div class="num" data-n="' + L + '" data-in=".4">0</div><div class="cap" data-in=".6">' + e(String(MX.plural(L, "урок", "урока", "уроков")).replace(/^\d+\s/, "")) + '</div><div class="dots' + (L < 60 ? " few" : "") + '">' + "<i></i>".repeat(L) + "</div>");
  if (d.w) add("words", "#DFEEFC", "#1F4E78", 5.4, '<div class="rain">' + (RCP_POOL[d.p] || RCP_POOL[0]).split(" ").map((x) => "<b>" + e(x) + "</b>").join("") + '</div><div class="plate"><div class="cap">Знакомые слова</div><div class="num" data-n="' + d.w + '">0</div></div>');
  add("hz", "#FCE8D3", "#7A4716", 5.6, '<div class="cap" data-in=".25">Иероглиф года</div><div class="hz">' + e(d.h[0]) + '</div><div class="py" data-in="1.5">' + e(d.h[1]) + '</div><div class="cap" data-in="1.7">' + e(d.h[2]) + '</div><div class="sm" data-in="2.1">' + e(d.h[3]) + "</div>");
  add("letter", "#FCE4EC", "#8F4251", 9, '<div class="paper" data-in=".25"><h2>' + e(d.n) + "!</h2>" + d.t.map((p, i) => '<p data-in="' + (.7 + i * .8) + '">' + p.split("|").map((w) => "<em>" + zh(w) + "</em>").join("\u200b") + "</p>").join("") + '<h3 data-in="' + (.9 + d.t.length * .8) + '">' + e(d.s || "") + "</h3></div>", 1);
  add("plans", "#FFF1C2", "#7A5A00", 6, '<div class="h1" data-in=".25">Планы на 2027</div>' + d.q.map((x, i) => '<button type="button" class="pl" data-i="' + i + '" data-in="' + (.5 + i * .25) + '"><i><svg viewBox="0 0 24 24"><path d="M5 12.5l5 5 9-11"/></svg></i>' + e(x) + "</button>").join("") + '<div class="sm c" data-in="1.8">' + (d.y ? "Отмечайте" : "Отмечай") + ", когда получится</div>", 1);
  add("end", V[0], V[1], 5, '<div data-in=".4">' + RCPlogo("fin") + '</div><div class="big c"><span data-in=".8">С Новым годом,</span><span data-in="1.05">' + e(d.n) + '!</span></div><div class="cap c" data-in="1.6">До встречи в 2027</div>', 1);
  return out;
}
function RCPshow({ d, extra, store, onClose }) {
  const ref = H.useRef(null), close = H.useRef(onClose); close.current = onClose;
  H.useEffect(() => {
    const root = ref.current, SEC = RCPsections(d, extra), stage = root.querySelector(".rcp-st");
    stage.innerHTML = SEC.map((s) => '<section style="background:' + s.bg + ";color:" + s.ink + '">' + '<span class="bar"></span>'.repeat(9) + '<div class="in">' + s.html + "</div></section>").join("") +
      '<div class="top"><div class="seg">' + "<i><b></b></i>".repeat(SEC.length) + '</div></div>';
    const $ = (q, r) => [...(r || stage).querySelectorAll(q)], S = $("section"), top = stage.querySelector(".top"), bars = $(".seg b");
    let K = 1, W = 390, HH = 844;
    const fit = () => {
      const w = root.clientWidth || 390, h = root.clientHeight || 844; K = Math.min(w / 390, h / 720); W = w / K; HH = h / K;
      stage.style.width = W + "px"; stage.style.height = HH + "px"; stage.style.transform = "scale(" + K + ")";
      const p = stage.querySelector(".paper"), sec = p.closest("section"), was = sec.style.display, q = $("p", p); sec.style.display = "flex";
      let f = 30; const set = () => q.forEach((x) => { x.style.fontSize = f + "px"; }); set(); while (p.offsetHeight > HH - 190 && f > 17) { f -= .5; set(); }
      sec.style.display = was;
    };
    const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), eo = (x) => 1 - Math.pow(1 - cl(x), 3), io = (x) => { x = cl(x); return x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
    /* планы: галочки хранятся на телефоне ученика */
    let done = []; try { done = JSON.parse(localStorage.getItem(store) || "[]"); } catch (e) {}
    const pls = $(".pl"), paint = () => pls.forEach((b, i) => { b.classList.toggle("on", done.includes(i)); b.setAttribute("aria-pressed", done.includes(i)); }); paint();
    const parts = S.map((s) => ({ ins: $("[data-in]", s).map((e) => [e, +e.dataset.in]), nums: $("[data-n]", s).map((e) => [e, +e.dataset.n]), bars: $(".bar", s), dots: $(".dots i", s), rain: $(".rain b", s), plate: s.querySelector(".plate") }));
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let cur = 0, prev = -1, clock = 0, start = 0, left = 0, prevL = 0, paused = false, last = 0, raf = 0, drift = 0, dead = false;
    const paintSec = (i, l, out) => {
      const s = S[i], P = parts[i], k = SEC[i].k; if (calm) l = Math.max(l, 20);
      P.bars.forEach((b, j) => { b.style.transform = "translate3d(" + (j * 230 - 720 + (calm ? 0 : drift % 230)) + "px,0,0) skewX(-30deg)"; });
      P.ins.forEach(([e, a]) => { const q = eo((l - a) / .9); e.style.opacity = q * out; e.style.transform = "translate3d(0," + (1 - q) * 22 + "px,0)"; });
      P.nums.forEach(([e, v]) => { const x = String(Math.round(v * eo((l - .4) / 2.2))); if (e.textContent !== x) e.textContent = x; });
      if (P.dots.length && (l < 4 || out < 1 || !P.set)) { P.dots.forEach((e, j) => { const q = eo((l - .6 - j * .0105) / .45); e.style.transform = "scale(" + q + ")"; e.style.opacity = q * out; }); P.set = l >= 4 && out === 1; }
      if (k === "words") {
        const N = Math.ceil(P.rain.length / 3) * 76, cw = (W - 36) / 3;
        P.rain.forEach((b, j) => { const c = j % 3, r = Math.floor(j / 3), v = calm ? 0 : [30, 38, 34][c], y = (((r * 76 + c * 25 - l * v) % N) + N) % N - 90; b.style.left = 18 + c * cw + "px"; b.style.width = cw + "px"; b.style.transform = "translate3d(0," + y + "px,0)"; b.style.opacity = .42 * eo((l - .2) / .9) * out; });
        const q = eo((l - .35) / .8); P.plate.style.transform = "scale(" + (.94 + .06 * q) + ")"; P.plate.style.opacity = q * out;
      }
      if (k === "hz") { const e = s.querySelector(".hz"), q = io((l - .35) / 1.5); e.style.opacity = q * out; e.style.transform = "translate3d(0,0,0) scale(" + (.95 + .05 * q) + ")"; }
    };
    const draw = () => {
      const l = clock - start, f = clock - left;
      S.forEach((s, i) => {
        const on = i === cur || (i === prev && f < .7); if ((s.style.display === "flex") !== on) s.style.display = on ? "flex" : "none"; if (!on) return;
        s.style.zIndex = i === cur ? 2 : 1; s.style.opacity = i === cur ? (prev < 0 ? 1 : io(f / .6)) : 1;
        if (i === cur) paintSec(i, l, 1); else paintSec(i, prevL, 1 - io(f / .3));
      });
      top.style.color = SEC[f < .3 && prev >= 0 ? prev : cur].ink;
      bars.forEach((b, i) => { b.style.transform = "scaleX(" + (i < cur ? 1 : i > cur ? 0 : cl(l / SEC[cur].dur)) + ")"; });
    };
    const quit = (y) => { if (dead) return; dead = true; root.style.transition = ""; if (y > 0) { root.style.transform = "translate3d(0,100%,0)"; root.style.opacity = "1"; } else root.classList.add("off"); setTimeout(() => close.current(), 260); };
    const go = (k) => {
      if (k >= SEC.length) return quit(); if (k < 0) k = 0;
      if (k === cur) { start = clock; prev = -1; parts[k].set = false; return; }
      prevL = clock - start; prev = cur; cur = k; left = clock; start = clock; parts[k].set = false; parts[prev].set = false;
    };
    const tick = (now) => {
      if (dead) return; raf = requestAnimationFrame(tick); const dt = Math.min(.05, (now - (last || now)) / 1000); last = now; drift += dt * 9; if (!paused) clock += dt;
      if (!paused && !SEC[cur].wait && clock - start >= SEC[cur].dur) go(cur + 1);
      draw();
    };
    let down = null;
    const pd = (e) => { if (e.target.closest(".pl")) return; down = { t: performance.now(), x: e.clientX, y: e.clientY }; paused = true; };
    const pu = (e) => { if (!down) return; const g = down; down = null; paused = false; const dx = e.clientX - g.x, dy = e.clientY - g.y; if (g.v) { const far = dy > root.clientHeight * .28, fast = dy > 110 && dy / Math.max(1, performance.now() - g.t) > .75; if (far || fast) return quit(dy); return pull(0); } if (Math.abs(dx) > 50) return go(cur + (dx < 0 ? 1 : -1)); if (performance.now() - g.t < 320) go(cur + (e.clientX - root.getBoundingClientRect().left < root.clientWidth * .3 ? -1 : 1)); };
    /* экран идёт за пальцем вниз; закрывается только от длинного или резкого свайпа */
    const pull = (y) => { root.style.transition = y ? "none" : ""; root.style.transform = y ? "translate3d(0," + y + "px,0) scale(" + (1 - Math.min(.08, y / 4000)) + ")" : ""; root.style.borderRadius = y ? "32px" : ""; };
    const pm = (e) => { if (!down) return; const dx = e.clientX - down.x, dy = e.clientY - down.y; if (down.v || (dy > 12 && dy > Math.abs(dx) * 1.2)) { down.v = true; pull(Math.max(0, dy)); } };
    const pc = () => { down = null; paused = false; pull(0); };
    const ck = (e) => { const p = e.target.closest(".pl"); if (!p) return; const i = +p.dataset.i; done = done.includes(i) ? done.filter((x) => x !== i) : done.concat(i); try { localStorage.setItem(store, JSON.stringify(done)); } catch (er) {} paint(); };
    const ky = (e) => { if (e.key === "Escape") quit(); else if (e.key === "ArrowRight") go(cur + 1); else if (e.key === "ArrowLeft") go(cur - 1); };
    root.addEventListener("pointerdown", pd); root.addEventListener("pointerup", pu); root.addEventListener("pointercancel", pc); root.addEventListener("pointermove", pm); root.addEventListener("click", ck); window.addEventListener("keydown", ky); window.addEventListener("resize", fit);
    const over = document.body.style.overflow; document.body.style.overflow = "hidden";
    let begun = false; const begin = () => { if (begun || dead) return; begun = true; fit(); root.classList.add("on"); raf = requestAnimationFrame(tick); };
    Promise.resolve(document.fonts && document.fonts.load('30px "ZhongYi KaiTi"', d.h[0] + d.t.join(""))).then(begin, begin); setTimeout(begin, 1500);
    if (window.__rcpTest) window.__rcpTest({ go, at: (k, l) => { paused = true; prev = -1; cur = k; clock = 1000; start = 1000 - l; parts[k].set = false; draw(); }, n: SEC.length });
    return () => { dead = true; cancelAnimationFrame(raf); document.body.style.overflow = over; window.removeEventListener("keydown", ky); window.removeEventListener("resize", fit); };
  }, []);
  return Dc.createPortal(H.createElement("div", { ref, className: "rcp", role: "dialog", "aria-label": "Итоги года" }, H.createElement("div", { className: "rcp-st" })), document.body);
}
function RCPcard({ d, extra, store, label }) {
  const [on, setOn] = H.useState(false);
  return H.createElement(H.Fragment, null,
    H.createElement("button", { className: "rcp-card", onClick: () => setOn(true) }, H.createElement("small", null, label || "Новый год"), H.createElement("strong", null, d.y ? "Ваши итоги" : "Твои итоги", H.createElement("br"), "2026"), H.createElement("span", { dangerouslySetInnerHTML: { __html: RCPlogo("lg") } })),
    on ? H.createElement(RCPshow, { d, extra, store, onClose: () => setOn(false) }) : null);
}
/* проведённые уроки после даты подсчёта; id — у преподавателя, чтобы взять уроки одного ученика */
function RCPextra(n, d, id) {
  const t = yt(), to = t < "2026-12-31" ? t : "2026-12-31";
  try { if (!d.l || !d.a || to <= d.a) return 0; return sa(n.range(st(d.a, 1), to).filter((o) => !id || o.studentId === id)).filter((o) => ma(o) !== "moved" && ["done", "unmarked"].includes(MX.state(o))).length; } catch (e) { return 0; }
}
/* главная ученика */
function RCPhome({ n }) {
  const t = yt(), d = RCPparse(n.child && n.child.recap), dr = RCPparse(n.child && n.child.recapTest);
  /* ученик «Тест» видит первый черновик сразу, без дат */
  if (dr && dr.list && dr.list[0]) return H.createElement(RCPcard, { d: dr.list[0], extra: 0, store: "rcp:test" });
  if (!d || !d.t || t > RCP_TO) return null;
  /* уроки после даты подсчёта добавляются сами */
  const extra = RCPextra(n, d);
  return H.createElement(RCPcard, { d, extra, store: "rcp:" + n.child.id });
}
/* преподаватель: черновики лежат у ученика «Тест»; у остальных преподавателей блока нет */
function RCPteacher({ n }) {
  const nav = vn(), list = (n.students || []), T = list.find((s) => s.recapTest), dr = T && RCPparse(T.recapTest);
  const load = /itogi-load/.test(location.hash), ts = load && list.find((s) => /^тест$/i.test(String(s.name).trim()));
  if (load) return H.createElement(RCPload, { id: ts && ts.id, ts });
  if (!dr || !dr.list) return null;
  return H.createElement("div", { className: "mb-cards" }, H.createElement(MBCard, { cls: "lav", label: "Новогодние итоги", value: "Посмотреть до показа", onClick: () => nav.push({ render: () => H.createElement(RCPlist, { dr: dr.list, test: T.id }) }), icon: "ok" }));
}
function RCPload({ id, ts }) {
  const [v, setV] = H.useState(""), [m, setM] = H.useState(id ? "" : "Нет ученика «Тест»");
  return H.createElement("div", { className: "mb-cards" }, H.createElement("textarea", { "aria-label": "Черновики итогов", value: v, onChange: (e) => setV(e.target.value), rows: 4, style: { width: "100%", border: "1px solid #ddd", borderRadius: 16, padding: 12 } }),
    H.createElement(MBCard, { cls: "lav", label: "Черновики итогов", value: m || "Сохранить", onClick: async () => { let d = RCPparse(v); const was = ts && RCPparse(ts.recapTest); if (d && d.patch && was) d = { v: 1, list: was.list.map((x) => Object.assign({}, x, d.patch[x.n] || {})) }; if (!id || !d || !d.list) return setM("Не похоже на итоги"); try { await ap(id, { recapTest: JSON.stringify(d) }); setM("Сохранено: " + d.list.length); } catch (e) { setM("Не получилось: " + (e.code || e.message)); } } }));
}
function RCPlist({ dr, test }) {
  const n = Kt(), nav = vn(), [on, setOn] = H.useState(null), [ask, setAsk] = H.useState(false), [busy, setBusy] = H.useState(false);
  const pair = dr.map((d) => { const f = (n.students || []).filter((s) => !s.archived && s.id !== test && s.name === d.n); return { d, s: f.length === 1 ? f[0] : null }; });
  const all = pair.filter((p) => p.s), left = all.filter((p) => !p.s.recap), given = all.length - left.length, off = all.length > 0 && !left.length, CL = ["lav", "mint", "sky", "peach", "pink", "yel"];
  H.useEffect(() => { if (!ask) return; const id = setTimeout(() => setAsk(false), 5000); return () => clearTimeout(id); }, [ask]);
  /* публикуем только тех, у кого ещё нет: если связь оборвалась, кнопка доделает остальных */
  const give = async () => { if (busy || !all.length) return; if (!ask) { setAsk(true); return; } setBusy(true); try { for (const p of off ? all : left) await ap(p.s.id, { recap: off ? null : JSON.stringify(p.d) }); tt(off ? "Итоги убраны" : "Итоги опубликованы"); } catch (e) { tt("Не получилось, нажмите ещё раз"); } setBusy(false); setAsk(false); };
  return H.createElement(H.Fragment, null, H.createElement(MBHead, { onBack: () => nav.pop() }), H.createElement(MBTitle, { t: "Итоги года", sub: off ? "Ученики уже видят итоги" : given ? "Опубликовано у " + given + " из " + all.length : "Пока видите только вы" }),
    H.createElement("div", { className: "mb-cards" }, pair.map((p, i) => H.createElement(MBCard, { key: p.d.n, cls: CL[i % 6], label: p.s ? "Итоги 2026" : "Ученик не найден", value: p.d.n, onClick: () => setOn(p) }))),
    H.createElement("div", { className: "mb-cards" }, H.createElement(MBCard, { cls: off ? "peach" : "mint", label: ask ? (off ? "Итоги исчезнут у учеников" : "Ученики увидят сразу") : off ? "Опубликовано" : "Когда всё проверено", value: busy ? "Сохраняем" : ask ? "Нажмите ещё раз" : off ? "Убрать у учеников" : given ? "Опубликовать остальным" : "Опубликовать", onClick: give })),
    H.createElement("div", { style: { height: 110 } }),
    on ? H.createElement(RCPshow, { d: on.d, extra: on.s ? RCPextra(n, on.d, on.s.id) : 0, store: "rcp:test:" + on.d.n, onClose: () => setOn(null) }) : null);
}
/* ===== /Новогодние итоги ===== */
/* ===== Мобильный Maomao Class: экраны по мокапу mob3 (8 дек 2026) ===== */
const MB_ST = { done: ["#3E9A6B", "Был"], paid: ["#3E9A6B", "Оплачен"], wait: ["#C07A2C", "Ждёт оплаты"], planned: ["#9A9A9A", "Впереди"], live: ["#5A7FD6", "Идёт сейчас"], unmarked: ["#C07A2C", "Без отметки"], missed: ["#C9566D", "Пропуск"], cancelled: ["#9A9A9A", "Отменён"] };
function MBStat({ k }) {
  const v = MB_ST[k] || MB_ST.planned;
  return H.createElement("span", { className: "mb-st", style: { color: v[0] } }, H.createElement("i", { style: { background: v[0] } }), v[1]);
}
const MB_PERSON = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="12" cy="8.5" r="3.6"/><path d="M4.8 20c1.2-3.6 4-5.4 7.2-5.4s6 1.8 7.2 5.4"/></svg>';
function MBHead({ onBack, onProfile, photo }) {
  if (!onBack && !onProfile) return H.createElement("div", { className: "mb-hd0" });
  return H.createElement("div", { className: "mb-hd" + (onBack ? " bk" : "") },
    onBack ? H.createElement("button", { className: "mb-rb", "aria-label": "Назад", onClick: onBack }, H.createElement("svg", { width: 20, height: 20, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" }, H.createElement("path", { d: "M15 5l-7 7 7 7" })))
      : onProfile ? H.createElement("button", { className: "mb-rb", "aria-label": "Профиль", onClick: onProfile }, photo ? H.createElement("img", { src: photo, alt: "" }) : H.createElement("span", { dangerouslySetInnerHTML: { __html: MB_PERSON } })) : null);
}
function MBTitle({ t, sub, right }) {
  return H.createElement("div", { className: "mb-ti" }, H.createElement("div", { className: "mb-tt" }, H.createElement("h1", null, t), right || null), sub ? H.createElement("div", { className: "mb-sub" }, sub) : null);
}
function MBRow({ l, name, sub, right, arrow, onClick }) {
  return H.createElement(onClick ? "button" : "div", { className: "mb-ln", onClick },
    l != null ? H.createElement("span", { className: "mb-l" }, l) : null,
    H.createElement("span", { className: "mb-n" }, H.createElement("b", null, name), sub ? H.createElement("small", null, sub) : null),
    right || null, arrow ? H.createElement("span", { className: "mb-ch" }, "›") : null);
}
function MBKV({ k, v, c, onClick }) {
  return H.createElement(onClick ? "button" : "div", { className: "mb-ln mb-kv", onClick }, H.createElement("span", { className: "k" }, k), H.createElement("b", { style: c ? { color: c } : null }, v), onClick ? H.createElement("span", { className: "mb-ch" }, "›") : null);
}
const MBmin = (o) => (o.duration || 45) + " минут";
const MBlw = (k) => k + " " + MX.plural(k, "урок", "урока", "уроков").replace(/^\d+\s/, "");
function MBkey(n, o) {
  const s = MX.state(o);
  if (s === "cancelled" || s === "missed" || s === "live") return s;
  const p = MX.payInfo(n, o);
  if (s === "done" || s === "unmarked") return p.on && !p.all ? "wait" : s === "done" ? "paid" : "unmarked";
  return "planned";
}
/* полоска дней недели: день и число, точка — есть уроки */
function MBDays({ wk, sel, setSel, has, onWeek }) {
  const t = yt();
  return H.createElement("div", { className: "mb-days" },
    H.createElement("button", { className: "mb-wa", "aria-label": "Прошлая неделя", onClick: () => onWeek(-1) }, "‹"),
    H.createElement("div", { className: "mb-dg" }, [0, 1, 2, 3, 4, 5, 6].map((i) => { const d = st(wk, i); return H.createElement("button", { key: d, className: (d === sel ? "on" : "") + (d === t ? " now" : ""), onClick: () => setSel(d) }, H.createElement("span", null, MX.WD[MX.wd(d)]), H.createElement("b", null, MX.d(d).getDate()), H.createElement("i", { style: { opacity: has(d) ? 1 : 0 } })); })),
    H.createElement("button", { className: "mb-wa", "aria-label": "Следующая неделя", onClick: () => onWeek(1) }, "›"));
}
/* ===== ПРЕПОДАВАТЕЛЬ ===== */
/* цвет карточки урока по статусу — одинаково у преподавателя и ученика */
const MB_CL = { paid: "mint", done: "mint", wait: "peach", missed: "peach", cancelled: "grey", live: "sky", planned: "lav", unmarked: "yel" };
function MBProfBtn({ onClick, photo }) {
  return H.createElement("button", { className: "mb-rb", "aria-label": "Профиль", onClick }, photo ? H.createElement("img", { src: photo, alt: "" }) : H.createElement("span", { dangerouslySetInnerHTML: { __html: MB_PERSON } }));
}
function MBTToday({ open }) {
  const n = Kt(), nav = vn(), t = yt(), d = MX.d(t), nm = sn($i());
  const [, tick] = H.useState(0);
  H.useEffect(() => { const i = setInterval(() => tick((x) => x + 1), 3e4); return () => clearInterval(i); }, []);
  const list = sa(n.range(t, t)).filter((o) => ma(o) !== "moved");
  const name = (o) => o.items.length > 1 ? o.title : n.nameOf(o.items[0].studentId);
  const next = list.find((o) => MX.state(o) !== "cancelled" && sn(o.time) + (o.duration || 45) > nm);
  const rest = list.filter((o) => o !== next);
  const waitAll = n.earnings(MMpayFrom(n), t).waitSum;
  const att = sa(n.range(st(t, -14), st(t, -1))).filter((o) => MX.state(o) === "unmarked");
  const nowLive = next && MX.state(next) === "live";
  const until = (o) => { const m = sn(o.time) - nm; return m <= 0 ? "Урок идёт сейчас" : m < 60 ? "Следующий урок · через " + m + " мин" : "Следующий урок · сегодня"; };
  const cards = [
    att.length ? H.createElement(MBCard, { key: "att", cls: "yel", label: "Без отметки", value: MBlw(att.length), sub: "Отметьте, был ли ученик", onClick: () => open(att[att.length - 1]), icon: "hw" }) : null,
    !MXMoney.hidden && waitAll ? H.createElement(MBCard, { key: "pay", cls: "peach", label: "Ждёт оплаты", value: MX.rub(waitAll), onClick: () => nav.setTab("income"), icon: "pay" }) : null].filter(Boolean);
  return H.createElement(H.Fragment, null,
    H.createElement(MBHead, null),
    H.createElement(MBTitle, { t: "Сегодня", sub: MX.WDL[MX.wd(t)] + ", " + d.getDate() + " " + MX.MON[d.getMonth()] + (list.length ? " · " + MBlw(list.length) : ""), right: H.createElement(MBProfBtn, { onClick: () => nav.setTab("settings"), photo: n.settings.photo }) }),
    H.createElement(RCPteacher, { n }),
    next ? H.createElement("button", { className: "mb-hero2", onClick: () => open(next) },
        H.createElement("span", { className: "lb" }, nowLive ? "Урок идёт сейчас" : until(next)),
        H.createElement("b", null, next.time),
        H.createElement("span", { className: "s" }, [name(next), MBmin(next), MBlessonTitle(next) !== "Урок" ? MBlessonTitle(next) : null].filter(Boolean).join(" · ")))
      : H.createElement("div", { className: "mb-hero2 none" }, H.createElement("span", { className: "lb" }, "Сегодня"), H.createElement("b", { className: "sm" }, list.length ? "Уроки закончились" : "Уроков нет"), H.createElement("span", { className: "s" }, "Можно отдохнуть")),
    H.createElement("div", { className: "mb-cards" }, cards.length ? cards : H.createElement(MBCard, { cls: "mint", label: "Всё отмечено", value: "Долгов и отметок нет", icon: "ok" })),
    rest.length ? H.createElement("div", { className: "mb-lbl" }, "Уроки сегодня") : null,
    rest.length ? H.createElement("div", { className: "mb-cards" }, rest.map((o) => H.createElement(MBCard, { key: o.groupKey, cls: MB_CL[MBkey(n, o)], label: o.time + "–" + zi(o.time, o.duration || 45), value: name(o), sub: MBmin(o), right: H.createElement(MBStat, { k: MBkey(n, o) }), onClick: () => open(o) }))) : null,
    H.createElement("div", { style: { height: 110 } }));
}
function MBTSchedule({ open }) {
  const n = Kt(), t = yt();
  const [wk, setWk] = H.useState(al(t)), [sel, setSel] = H.useState(t), [one, setOne] = H.useState(false);
  const occ = sa(n.range(wk, st(wk, 6))).filter((o) => ma(o) !== "moved");
  const list = occ.filter((o) => o.date === sel);
  const name = (o) => o.items.length > 1 ? o.title : n.nameOf(o.items[0].studentId);
  const move = (k) => { const w = st(wk, 7 * k); setWk(w); setSel(w <= t && t <= st(w, 6) ? t : w); };
  const sd = MX.d(sel), dayName = (sel === t ? "Сегодня" : sel === st(t, 1) ? "Завтра" : MX.WDL[MX.wd(sel)]) + ", " + sd.getDate() + " " + MX.MON[sd.getMonth()];
  return H.createElement(H.Fragment, null,
    H.createElement(MBHead, null),
    H.createElement(MBTitle, { t: MX.MONN[MX.d(sel).getMonth()], right: wk !== al(t) ? H.createElement("button", { className: "mb-chip", onClick: () => { setWk(al(t)); setSel(t); } }, "Сегодня") : null }),
    H.createElement(MBDays, { wk, sel, setSel, has: (d) => occ.some((o) => o.date === d && MX.state(o) !== "cancelled"), onWeek: move }),
    H.createElement("div", { className: "mb-lbl" }, dayName),
    H.createElement("div", { className: "mb-cards" }, list.length ? list.map((o) => H.createElement(MBCard, { key: o.groupKey, cls: MB_CL[MBkey(n, o)], label: o.time + "–" + zi(o.time, o.duration || 45), value: name(o), sub: MBlessonTitle(o) !== "Урок" ? MBlessonTitle(o) : MBmin(o), right: H.createElement(MBStat, { k: MBkey(n, o) }), onClick: () => open(o) }))
      : H.createElement("div", { className: "mb-dayno", style: { margin: 0 } }, "Уроков нет")),
    H.createElement("button", { className: "mb-big", onClick: () => setOne(true) }, "+ Разовый урок"),
    H.createElement("div", { style: { height: 110 } }),
    one ? c.jsx(gx, { onClose: () => setOne(false), initialDate: sel }) : null);
}
/* аватар: фото или значок человека в пастельном кружке (свой цвет у каждого ученика) */
const MB_AVC = ["lav", "mint", "sky", "peach", "pink", "yel"];
function MBAv({ photo, tone, size }) {
  return H.createElement("span", { className: "mb-av " + (tone || "lav"), style: size ? { width: size, height: size } : null }, photo ? H.createElement("img", { src: photo, alt: "" }) : H.createElement("span", { dangerouslySetInnerHTML: { __html: MB_PERSON } }));
}
const MB_PLUS = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>';
const MB_BACK = () => H.createElement("svg", { width: 20, height: 20, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" }, H.createElement("path", { d: "M15 5l-7 7 7 7" }));
function MBTChat({ open }) {
  const n = Kt();
  const [ret] = H.useState(() => { const q = MX_RET; MX_RET = null; return q; }); /* вернулись из проверки */
  const [sel, setSel] = H.useState(ret ? ret.id : null), [card, setCard] = H.useState(!!ret), [back, setBack] = H.useState(!!ret), [add, setAdd] = H.useState(false);
  H.useLayoutEffect(() => { if (!ret) return; const m = document.querySelector(".mxm-main"); if (m) m.scrollTop = ret.y; window.scrollTo(0, ret.wy); }, []);
  const tones = {}; n.activeStudents.slice().sort((a, b) => a.name.localeCompare(b.name)).forEach((s2, i) => { tones[s2.id] = MB_AVC[i % MB_AVC.length]; });
  if (sel && card) return H.createElement("div", { className: "mxm-card" }, H.createElement(MBHead, { onBack: () => { setCard(false); setBack(false); } }), H.createElement(MXStudent, { key: sel, id: sel, open, tab0: back ? "hw" : "lessons" }));
  if (sel) {
    const s2 = n.studentsById[sel];
    if (!s2) { setSel(null); return null; }
    return H.createElement(H.Fragment, null,
      H.createElement("div", { className: "mb-bh mb-chh" },
        H.createElement("button", { className: "mb-rb", "aria-label": "Назад", onClick: () => setSel(null) }, H.createElement(MB_BACK)),
        H.createElement("button", { className: "who", onClick: () => setCard(true) }, H.createElement(MBAv, { photo: s2.photo, tone: tones[sel], size: 44 }),
          H.createElement("span", { className: "nm" }, H.createElement("b", null, s2.name), H.createElement("small", null, "Карточка ученика ›")))),
      H.createElement("div", { className: "mxf-chattab mb-tchat" }, c.jsx(xx, { padX: "px-5", messages: (n.messages || []).filter((m) => m.studentId === sel), mine: "teacher", teacherId: n.uid, studentId: sel, emptyText: (s2.parentUids || []).length ? "Напишите первое сообщение" : "Ученик ещё не вошёл в приложение — сообщения он увидит после входа" })));
  }
  const msgs = n.messages || [];
  const last = {};
  msgs.forEach((m) => { if (!last[m.studentId] || (m.at || 0) > (last[m.studentId].at || 0)) last[m.studentId] = m; });
  const when = (at) => { if (!at) return ""; const d = new Date(at), now = new Date(); if (d.toDateString() === now.toDateString()) return String(d.getHours()).padStart(2, "0") + ":" + String(d.getMinutes()).padStart(2, "0"); const y = new Date(now); y.setDate(now.getDate() - 1); if (d.toDateString() === y.toDateString()) return "вчера"; return d.getDate() + " " + MX.MON[d.getMonth()].slice(0, 3); };
  const list = n.activeStudents.slice().sort((a, b) => ((last[b.id] || {}).at || 0) - ((last[a.id] || {}).at || 0) || a.name.localeCompare(b.name));
  return H.createElement(H.Fragment, null,
    H.createElement(MBHead, null),
    H.createElement(MBTitle, { t: "Чат", right: H.createElement("button", { className: "mb-rb", "aria-label": "Новый ученик", onClick: () => setAdd(true), dangerouslySetInnerHTML: { __html: MB_PLUS } }) }),
    list.length ? H.createElement("div", { className: "mb-list mb-chl" }, list.map((s2) => { const m = last[s2.id], u = (n.unreadBy[s2.id] || 0) + MXattOf(n, s2.id);
      return H.createElement("button", { key: s2.id, className: "mb-ln mb-chat" + (u ? " new" : ""), onClick: () => { setSel(s2.id); setCard(false); } },
        H.createElement(MBAv, { photo: s2.photo, tone: tones[s2.id] }),
        H.createElement("span", { className: "mb-n" }, H.createElement("span", { className: "r1" }, H.createElement("b", null, s2.name), H.createElement("small", null, m ? when(m.at) : "")),
          H.createElement("span", { className: "r2" }, H.createElement("small", null, m ? (m.from === "teacher" ? "Вы: " : "") + (m.deleted ? "Сообщение удалено" : m.text || "Фото") : "Нет сообщений"), u ? H.createElement("em", null, u) : null)));
    })) : H.createElement("div", { className: "mb-cards" }, H.createElement(MBCard, { cls: "lav", label: "Чат", value: "Учеников пока нет", sub: "Нажмите +, чтобы добавить", onClick: () => setAdd(true) })),
    H.createElement("div", { style: { height: 110 } }),
    add ? c.jsx(Cx, { onClose: () => setAdd(false), onCreated: (id) => setSel(id) }) : null);
}
function MBTIncome() {
  const n = Kt(), t = yt(), d0 = MX.d(t);
  const months = MXmonthList(n, d0);
  const [mi, setMi] = H.useState(months.length - 1), [pick, setPick] = H.useState(false);
  const iso = (x) => x.getFullYear() + "-" + String(x.getMonth() + 1).padStart(2, "0") + "-" + String(x.getDate()).padStart(2, "0");
  const E1 = (M) => { const ms = iso(M), me0 = iso(new Date(M.getFullYear(), M.getMonth() + 1, 0)), me = me0 < t ? me0 : t; return ms <= t ? n.earnings(ms, me) : { sum: 0, n: 0, waitSum: 0 }; };
  const M = months[mi], cm = mi === months.length - 1, E = E1(M);
  const F = cm ? n.earnings(t, iso(new Date(M.getFullYear(), M.getMonth() + 1, 0))) : null;
  const P = mi > 0 ? months[mi - 1] : null;
  const waitAll = cm ? n.earnings(MMpayFrom(n), t).waitSum : 0;
  if (MXMoney.hidden) return H.createElement(H.Fragment, null, H.createElement(MBHead, null), H.createElement(MBTitle, { t: "Доход" }), H.createElement("button", { className: "mb-big st", onClick: () => MXMoney.set(false) }, "Показать суммы"));
  return H.createElement(H.Fragment, null,
    H.createElement(MBHead, null),
    H.createElement(MBTitle, { t: "Доход", right: H.createElement("button", { className: "mb-chip", onClick: () => setPick(true) }, MX.MONN[M.getMonth()], M.getFullYear() !== d0.getFullYear() ? " " + M.getFullYear() : "", " ▾") }),
    pick ? H.createElement(MXMonthWheel, { list: months, value: mi, onPick: (i) => { setMi(i); setPick(false); }, onClose: () => setPick(false) }) : null,
    H.createElement("div", { className: "mb-hero mint" }, H.createElement("span", null, "Получено"), H.createElement("b", null, MX.rub(E.sum)), H.createElement("small", null, MBlw(E.n))),
    H.createElement("div", { className: "mb-cards" },
      cm ? H.createElement(MBCard, { cls: waitAll ? "peach" : "grey", label: "Ждёт оплаты", value: MX.rub(waitAll || 0), sub: waitAll ? "Отметьте оплату в уроке" : "Все уроки оплачены", icon: "pay" }) : H.createElement(MBCard, { cls: E.waitSum ? "peach" : "grey", label: "Не оплачено", value: MX.rub(E.waitSum || 0), icon: "pay" }),
      F ? H.createElement(MBCard, { cls: "lav", label: "Ещё до конца месяца", value: MX.rub(F.aheadSum || 0), sub: "По расписанию", icon: "cal" }) : null,
      P ? H.createElement(MBCard, { cls: "sky", label: MX.MONN[P.getMonth()], value: MX.rub(E1(P).sum), sub: "Прошлый месяц", onClick: () => setMi(mi - 1), icon: "book" }) : null),
    H.createElement("div", { style: { height: 110 } }));
}
/* ===== УЧЕНИК ===== */
/* одна стандартная карточка ученика: подпись, крупное значение, пояснение */
const MB_CIC = { hw: '<path d="M5.5 4.5h11a2 2 0 0 1 2 2v13h-11a2 2 0 0 1-2-2z"/><path d="M5.5 8h-1M5.5 12h-1M5.5 16h-1M10 9h5M10 12.5h5"/>', words: '<rect x="3.5" y="7" width="13" height="13" rx="2.5"/><path d="M7.5 7V6a2.5 2.5 0 0 1 2.5-2.5h8A2.5 2.5 0 0 1 20.5 6v8a2.5 2.5 0 0 1-2.5 2.5h-1.5"/><path d="M7 13.5h6"/>', pay: '<rect x="3" y="6" width="18" height="13" rx="3"/><path d="M3 10h18"/>', book: '<path d="M4 6c3-1.5 5.5-1.5 8 0v13c-2.5-1.5-5-1.5-8 0zM20 6c-3-1.5-5.5-1.5-8 0v13c2.5-1.5 5-1.5 8 0z"/>', ok: '<path d="M5 12.5l4.5 4.5L19 7.5"/>', cal: '<rect x="4" y="5.5" width="16" height="14" rx="3"/><path d="M4 10h16M8.5 3.5v4M15.5 3.5v4"/>', chat: '<path d="M5 6.5A2.5 2.5 0 0 1 7.5 4h9A2.5 2.5 0 0 1 19 6.5v7a2.5 2.5 0 0 1-2.5 2.5H11l-4 3.5V16h0A2 2 0 0 1 5 14z"/>', plus: '<path d="M12 6v12M6 12h12"/>' };
function MBCard({ cls, label, value, sub, onClick, right, icon, bar }) {
  return H.createElement(onClick ? "button" : "div", { className: "mb-card " + (cls || "") + (icon ? " wi" : ""), onClick },
    icon ? H.createElement("span", { className: "ic" }, H.createElement("svg", { viewBox: "0 0 24 24", dangerouslySetInnerHTML: { __html: MB_CIC[icon] } })) : null,
    H.createElement("span", { className: "tx" }, H.createElement("span", { className: "lb" }, label), H.createElement("b", null, value), sub ? H.createElement("small", null, sub) : null, bar != null ? H.createElement("span", { className: "mb-cbar" }, H.createElement("i", { style: { width: Math.round(bar * 100) + "%" } })) : null),
    right || (onClick ? H.createElement("span", { className: "ar" }, "›") : null));
}
function MBlessonTitle(o) { return String((o.items[0] && o.items[0].topic) || "Урок").replace("Повторение · Повторение", "Повторение"); }
/* ===== УЧЕНИК, вариант B: Главная · Учёба · Чат ===== */
const MBF_TABS = [["home", "Главная", "home"], ["materials", "Учёба", "book"], ["messages", "Чат", "chat"]];
function MBSwb(n) {
  const wbD = MXFwb(n), cur = MXWBcur(n);
  /* «Задано» — только то, что преподаватель задал (если задал одни слова, карточки тетради нет) */
  return cur && cur.hw && !(wbD.data || []).some((x) => x.key === cur.key && x.studentId === n.child.id) ? cur : null;
}
function MBSopenWB(n, nav, w) { nav.push({ render: () => H.createElement(MXWBLesson, { L: w.L, d: w.d, onBack: () => nav.pop(), onSubmit: (res) => MXWBsubmit(n, w.L, res) }) }); }
function MBSToday({ onAvatar }) {
  const n = bs(), nav = vn(), t = yt(), nm = sn($i()), d = MX.d(t);
  const [wk, setWk] = H.useState(al(t)), [sel, setSel] = H.useState(t);
  const live = (o) => ma(o) !== "moved" && MX.state(o) !== "cancelled";
  const next = sa(n.range(t, st(t, 60))).filter((o) => live(o) && (o.date > t || sn(o.time) + (o.duration || 45) > nm))[0];
  const tname = (n.settings.name || "").trim() || "Преподаватель";
  const first = String((n.child && n.child.name) || n.user.displayName || "").trim().split(/\s+/)[0];
  const waits = MXFwaits(n), sum = waits.reduce((a, l) => a + wE(n.child, l), 0);
  const wbNow = MBSwb(n), wAll = MXFwbAll(n);
  const wKey = n.child && n.child.wbHw && n.child.wbHw.words ? MXhwWKey(n.child.wbHw) : "", wHw = wKey && MXwWords(wKey).length ? n.child.wbHw : null;
  const wL = wHw ? MaoMat_READY[wKey] : null, wN = wHw ? MXwWords(wKey).length : 0, wK = wHw ? MXwKnown(wAll.data, n.child.id, wKey, (n.user && n.user.uid) || St()).size : 0;
  const cur = MBScur(n);
  MXwHard = MXhardList((n.child && n.child.hardW) || []);
  const hK = MXwHard.length ? MXwKnown(wAll.data, n.child.id, "hard", (n.user && n.user.uid) || St()) : new Set(), hLeft = MXwHard.filter((x) => !hK.has(x.h)).length;
  const hL = { key: "hard", num: 0, titleRu: "Сложные слова", words: MXwHard };
  H.useEffect(() => { if (!wKey) return; const id = setTimeout(() => MXwLoad(wKey), 600); return () => clearTimeout(id); }, [wKey]); /* звук слов — заранее */
  const occ = sa(n.range(wk, st(wk, 6))).filter(live);
  const dayL = occ.filter((o) => o.date === sel && !(next && o.groupKey === next.groupKey && o.date === next.date));
  const dayW = (x) => x === t ? "Сегодня" : x === st(t, 1) ? "Завтра" : MX.WDL[MX.wd(x)] + ", " + MX.dl(x);
  const nowLive = next && MX.state(next) === "live";
  const openL = (o) => nav.push({ render: () => H.createElement(MXFLesson, { o }) });
  const wbN = wbNow ? String(wbNow.key.split(":")[0]).replace(/\D+/g, "") : "";
  const study = [
    wbNow ? H.createElement(MBCard, { key: "hw", cls: "yel", label: "Тетрадь " + wbN + " · " + (wbNow.L.num ? "урок " + wbNow.L.num : "повторение"), value: wbNow.L.titleRu || "Выполнить задание", onClick: () => MBSopenWB(n, nav, wbNow), icon: "hw", right: H.createElement("span", { className: "mb-pill" }, "Задано") }) : null,
    wL ? H.createElement(MBCard, { key: "w", cls: "mint", label: "Слова · " + (wL.num ? "урок " + wL.num : "повторение"), value: "Выучено " + wK + " из " + wN, bar: wN ? wK / wN : 0, onClick: () => nav.push({ render: () => H.createElement(MXWordsPage, { n, L: wL, onBack: () => nav.pop() }) }), icon: "words", right: H.createElement("span", { className: "mb-pill" }, wK >= wN ? "Готово" : "Задано") }) : null,
    hLeft ? H.createElement(MBCard, { key: "hard", cls: "pink", label: "Сложные слова", value: "Выучено " + (MXwHard.length - hLeft) + " из " + MXwHard.length, bar: (MXwHard.length - hLeft) / MXwHard.length, onClick: () => nav.push({ render: () => H.createElement(MXWordsPage, { n, L: hL, onBack: () => nav.pop() }) }), icon: "words", right: H.createElement("span", { className: "mb-pill" }, "Задано") }) : null,
    cur ? H.createElement(MBCard, { key: "tb", cls: "sky", label: "Учебник " + cur.num + " · " + (cur.L.label === "Повторение" ? "повторение" : cur.L.label.toLowerCase()), value: cur.L.ru || cur.L.label, onClick: () => cur.R ? MaoMat_openLesson(nav, cur.R, !0) : nav.setTab("materials"), icon: "book", right: H.createElement("span", { className: "mb-pill" }, "Сейчас") }) : null].filter(Boolean);
  return H.createElement(H.Fragment, null,
    H.createElement(MBHead, null),
    H.createElement(MBTitle, { t: first ? "Привет, " + first + "!" : "Главная", sub: MX.WDL[MX.wd(t)] + ", " + d.getDate() + " " + MX.MON[d.getMonth()], right: H.createElement("button", { className: "mb-rb", "aria-label": "Профиль", onClick: onAvatar }, n.child && n.child.photo ? H.createElement("img", { src: n.child.photo, alt: "" }) : H.createElement("span", { dangerouslySetInnerHTML: { __html: MB_PERSON } })) }),
    H.createElement(RCPhome, { n }),
    next ? H.createElement("button", { className: "mb-hero2", onClick: () => openL(next) },
        H.createElement("span", { className: "lb" }, nowLive ? "Урок идёт сейчас" : next.date === t ? "Сегодня урок" : "Следующий урок · " + dayW(next.date).toLowerCase()),
        H.createElement("b", null, next.time),
        H.createElement("span", { className: "s" }, [tname, MBmin(next)].join(" · ")),
        next.meetUrl ? H.createElement("a", { className: "mb-bk", href: Rl(next.meetUrl), target: "_blank", rel: "noopener", onClick: (e) => e.stopPropagation() }, "Присоединиться") : null)
      : H.createElement("div", { className: "mb-hero2 none" }, H.createElement("span", { className: "lb" }, "Уроков пока нет"), H.createElement("b", { className: "sm" }, "Отдыхаем"), H.createElement("span", { className: "s" }, "Преподаватель добавит урок в расписание")),
    study.length ? H.createElement("div", { className: "mb-lbl" }, "Учёба") : null,
    study.length ? H.createElement("div", { className: "mb-cards" }, study) : null,
    sum ? H.createElement("div", { className: "mb-lbl" }, "Оплата") : null,
    sum ? H.createElement("div", { className: "mb-cards" }, H.createElement(MBCard, { cls: "peach", label: "К оплате · " + MBlw(waits.length), value: MX.rub(sum), onClick: () => nav.push({ render: () => H.createElement(MBSPay, { onBack: () => nav.pop() }) }), icon: "pay", right: H.createElement("span", { className: "mb-pill" }, "Оплатить") })) : null,
    H.createElement("div", { style: { height: 110 } }));
}
/* текущий урок учебника ученика (для «Продолжить» на главной) */
function MBScur(n) {
  const tb = ["mm_hy6", "mm_hy5", "mm_hy4", "mm_hy3", "mm_hy2", "mm_hy1"].find((id) => (n.child.books || []).includes(id) && MaoMat_tb(id) && MXcurLesson(n, id));
  if (!tb) return null;
  const cn = MXcurLesson(n, tb), L = MaoMat_lessonName(MaoMat_tb(tb), cn);
  return L ? { tb, num: String(MaoMat_label(MaoMat_tb(tb))).replace(/\D+/g, ""), L, R: MaoMat_READY[tb + ":" + cn] } : null;
}
function MBSSchedule() {
  const n = bs(), nav = vn(), t = yt();
  const [wk, setWk] = H.useState(al(t)), [sel, setSel] = H.useState(t);
  const occ = sa(n.range(wk, st(wk, 6))).filter((o) => ma(o) !== "moved");
  const list = occ.filter((o) => o.date === sel);
  const move = (k) => { const w = st(wk, 7 * k); setWk(w); setSel(w <= t && t <= st(w, 6) ? t : w); };
  const key = (o) => { const s = MX.state(o), l = o.items[0] || {}; if (s === "done" || s === "unmarked") return MMpayWait(l, n.child, { settings: n.settings || {} }) ? "wait" : "done"; return s === "missed" || s === "cancelled" || s === "live" ? s : "planned"; };
  const CL = { done: "mint", wait: "peach", missed: "peach", cancelled: "grey", live: "sky", planned: "lav" };
  const nextAfter = sa(n.range(st(sel, 1), st(sel, 60))).filter((o) => ma(o) !== "moved" && MX.state(o) !== "cancelled")[0];
  const sd = MX.d(sel), dayName = (sel === t ? "Сегодня" : sel === st(t, 1) ? "Завтра" : MX.WDL[MX.wd(sel)]) + ", " + sd.getDate() + " " + MX.MON[sd.getMonth()];
  const card = (o, i) => H.createElement(MBCard, { key: o.groupKey + i, cls: CL[key(o)], label: o.time + "–" + zi(o.time, o.duration || 45), value: MBlessonTitle(o), sub: MBmin(o), right: H.createElement(MBStat, { k: key(o) }), onClick: () => nav.push({ render: () => H.createElement(MXFLesson, { o }) }) });
  const other = occ.filter((o) => o.date !== sel && MX.state(o) !== "cancelled");
  const wkCard = (o, i) => H.createElement(MBCard, { key: "w" + o.groupKey + i, cls: CL[key(o)], label: (o.date === t ? "Сегодня" : o.date === st(t, 1) ? "Завтра" : MX.WDL[MX.wd(o.date)] + ", " + MX.dl(o.date)) + " · " + o.time, value: MBlessonTitle(o), sub: MBmin(o), right: H.createElement(MBStat, { k: key(o) }), onClick: () => setSel(o.date) });
  return H.createElement(H.Fragment, null,
    H.createElement(MBHead, null),
    H.createElement(MBTitle, { t: MX.MONN[MX.d(sel).getMonth()], right: wk !== al(t) ? H.createElement("button", { className: "mb-chip", onClick: () => { setWk(al(t)); setSel(t); } }, "Сегодня") : null }),
    H.createElement(MBDays, { wk, sel, setSel, has: (d) => occ.some((o) => o.date === d && MX.state(o) !== "cancelled"), onWeek: move }),
    H.createElement("div", { className: "mb-lbl" }, dayName),
    H.createElement("div", { className: "mb-cards" },
      list.length ? list.map(card) : H.createElement("div", { className: "mb-card grey mb-none" }, H.createElement("span", { className: "tx" }, H.createElement("b", null, "Уроков нет"), H.createElement("small", null, "В этот день занятий нет"))),
      !list.length && nextAfter && !other.some((o) => o.date > sel) ? H.createElement(MBCard, { cls: "lav", label: "Ближайший урок", value: (nextAfter.date === t ? "Сегодня" : nextAfter.date === st(t, 1) ? "Завтра" : MX.WDL[MX.wd(nextAfter.date)] + ", " + MX.dl(nextAfter.date)) + " в " + nextAfter.time, sub: MBlessonTitle(nextAfter) + " · " + MBmin(nextAfter), onClick: () => { const w = al(nextAfter.date); setWk(w); setSel(nextAfter.date); } }) : null),
    other.length ? H.createElement("div", { className: "mb-lbl" }, "Ещё на этой неделе") : null,
    other.length ? H.createElement("div", { className: "mb-cards" }, other.map(wkCard)) : null,
    H.createElement("div", { style: { height: 110 } }));
}
function MBSPay({ onBack }) {
  const n = bs();
  const cl = window.__mmDemoClaims ? { data: window.__mmDemoClaims } : Mr(rs("payClaims", "uid", "==", n.user.uid), [n.user.uid]);
  const [busy, setBusy] = H.useState(false);
  const mine = (cl.data || []).filter((c2) => c2.studentId === n.child.id).sort((a, b) => (b.at || 0) - (a.at || 0));
  const pend = mine.filter((c2) => c2.status === "pending");
  const waits = MXFwaits(n);
  const sum = waits.reduce((a, l) => a + wE(n.child, l), 0);
  const pendSum = pend.reduce((a, c2) => a + (c2.amount || 0), 0);
  const S = n.settings || {}, has = !!(S.payPhone || "").trim();
  const copy = async (v) => { try { await navigator.clipboard.writeText(v); tt("Скопировано"); } catch (e) { tt(v); } };
  const send = async () => { setBusy(true); try { await MMclaimCreate({ teacherId: n.child.teacherId, studentId: n.child.id, amount: sum, lessons: waits }); tt("Отправили преподавателю"); } catch (e) { tt("Не получилось отправить. Попробуйте ещё раз"); } setBusy(false); };
  const ST = { pending: ["Проверяется", "#C07A2C"], confirmed: ["Оплачено", "#3E9A6B"], rejected: ["Не найдено", "#C9566D"] };
  const fmtAt = (c2) => { const d = new Date(c2.at || 0); return d.getDate() + " " + MX.MON[d.getMonth()]; };
  return H.createElement(H.Fragment, null,
    onBack ? H.createElement("div", { className: "mb-bh" }, H.createElement("button", { className: "mb-rb", "aria-label": "Назад", onClick: onBack }, H.createElement("svg", { width: 20, height: 20, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" }, H.createElement("path", { d: "M15 5l-7 7 7 7" }))), H.createElement("h1", null, "Оплата"))
      : [H.createElement(MBHead, { key: "h" }), H.createElement(MBTitle, { key: "t", t: "Оплата" })],
    sum ? H.createElement("div", { className: "mb-hero peach" }, H.createElement("span", null, "К оплате"), H.createElement("b", null, MX.rub(sum)), H.createElement("small", null, MBlw(waits.length)),
      null)
      : H.createElement("div", { className: "mb-hero mint" }, H.createElement("span", null, "Оплата"), H.createElement("b", { className: "sm" }, "Всё оплачено")),
    has ? H.createElement("div", { className: "mb-list mb-gap" },
      H.createElement(MBKV, { k: "Перевод по номеру", v: S.payPhone, onClick: () => copy(S.payPhone.replace(/[^\d+]/g, "")) }),
      S.payName ? H.createElement(MBKV, { k: "Получатель", v: MMbankName(S.payName) }) : null,
      S.payBank ? H.createElement(MBKV, { k: "Банк", v: S.payBank }) : null) : null);
}

/* профиль и настройки на телефоне: одинаковые у ученика и преподавателя — карточка, разделы цветными карточками, выход */
function MBtz() {
  let z = "", off = "";
  try { z = Intl.DateTimeFormat().resolvedOptions().timeZone || ""; off = new Intl.DateTimeFormat("ru-RU", { timeZone: z, timeZoneName: "shortOffset" }).formatToParts(new Date()).find((p) => p.type === "timeZoneName").value; } catch (e) {}
  return (z.split("/").pop() || "").replace(/_/g, " ") + (off ? " · " + off : "");
}
function MBProfileBody({ onBack, who, email, avatar, children }) {
  return H.createElement(H.Fragment, null,
    H.createElement("div", { className: "mb-bh" }, H.createElement("button", { className: "mb-rb", "aria-label": "Назад", onClick: onBack }, H.createElement(MB_BACK)), H.createElement("h1", null, "Профиль")),
    H.createElement("div", { className: "mb-me" }, H.createElement("span", { className: "avp" }, avatar),
      H.createElement("span", { style: { minWidth: 0 } }, H.createElement("b", null, who), H.createElement("small", null, email), H.createElement("em", null, "Нажмите на фото, чтобы сменить"))),
    children,
    H.createElement("div", { className: "mb-lbl" }, "Аккаунт"),
    H.createElement("div", { className: "mb-cards" },
      H.createElement(MBCard, { cls: "mint", label: "Часовой пояс", value: MBtz(), sub: "Время уроков показано по нему", icon: "cal" }),
      H.createElement("button", { className: "mb-card mb-outc", onClick: () => Jp(wr) }, H.createElement("span", { className: "tx" }, H.createElement("b", null, "Выйти из аккаунта")))),
    H.createElement("div", { style: { height: 110 } }));
}
function MBSProfile({ onBack }) {
  const n = bs(), who = (n.child && n.child.name) || n.user.displayName || n.user.email, tn = (n.settings.name || "").trim();
  return Dc.createPortal(H.createElement("div", { className: "mb-layer mmx mxm" },
    H.createElement(MBProfileBody, { onBack, who, email: n.user.email,
      avatar: c.jsx(rx, { label: who, src: n.child && n.child.photo, size: 56, onPick: (m) => yD(n.child.id, m), onRemove: () => yD(n.child.id, null) }) },
      n.kids.length > 1 ? H.createElement(H.Fragment, null, H.createElement("div", { className: "mb-lbl" }, "Кабинеты"), H.createElement("div", { className: "mb-cards" }, n.kids.map((k, i) => H.createElement(MBCard, { key: k.id, cls: MB_AVC[(i + 1) % MB_AVC.length], label: k.id === n.child.id ? "Открыт сейчас" : "Кабинет", value: k.name, onClick: k.id === n.child.id ? null : () => { n.setChildId(k.id); onBack(); } })))) : null)), Ac());
}
function MBTProfile() {
  const n = Kt(), nav = vn(), who = (n.settings.name || n.user.displayName || "").trim() || n.user.email;
  const TD = sx(["teachers", n.user.uid], [n.user.uid]), owner = !!(TD.data && !TD.data.invite);
  const [name, setName] = H.useState(n.settings.name || n.user.displayName || ""), [inv, setInv] = H.useState(false);
  const dirty = name.trim() && name.trim() !== (n.settings.name || n.user.displayName || "").trim();
  const save = async () => { try { await $h({ name: name.trim() }); tt("Сохранено"); } catch (e) { tt("Не получилось сохранить"); } };
  return H.createElement(MBProfileBody, { onBack: () => nav.setTab("today"), who, email: n.user.email,
    avatar: c.jsx(rx, { label: who, src: n.settings.photo, size: 56, onPick: (m) => $h({ photo: m }), onRemove: () => $h({ photo: null }) }) },
    H.createElement("div", { className: "mb-lbl" }, "Для учеников"),
    H.createElement("div", { className: "mb-cards" },
      H.createElement("label", { className: "mb-card lav mb-inp" }, H.createElement("span", { className: "tx" }, H.createElement("span", { className: "lb" }, "Имя в чате и расписании ученика"), H.createElement("input", { value: name, onChange: (e) => setName(e.target.value.slice(0, 60)), placeholder: "Как к вам обращаться" })),
        dirty ? H.createElement("button", { className: "mb-go", onClick: (e) => { e.preventDefault(); save(); } }, "Сохранить") : null)),
    owner ? H.createElement("div", { className: "mb-lbl" }, "Коллеги") : null,
    owner ? H.createElement("div", { className: "mb-cards" }, H.createElement(MBCard, { cls: "sky", label: "Новый преподаватель", value: "Пригласить коллегу", sub: "Ссылка на собственный кабинет", icon: "plus", onClick: () => setInv(true) })) : null,
    inv ? c.jsx(MM_TeacherInvite, { onClose: () => setInv(false) }) : null);
}
