/* 경기남부 영업 AX — 서비스 워커
 * 1) 앱 화면 캐시 (빠른 실행, 약한 네트워크 대비)
 * 2) 푸시 수신: Firebase Cloud Messaging 데이터 메시지를 알림으로 표시
 */
const CACHE = 'ax-shell-v10';
const SHELL = ['./', 'index.html', 'config.js', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'apple-touch-icon.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
// 같은 주소의 GET만: 네트워크 우선, 안 되면 캐시. API(POST, 다른 주소)는 건드리지 않음
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;
  e.respondWith(
    fetch(req).then(res => { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); return res; })
      .catch(() => caches.match(req).then(r => r || caches.match('index.html')))
  );
});

// ---- 푸시 ----
try {
  importScripts('config.js');
  const C = self.AX_CONFIG || {};
  if (C.firebase && C.firebase.projectId) {
    importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js',
                  'https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js');
    firebase.initializeApp(C.firebase);
    firebase.messaging().onBackgroundMessage(p => {
      const d = p.data || {};
      return self.registration.showNotification(d.title || '경기남부 영업 AX', {
        body: d.body || '', tag: d.tag || 'ax', renotify: true,
        icon: 'icon-192.png', badge: 'icon-192.png', data: { url: d.url || './' }
      });
    });
  }
} catch (err) { /* 설정 전에는 푸시 없이 동작 */ }

self.addEventListener('notificationclick', e => {
  e.notification.close();
  const url = (e.notification.data && e.notification.data.url) || './';
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(list => {
    for (const c of list) { if ('focus' in c) return c.focus(); }
    return self.clients.openWindow(url);
  }));
});
