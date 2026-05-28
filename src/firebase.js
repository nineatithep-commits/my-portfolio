// src/firebase.js
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth"; // สำหรับระบบ Login แอดมิน

// กุญแจ Firebase ของคุณ
const firebaseConfig = {
  apiKey: "AIzaSyDpq8ValgRrV34-Fo4U7z9Wgb7K_10IiDQ",
  authDomain: "atithep-portfolio.firebaseapp.com",
  projectId: "atithep-portfolio",
  storageBucket: "atithep-portfolio.firebasestorage.app",
  messagingSenderId: "554420560001",
  appId: "1:554420560001:web:60415dfb909064320bad80",
  measurementId: "G-CTSTT4DZEV"
};

// เริ่มต้นเปิดใช้งาน Firebase
const app = initializeApp(firebaseConfig);

// ส่งออกเครื่องมือไปให้ Component อื่นๆ เรียกใช้งาน
export const db = getFirestore(app);
export const auth = getAuth(app);
export default app;