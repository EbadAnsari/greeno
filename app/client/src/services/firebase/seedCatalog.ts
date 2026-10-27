import { doc, setDoc } from "firebase/firestore";
import {
	CATEGORIES,
	HEALTH_BOXES,
	INDIVIDUAL_PRODUCTS,
	NAGPUR_AREAS,
} from "../../data/mockData";
import { firestore, isFirebaseConfigured } from "./config";
import { Offer } from "./offerService";

export const PROMOTIONAL_OFFERS: Offer[] = [
	{
		id: "summer-mangoes-20",
		title: "Summer Mangoes Flat 20% Off",
		code: "MANGO20",
		discountPercent: 20,
		bannerImage:
			"https://images.unsplash.com/photo-1553279768-865429fa0078?auto=format&fit=crop&q=80&w=800",
		isActive: true,
	},
	{
		id: "exotic-greens-bogo",
		title: "Exotic Greens Buy 1 Get 1 Free",
		code: "GREENSBOGO",
		discountPercent: 50,
		bannerImage:
			"https://images.unsplash.com/photo-1576045057995-568f588f82fb?auto=format&fit=crop&q=80&w=800",
		isActive: true,
	},
];

export interface SeedReport {
	productsCount: number;
	categoriesCount: number;
	healthBoxesCount: number;
	offersCount: number;
	serviceableAreasCount: number;
	status: string;
}

/**
 * Idempotent Firestore Catalog Seeding Utility
 * Uses setDoc with { merge: true } to write existing baseline data using exact document IDs.
 */
export async function seedCatalogToFirestore(): Promise<SeedReport> {
	if (!isFirebaseConfigured() || !firestore) {
		throw new Error("Firebase is not initialized or configured.");
	}

	// 1. Seed Categories (6 items)
	for (const cat of CATEGORIES) {
		await setDoc(doc(firestore, "categories", cat.category), cat, {
			merge: true,
		});
	}

	// 2. Seed Health Boxes (4 items)
	for (const box of HEALTH_BOXES) {
		await setDoc(doc(firestore, "healthBoxes", box.id), box, {
			merge: true,
		});
	}

	// 3. Seed Products (14 items)
	for (const prod of INDIVIDUAL_PRODUCTS) {
		await setDoc(doc(firestore, "products", prod.pid), prod, {
			merge: true,
		});
	}

	// 4. Seed Offers (2 items)
	for (const offer of PROMOTIONAL_OFFERS) {
		await setDoc(doc(firestore, "offers", offer.id), offer, {
			merge: true,
		});
	}

	// 5. Seed Serviceable Areas (10 items)
	for (const area of NAGPUR_AREAS) {
		const areaId = area.name.toLowerCase().replace(/\s+/g, "-");
		await setDoc(doc(firestore, "serviceableAreas", areaId), area, {
			merge: true,
		});
	}

	return {
		productsCount: INDIVIDUAL_PRODUCTS.length,
		categoriesCount: CATEGORIES.length,
		healthBoxesCount: HEALTH_BOXES.length,
		offersCount: PROMOTIONAL_OFFERS.length,
		serviceableAreasCount: NAGPUR_AREAS.length,
		status: "COMPLETE",
	};
}
