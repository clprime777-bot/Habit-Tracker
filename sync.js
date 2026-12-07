// Couche de synchro : Firebase Auth + Firestore, exposée sur window.PlannerSync.
// Ce fichier est compilé en sync.bundle.js (voir README, section "Modifier le code").
import { initializeApp } from 'firebase/app';
import {
  getAuth, onAuthStateChanged, signInWithPopup, GoogleAuthProvider,
  signInWithEmailAndPassword, createUserWithEmailAndPassword, sendPasswordResetEmail, signOut
} from 'firebase/auth';
import {
  initializeFirestore, persistentLocalCache, persistentMultipleTabManager, doc, onSnapshot, setDoc
} from 'firebase/firestore';

var cfg = window.PLANNER_FIREBASE_CONFIG || {};
var configured = !!(cfg.apiKey && cfg.projectId && !/^VOTRE/.test(cfg.apiKey) && !/^VOTRE/.test(cfg.projectId));
var api = { configured: configured };

if (configured) {
  var app = initializeApp(cfg);
  var auth = getAuth(app);
  var fs;
  try {
    fs = initializeFirestore(app, { localCache: persistentLocalCache({ tabManager: persistentMultipleTabManager() }) });
  } catch (e) {
    fs = initializeFirestore(app, {});
  }
  var ref = function (uid) { return doc(fs, 'users', uid, 'planner', 'main'); };

  api.onUser = function (cb) { return onAuthStateChanged(auth, cb); };
  api.google = function () { return signInWithPopup(auth, new GoogleAuthProvider()); };
  api.emailIn = function (mail, pass) { return signInWithEmailAndPassword(auth, mail, pass); };
  api.emailUp = function (mail, pass) { return createUserWithEmailAndPassword(auth, mail, pass); };
  api.reset = function (mail) { return sendPasswordResetEmail(auth, mail); };
  api.out = function () { return signOut(auth); };
  api.subscribe = function (uid, onData, onErr) {
    return onSnapshot(ref(uid), function (snap) {
      onData(snap.exists() ? snap.data() : null, { pending: snap.metadata.hasPendingWrites, cache: snap.metadata.fromCache });
    }, onErr);
  };
  api.save = function (uid, data) { return setDoc(ref(uid), data); };
}

window.PlannerSync = api;
