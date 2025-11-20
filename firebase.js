// firebase.js
const firebaseConfig = {
  apiKey: "AIzaSyCGpirusWVyz2rIKJMvZPDvOdLKkEAJbj0",
  authDomain: "ani-da.firebaseapp.com",
  databaseURL: "https://ani-da-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "ani-da",
  storageBucket: "ani-da.firebasestorage.app",
  messagingSenderId: "89973575191",
  appId: "1:89973575191:web:118ed853b3bc00449b1652",
  measurementId: "G-HT0X6RZ4Y8"
};
// Initialize Firebase
firebase.initializeApp(firebaseConfig);


// Optional: shortcut reference
const db = firebase.database();



// Listen for changes in Firebase water level
