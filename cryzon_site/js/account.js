// ============================================================
// account.js — личный кабинет: проверка входа, роль пользователя
// ============================================================

import { firebaseConfig } from './firebase-config.js';
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getAuth, onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { getFirestore, doc, getDoc } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

const roleLabels = {
  player: 'Игрок',
  admin: 'Администратор проекта',
  support: 'Support-агент',
  team: 'Команда проекта'
};

onAuthStateChanged(auth, async (user) => {
  if (!user) {
    window.location.href = 'auth.html';
    return;
  }

  document.getElementById('userNickname').textContent = user.displayName || 'Игрок';
  document.getElementById('userEmail').textContent = user.email;

  const snap = await getDoc(doc(db, 'users', user.uid));
  const role = snap.exists() ? (snap.data().role || 'player') : 'player';

  document.getElementById('userRole').textContent = roleLabels[role] || role;

  // Показываем доп. панель для не-игровых ролей
  if (role !== 'player') {
    document.getElementById('staffPanel').style.display = 'block';
  }
});

document.getElementById('logoutBtn').addEventListener('click', async () => {
  await signOut(auth);
  window.location.href = 'index.html';
});
