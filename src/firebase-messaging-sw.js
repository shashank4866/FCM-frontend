importScripts('https://www.gstatic.com/firebasejs/9.23.0/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/9.23.0/firebase-messaging-compat.js');

firebase.initializeApp({
  apiKey: "AIzaSyAhSc0EZl-Ah1Af_YErhOx_0hFdBs1BXOI",
  authDomain: "fcm-demo-b8977.firebaseapp.com",
  projectId: "fcm-demo-b8977",
  messagingSenderId: "546938487296",
  appId: "1:546938487296:web:0b7cb06338df8929f28ee5"
});

const messaging = firebase.messaging();

// messaging.onBackgroundMessage(payload => {
//   self.registration.showNotification(
//     payload.notification.title,
//     {
//       body: payload.notification.body
//     }
//   );
// });


// Show background notification
messaging.onBackgroundMessage(payload => {
  self.registration.showNotification(
    payload.notification.title,
    {
      body: payload.notification.body,
      data: {
        url: payload.data?.url || '/home'
      }
    }
  );
});

// 🔥 Handle notification click
self.addEventListener('notificationclick', event => {
  event.notification.close();

  const targetUrl = event.notification.data.url;

  event.waitUntil(
    clients.matchAll({ type: 'window', includeUncontrolled: true })
      .then(clientList => {
        // Focus existing tab if open
        for (const client of clientList) {
          if (client.url.includes('/home')) {
            return client.focus();
          }
        }
        // Otherwise open new tab
        return clients.openWindow(targetUrl);
      })
  );
});
