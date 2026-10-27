import { initializeApp } from "firebase-admin/app";
import { getAuth } from "firebase-admin/auth";
import { getFirestore } from "firebase-admin/firestore";
import { CallableOptions } from "firebase-functions/https";

initializeApp();
export const db = getFirestore();
export const adminAuth = getAuth();
// export const ADMIN_BOOTSTRAP_SECRET = defineSecret("ADMIN_BOOTSTRAP_SECRET");
// export const SUPER_ADMIN_BOOTSTRAP_SECRET = defineSecret(
// 	"SUPER_ADMIN_BOOTSTRAP_SECRET",
// );

export const serverConfig: CallableOptions = {
	region: "asia-south1",
	cors: [
		"http://localhost:5173",
		"http://10.71.114.179:5173",
		"https://ludo-adda-8a991.web.app",
		"https://ludo-adda-8a991.firebaseapp.com",
		"https://www.ludoadda.net",
		"https://ludoadda.net",
	],
	// secrets: [ADMIN_BOOTSTRAP_SECRET],
};

// export const settings = new Settings(db);
