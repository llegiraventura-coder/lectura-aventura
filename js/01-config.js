function showGlobalError(msg) {
  var box = document.getElementById('global-error-box');
  if (box) {
    box.innerHTML = '<div class="max-w-4xl mx-auto mt-3 p-4 bg-red-100 border-2 border-red-400 text-red-900 rounded-xl text-xs font-mono shadow">' +
      '<strong>⚠️ Error detectat:</strong> ' + msg +
      '</div>';
  }
}
window.addEventListener('error', function(event) {
  showGlobalError('(Línia ' + (event.lineno || '?') + ') ' + (event.message || 'Error desconegut'));
});
window.addEventListener('unhandledrejection', function(event) {
  var reason = event.reason ? (event.reason.message || String(event.reason)) : 'Error en promesa';
  showGlobalError('(Async) ' + reason);
});

function withTimeout(promise, ms, label) {
  ms = ms || 8000;
  label = label || "connexió amb la base de dades";
  return Promise.race([
    promise,
    new Promise(function(_, reject) {
      setTimeout(function() {
        reject(new Error("Temps d'espera esgotat (" + (ms / 1000) + "s) en " + label + ". Comprova la connexió o torna-ho a provar."));
      }, ms);
    })
  ]);
}

const firebaseConfig = {
  apiKey: "AIzaSyCcBpg9FRwYDElWoZlYsGir4ZA_HqS0BDc",
  authDomain: "lectura-aventura.firebaseapp.com",
  projectId: "lectura-aventura",
  storageBucket: "lectura-aventura.firebasestorage.app",
  messagingSenderId: "525339295825",
  appId: "1:525339295825:web:3a5b3ea8791f6146d4b870",
  measurementId: "G-7132LXLDTR"
};

let auth = null;
let db = null;
let storage = null;

try {
  if (typeof firebase === 'undefined') {
    throw new Error("No s'ha pogut carregar l'SDK de Firebase. Revisa la connexió a Internet o bloquejadors d'scripts.");
  }
  if (!firebase.apps.length) {
    firebase.initializeApp(firebaseConfig);
  }
  auth = firebase.auth();
  db = firebase.firestore();
  storage = firebase.storage();
} catch (initErr) {
  showGlobalError("Error iniciant Firebase: " + initErr.message);
  const appEl = document.getElementById('app');
  if (appEl) {
    appEl.innerHTML = '<div class="p-6 bg-red-50 border border-red-200 text-red-800 rounded-2xl max-w-xl mx-auto text-center space-y-3"><h3 class="font-bold">Error d\'inicialització</h3><p class="text-xs">' + initErr.message + '</p></div>';
  }
}

function getReadingsCollection() { return currentLang === 'en' ? 'lectures_en' : 'lectures'; }
function getFoldersCollection() { return currentLang === 'en' ? 'folders_en' : 'folders'; }
const SUB_COLLECTION = "questions";
const FEEDBACK_COLLECTION = "teacher_feedback";
const ADMIN_SUPREMO_EMAIL = "scasas26@xtec.cat";
const APP_VERSION = "v0.53.0";
const CHRONICLE_FOOTER_LABEL = "Crònica · v0.53.0";
const CHRONICLE_MEDAL_ID = "chronicle_reader";

function isChronicleReaderUnlocked() {
  try {
    if (typeof localStorage !== 'undefined') {
      if (localStorage.getItem('lectura_aventura_medal_chronicle_reader') === 'true') return true;
      if (typeof currentUser !== 'undefined' && currentUser && currentUser.uid) {
        if (localStorage.getItem('lectura_aventura_medal_chronicle_reader_' + currentUser.uid) === 'true') return true;
      }
    }
    if (typeof userUnlockedBadges !== 'undefined' && Array.isArray(userUnlockedBadges) && userUnlockedBadges.includes(CHRONICLE_MEDAL_ID)) {
      return true;
    }
  } catch (e) {}
  return false;
}

function unlockChronicleReaderMedal() {
  if (isChronicleReaderUnlocked()) return;
  try {
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem('lectura_aventura_medal_chronicle_reader', 'true');
      if (typeof currentUser !== 'undefined' && currentUser && currentUser.uid) {
        localStorage.setItem('lectura_aventura_medal_chronicle_reader_' + currentUser.uid, 'true');
      }
    }
  } catch (e) {}

  if (typeof userUnlockedBadges !== 'undefined' && Array.isArray(userUnlockedBadges)) {
    if (!userUnlockedBadges.includes(CHRONICLE_MEDAL_ID)) {
      userUnlockedBadges.push(CHRONICLE_MEDAL_ID);
    }
  }

  if (typeof currentUser !== 'undefined' && currentUser && currentUser.uid && typeof db !== 'undefined' && db && typeof firebase !== 'undefined' && firebase.firestore) {
    try {
      db.collection("users").doc(currentUser.uid).set({
        unlockedBadges: firebase.firestore.FieldValue.arrayUnion(CHRONICLE_MEDAL_ID)
      }, { merge: true }).catch(function(err) {
        console.warn("No s'ha pogut desar la medalla a Firestore:", err);
      });
    } catch (err) {}
  }

  showChronicleMedalUnlockedModal();
  if (typeof showProfileWaxSeal === 'function') { showProfileWaxSeal(); }
}

