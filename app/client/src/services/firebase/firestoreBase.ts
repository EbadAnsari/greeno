import {
	collection,
	doc,
	DocumentData,
	getDoc,
	getDocs,
} from "firebase/firestore";
import { firestore, isFirebaseConfigured } from "./config.client";

/**
 * Reusable Typed Firestore CRUD Helpers using Firebase Modular SDK
 */
export const firestoreBase = {
	/**
	 * Fetch a single document by ID from a collection
	 */
	async getDocument<T = DocumentData>(
		collectionName: string,
		docId: string,
	): Promise<T | null> {
		if (!isFirebaseConfigured() || !firestore) return null;
		try {
			const docRef = doc(firestore, collectionName, docId);
			const snapshot = await getDoc(docRef);
			if (snapshot.exists()) {
				return { id: snapshot.id, ...snapshot.data() } as unknown as T;
			}
			return null;
		} catch (error) {
			console.warn(
				`Firestore getDocument error [${collectionName}/${docId}]:`,
				error,
			);
			return null;
		}
	},

	/**
	 * List all documents in a collection
	 */
	async listDocuments<T = DocumentData>(
		collectionName: string,
	): Promise<T[]> {
		if (!isFirebaseConfigured() || !firestore) return [];
		try {
			const collRef = collection(firestore, collectionName);
			const snapshot = await getDocs(collRef);
			return snapshot.docs.map((doc) => ({
				id: doc.id,
				...doc.data(),
			})) as unknown as T[];
		} catch (error) {
			console.warn(
				`Firestore listDocuments error [${collectionName}]:`,
				error,
			);
			return [];
		}
	},
};
