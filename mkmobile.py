"""Сборка мобильного Maomao Class (dr1mjee/mobile) из кабинета (dr1mjee/class).
Запуск: python3 mkmobile.py /путь/class /путь/mobile
Мобильная версия = тот же код и данные, что кабинет, но всегда телефонный вид,
стиль приложения Маомао (фон «Туман», белые карточки), у преподавателя без VooV,
вкладка «Чат» вместо «Ученики». Аудио берётся с class.maomao-school.com."""
import sys, os, shutil, time
CL, MO = sys.argv[1], sys.argv[2]
s = open(os.path.join(CL, 'index.html'), encoding='utf-8').read()
def rep(a, b, n=1):
    global s
    assert s.count(a) == n, (s.count(a), a[:90]); s = s.replace(a, b)
# аудио — с сайта кабинета (118 МБ не дублируем)
s = s.replace('"audio/', '"https://class.maomao-school.com/audio/')
# всегда телефонный вид
rep('function MXuseMob() {\n  const q = "(max-width: 1023px)";', 'function MXuseMob() {\n  return true;\n  const q = "(max-width: 1023px)";')
# преподавателю кнопка VooV не нужна
rep(', next.meetUrl ? H.createElement("a", { className: "mxm-bk", href: next.meetUrl, target: "_blank", rel: "noopener" }, "Войти в урок") : null)', ')')
# вкладка «Чат»
rep('["students", "Ученики", "students", (n.unread || 0) + MXattAll(n)]', '["students", "Чат", "chat", (n.unread || 0) + MXattAll(n)]')
# на телефоне не уводить на мобильный сайт (редирект живёт только в кабинете)
s = s.replace('<script id="mm-mobile-redirect">', '<script id="mm-mobile-redirect" type="text/plain">')
here = os.path.dirname(os.path.abspath(__file__))
css = open(os.path.join(here, 'mob.css'), encoding='utf-8').read()
js = open(os.path.join(here, 'mob_screens.js'), encoding='utf-8').read()
rep('function MXApp() {', js + '\nfunction MXApp() {')
rep('else if (tab === "today") mview = H.createElement(MXMToday, { open: setOcc });', 'else if (tab === "today") mview = H.createElement(MBTToday, { open: setOcc });')
rep('else if (tab === "schedule") mview = H.createElement(MXMSchedule, { open: setOcc });', 'else if (tab === "schedule") mview = H.createElement(MBTSchedule, { open: setOcc });')
rep('else if (tab === "students") mview = H.createElement(MXMStudents, { open: setOcc });', 'else if (tab === "students") mview = H.createElement(MBTChat, { open: setOcc });')
rep('else if (tab === "income") mview = H.createElement(MXMIncome, null);', 'else if (tab === "income") mview = H.createElement(MBTIncome, null);')
rep('else if (tab === "schedule") view = H.createElement(MXFSchedule, null);', 'else if (tab === "schedule") view = H.createElement(MBSSchedule, null);')
rep('else if (tab === "pay") view = H.createElement(MXFPay, null);', 'else if (tab === "pay") view = H.createElement(MBSPay, null);')
rep('else view = H.createElement(MXFHome, { onAvatar: () => setProf(true), openChat });', 'else view = H.createElement(MBSToday, { onAvatar: () => setProf(true), openChat });')
# ученик (вариант B): Главная · Учёба · Чат
rep('else if (tab === "materials") view = H.createElement(MXShelf, { student: true });', 'else if (tab === "materials") view = H.createElement(MXShelf, { student: true });')
# «Учёба» у ученика — та же полка, что у преподавателя (все книги, невыданные недоступны)
rep('H.createElement("div", { className: "lhead" }, H.createElement("h1", null, "Материалы")),\n    true', 'H.createElement("div", { className: "lhead" }, H.createElement("h1", null, isS ? "Учёба" : "Материалы")),\n    true')
# карточка ученика открывается из переписки — вкладка «Чат» в ней не нужна
rep('const MX_STABS = [["lessons", "\\u0423\\u0440\\u043E\\u043A\\u0438"], ["chat", "\\u0427\\u0430\\u0442"], ', 'const MX_STABS = [["lessons", "\\u0423\\u0440\\u043E\\u043A\\u0438"], ')
# настройки преподавателя на телефоне — простой профиль, как у ученика
rep('else if (tab === "settings" || tab === "homework") mview =', 'else if (tab === "settings") mview = H.createElement(MBTProfile, null);\n    else if (tab === "homework") mview =')
rep('!top ? H.createElement(MXMTabs, { tab, onTab: (id) => nav.setTab(id), items: MXF_TABS.map(([id, l, ic]) => [id, l, ic, badges[id] || 0]) }) : null,', '!top ? H.createElement(MXMTabs, { tab: MBF_TABS.some((x) => x[0] === tab) ? tab : "home", onTab: (id) => nav.setTab(id), items: MBF_TABS.map(([id, l, ic]) => [id, l, ic, badges[id] || 0]) }) : null,')
rep('  const openChat = () => nav.setTab("messages");', '  const openChat = () => nav.setTab("messages");\n  window.__mbNav = nav;')
rep('</head>', css + '</head>')
# в шапке книги — коротко: Textbook 1 / Workbook 1
rep('H.createElement("h1", null, MXname("b", tb))', 'H.createElement("h1", null, MXname("b", tb).replace("Maomao Chinese Textbook ", "Учебник "))')
rep('H.createElement("h1", null, MXname("w", tb))', 'H.createElement("h1", null, MXname("w", tb).replace("Maomao Chinese Workbook ", "Тетрадь "))')
# профиль ученика — свой экран
rep('prof ? c.jsx(p4, { onClose: () => setProf(false) }) : null);', 'prof ? H.createElement(MBSProfile, { onBack: () => setProf(false) }) : null);')
# верх телефона и фон загрузки — «Туман»
s = s.replace('"#D4E1E3"', '"#FFFFFF"').replace(':"#DDDDDD"', ':"#FFFFFF"')
s = s.replace('<meta name="theme-color" content="#DDDDDD" />', '<meta name="theme-color" content="#FFFFFF" />')
s = s.replace('html body .mxboot{background:linear-gradient(180deg,#D4E1E3 0%,#E3EBED 38%,#F1F3F5 100%)!important}', 'html body .mxboot{background:#FFFFFF!important}')
# превью ссылки — своё для мобильной версии
s = s.replace('<meta property="og:url" content="https://class.maomao-school.com/">', '<meta property="og:url" content="https://mobile.maomao-school.com/">')
s = s.replace('https://class.maomao-school.com/og.png', 'https://mobile.maomao-school.com/og.png')
s = s.replace('<meta property="og:description" content="Личный кабинет: расписание, уроки и оплата">', '<meta property="og:description" content="Приложение для телефона: расписание, уроки и оплата">')
os.makedirs(MO, exist_ok=True)
open(os.path.join(MO, 'index.html'), 'w', encoding='utf-8').write(s)
for f in ['favicon.svg','favicon-32.png','favicon-48.png','favicon-96.png','icon-192.png','icon-512.png','apple-touch-icon.png','logo.svg','logo-dark.svg','kaiti.woff2','.nojekyll']:
    shutil.copy(os.path.join(CL, f), os.path.join(MO, f))
shutil.copy(os.path.join(here, 'og-mobile.png'), os.path.join(MO, 'og.png'))
shutil.copytree(os.path.join(CL, 'covers'), os.path.join(MO, 'covers'), dirs_exist_ok=True)
open(os.path.join(MO, 'version.txt'), 'w').write(str(int(time.time())))
print('ok', len(s))
