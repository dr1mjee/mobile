"""Мобильный Maomao Class.

Телефонные экраны (mob_screens.js) и их стили (mob.css) живут здесь, но вшиты и в сам кабинет
(dr1mjee/class). Лёгкая мобильная версия лежит в самом кабинете: class.maomao-school.com/m/ —
туда телефон попадает сам. Адрес mobile.maomao-school.com только переводит на неё (15 дек 2026).

  python3 mkmobile.py sync  /путь/class                 — вшить свежие mob_screens.js и mob.css в кабинет
  python3 mkmobile.py build /путь/class                 — собрать мобильную версию в class/m/

Порядок после правок экранов: sync → проверить → build → запушить оба репозитория (исходники здесь, сборка в class).
В кабинете стили обёрнуты в @media (max-width:1023px) (там же, где MXuseMob), в мобильной версии — без обёртки."""
import sys, os, re, shutil, time, json, subprocess, tempfile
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

def strip_foreign(s):
    """Чужие учебники (Боя, Bridge, Developing…) на телефоне не показываются, а весят больше половины страницы.
    Из мобильной сборки они убираются; их вклад в общий словарь (перевод по нажатию) считается заранее и остаётся."""
    m = re.search(r'^const MaoMat_ALL = \[(.*?)\];?$', s, re.S | re.M); names = re.findall(r'\w+', m.group(1)); defs = []
    for n in names:
        d = re.search(r'^const ' + n + r' = \{.*?^\};?\n', s, re.S | re.M)
        assert d and len(re.findall(r'\b' + n + r'\b', s)) == 2, n
        defs.append(d.group(0))
    dic = re.search(r'^const MaoMat_DICT = \{.*?\};\n', s, re.M).group(0)
    parts = ''.join(re.search(r'^const ' + n + r' = \{.*?^\};?\n', s, re.S | re.M).group(0) for n in re.findall(r'\.\.\.(\w+)', dic))
    a = s.index('const MaoMat_BASE = '); b = s.index('MaoMat_ALL.forEach((L) => {', a)
    with tempfile.NamedTemporaryFile('w', suffix='.js', delete=False, encoding='utf-8') as f:
        f.write(parts + dic + ''.join(defs) + m.group(0) + '\n' + s[a:b] + '\nprocess.stdout.write(JSON.stringify(MaoMat_DICT));')
    full = subprocess.run(['node', f.name], stdout=subprocess.PIPE, text=True, check=True).stdout; os.unlink(f.name); json.loads(full)
    for d in defs: s = s.replace(d, '', 1)
    s = s.replace(dic, 'const MaoMat_DICT = JSON.parse(' + json.dumps(full, ensure_ascii=False).replace('</', '<\\/') + ');\n', 1)
    return s.replace(m.group(0), 'const MaoMat_ALL = [];', 1)

def build(CL):
    s = strip_foreign(read(os.path.join(CL, 'index.html')))
    def rep(a, b, n=1):
        nonlocal s
        assert s.count(a) == n, (s.count(a), a[:90]); s = s.replace(a, b)
    # стили без обёртки: мобильная версия всегда телефонная (и в колонке 480 px на ПК)
    i, j = s.index(CSS_A), s.index(CSS_B)
    s = s[:i + len(CSS_A)] + '\n' + read(os.path.join(here, 'mob.css')) + '\n' + s[j:]
    rep('function MXuseMob() {\n  const q = "(max-width: 1023px)";', 'function MXuseMob() {\n  return true;\n  const q = "(max-width: 1023px)";')
    rep('function MaoMat_isWide() {\n  return', 'function MaoMat_isWide() {\n  return false;\n  return')
    rep(', next.meetUrl ? H.createElement("a", { className: "mxm-bk", href: next.meetUrl, target: "_blank", rel: "noopener" }, "Войти в урок") : null)', ')')
    s = s.replace('<script id="mm-mobile-redirect">', '<script id="mm-mobile-redirect" type="text/plain">')
    s = s.replace('"#D4E1E3"', '"#FFFFFF"').replace(':"#DDDDDD"', ':"#FFFFFF"')
    s = s.replace('<meta name="theme-color" content="#DDDDDD" />', '<meta name="theme-color" content="#FFFFFF" />')
    s = s.replace('html body .mxboot{background:linear-gradient(180deg,#D4E1E3 0%,#E3EBED 38%,#F1F3F5 100%)!important}', 'html body .mxboot{background:#FFFFFF!important}')
    s = s.replace('<meta property="og:url" content="https://class.maomao-school.com/">', '<meta property="og:url" content="https://class.maomao-school.com/m/">')
    s = s.replace('https://class.maomao-school.com/og.png', 'https://class.maomao-school.com/m/og.png')
    s = s.replace('<meta property="og:description" content="Личный кабинет: расписание, уроки и оплата">', '<meta property="og:description" content="Приложение для телефона: расписание, уроки и оплата">')
    # пути — от корня кабинета: страница лежит в class/m/, а файлы (обложки, шрифт, звук, версия) общие
    for a in ('covers/', 'logo.svg', 'logo-dark.svg', 'favicon', 'icon-', 'apple-touch-icon.png', 'version.txt', 'kaiti.woff2', *['audio/' + d + '/' for d in sorted(os.listdir(os.path.join(CL, 'audio')))]):  # «audio/webm» — тип записи, не путь
        s = re.sub(r"""(["'(`])(?:\./)?""" + re.escape(a), lambda m: m.group(1) + '/' + a, s)
    assert '"//' + 'covers' not in s
    MO = os.path.join(CL, 'm'); os.makedirs(MO, exist_ok=True)
    open(os.path.join(MO, 'index.html'), 'w', encoding='utf-8').write(s)
    shutil.copy(os.path.join(here, 'og-mobile.png'), os.path.join(MO, 'og.png'))
    print('build ok', len(s))

if __name__ == '__main__':
    if sys.argv[1] == 'sync': sync(sys.argv[2])
    elif sys.argv[1] == 'build': build(sys.argv[2])
    else: build(sys.argv[1])
