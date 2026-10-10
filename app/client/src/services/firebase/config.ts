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
	apiKey: import.meta.env?.VITE_FIREBASE_API_KEY,
	authDomain: import.meta.env?.VITE_FIREBASE_AUTH_DOMAIN,
	projectId: import.meta.env?.VITE_FIREBASE_PROJECT_ID,
	storageBucket: import.meta.env?.VITE_FIREBASE_STORAGE_BUCKET,
	messagingSenderId: import.meta.env?.VITE_FIREBASE_MESSAGING_SENDER_ID,
	appId: import.meta.env?.VITE_FIREBASE_APP_ID,
	measurementId: import.meta.env?.VITE_FIREBASE_MEASUREMENT_ID,
};

console.log(Object.entries(import.meta.env).length);

Object.entries(import.meta.env).forEach(([key, value]) => {
	console.log(`${key}: ${value}`);
});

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
