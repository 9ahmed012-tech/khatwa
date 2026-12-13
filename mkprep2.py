#!/usr/bin/env python3
"""يقسّم public/kh-prep2.js لأربع مواد + ملف meta، عشان الطالب ينزّل مادة واحدة أوفلاين.
الملف الأصلي بيفضل زي ما هو (للرجوع السريع)، وindex.html بيحمّل الملفات المقسمة."""
import json, re, sys, os

src = 'public/kh-prep2.js'
s = open(src, encoding='utf-8').read()
i = s.index('{')
data = json.loads(s[i:].rstrip().rstrip(';'))
meta, units = data['meta'], data['units']

by = {}
for u in units:
    sub = u['subject']
    by.setdefault(sub, []).append(u)

order = ['social', 'math', 'arabic', 'science']
names = [x for x in order if x in by] + [x for x in by if x not in order]

open('public/kh-prep2.meta.js', 'w', encoding='utf-8').write(
    '/* خطوة — بيانات تانية إعدادي الأساسية. الملفات مقسمة مادة مادة في kh-prep2.<المادة>.js */\n'
    'window.KH_PREP2 = ' + json.dumps({'meta': meta, 'units': []}, ensure_ascii=False, separators=(',', ':')) + ';\n')

total = 0
for sub in names:
    part = by[sub]
    total += len(part)
    open('public/kh-prep2.%s.js' % sub, 'w', encoding='utf-8').write(
        '/* خطوة — وحدات %s من تانية إعدادي */\n'
        '(window.KH_PREP2 = window.KH_PREP2 || {meta:{},units:[]}).units = window.KH_PREP2.units.concat(' % sub
        + json.dumps(part, ensure_ascii=False, separators=(',', ':')) + ');\n')

assert total == len(units), 'unit count mismatch'
print('prep2 split:', len(units), 'units ->', ', '.join('%s(%d)' % (x, len(by[x])) for x in names))
