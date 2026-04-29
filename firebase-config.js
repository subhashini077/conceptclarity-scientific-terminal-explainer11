const firebaseConfig = {
    apiKey: "AIzaSyBrGvU8M1pLzrcTXO5ETsNIWPZjPtWVr6c",
    authDomain: "team11-bf703.firebaseapp.com",
    projectId: "team11-bf703",
    storageBucket: "team11-bf703.firebasestorage.app",
    messagingSenderId: "237000726958",
    appId: "1:237000726958:web:e61cb235298f87cf36903f"
};

if (!window.firebase) {
    console.warn("Firebase SDK not loaded on this page.");
} else {
    if (!firebase.apps.length) {
        firebase.initializeApp(firebaseConfig);
    }

    window.firebaseApp = firebase.app();
    window.firebaseAuth = firebase.auth();
    window.firebaseDb = firebase.firestore();
}
