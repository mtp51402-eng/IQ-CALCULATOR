// ===== IQ & SQ app configuration =====
// Same Firebase project as CV Arabic, but a completely separate path (/iq_sq),
// so the CV Arabic leaderboard (/comps) is never read or written by this app.
window.IQCFG = {
  DB_URL: "https://cv-game-fa1cb-default-rtdb.asia-southeast1.firebasedatabase.app",
  ROOT: "iq_sq",                 // database path used by this app
  // Admin-only cloud reading (optional but recommended). See FIREBASE-README.md.
  API_KEY: "AIzaSyC8XanqiX3NlRIP7l6ApB6yo6Ks2a7Q3QE",                   // Firebase project -> Project settings -> Web API Key
  ADMIN_EMAIL: "cvhakeem313@gmail.com"                // the Firebase Authentication email of the admin
};
