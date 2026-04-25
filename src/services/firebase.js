import { getApp, getApps, initializeApp } from 'firebase/app';
import {
  getAuth,
  getReactNativePersistence,
  initializeAuth,
} from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import AsyncStorage from '@react-native-async-storage/async-storage';

const firebaseConfig = {
  apiKey: 'AIzaSyD2bNAAkCuH29JSIQ4agXM4Ht2R1PbvG2M',
  authDomain: 'limkokwingapp-6fc8e.firebaseapp.com',
  projectId: 'limkokwingapp-6fc8e',
  storageBucket: 'limkokwingapp-6fc8e.firebasestorage.app',
  messagingSenderId: '678788248929',
  appId: '1:678788248929:web:fb306001f1966cf47ec120',
};

const app = getApps().length ? getApp() : initializeApp(firebaseConfig);

let auth;

try {
  auth = initializeAuth(app, {
    persistence: getReactNativePersistence(AsyncStorage),
  });
} catch (error) {
  auth = getAuth(app);
}

const db = getFirestore(app);

export { auth, db };
