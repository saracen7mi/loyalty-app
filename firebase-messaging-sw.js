importScripts("https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js");

firebase.initializeApp({
  apiKey: "AIzaSyDbbLg4H2tKg-4rhtaDuOdDnL7Tc0YhtpA",
  authDomain: "kafa-loyalty.firebaseapp.com",
  projectId: "kafa-loyalty",
  storageBucket: "kafa-loyalty.firebasestorage.app",
  messagingSenderId: "22556285392",
  appId: "1:22556285392:web:f12c9fb9328b0fe52141d5",
  measurementId: "G-3WR4LLZENL"
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
  const title = (payload.notification && payload.notification.title) || "Novi događaj!";
  const options = {
    body: (payload.notification && payload.notification.body) || "Pogledajte šta je novo.",
    icon: "./icon-512.png",
    badge: "./icon-512.png"
  };
  self.registration.showNotification(title, options);
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  event.waitUntil(
    clients.matchAll({ type: "window", includeUncontrolled: true }).then((windowClients) => {
      for (const client of windowClients) {
        if ("focus" in client) {
          return client.focus();
        }
      }
      if (clients.openWindow) {
        return clients.openWindow("./");
      }
    })
  );
});
