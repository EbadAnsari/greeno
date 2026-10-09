import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

// validEnv();
/**
 * Firebase Environment Configuration Object
 * Reads from Vite environment variables (VITE_FIREBASE_*) with production fallback
 */
const firebaseConfig = {
	apiKey: import.meta.env?.VITE_FIREBASE_APIKEY,
	authDomain: import.meta.env?.VITE_FIREBASE_AUTHDOMAIN,
	projectId: import.meta.env?.VITE_FIREBASE_PROJECTID,
	storageBucket: import.meta.env?.VITE_FIREBASE_STORAGEBUCKET,
	messagingSenderId: import.meta.env?.VITE_FIREBASE_MESSAGING_SENDERID,
	appId: import.meta.env?.VITE_FIREBASE_APPID,
	measurementId: import.meta.env?.VITE_FIREBASE_MEASUREMENTID,
};

console.log(firebaseConfig);

/**
 * Check if Firebase configuration is valid.
 */
export function isFirebaseConfigured(): boolean {
	return Boolean(
		firebaseConfig.apiKey &&
		firebaseConfig.authDomain &&
		firebaseConfig.projectId &&
		firebaseConfig.appId,
	);
}

// Initialize Firebase App gracefully single instance
export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const firestore = getFirestore(app);
export const storage = getStorage(app);
