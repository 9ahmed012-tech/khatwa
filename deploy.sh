#!/bin/bash
# نشر نسخة جديدة. الاستخدام:  ./deploy.sh            (نشر صغير: من غير شريط تحديث)
#                             ./deploy.sh major      (نشر مهم: شريط «في تحديث جديد» بيظهر للطلبة)
set -e
set -o pipefail
cd /downloads/khatwa-site-recovered
MAJOR=false
if [ "$1" = "major" ]; then MAJOR=true; fi
B=$(date +%Y%m%d-%H%M%S)
python3 - "$B" "$MAJOR" <<'PY'
import sys,re,json
b,major=sys.argv[1],sys.argv[2]=='true'
p='public/index.html'
s=open(p,encoding='utf-8').read()
s2=re.sub(r'(<meta name="kh-build" content=")[^"]*(")',lambda m:m.group(1)+b+m.group(2),s,count=1)
assert s2!=s, 'meta kh-build not found'
# نسخة على ملفات المحتوى عشان المتصفح ميعرضش نسخة قديمة من الكاش
s2=re.sub(r'\?v=[0-9A-Za-z\-]*','',s2)
s2=re.sub(r'(src|href)="(?!https?:|//|#|mailto:|data:)([^"?]+\.(?:js|css))"',lambda m:m.group(1)+'="'+m.group(2)+'?v='+b+'"',s2)
assert s2.count('?v='+b)>=20, 'version stamp failed'
open(p,'w',encoding='utf-8').write(s2)
open('public/version.json','w',encoding='utf-8').write(json.dumps({'v':b,'major':major}))
print('build',b,'major',major)
PY
python3 mkprep2.py
python3 mkmanifest.py "$B"
n=$(find public -type f | wc -l); echo "files $n"
if [ "$n" -lt 351 ]; then echo "FILE COUNT LOW - abort"; exit 1; fi
git add -A public
git commit -q -m "deploy $B $([ "$MAJOR" = true ] && echo major || echo minor)"
/tmp/fbt/node_modules/.bin/firebase deploy --only hosting --project khatwa-edu-e3f48 2>&1 | tail -2
