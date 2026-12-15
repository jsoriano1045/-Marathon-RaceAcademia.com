import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js';
import {
  getAuth, onAuthStateChanged, signInWithEmailAndPassword, signInWithPopup,
  GoogleAuthProvider, sendPasswordResetEmail, signOut,
} from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js';
import { getFirestore, doc, getDoc, setDoc } from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js';

const app = initializeApp({
  apiKey: 'AIzaSyDntBVJMI__bW1J9cv2o8Tq6SYD47nocXI',
  authDomain: 'coachbryantsoriano.firebaseapp.com',
  projectId: 'coachbryantsoriano',
  storageBucket: 'coachbryantsoriano.firebasestorage.app',
  messagingSenderId: '42101191967',
  appId: '1:42101191967:web:50277db74d6da5fef32c2a',
});
const auth = getAuth(app);
const db = getFirestore(app);
const dataDoc = doc(db, 'coach', 'dashboard');

const note = document.querySelector('#dashboard-lock-note');
const syncLabel = document.querySelector('#dashboard-sync');
const emailInput = document.querySelector('#coach-email');
const passwordInput = document.querySelector('#coach-password');

const setNote = (text) => { if (note) note.textContent = text; };
const setSync = (text) => { if (syncLabel) syncLabel.textContent = text; };

const authMessage = (error) => {
  switch (error?.code) {
    case 'auth/invalid-credential':
    case 'auth/wrong-password':
    case 'auth/user-not-found':
    case 'auth/invalid-email':
      return 'Incorrect email or password.';
    case 'auth/too-many-requests':
      return 'Too many attempts. Try again later.';
    case 'auth/popup-closed-by-user':
    case 'auth/cancelled-popup-request':
      return 'Sign-in was cancelled.';
    case 'auth/unauthorized-domain':
      return 'This website address is not authorized for sign-in yet.';
    case 'permission-denied':
      return 'This account does not have coach access.';
    default:
      return 'Could not sign in. Check your connection and try again.';
  }
};

document.querySelector('#coach-login-form')?.addEventListener('submit', async (event) => {
  event.preventDefault();
  if (!emailInput.value.trim() || !passwordInput.value) {
    setNote('Enter your email and password.');
    return;
  }
  setNote('Signing in...');
  try {
    await signInWithEmailAndPassword(auth, emailInput.value.trim(), passwordInput.value);
    passwordInput.value = '';
  } catch (error) {
    setNote(authMessage(error));
  }
});

document.querySelector('#coach-google')?.addEventListener('click', async () => {
  setNote('Opening Google...');
  try {
    await signInWithPopup(auth, new GoogleAuthProvider());
  } catch (error) {
    setNote(authMessage(error));
  }
});

document.querySelector('#coach-reset')?.addEventListener('click', async () => {
  if (!emailInput.value.trim()) {
    setNote('Type your email above, then tap Forgot password.');
    return;
  }
  try {
    await sendPasswordResetEmail(auth, emailInput.value.trim());
  } catch {
    // Same message either way so account existence is not revealed.
  }
  setNote('If that email has an account, a reset link was sent.');
});

document.querySelector('#coach-signout')?.addEventListener('click', () => signOut(auth));

let saveTimer = null;
let canSave = false;

window.addEventListener('coach-save', (event) => {
  if (!canSave) return;
  setSync('Saving...');
  window.clearTimeout(saveTimer);
  saveTimer = window.setTimeout(async () => {
    try {
      await setDoc(dataDoc, { players: JSON.parse(JSON.stringify(event.detail)), updatedAt: Date.now() });
      setSync('Saved to cloud');
    } catch {
      setSync('Save failed - check connection');
    }
  }, 600);
});

onAuthStateChanged(auth, async (user) => {
  canSave = false;
  window.clearTimeout(saveTimer);
  if (!user) {
    window.coachDashboard?.close();
    setSync('');
    return;
  }
  setNote('Loading your data...');
  try {
    const snapshot = await getDoc(dataDoc);
    let players = snapshot.exists() ? snapshot.data().players || [] : [];
    if (!snapshot.exists()) {
      players = window.coachDashboard.legacyPlayers();
      await setDoc(dataDoc, { players, updatedAt: Date.now() });
    }
    canSave = true;
    window.coachDashboard.open(players);
    setSync('Saved to cloud');
  } catch (error) {
    await signOut(auth);
    setNote(authMessage(error));
  }
});
