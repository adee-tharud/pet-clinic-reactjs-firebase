import { initializeApp } from 'firebase/app';
import { getDatabase } from 'firebase/database';
import { getAuth } from 'firebase/auth';

const firebaseConfig = {
  apiKey: "AIzaSyCmkXrdlszgzlNVMK7DZiG93Dr3YDw_Smc",
  authDomain: "petclinic-7d532.firebaseapp.com",
  databaseURL: "https://petclinic-7d532-default-rtdb.firebaseio.com",
  projectId: "petclinic-7d532",
  storageBucket: "petclinic-7d532.firebasestorage.app",
  messagingSenderId: "998617417687",
  appId: "1:998617417687:web:e3e2fdd26e1992bbe6ed92"
};

const app = initializeApp(firebaseConfig);
export const database = getDatabase(app);
export const auth = getAuth(app);
export default app;