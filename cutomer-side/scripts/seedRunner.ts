import { getApps, initializeApp } from "firebase/app";
import { getAuth, signInAnonymously } from "firebase/auth";
import { doc, getFirestore, setDoc } from "firebase/firestore";
import {
	CATEGORIES,
	HEALTH_BOXES,
	INDIVIDUAL_PRODUCTS,
	NAGPUR_AREAS,
} from "../src/data/mockData";
import { PROMOTIONAL_OFFERS } from "../src/services/firebase/seedCatalog";

const firebaseConfig = {
	apiKey: "AIzaSyCQNGsO2I26xCyIC1VPcTzhj3Hc8Vu2hz4",
	authDomain: "upgrade-mandi-customer-app.firebaseapp.com",
	projectId: "upgrade-mandi-customer-app",
	storageBucket: "upgrade-mandi-customer-app.firebasestorage.app",
	messagingSenderId: "767590543548",
	appId: "1:767590543548:web:858f3e967bd7f8d27520b9",
};

const app =
	getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0];
const auth = getAuth(app);
const db = getFirestore(app);

async function runSeedScript() {
	console.log("🚀 Starting Cloud Firestore Seeding for UPGRADE MANDI...");

	try {
		const cred = await signInAnonymously(auth);
		console.log(
			`✓ Authenticated seeding session active (UID: ${cred.user.uid})`,
		);
	} catch (err: any) {
		console.warn("⚠️ Anonymous auth note:", err.message);
	}

	let successCount = 0;
	let failCount = 0;
	const failedDocs: string[] = [];

	// 1. Categories (6)
	console.log("\n📦 Seeding 6 Categories...");
	for (const cat of CATEGORIES) {
		try {
			await setDoc(doc(db, "categories", cat.id), cat, { merge: true });
			console.log(`  ✓ categories/${cat.id}`);
			successCount++;
		} catch (err: any) {
			console.error(`  ❌ Failed categories/${cat.id}:`, err.message);
			failCount++;
			failedDocs.push(`categories/${cat.id}`);
		}
	}

	// 2. Health Boxes (4)
	console.log("\n📦 Seeding 4 Health Boxes...");
	for (const box of HEALTH_BOXES) {
		try {
			await setDoc(doc(db, "healthBoxes", box.id), box, { merge: true });
			console.log(`  ✓ healthBoxes/${box.id}`);
			successCount++;
		} catch (err: any) {
			console.error(`  ❌ Failed healthBoxes/${box.id}:`, err.message);
			failCount++;
			failedDocs.push(`healthBoxes/${box.id}`);
		}
	}

	// 3. Products (14)
	console.log("\n📦 Seeding 14 Products...");
	for (const prod of INDIVIDUAL_PRODUCTS) {
		try {
			await setDoc(doc(db, "products", prod.id), prod, { merge: true });
			console.log(`  ✓ products/${prod.id} (${prod.name})`);
			successCount++;
		} catch (err: any) {
			console.error(`  ❌ Failed products/${prod.id}:`, err.message);
			failCount++;
			failedDocs.push(`products/${prod.id}`);
		}
	}

	// 4. Offers (2)
	console.log("\n📦 Seeding 2 Promotional Offers...");
	for (const offer of PROMOTIONAL_OFFERS) {
		try {
			await setDoc(doc(db, "offers", offer.id), offer, { merge: true });
			console.log(`  ✓ offers/${offer.id}`);
			successCount++;
		} catch (err: any) {
			console.error(`  ❌ Failed offers/${offer.id}:`, err.message);
			failCount++;
			failedDocs.push(`offers/${offer.id}`);
		}
	}

	// 5. Serviceable Areas (10)
	console.log("\n📦 Seeding 10 Serviceable Areas...");
	for (const area of NAGPUR_AREAS) {
		const areaId = area.name.toLowerCase().replace(/\s+/g, "-");
		try {
			await setDoc(doc(db, "serviceableAreas", areaId), area, {
				merge: true,
			});
			console.log(`  ✓ serviceableAreas/${areaId}`);
			successCount++;
		} catch (err: any) {
			console.error(
				`  ❌ Failed serviceableAreas/${areaId}:`,
				err.message,
			);
			failCount++;
			failedDocs.push(`serviceableAreas/${areaId}`);
		}
	}

	console.log("\n==========================================");
	console.log(`🎉 SEEDING COMPLETED`);
	console.log(`Total Documents Successfully Written: ${successCount} / 36`);
	console.log(`Total Failures: ${failCount}`);
	if (failedDocs.length > 0) {
		console.log(`Failed Documents:`, failedDocs);
	}
	console.log("==========================================\n");

	process.exit(failCount === 0 ? 0 : 1);
}

throw new Error("Test");

runSeedScript().catch((err) => {
	console.error("Fatal Seeding Error:", err);
	process.exit(1);
});
