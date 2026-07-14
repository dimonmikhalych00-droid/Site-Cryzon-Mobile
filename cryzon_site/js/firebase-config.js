// ============================================================
// firebase-config.js
//
// СЮДА нужно вставить конфиг твоего Firebase-проекта.
// Как получить (бесплатно, 5 минут):
//   1. Зайди на https://console.firebase.google.com
//   2. "Добавить проект" → назови, например, "cryzon-mobile" → создай
//      (аналитику можно отключить, она не нужна)
//   3. В левом меню: "Build" → "Authentication" → вкладка "Sign-in method"
//      → включи способ "Email/Password"
//   4. В левом меню: "Build" → "Firestore Database" → "Создать базу данных"
//      → выбери режим "Начать в тестовом режиме" (потом настроим правила)
//   5. На главной странице проекта нажми на иконку "</>" (веб-приложение)
//      → впиши любое имя → "Зарегистрировать приложение"
//   6. Firebase покажет блок firebaseConfig = {...} — скопируй именно его
//      содержимое и вставь вместо объекта ниже.
// ============================================================

export const firebaseConfig = {
  apiKey: "AIzaSyD2v8ajG29f_KRB4R0hv345ZNz8RMvr1rw",
  authDomain: "cruzon-mobile-site.firebaseapp.com",
  projectId: "cruzon-mobile-site",
  storageBucket: "cruzon-mobile-site.firebasestorage.app",
  messagingSenderId: "809708971401",
  appId: "1:809708971401:web:ce08aab95634c4f0546d58",
  measurementId: "G-6QDL278FXM"
};
