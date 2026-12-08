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
rep('H.createElement("h1", null, arch ? "Архив" : "Ученики")', 'H.createElement("h1", null, arch ? "Архив" : "Чат")')
# на телефоне не уводить на мобильный сайт (редирект живёт только в кабинете)
s = s.replace('<script id="mm-mobile-redirect">', '<script id="mm-mobile-redirect" type="text/plain">')
css = '''<style id="mob-css">
/* Мобильный Maomao Class: стиль приложения Маомао — фон «Туман», белые карточки */
html,body{background:#F2F2F2!important}
html:not(.zz):not(.zq):not(.zy) body .mmx.mxm{background:#F2F2F2!important}\nhtml:not(.zz):not(.zq):not(.zy) body,html:not(.zz):not(.zq):not(.zy) body .mm-fog,html:not(.zz):not(.zq):not(.zy) body .fixed.inset-0:has(> .mm-fog),html:not(.zz):not(.zq):not(.zy) body #root{background:#F2F2F2!important}\nhtml:not(.zz):not(.zq):not(.zy) body .mxm .matbg{background:transparent!important}\nhtml:not(.zz):not(.zq):not(.zy) body .app-shell:not(:has(.mmx)),html:not(.zz):not(.zq):not(.zy) body .mm-stage{background:#F2F2F2!important;background-image:none!important}
html:not(.zz):not(.zq):not(.zy) body .mxm .mxm-tab{background:#FFFFFF!important;box-shadow:0 8px 28px -12px rgba(26,26,26,.28)!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important}
@media (min-width:600px){html:not(.zz) body .mmx.mxm{max-width:480px;margin:0 auto;left:0;right:0;box-shadow:0 0 0 1px rgba(26,26,26,.06)}}
</style>
'''
rep('</head>', css + '</head>')
# верх телефона и фон загрузки — «Туман»
s = s.replace('"#D4E1E3"', '"#F2F2F2"').replace('?"#D4E1E3":"#DDDDDD"', '?"#F2F2F2":"#F2F2F2"').replace(':"#DDDDDD"', ':"#F2F2F2"')
s = s.replace('<meta name="theme-color" content="#DDDDDD" />', '<meta name="theme-color" content="#F2F2F2" />')
s = s.replace('html body .mxboot{background:linear-gradient(180deg,#D4E1E3 0%,#E3EBED 38%,#F1F3F5 100%)!important}', 'html body .mxboot{background:#F2F2F2!important}')
os.makedirs(MO, exist_ok=True)
open(os.path.join(MO, 'index.html'), 'w', encoding='utf-8').write(s)
for f in ['favicon.svg','favicon-32.png','favicon-48.png','favicon-96.png','icon-192.png','icon-512.png','apple-touch-icon.png','logo.svg','logo-dark.svg','kaiti.woff2','og.png','.nojekyll']:
    shutil.copy(os.path.join(CL, f), os.path.join(MO, f))
shutil.copytree(os.path.join(CL, 'covers'), os.path.join(MO, 'covers'), dirs_exist_ok=True)
open(os.path.join(MO, 'version.txt'), 'w').write(str(int(time.time())))
print('ok', len(s))
