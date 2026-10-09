export function validEnv() {
	if (!import.meta.env.VITE_FIREBASE_API_KEY)
		throw new Error("API_KEY not found");
	else if (!import.meta.env.VITE_FIREBASE_AUTH_DOMAIN)
		throw new Error("AUTH_DOMAIN not found");
	else if (!import.meta.env.VITE_FIREBASE_PROJECT_ID)
		throw new Error("PROJECT_ID not found");
	else if (!import.meta.env.VITE_FIREBASE_STORAGE_BUCKET)
		throw new Error("STORAGE_BUCKET not found");
	else if (!import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID)
		throw new Error("MESSAGING_SENDER_ID not found");
	else if (!import.meta.env.VITE_FIREBASE_APP_ID)
		throw new Error("APP_ID not found");
	else if (!import.meta.env.VITE_FIREBASE_MEASUREMENT_ID)
		throw new Error("MEASUREMENT_ID not found");
}
