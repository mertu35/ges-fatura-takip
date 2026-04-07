// ============================================================
//  GES FATURA TAKİP - Firebase Yapılandırması
// ============================================================

const firebaseConfig = {
  apiKey: "AIzaSyAd6_9_D-ypGH2Zr9KX96Idau1fyzJ3B9A",
  authDomain: "ges-fatura-takip.firebaseapp.com",
  projectId: "ges-fatura-takip",
  storageBucket: "ges-fatura-takip.firebasestorage.app",
  messagingSenderId: "24760850765",
  appId: "1:24760850765:web:91e8445ef8af0b5814bf04",
  measurementId: "G-R9MH4V9LNR"
};

// Firebase'i başlat
firebase.initializeApp(firebaseConfig);

// Servisleri dışa aktar
const auth = firebase.auth();
const db   = firebase.firestore();
