#!/usr/bin/env python3
"""يبني public/offline-manifest.json: ملفات الصفحة الأساسية مع أحجامها ومجموعاتها
(الهيكل + كل مادة لوحدها + فيديوهات كل مادة)، عشان الطالب يختار ينزّل إيه والحجم يظهر قبل التنزيل."""
import sys, re, os, json, gzip, glob

b = sys.argv[1] if len(sys.argv) > 1 else json.load(open('public/version.json', encoding='utf-8'))['v']
s = open('public/index.html', encoding='utf-8').read()

urls = []
for m in re.finditer(r'(?:src|href)="((?!https?:|//|#|mailto:|data:)[^"]+\.(?:js|css)(?:\?v=[0-9A-Za-z\-]+)?)"', s):
    u = m.group(1)
    if u not in urls:
        urls.append(u)

extra = ["/index.html", "/offline.html", "/manifest.json", "/icon-192.png", "/icon-512.png", "/brand.webp"]

TRACKS = {"hist", "arabic", "english", "fin", "progai"}


def text_group(u):
    """الهيكل ولا مادة بكالوريا ولا تانية إعدادي."""
    base = u.split("?")[0].split("/")[-1]
    m = re.match(r"kh-(?:content|exambank)\.([a-z0-9]+)\.js$", base)
    if m and m.group(1) in TRACKS:
        return "bac:" + m.group(1)
    m = re.match(r"kh-prep2\.([a-z]+)\.js$", base)
    if m and m.group(1) != "meta":
        return "prep2:" + m.group(1)
    if base.startswith("kh-prep2"):
        return "shell"
    return "shell"


def vid_group(path):
    """فيديو mp4 → مادة. html/css/js/python كلهم تحت البرمجة."""
    name = os.path.basename(path)
    pre = re.split(r"[-.]", name)[0]
    if pre in ("html", "css", "js", "python"):
        pre = "progai"
    if pre.startswith("p2"):
        return "vid:prep2"
    return "vid:" + pre


groups = {}


def add(key, u, f, is_video=False):
    raw = os.path.getsize(f)
    if is_video:
        gz = raw  # mp4 مضغوط أصلاً، مفيش توفير في النقل
    else:
        gz = len(gzip.compress(open(f, 'rb').read(), 6))
    g = groups.setdefault(key, {"n": 0, "gz": 0, "raw": 0, "urls": []})
    g["n"] += 1
    g["gz"] += gz
    g["raw"] += raw
    g["urls"].append(u)
    return gz, raw


items, gz_total, raw_total = [], 0, 0
for u in extra + urls:
    f = 'public/' + u.split('?')[0].lstrip('/')
    if not os.path.exists(f):
        continue
    gz, raw = add(text_group(u), u, f)
    gz_total += gz
    raw_total += raw
    items.append({'u': u, 'gz': gz, 'raw': raw})

for f in sorted(glob.glob('public/sumvid/*.mp4')):
    u = '/' + f[len('public/'):].replace(os.sep, '/')
    add(vid_group(f), u, f, is_video=True)

out = {
    'build': b,
    'urls': items,
    'gz_total': gz_total,
    'raw_total': raw_total,
    'groups': groups,
}
json.dump(out, open('public/offline-manifest.json', 'w', encoding='utf-8'), ensure_ascii=False)
print('offline manifest', len(items), 'files', round(gz_total / 1024), 'KB gz', round(raw_total / 1048576, 2), 'MB raw',
      '| groups:', ', '.join('%s(%d)' % (k, v['n']) for k, v in sorted(groups.items())))
