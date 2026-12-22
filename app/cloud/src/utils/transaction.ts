import {
	Collections,
	CollectionType,
	DeepPartial,
	objectToDottedKeys,
	SubCollections,
	UpdateData,
} from "@shared/types";
import {
	DocumentData,
	DocumentReference,
	DocumentSnapshot,
	FieldValue,
	UpdateData as FirestoreUpdateData,
	Transaction as FirestroreTransaction,
	Query,
	QuerySnapshot,
	ReadOnlyTransactionOptions,
	ReadWriteTransactionOptions,
} from "firebase-admin/firestore";
import { db } from "./config";
import { ServerError } from "./error/error.utils";
import { CollectionFactory } from "./firestore.utils";

export class Transaction {
	constructor(private readonly tx: FirestroreTransaction) {}

	/**
	 * Reads the document referenced by the provided `DocumentReference.`
	 * Holds a pessimistic lock on the returned document.
	 *
	 * @param documentRef A reference to the document to be read.
	 * @returns A DocumentSnapshot for the read data.
	 */
	get<Type extends CollectionType[keyof CollectionType]>(
		ref: DocumentReference<Type, DocumentData>,
	): Promise<DocumentSnapshot<Type>>;

	/**
	 * Retrieves a query result. Holds a pessimistic lock on all returned
	 * documents.
	 *
	 * @param query A query to execute.
	 * @returns A QuerySnapshot for the retrieved data.
	 */
	get<Type extends CollectionType[keyof CollectionType]>(
		ref: Query<Type, DocumentData>,
	): Promise<QuerySnapshot<Type>>;

	/**
	 * Retrieves a query result. Holds a pessimistic lock on all returned
	 * documents.
	 *
	 * @param collectionFactory Colection factory object.
	 * @returns A QuerySnapshot for the retrieved data.
	 */
	get<Type extends Collections | SubCollections>(
		collectionFactory: CollectionFactory<Type>,
	): Promise<QuerySnapshot<CollectionType[Type]>>;

	get(
		ref:
			| Query<DocumentData, DocumentData>
			| DocumentReference<DocumentData, DocumentData>
			| CollectionFactory<Collections | SubCollections>,
	) {
		if (ref instanceof DocumentReference) return this.tx.get(ref);
		else if (ref instanceof Query) return this.tx.get(ref);
		else return this.tx.get(ref.query);
	}

	/**
	 * Updates fields in the document referred to by the provided
	 * `DocumentReference`. The update will fail if applied to a document that
	 * does not exist.
	 *
	 * Nested fields can be updated by providing dot-separated field path
	 * strings.
	 *
	 * @param documentRef A reference to the document to be updated.
	 * @param data An object containing the fields and values with which to
	 * update the document.
	 * @param precondition A Precondition to enforce on this update.
	 * @throws Error If the provided input is not valid Firestore data.
	 * @returns This `Transaction` instance. Used for chaining method calls.
	 */
	// TODO resolve FieldValue
	update<Collection = CollectionType[keyof CollectionType]>(
		ref: DocumentReference<Collection>,
		data:
			| Partial<Collection>
			| DeepPartial<Collection>
			| UpdateData<Collection | FieldValue>,
	): FirestroreTransaction;
	/**
	 * Updates fields in the document referred to by the provided
	 * `DocumentReference`. The update will fail if applied to a document that
	 * does not exist.
	 *
	 * Nested fields can be updated by providing dot-separated field path
	 * strings.
	 *
	 * @param documentRef A reference to the document to be updated.
	 * @param data An object containing the fields and values with which to
	 * update the document.
	 * @param precondition A Precondition to enforce on this update.
	 * @throws Error If the provided input is not valid Firestore data.
	 * @returns This `Transaction` instance. Used for chaining method calls.
	 */
	update<Type extends CollectionType[keyof CollectionType]>(
		ref: DocumentReference<Type>,
		data: Partial<Type> | DeepPartial<Type> | UpdateData<Type>,
	): FirestroreTransaction;

	update<Type extends CollectionType[keyof CollectionType]>(
		ref: DocumentReference<Type>,
		data: Partial<Type> | DeepPartial<Type> | UpdateData<Type>,
	) {
		return this.tx.update(
			ref,
			objectToDottedKeys(data) as FirestoreUpdateData<Type>,
		);
	}

	delete<Collection extends CollectionType[keyof CollectionType]>(
		ref: DocumentReference<Collection>,
	) {
		return this.tx.delete(ref);
	}

	set<Collection extends CollectionType[keyof CollectionType]>(
		ref: DocumentReference<Collection>,
		data: Collection,
	) {
		return this.tx.set(ref, data);
	}
}

export function runTransaction<T>(
	updateFunction: (transaction: Transaction) => Promise<T>,
	transactionOptions?:
		| ReadWriteTransactionOptions
		| ReadOnlyTransactionOptions,
): Promise<T> {
	try {
		return db.runTransaction(
			async (tx) => updateFunction(new Transaction(tx)),
			transactionOptions,
		);
	} catch (err: any) {
		throw ServerError.internal(err.message);
	}
}
