importScripts('https://www.gstatic.com/firebasejs/9.6.1/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/9.6.1/firebase-messaging-compat.js');

const firebaseConfig = {
  apiKey: "AIzaSyCQhIMz16KKmYrn037WfdJ9Jh-aNeVYnJU",
  authDomain: "djio-b2c6c.firebaseapp.com",
  projectId: "djio-b2c6c",
  appId: "1:247166480789:web:fa74c53220b46d3dd3c69c",
  messagingSenderId: "247166480789"
};

firebase.initializeApp(firebaseConfig);

const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
  console.log('[firebase-messaging-sw.js] Received background message ', payload);
  const notificationTitle = payload.notification.title;
  const notificationOptions = {
    body: payload.notification.body,
    icon: '/firebase-logo.png'
  };

  self.registration.showNotification(notificationTitle, notificationOptions);
});
