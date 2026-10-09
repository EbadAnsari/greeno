import { Collections, Product } from "@shared/types";
import { collection, getDocs } from "firebase/firestore";
import { HealthBox } from "../../types";
import { firestore } from "./config";
import { FirestoreWrapper } from "./firestore.utils";

export const productCollection = new FirestoreWrapper(Collections.Product);

/**
 * Product & Health Box Firestore Service Layer
 */
export const productService = {
	/**
	 * Subscribe to live products from Firestore `products` collection via onSnapshot
	 */
	subscribeToProducts(
		onUpdate: (products: Product[]) => void,
		onError?: (error: Error) => void,
	) {
		return productCollection.onSnapshot((snapshot) => {
			try {
				onUpdate(snapshot.docs.map((doc) => doc.data()));
			} catch (err: any) {
				if (onError) onError(err);
			}
		});
	},

	/**
	 * Fetch all products from Firestore `products` collection
	 */
	async getProducts() {
		try {
			const snapshot = await productCollection.getDocs();
			return snapshot.docs.map((doc) => doc.data());
		} catch (error) {
			console.warn("Firestore getProducts error:", error);
		}
		return [];
	},

	/**
	 * Fetch single product by ID
	 */
	async getProductById(productId: string) {
		try {
			const snapshot = await productCollection.getDoc(productId);
			if (snapshot.exists()) return snapshot.data();
		} catch (error) {
			console.warn("Firestore getProductById error:", error);
		}
		return null;
	},

	/**
	 * Fetch all active health boxes from Firestore `healthBoxes` collection
	 */
	async getHealthBoxes(): Promise<HealthBox[]> {
		try {
			const boxesRef = collection(firestore, "healthBoxes");
			const snapshot = await getDocs(boxesRef);
			return snapshot.docs.map((doc) => ({
				id: doc.id,
				...doc.data(),
			})) as HealthBox[];
		} catch (error) {
			console.warn("Firestore getHealthBoxes error:", error);
			return [];
		}
	},
};
