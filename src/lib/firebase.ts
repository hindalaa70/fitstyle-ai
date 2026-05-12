import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyDXI4DaUWJfIw4HVerx4XbD9VhyYUwEpbQ",
  authDomain: "fitstyle-ai-b6276.firebaseapp.com",
  projectId: "fitstyle-ai-b6276",
  storageBucket: "fitstyle-ai-b6276.firebasestorage.app",
  messagingSenderId: "823192310136",
  appId: "1:823192310136:web:f31beb4e42cbe5f2b5b88d",
  measurementId: "G-43QJHYKMPZ"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);

const googleProvider = new GoogleAuthProvider();
googleProvider.setProviderId('google.com');
export { googleProvider };