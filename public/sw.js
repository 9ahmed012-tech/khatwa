/* خطوة: service worker — الشبكة أولًا، والكاش بس لو النت قطع، عشان أي نشر جديد يوصل فورًا ومفيش شاشة بيضا.
   وكمان كاش أوفلاين منفصل بيتحمّل لما الطالب يطلبه بنفسه (الشرح والأسئلة). */
const V = "khatwa-v7";
const OFF = "khatwa-offline-v1";
const NEXT = "khatwa-offline-next";
const SHELL = ["/", "/index.html", "/offline.html", "/manifest.json", "/icon-192.png", "/icon-512.png"];

self.addEventListener("install", e => {
  e.waitUntil((async () => {
    const c = await caches.open(V);
    await Promise.all(SHELL.map(u => c.add(new Request(u, { cache: "reload" })).catch(() => {})));
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", e => {
  e.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(k => k !== V && k !== OFF && k !== NEXT).map(k => caches.delete(k)));
    await self.clients.claim();
  })());
});

function timeout(ms) { return new Promise((_, rej) => setTimeout(() => rej(new Error("timeout")), ms)); }

self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return; // جوجل فونتس وغيرها: سيبها للشبكة
  const isNav = req.mode === "navigate" || (req.headers.get("accept") || "").includes("text/html");

  e.respondWith((async () => {
    const cache = await caches.open(V);
    if (isNav) {
      const isShell = url.pathname === "/" || url.pathname === "/index.html";
      try {
        const fresh = await Promise.race([fetch(req), timeout(9000)]);
        if (fresh && fresh.ok) {
          // نحفظ نسخة الصفحة الرئيسية بس، ومش أي ملف تاني (زي PDF الملازم)
          if (isShell && (fresh.headers.get("content-type") || "").includes("text/html")) cache.put("/index.html", fresh.clone()).catch(() => {});
          return fresh;
        }
        // رد حقيقي من السيرفر (زي 404): نرجّعه زي ما هو بدل ما نفتح صفحة الدخول بالغلط
        if (fresh && !isShell) return fresh;
        throw new Error("bad");
      } catch (_) {
        if (!isShell) {
          const own = (await cache.match(req)) || (await caches.match(req));
          if (own) return own;
          return new Response("لا يوجد اتصال دلوقتي. جرّب تاني.", { status: 503, headers: { "content-type": "text/html; charset=utf-8" } });
        }
        const hit = (await cache.match("/index.html")) || (await cache.match("/")) || (await caches.match("/index.html"));
        if (hit) return hit;
        const off = (await cache.match("/offline.html")) || (await caches.match("/offline.html"));
        if (off) return off;
        return new Response("لا يوجد اتصال", { status: 503, headers: { "content-type": "text/html; charset=utf-8" } });
      }
    }
    try {
      const fresh = await fetch(req);
      if (fresh && fresh.ok && !/\.(mp4|webm|m4a|mp3|vtt)$/i.test(url.pathname)) cache.put(req, fresh.clone()).catch(() => {});
      return fresh;
    } catch (_) {
      // لو النت قطع: الكاش العادي الأول، وبعده النسخة الأوفلاين اللي الطالب نزّلها
      const hit = (await cache.match(req)) || (await caches.match(req));
      if (hit) return hit;
      throw _;
    }
  })());
});

/* ===== الأوفلاين: حالة النسخة + تنزيلها ===== */
async function offStatus(ev) {
  const urls = ((ev.data && ev.data.urls) || []).filter(Boolean);
  const c = await caches.open(OFF);
  let have = 0, bytes = 0;
  for (const u of urls) {
    const r = await c.match(u);
    if (r) { have++; if (have === urls.length) { try { bytes += (await r.clone().blob()).size; } catch (_) {} } }
  }
  if (have === urls.length) {
    bytes = 0;
    for (const u of urls) {
      const r = await c.match(u);
      if (!r) continue;
      try { bytes += (await r.clone().blob()).size; } catch (_) {}
    }
  }
  const msg = { type: "KH_OFF_STATUS", have: have, total: urls.length, bytes: bytes };
  const src = ev.source;
  if (src) src.postMessage(msg);
  else (await self.clients.matchAll()).forEach(cl => cl.postMessage(msg));
}

async function offPrefetch(ev) {
  const urls = ((ev.data && ev.data.urls) || []).filter(Boolean);
  const keepExtra = ((ev.data && ev.data.keep) || []).filter(Boolean);
  const build = (ev.data && ev.data.build) || "";
  const src = ev.source;
  const say = m => { try { if (src) src.postMessage(m); } catch (_) {} };
  const total = urls.length;
  /* بننزّل في كاش مؤقت الأول. لو التنزيل قطع في النص، الكاش القديم بيفضل زي ما هو،
     والطالب مش بيبقى معاه نص نسخة قديمة ونص جديدة. */
  await caches.delete(NEXT);
  const nx = await caches.open(NEXT);
  let done = 0, bytes = 0;
  const failed = [];
  for (const u of urls) {
    try {
      const res = await fetch(new Request(u, { cache: "reload" }));
      if (!res || !res.ok) throw new Error("bad " + (res && res.status));
      let sz = 0;
      try { sz = (await res.clone().blob()).size; } catch (_) {}
      await nx.put(u, res.clone());
      bytes += sz;
    } catch (err) {
      failed.push(u);
    }
    done++;
    say({ type: "KH_OFF_PROGRESS", done: done, total: total, bytes: bytes });
  }
  if (failed.length) {
    await caches.delete(NEXT);
    say({ type: "KH_OFF_DONE", ok: false, done: total - failed.length, total: total, bytes: bytes, failed: failed });
    return;
  }
  /* التنزيل كمل: ننقل الجديد على الكاش الرسمي، ونمسح بس الملفات اللي مش في النسخة دي
     ومش محتاجة لتنزيل تاني (المواد اللي الطالب نزّلها قبل كده بتفضل مكانها) */
  const off = await caches.open(OFF);
  for (const u of urls) {
    const r = await nx.match(u);
    if (r) await off.put(u, r);
  }
  const keep = new Set(urls.concat(keepExtra).map(u => new URL(u, location.origin).href));
  const olds = await off.keys();
  for (const req of olds) {
    if (!keep.has(req.url)) await off.delete(req);
  }
  await caches.delete(NEXT);
  say({ type: "KH_OFF_DONE", ok: true, done: total, total: total, bytes: bytes, build: build });
}

self.addEventListener("message", e => {
  const d = e.data || {};
  if (d.type === "SKIP_WAITING") { self.skipWaiting(); return; }
  if (d.type === "KH_OFF_STATUS") { e.waitUntil(offStatus(e)); return; }
  if (d.type === "KH_OFF_PREFETCH") { e.waitUntil(offPrefetch(e)); return; }
});
