import { initializeApp } from "firebase-admin/app";
import { getAuth } from "firebase-admin/auth";
import { getFirestore } from "firebase-admin/firestore";
import { CallableOptions } from "firebase-functions/https";
import { onInit } from "firebase-functions/v2/core";

onInit(async () => {
	await new Promise((resolve) => setTimeout(resolve, 20000));
});

initializeApp();
export const db = getFirestore();
export const auth = getAuth();
export const USER_ROLE_UPDATE_SECRET = {
	value: () => "A1B2C3D4E5F6G7H8",
};

// export const MAKE_ADMIN_SECRET = defineSecret("MAKE_ADMIN_SECRET");
// export const SUPER_ADMIN_BOOTSTRAP_SECRET = defineSecret(
// 	"SUPER_ADMIN_BOOTSTRAP_SECRET",
// );

export const serverConfig: CallableOptions = {
	region: "asia-south1",
	cors: ["http://localhost:5173"],
	// secrets: [USER_ROLE_UPDATE_SECRET.value()],
};

export const Setting = {
	geoFencing: {
		nagpur: {
			ellipse: {
				x: 7500,
				y: 5000,
				center: { lat: 21.1458, lng: 79.076 },
			},
		},
	},
} as const;
