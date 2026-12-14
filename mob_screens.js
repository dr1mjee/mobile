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
  const [sel, setSel] = H.useState(null), [card, setCard] = H.useState(false), [add, setAdd] = H.useState(false);
  const tones = {}; n.activeStudents.slice().sort((a, b) => a.name.localeCompare(b.name)).forEach((s2, i) => { tones[s2.id] = MB_AVC[i % MB_AVC.length]; });
  if (sel && card) return H.createElement("div", { className: "mxm-card" }, H.createElement(MBHead, { onBack: () => setCard(false) }), H.createElement(MXStudent, { key: sel, id: sel, open, tab0: "lessons" }));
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
          H.createElement("span", { className: "r2" }, H.createElement("small", null, m ? (m.from === "teacher" ? "Вы: " : "") + (m.text || "Фото") : "Нет сообщений"), u ? H.createElement("em", null, u) : null)));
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
  return cur && !(wbD.data || []).some((x) => x.key === cur.key && x.studentId === n.child.id) ? cur : null;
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
  const occ = sa(n.range(wk, st(wk, 6))).filter(live);
  const dayL = occ.filter((o) => o.date === sel && !(next && o.groupKey === next.groupKey && o.date === next.date));
  const dayW = (x) => x === t ? "Сегодня" : x === st(t, 1) ? "Завтра" : MX.WDL[MX.wd(x)] + ", " + MX.dl(x);
  const nowLive = next && MX.state(next) === "live";
  const openL = (o) => nav.push({ render: () => H.createElement(MXFLesson, { o }) });
  const wbN = wbNow ? String(wbNow.key.split(":")[0]).replace(/\D+/g, "") : "";
  const study = [
    wbNow ? H.createElement(MBCard, { key: "hw", cls: "yel", label: "Тетрадь " + wbN + " · " + (wbNow.L.num ? "урок " + wbNow.L.num : "повторение"), value: wbNow.L.titleRu || "Выполнить задание", onClick: () => MBSopenWB(n, nav, wbNow), icon: "hw", right: H.createElement("span", { className: "mb-pill" }, "Задано") }) : null,
    wL ? H.createElement(MBCard, { key: "w", cls: "mint", label: "Слова · " + (wL.num ? "урок " + wL.num : "повторение"), value: "Выучено " + wK + " из " + wN, bar: wN ? wK / wN : 0, onClick: () => nav.push({ render: () => H.createElement(MXWordsPage, { n, L: wL, onBack: () => nav.pop() }) }), icon: "words", right: H.createElement("span", { className: "mb-pill" }, wK >= wN ? "Готово" : "Задано") }) : null,
    cur ? H.createElement(MBCard, { key: "tb", cls: "sky", label: "Учебник " + cur.num + " · " + (cur.L.label === "Повторение" ? "повторение" : cur.L.label.toLowerCase()), value: cur.L.ru || cur.L.label, onClick: () => cur.R ? MaoMat_openLesson(nav, cur.R, !0) : nav.setTab("materials"), icon: "book", right: H.createElement("span", { className: "mb-pill" }, "Сейчас") }) : null].filter(Boolean);
  return H.createElement(H.Fragment, null,
    H.createElement(MBHead, null),
    H.createElement(MBTitle, { t: first ? "Привет, " + first + "!" : "Главная", sub: MX.WDL[MX.wd(t)] + ", " + d.getDate() + " " + MX.MON[d.getMonth()], right: H.createElement("button", { className: "mb-rb", "aria-label": "Профиль", onClick: onAvatar }, n.child && n.child.photo ? H.createElement("img", { src: n.child.photo, alt: "" }) : H.createElement("span", { dangerouslySetInnerHTML: { __html: MB_PERSON } })) }),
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
    H.createElement("div", { className: "mb-lbl" }, "Неделя"),
    H.createElement(MBDays, { wk, sel, setSel, has: (x) => occ.some((o) => o.date === x), onWeek: (k) => { const w = st(wk, 7 * k); setWk(w); setSel(w <= t && t <= st(w, 6) ? t : w); } }),
    dayL.length ? H.createElement("div", { className: "mb-cards" }, dayL.map((o, i) => H.createElement(MBCard, { key: o.groupKey + i, cls: MB_CL[MBkey({ settings: n.settings, studentsById: { [n.child.id]: n.child } }, o)] || "lav", label: dayW(o.date), value: o.time + "–" + zi(o.time, o.duration || 45), sub: MBlessonTitle(o) !== "Урок" ? MBlessonTitle(o) : MBmin(o), onClick: () => openL(o) })))
      : next && next.date === sel ? null : H.createElement("div", { className: "mb-dayno" }, dayW(sel) + " — уроков нет"),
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
  const pendKeys = new Set(pend.flatMap((c2) => c2.keys || []));
  const waits = MXFwaits(n).filter((l) => !pendKeys.has(l.groupKey));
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
    pend.length ? H.createElement("div", { className: "mb-hero sky" }, H.createElement("span", null, "Ждём подтверждения"), H.createElement("b", null, MX.rub(pendSum)), H.createElement("small", null, "Преподаватель проверит перевод и отметит уроки оплаченными")) : null,
    sum ? H.createElement("div", { className: "mb-hero peach", style: pend.length ? { marginTop: 12 } : null }, H.createElement("span", null, "К оплате"), H.createElement("b", null, MX.rub(sum)), H.createElement("small", null, MBlw(waits.length)),
      has ? H.createElement("button", { className: "mb-bk", disabled: busy, onClick: send }, busy ? "Отправляем…" : "Я оплатил(а)") : null)
      : !pend.length ? H.createElement("div", { className: "mb-hero mint" }, H.createElement("span", null, "Оплата"), H.createElement("b", { className: "sm" }, "Всё оплачено")) : null,
    has ? H.createElement("div", { className: "mb-list mb-gap" },
      H.createElement(MBKV, { k: "Перевод по номеру", v: S.payPhone, onClick: () => copy(S.payPhone.replace(/[^\d+]/g, "")) }),
      S.payName ? H.createElement(MBKV, { k: "Получатель", v: MMbankName(S.payName) }) : null,
      S.payBank ? H.createElement(MBKV, { k: "Банк", v: S.payBank }) : null) : null,
    mine.length ? H.createElement("div", { className: "mb-lbl" }, "История") : null,
    mine.length ? H.createElement("div", { className: "mb-list" }, mine.slice(0, 12).map((c2) => H.createElement(MBRow, { key: c2.id || c2.at, name: MX.rub(c2.amount || 0), sub: fmtAt(c2), right: H.createElement("span", { className: "mb-st", style: { color: (ST[c2.status] || ST.pending)[1] } }, H.createElement("i", { style: { background: (ST[c2.status] || ST.pending)[1] } }), (ST[c2.status] || ST.pending)[0]) }))) : null);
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