function showChronicleMedalUnlockedModal() {
  const container = document.getElementById('feedback-modal-container');
  if (!container) return;

  const isEnglish = typeof isEn === 'function' ? isEn() : false;
  const medalTitle = isEnglish ? 'Chronicle Reader' : 'Lector de la Crònica';
  const medalDesc = isEnglish ? 'You browsed the Book of Chronicles back to the Academy\'s origins.' : 'Has fullejat el Llibre de Cròniques fins als orígens de l\'Acadèmia.';
  const tagText = isEnglish ? 'SECRET MEDAL UNLOCKED!' : 'NOVA MEDALLA SECRETA DESBLOQUEJADA!';

  container.innerHTML = `
    <div class="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div class="bg-gradient-to-b from-[#3b0f13] to-[#25080b] p-6 sm:p-7 rounded-3xl max-w-md w-full text-center space-y-4 shadow-2xl border-2 border-amber-400/80 relative text-amber-50">
        <div class="w-16 h-16 rounded-2xl bg-gradient-to-tr from-amber-400 via-amber-300 to-amber-500 text-slate-950 flex items-center justify-center text-3xl mx-auto shadow-xl border-2 border-amber-200">
          <i class="fa-solid fa-book-bookmark"></i>
        </div>
        
        <div class="space-y-1">
          <div class="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full text-[10px] font-mono font-bold uppercase tracking-widest bg-amber-400/20 text-amber-300 border border-amber-400/40">
            <i class="fa-solid fa-wand-magic-sparkles text-amber-300"></i> ${tagText}
          </div>
          <h3 class="text-xl sm:text-2xl font-black font-academy-brand text-amber-100 tracking-wide">
            ${medalTitle}
          </h3>
          <p class="text-xs sm:text-sm text-amber-200/90 font-serif leading-relaxed pt-1">
            ${medalDesc}
          </p>
        </div>

        <div class="pt-2 flex flex-col sm:flex-row gap-2 justify-center">
          <button type="button" onclick="document.getElementById('feedback-modal-container').innerHTML=''; renderReaderPassport();" class="px-4 py-2.5 bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-slate-950 font-bold text-xs sm:text-sm rounded-xl shadow-md transition flex items-center justify-center gap-2 cursor-pointer">
            <i class="fa-solid fa-passport"></i>
            <span>${isEnglish ? 'View my Passport' : 'Veure el meu Passaport'}</span>
          </button>
          <button type="button" onclick="document.getElementById('feedback-modal-container').innerHTML=''" class="px-4 py-2.5 bg-black/40 hover:bg-black/60 text-amber-200 hover:text-white font-bold text-xs sm:text-sm rounded-xl border border-amber-400/40 transition cursor-pointer">
            <span>${isEnglish ? 'Keep Reading' : 'Continuar llegint'}</span>
          </button>
        </div>
      </div>
    </div>
  `;
}

const GEMINI_API_KEY_STORAGE = "lectura_aventura_gemini_key_v39";

function getCachedGeminiKey() {
  try {
    return (localStorage.getItem(GEMINI_API_KEY_STORAGE) || '').trim();
  } catch (e) {
    return '';
  }
}

async function fetchGlobalGeminiKey() {
  const localKey = getCachedGeminiKey();
  if (localKey) return localKey;
  if (!db) return '';
  try {
    const cfgDoc = await withTimeout(db.collection("app_config").doc("ai_settings").get(), 4000, "configuració IA");
    if (cfgDoc.exists && cfgDoc.data().geminiApiKey) {
      const remoteKey = cfgDoc.data().geminiApiKey.trim();
      try { localStorage.setItem(GEMINI_API_KEY_STORAGE, remoteKey); } catch (e) {}
      return remoteKey;
    }
  } catch (e) {
    console.warn("No s'ha pogut llegir la clau IA global:", e);
  }
  return '';
}

async function configureAiRubricEndpoint() {
  const current = await fetchGlobalGeminiKey();
  const key = prompt(
    "Enganxa aquí la teva API Key gratuïta de Google AI Studio:\n(Es desarà a Firebase perquè tots els teus alumnes la puguin utilitzar automàticament)",
    current
  );
  if (key === null) return;
  const cleanKey = key.trim();
  try {
    if (cleanKey) localStorage.setItem(GEMINI_API_KEY_STORAGE, cleanKey);
    else localStorage.removeItem(GEMINI_API_KEY_STORAGE);

    if (db && currentUser) {
      await db.collection("app_config").doc("ai_settings").set({
        geminiApiKey: cleanKey,
        updatedBy: currentUser.email,
        updatedAt: firebase.firestore.FieldValue.serverTimestamp()
      }, { merge: true });
    }
    alert("✅ Clau de Gemini desada correctament! Ja pots avaluar preguntes obertes amb IA.");
  } catch (e) {
    alert("⚠️ Desada al navegador, però error en pujar-la a Firestore (revisa les regles): " + e.message);
  }
}

