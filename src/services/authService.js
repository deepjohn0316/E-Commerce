import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  GoogleAuthProvider,
  signInWithPopup,
  sendPasswordResetEmail,
  signOut,
  onAuthStateChanged,
} from 'firebase/auth';
import { auth, db } from '../firebase.js';
import { doc, setDoc, getDoc } from 'firebase/firestore';

export const login = async (email, password) => {
  const userCredential = await signInWithEmailAndPassword(auth, email, password);
  const { user } = userCredential;
  const userDoc = await getDoc(doc(db, 'users', user.uid));
  return { user, userData: userDoc.data() };
};

export const register = async (email, password, firstName, lastName, role = 'user') => {
  const userCredential = await createUserWithEmailAndPassword(auth, email, password);
  const { user } = userCredential;
  await setDoc(doc(db, 'users', user.uid), {
    firstName,
    lastName,
    email,
    role,
    createdAt: new Date(),
  });
  return { user };
};

export const googleLogin = async () => {
  const provider = new GoogleAuthProvider();
  const result = await signInWithPopup(auth, provider);
  const { user } = result;
  const userDocRef = doc(db, 'users', user.uid);
  const userDoc = await getDoc(userDocRef);

  if (!userDoc.exists()) {
    await setDoc(userDocRef, {
      firstName: user.displayName?.split(' ')[0] || '',
      lastName: user.displayName?.split(' ')[1] || '',
      email: user.email,
      role: 'user',
    });
  }

  const userData = (await getDoc(userDocRef)).data();
  return { user, userData };
};

export const resetPassword = (email) => {
  return sendPasswordResetEmail(auth, email);
};

export const logout = () => {
  return signOut(auth);
};

export const onAuthChange = (callback) => {
  return onAuthStateChanged(auth, callback);
};
