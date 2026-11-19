import { initializeApp } from "firebase/app";
import {
	browserLocalPersistence,
	connectAuthEmulator,
	getAuth,
	initializeAuth,
} from "firebase/auth";
import { connectFirestoreEmulator, getFirestore } from "firebase/firestore";
import { connectFunctionsEmulator, getFunctions } from "firebase/functions";
import { connectStorageEmulator, getStorage } from "firebase/storage";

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

function initializeFirebase() {
	const production = import.meta.env.PROD;
	const app = initializeApp(firebaseConfig);

	const auth = production
		? getAuth(app)
		: initializeAuth(app, {
				persistence: browserLocalPersistence,
			});
	const firestore = getFirestore(app);
	const storage = getStorage(app);
	const functions = getFunctions(app, "asia-south1");

	if (import.meta.env.DEV) {
		connectAuthEmulator(auth, "http://127.0.0.1:9099");
		connectFunctionsEmulator(functions, "127.0.0.1", 5001);
		connectFirestoreEmulator(firestore, "127.0.0.1", 8080);
		connectStorageEmulator(storage, "127.0.0.1", 9199);
		console.log("Firebase emulator connected.");
	}

	return { auth, firestore, storage, functions };
}

export const { auth, firestore, functions, storage } = initializeFirebase();
