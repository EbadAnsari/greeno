import {
	collection,
	deleteDoc,
	doc,
	DocumentData,
	getDoc,
	getDocs,
	query,
	QueryConstraint,
	setDoc,
	updateDoc,
} from "firebase/firestore";
import { firestore, isFirebaseConfigured } from "./config";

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
	 * Create or replace a document by ID in a collection
	 */
	async createDocument<T = DocumentData>(
		collectionName: string,
		docId: string,
		data: T,
		merge: boolean = true,
	): Promise<void> {
		if (!isFirebaseConfigured() || !firestore) return;
		try {
			const docRef = doc(firestore, collectionName, docId);
			await setDoc(docRef, data as DocumentData, { merge });
		} catch (error) {
			console.warn(
				`Firestore createDocument error [${collectionName}/${docId}]:`,
				error,
			);
		}
	},

	/**
	 * Update specific fields of a document by ID
	 */
	async updateDocument<T = DocumentData>(
		collectionName: string,
		docId: string,
		data: Partial<T>,
	): Promise<void> {
		if (!isFirebaseConfigured() || !firestore) return;
		try {
			const docRef = doc(firestore, collectionName, docId);
			await updateDoc(docRef, data as DocumentData);
		} catch (error) {
			console.warn(
				`Firestore updateDocument error [${collectionName}/${docId}]:`,
				error,
			);
		}
	},

	/**
	 * Delete a document by ID
	 */
	async deleteDocument(collectionName: string, docId: string): Promise<void> {
		if (!isFirebaseConfigured() || !firestore) return;
		try {
			const docRef = doc(firestore, collectionName, docId);
			await deleteDoc(docRef);
		} catch (error) {
			console.warn(
				`Firestore deleteDocument error [${collectionName}/${docId}]:`,
				error,
			);
		}
	},

	/**
	 * Query documents with custom constraints (where, orderBy, limit, etc.)
	 */
	async queryDocuments<T = DocumentData>(
		collectionName: string,
		...constraints: QueryConstraint[]
	): Promise<T[]> {
		if (!isFirebaseConfigured() || !firestore) return [];
		try {
			const collRef = collection(firestore, collectionName);
			const q = query(collRef, ...constraints);
			const snapshot = await getDocs(q);
			return snapshot.docs.map((doc) => ({
				id: doc.id,
				...doc.data(),
			})) as unknown as T[];
		} catch (error) {
			console.warn(
				`Firestore queryDocuments error [${collectionName}]:`,
				error,
			);
			return [];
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
