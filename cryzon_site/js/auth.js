// ============================================================
// auth.js — регистрация и вход через Firebase Authentication
// Подключается только на странице auth.html
// ============================================================

import { firebaseConfig } from './firebase-config.js';
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  updateProfile
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import {
  getFirestore,
  doc,
  setDoc,
  serverTimestamp
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

function showError(formEl, message) {
  const errorBox = formEl.querySelector('.form-error');
  errorBox.textContent = message;
  errorBox.style.display = 'block';
}

// ---------- Переключение вкладок Вход / Регистрация ----------
const tabLogin = document.getElementById('tabLogin');
const tabRegister = document.getElementById('tabRegister');
const loginForm = document.getElementById('loginForm');
const registerForm = document.getElementById('registerForm');

tabLogin.addEventListener('click', () => {
  tabLogin.classList.add('active-tab');
  tabRegister.classList.remove('active-tab');
  loginForm.style.display = 'block';
  registerForm.style.display = 'none';
});

tabRegister.addEventListener('click', () => {
  tabRegister.classList.add('active-tab');
  tabLogin.classList.remove('active-tab');
  registerForm.style.display = 'block';
  loginForm.style.display = 'none';
});

// ---------- Регистрация ----------
registerForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const nickname = document.getElementById('regNickname').value.trim();
  const email = document.getElementById('regEmail').value.trim();
  const password = document.getElementById('regPassword').value;
  const submitBtn = registerForm.querySelector('button[type="submit"]');

  submitBtn.disabled = true;
  submitBtn.textContent = 'Создаём аккаунт…';

  try {
    const cred = await createUserWithEmailAndPassword(auth, email, password);
    await updateProfile(cred.user, { displayName: nickname });

    // создаём карточку пользователя в Firestore - тут же роль по умолчанию "player"
    // (роли для админов/support-агентов/команды проекта потом меняются
    // вручную в базе Firestore на "admin" / "support" / "team")
    await setDoc(doc(db, 'users', cred.user.uid), {
      nickname,
      email,
      role: 'player',
      createdAt: serverTimestamp()
    });

    window.location.href = 'account.html';
  } catch (err) {
    showError(registerForm, translateFirebaseError(err.code));
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = 'Зарегистрироваться';
  }
});

// ---------- Вход ----------
loginForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const email = document.getElementById('loginEmail').value.trim();
  const password = document.getElementById('loginPassword').value;
  const submitBtn = loginForm.querySelector('button[type="submit"]');

  submitBtn.disabled = true;
  submitBtn.textContent = 'Входим…';

  try {
    await signInWithEmailAndPassword(auth, email, password);
    window.location.href = 'account.html';
  } catch (err) {
    showError(loginForm, translateFirebaseError(err.code));
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = 'Войти';
  }
});

function translateFirebaseError(code) {
  const map = {
    'auth/email-already-in-use': 'Этот email уже зарегистрирован',
    'auth/invalid-email': 'Некорректный email',
    'auth/weak-password': 'Пароль слишком простой (минимум 6 символов)',
    'auth/user-not-found': 'Аккаунт с таким email не найден',
    'auth/wrong-password': 'Неверный пароль',
    'auth/invalid-credential': 'Неверный email или пароль'
  };
  return map[code] || 'Что-то пошло не так, попробуй ещё раз';
}
