// js/firebase-config.example.js
// INI ADALAH TEMPLATE
// 1. Ganti nama file ini menjadi 'firebase-config.js'
// 2. Isi semua nilai di bawah ini dengan kredensial Firebase Anda

const firebaseConfig = {
    apiKey: "AIzaSyBSE81ZpjbhuA42MQ1D2t4bV0wx7zUztgg",
    authDomain: "dht11-firestore-bcedb.firebaseapp.com",
    databaseURL: "https://dht11-firestore-bcedb-default-rtdb.asia-southeast1.firebasedatabase.app",
    projectId: "dht11-firestore-bcedb",
    storageBucket: "dht11-firestore-bcedb.firebasestorage.app",
    messagingSenderId: "1065423254985",
    appId: "1:1065423254985:web:c7ff5b68ff5c6db42ca418"
};

// Impor fungsi-fungsi yang Anda butuhkan
import { initializeApp } from "https://www.gstatic.com/firebasejs/9.15.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/9.15.0/firebase-auth.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/9.15.0/firebase-database.js";

// Inisialisasi Firebase App
const app = initializeApp(firebaseConfig);

// Dapatkan service Auth dan Database
const auth = getAuth(app);
const db = getDatabase(app);

// Ekspor service agar bisa diimpor di file lain
export { auth, db };