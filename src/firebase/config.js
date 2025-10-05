import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAA7TdEyllY_WBwTfbIbsxVqporVpR7csg",
  authDomain: "bomobclat.firebaseapp.com",
  projectId: "bomobclat",
  storageBucket: "bomobclat.firebasestorage.app",
  messagingSenderId: "852565079541",
  appId: "1:852565079541:web:877567de4e084827875cbc"
  // measurementId'yi burada kullanmıyoruz, getAnalytics'i de kaldırdık
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);