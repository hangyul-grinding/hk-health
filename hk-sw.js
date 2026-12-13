// 건강관리 알림용 서비스워커 (안드로이드 크롬은 이게 있어야 알림·워치 진동이 됨)
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(cs => {
    for (const c of cs) { if ('focus' in c && c.url.startsWith(self.registration.scope)) return c.focus(); }  // 12/13 같은 주소의 한결ERP·GO 창은 건드리지 않음
    return self.clients.openWindow('./');
  }));
});
