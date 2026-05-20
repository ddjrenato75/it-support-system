// ============================================================
//  CONFIGURAÇÃO DO FIREBASE — it-support-empresa
// ============================================================

const firebaseConfig = {
  apiKey: "AIzaSyC_sDXaDXXtubsELi0GGR-aMKjGmAQ5vsQ",
  authDomain: "it-support-empresa.firebaseapp.com",
  projectId: "it-support-empresa",
  storageBucket: "it-support-empresa.firebasestorage.app",
  messagingSenderId: "454279788497",
  appId: "1:454279788497:web:da59b40f901472f3ea52f0"
};

// Inicializar Firebase
firebase.initializeApp(firebaseConfig);

const auth = firebase.auth();
const db = firebase.firestore();

// Verificar autenticação em páginas protegidas
function requireAuth(redirectTo = '../index.html') {
  document.documentElement.style.visibility = 'hidden';
  return new Promise((resolve, reject) => {
    auth.onAuthStateChanged(user => {
      if (user) {
        document.documentElement.style.visibility = 'visible';
        resolve(user);
      } else {
        window.location.href = redirectTo;
        reject('Não autenticado');
      }
    });
  });
}

// Logout
function logout() {
  auth.signOut().then(() => {
    window.location.href = '../index.html';
  });
}
