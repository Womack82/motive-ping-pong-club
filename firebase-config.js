// Configuration web du projet Firebase (console Firebase → Paramètres du projet → Vos applications → Web).
// Elle est publique par conception : la sécurité vient de firestore.rules.
// null = mode local : chaque téléphone garde ses propres tournois, sans connexion ni partage.
window.FIREBASE_CONFIG = {
  apiKey: "AIzaSyB-u-SOwoBTlkWRdoerZQ3DGOl0-eclJ_I",
  authDomain: "motive-ping-pong-club.firebaseapp.com",
  projectId: "motive-ping-pong-club",
  storageBucket: "motive-ping-pong-club.firebasestorage.app",
  messagingSenderId: "882563772409",
  appId: "1:882563772409:web:ec3db96df2f17b49f89728"
};
