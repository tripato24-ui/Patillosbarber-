importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js');

firebase.initializeApp({
  apiKey: "AIzaSyDiuiCQf1_nPNf1Il7MMOAVME3XqrAkhEc",
  authDomain: "patillo-barber.firebaseapp.com",
  projectId: "patillo-barber",
  storageBucket: "patillo-barber.firebasestorage.app",
  messagingSenderId: "528318993268",
  appId: "1:528318993268:web:c0b4aac9c5434815321221"
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
  const title = payload.notification?.title || payload.data?.title || "Patillo's Barber";
  const body = payload.notification?.body || payload.data?.body || "Tienes un nuevo aviso en tu agenda.";

  self.registration.showNotification(title, {
    body,
    tag: `${title}_${body}`.slice(0, 64),
    renotify: false,
    icon: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 512 512'%3E%3Cdefs%3E%3ClinearGradient id='bg' x1='0' y1='0' x2='1' y2='1'%3E%3Cstop offset='0%25' stop-color='%2323272e'/%3E%3Cstop offset='100%25' stop-color='%23121418'/%3E%3C/linearGradient%3E%3ClinearGradient id='gold' x1='0' y1='0' x2='1' y2='1'%3E%3Cstop offset='0%25' stop-color='%23f5df9c'/%3E%3Cstop offset='50%25' stop-color='%23c8a156'/%3E%3Cstop offset='100%25' stop-color='%238c6829'/%3E%3C/linearGradient%3E%3ClinearGradient id='steel' x1='0' y1='0' x2='1' y2='1'%3E%3Cstop offset='0%25' stop-color='%23ffffff'/%3E%3Cstop offset='50%25' stop-color='%23cbd5e1'/%3E%3Cstop offset='100%25' stop-color='%2364748b'/%3E%3C/linearGradient%3E%3CclipPath id='poleClip'%3E%3Crect x='228' y='118' width='56' height='276' rx='10'/%3E%3C/clipPath%3E%3C/defs%3E%3Crect width='512' height='512' rx='112' fill='%23111317'/%3E%3Crect x='18' y='18' width='476' height='476' rx='100' fill='url(%23bg)' stroke='url(%23gold)' stroke-width='10'/%3E%3Cg clip-path='url(%23poleClip)'%3E%3Crect x='228' y='118' width='56' height='276' fill='%23f8fafc'/%3E%3Cpath d='M210 155 L300 105 L300 135 L210 185 Z' fill='%23dc2626'/%3E%3Cpath d='M210 215 L300 165 L300 195 L210 245 Z' fill='%232563eb'/%3E%3Cpath d='M210 275 L300 225 L300 255 L210 305 Z' fill='%23dc2626'/%3E%3Cpath d='M210 335 L300 285 L300 315 L210 365 Z' fill='%232563eb'/%3E%3Cpath d='M210 395 L300 345 L300 375 L210 425 Z' fill='%23dc2626'/%3E%3C/g%3E%3Crect x='220' y='98' width='72' height='24' rx='12' fill='url(%23steel)'/%3E%3Crect x='220' y='390' width='72' height='24' rx='12' fill='url(%23steel)'/%3E%3Cg transform='rotate(42 295 245)'%3E%3Crect x='255' y='175' width='125' height='42' rx='8' fill='url(%23gold)'/%3E%3Cpath d='M265 215 V242 M278 215 V242 M291 215 V242 M304 215 V242 M317 215 V242 M330 215 V242 M343 215 V242 M356 215 V242 M369 215 V242' stroke='%23c8a156' stroke-width='5' stroke-linecap='round'/%3E%3C/g%3E%3Cg transform='rotate(-38 256 256)'%3E%3Crect x='204' y='138' width='104' height='236' rx='36' fill='url(%23gold)' stroke='%2318181b' stroke-width='4'/%3E%3Crect x='218' y='152' width='76' height='208' rx='26' fill='%23181a1f'/%3E%3Crect x='212' y='118' width='88' height='24' rx='4' fill='url(%23steel)'/%3E%3Crect x='236' y='195' width='40' height='58' rx='14' fill='url(%23gold)'/%3E%3Crect x='251' y='290' width='10' height='36' rx='5' fill='%23f5df9c'/%3E%3C/g%3E%3Cg transform='rotate(45 256 256)'%3E%3Cpath d='M248 110 L262 110 L260 285 L250 285 Z' fill='url(%23steel)'/%3E%3Cpath d='M240 128 L254 128 L266 285 L254 285 Z' fill='%23e2e8f0'/%3E%3Ccircle cx='256' cy='256' r='6' fill='url(%23gold)'/%3E%3Ccircle cx='236' cy='325' r='26' fill='none' stroke='url(%23steel)' stroke-width='12'/%3E%3Ccircle cx='278' cy='325' r='26' fill='none' stroke='url(%23steel)' stroke-width='12'/%3E%3C/g%3E%3Cpath d='M122 252 L127 265 L140 270 L127 275 L122 288 L117 275 L104 270 L117 265 Z' fill='url(%23gold)'/%3E%3Cpath d='M388 268 L393 281 L406 286 L393 291 L388 304 L383 291 L370 286 L383 281 Z' fill='url(%23gold)'/%3E%3C/svg%3E",
    badge: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 512 512'%3E%3Crect width='512' height='512' rx='112' fill='%23c8a156'/%3E%3C/svg%3E",
    data: { url: self.registration.scope }
  });
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const targetUrl = event.notification.data?.url || '/';
  event.waitUntil(
    clients.matchAll({ type: 'window', includeUncontrolled: true }).then((windowClients) => {
      for (const client of windowClients) {
        if (client.url.includes(targetUrl) && 'focus' in client) {
          return client.focus();
        }
      }
      if (clients.openWindow) return clients.openWindow(targetUrl);
    })
  );
});
