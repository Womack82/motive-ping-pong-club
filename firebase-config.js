// Configuration web du projet Firebase (console Firebase → Paramètres du projet → Vos applications → Web).
// Elle est publique par conception : la sécurité vient de firestore.rules.
// null = mode local : chaque téléphone garde ses propres tournois, sans connexion ni partage.
window.FIREBASE_CONFIG = null;
