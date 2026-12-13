"""Мобильный Maomao Class.

Телефонные экраны (mob_screens.js) и их стили (mob.css) живут здесь, но вшиты и в сам кабинет
(dr1mjee/class): у кабинета на телефоне и в узком окне вид 1 в 1 как у mobile.maomao-school.com.

  python3 mkmobile.py sync  /путь/class                 — вшить свежие mob_screens.js и mob.css в кабинет
  python3 mkmobile.py build /путь/class /путь/mobile    — собрать мобильную версию из кабинета

Порядок после правок экранов: sync → проверить → build → запушить оба репозитория.
В кабинете стили обёрнуты в @media (max-width:1023px) (там же, где MXuseMob), в мобильной версии — без обёртки."""
import sys, os, re, shutil, time
here = os.path.dirname(os.path.abspath(__file__))
JS_A, JS_B = '/*MB-SCREENS:BEGIN*/', '/*MB-SCREENS:END*/'
CSS_A, CSS_B = '<!--MB-CSS:BEGIN-->', '<!--MB-CSS:END-->'

def read(p): return open(p, encoding='utf-8').read()

def put_between(s, a, b, body, anchor_before):
    if a in s:
        i, j = s.index(a), s.index(b) + len(b)
        return s[:i] + a + body + b + s[j:]
    assert s.count(anchor_before) == 1, anchor_before
    return s.replace(anchor_before, a + body + b + anchor_before)

def css_wrapped(css):
    return re.sub(r'(<style[^>]*>)(.*?)(</style>)', lambda m: m.group(1) + '@media (max-width:1023px){' + m.group(2) + '}' + m.group(3), css, flags=re.S)

def sync(CL):
    p = os.path.join(CL, 'index.html'); s = read(p)
    s = put_between(s, JS_A, JS_B, '\n' + read(os.path.join(here, 'mob_screens.js')) + '\n', 'function MXApp() {')
    s = put_between(s, CSS_A, CSS_B, '\n' + css_wrapped(read(os.path.join(here, 'mob.css'))) + '\n', '</head>')
    open(p, 'w', encoding='utf-8').write(s); print('sync ok')

def build(CL, MO):
    s = read(os.path.join(CL, 'index.html'))
    def rep(a, b, n=1):
        nonlocal s
        assert s.count(a) == n, (s.count(a), a[:90]); s = s.replace(a, b)
    # стили без обёртки: мобильная версия всегда телефонная (и в колонке 480 px на ПК)
    i, j = s.index(CSS_A), s.index(CSS_B)
    s = s[:i + len(CSS_A)] + '\n' + read(os.path.join(here, 'mob.css')) + '\n' + s[j:]
    s = s.replace('"audio/', '"https://class.maomao-school.com/audio/')
    rep('function MXuseMob() {\n  const q = "(max-width: 1023px)";', 'function MXuseMob() {\n  return true;\n  const q = "(max-width: 1023px)";')
    rep('function MaoMat_isWide() {\n  return', 'function MaoMat_isWide() {\n  return false;\n  return')
    rep(', next.meetUrl ? H.createElement("a", { className: "mxm-bk", href: next.meetUrl, target: "_blank", rel: "noopener" }, "Войти в урок") : null)', ')')
    s = s.replace('<script id="mm-mobile-redirect">', '<script id="mm-mobile-redirect" type="text/plain">')
    s = s.replace('"#D4E1E3"', '"#FFFFFF"').replace(':"#DDDDDD"', ':"#FFFFFF"')
    s = s.replace('<meta name="theme-color" content="#DDDDDD" />', '<meta name="theme-color" content="#FFFFFF" />')
    s = s.replace('html body .mxboot{background:linear-gradient(180deg,#D4E1E3 0%,#E3EBED 38%,#F1F3F5 100%)!important}', 'html body .mxboot{background:#FFFFFF!important}')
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
    print('build ok', len(s))

if __name__ == '__main__':
    if sys.argv[1] == 'sync': sync(sys.argv[2])
    elif sys.argv[1] == 'build': build(sys.argv[2], sys.argv[3])
    else: build(sys.argv[1], sys.argv[2])
